from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from db import get_db_connection

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})


# ============================================================
# 🔹 AUTH — SIGNUP
# ============================================================
@app.route("/signup", methods=["POST"])
def signup():
    data = request.json or {}
    first_name    = data.get("first_name", "").strip()
    last_name     = data.get("last_name", "").strip()
    email_id      = data.get("email_id", "").strip()
    mobile_number = data.get("mobile_number", "").strip()
    password      = data.get("password", "")
    role_raw      = data.get("role", "job_seeker")

    # Map frontend role values → DB ENUM values
    role_map = {
        "job_seeker": "Seeker",
        "employer":   "Employer",
    }
    role = role_map.get(role_raw, "Seeker")

    # Basic validation
    if not first_name or not email_id or not mobile_number or not password:
        return jsonify({"success": False, "message": "All required fields must be filled"}), 400

    hashed_pw = generate_password_hash(password)

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    try:
        # Check duplicate email
        cursor.execute("SELECT id FROM Users WHERE email_id = %s", (email_id,))
        if cursor.fetchone():
            return jsonify({"success": False, "message": "Email already registered"}), 409

        # Check duplicate mobile
        cursor.execute("SELECT id FROM Users WHERE mobile_number = %s", (mobile_number,))
        if cursor.fetchone():
            return jsonify({"success": False, "message": "Mobile number already registered"}), 409

        cursor.execute("""
            INSERT INTO Users
                (first_name, last_name, email_id, mobile_number, password, role)
            VALUES (%s, %s, %s, %s, %s, %s)
        """, (first_name, last_name, email_id, mobile_number, hashed_pw, role))
        conn.commit()

        new_id = cursor.lastrowid
        cursor.execute("SELECT id, first_name, last_name, email_id, mobile_number, role FROM Users WHERE id = %s", (new_id,))
        new_user = cursor.fetchone()

        return jsonify({"success": True, "user": new_user}), 201

    except Exception as e:
        conn.rollback()
        return jsonify({"success": False, "message": str(e)}), 500
    finally:
        cursor.close()
        conn.close()


# ============================================================
# 🔹 AUTH — LOGIN
# ============================================================
@app.route("/login", methods=["POST"])
def login():
    data     = request.json or {}
    email    = data.get("email", "").strip()
    password = data.get("password", "")

    if not email or not password:
        return jsonify({"success": False, "message": "Email and password required"}), 400

    conn   = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT id, first_name, last_name, email_id, mobile_number, role, profile_strength, profile_pic_url, skills FROM Users WHERE email_id = %s",
            (email,)
        )
        user = cursor.fetchone()

        if not user:
            return jsonify({"success": False, "message": "Invalid email or password"}), 401

        # Fetch the stored password separately (don't expose it in the user object)
        cursor.execute("SELECT password FROM Users WHERE id = %s", (user["id"],))
        pw_row = cursor.fetchone()
        stored_pw = pw_row["password"] if pw_row else ""

        # Support both hashed passwords (new signups) and plaintext (seeded data)
        password_ok = False
        if stored_pw.startswith("pbkdf2:") or stored_pw.startswith("scrypt:"):
            password_ok = check_password_hash(stored_pw, password)
        else:
            # plaintext fallback for seeded dummy accounts
            password_ok = (stored_pw == password)

        if not password_ok:
            return jsonify({"success": False, "message": "Invalid email or password"}), 401

        return jsonify({"success": True, "user": user})

    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500
    finally:
        cursor.close()
        conn.close()


# ============================================================
# 🔹 JOBS — Browse / Filter
# ============================================================
@app.route("/ExploreEcosystem", methods=["GET"])
@app.route("/jobs", methods=["GET"])
def get_jobs():
    category  = request.args.get("category")
    work_mode = request.args.get("mode")

    conn   = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    base_query = """
        SELECT
            Jobs.id, Jobs.title, Jobs.category, Jobs.work_mode,
            Jobs.location, Jobs.min_experience,
            Jobs.salary_min, Jobs.salary_max,
            Jobs.description, Jobs.posted_at,
            Companies.company_name, Companies.logo_url
        FROM Jobs
        JOIN Companies ON Jobs.company_id = Companies.id
        WHERE Jobs.status = 'Open'
    """

    conditions, params = [], []
    if category:
        conditions.append("Jobs.category = %s")
        params.append(category)
    if work_mode and work_mode != "All":
        conditions.append("Jobs.work_mode = %s")
        params.append(work_mode)

    if conditions:
        base_query += " AND " + " AND ".join(conditions)
    base_query += " ORDER BY Jobs.posted_at DESC"

    try:
        cursor.execute(base_query, params)
        jobs = cursor.fetchall()
        # Serialize datetime fields
        for job in jobs:
            if job.get("posted_at"):
                job["posted_at"] = job["posted_at"].isoformat()
        return jsonify(jobs)
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500
    finally:
        cursor.close()
        conn.close()


# ============================================================
# 🔹 DASHBOARD — Job Seeker stats
# ============================================================
@app.route("/dashboard/job-seeker/<int:user_id>", methods=["GET"])
def job_seeker_dashboard(user_id):
    conn   = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    try:
        # User profile
        cursor.execute("""
            SELECT id, first_name, last_name, email_id, role, profile_strength,
                   profile_pic_url, skills, years_of_experience
            FROM Users WHERE id = %s AND role = 'Seeker'
        """, (user_id,))
        user = cursor.fetchone()
        if not user:
            return jsonify({"success": False, "message": "User not found"}), 404

        # Application counts by status
        cursor.execute("""
            SELECT status, COUNT(*) as count
            FROM Applications WHERE user_id = %s
            GROUP BY status
        """, (user_id,))
        app_rows = cursor.fetchall()
        app_stats = {row["status"]: row["count"] for row in app_rows}

        # Upcoming interviews
        cursor.execute("""
            SELECT I.interview_date, I.interview_type, I.status, I.meeting_link,
                   J.title as job_title, C.company_name
            FROM Interviews I
            JOIN Applications A ON I.application_id = A.id
            JOIN Jobs J ON A.job_id = J.id
            JOIN Companies C ON J.company_id = C.id
            WHERE A.user_id = %s AND I.interview_date >= NOW()
            ORDER BY I.interview_date ASC
            LIMIT 5
        """, (user_id,))
        interviews = cursor.fetchall()
        for iv in interviews:
            if iv.get("interview_date"):
                iv["interview_date"] = iv["interview_date"].isoformat()

        # Recent applications
        cursor.execute("""
            SELECT A.id, A.status, A.applied_at,
                   J.title as job_title, C.company_name, C.logo_url
            FROM Applications A
            JOIN Jobs J ON A.job_id = J.id
            JOIN Companies C ON J.company_id = C.id
            WHERE A.user_id = %s
            ORDER BY A.applied_at DESC
            LIMIT 10
        """, (user_id,))
        recent_apps = cursor.fetchall()
        for app in recent_apps:
            if app.get("applied_at"):
                app["applied_at"] = app["applied_at"].isoformat()

        # Skill assessments
        cursor.execute("""
            SELECT test_name, score_percentage, status, scheduled_at
            FROM Skill_Assessments WHERE user_id = %s
            ORDER BY scheduled_at DESC LIMIT 5
        """, (user_id,))
        assessments = cursor.fetchall()
        for sa in assessments:
            if sa.get("scheduled_at"):
                sa["scheduled_at"] = sa["scheduled_at"].isoformat()

        return jsonify({
            "success": True,
            "user": user,
            "app_stats": app_stats,
            "total_applications": sum(app_stats.values()),
            "interviews": interviews,
            "recent_applications": recent_apps,
            "assessments": assessments,
        })

    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500
    finally:
        cursor.close()
        conn.close()


# ============================================================
# 🔹 DASHBOARD — Recruiter stats
# ============================================================
@app.route("/dashboard/recruiter/<int:user_id>", methods=["GET"])
def recruiter_dashboard(user_id):
    conn   = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    try:
        # Recruiter profile
        cursor.execute("""
            SELECT id, first_name, last_name, email_id, role, profile_pic_url
            FROM Users WHERE id = %s AND role = 'Employer'
        """, (user_id,))
        user = cursor.fetchone()
        if not user:
            return jsonify({"success": False, "message": "Recruiter not found"}), 404

        # Company info
        cursor.execute("""
            SELECT id, company_name, industry, logo_url, description
            FROM Companies WHERE recruiter_id = %s LIMIT 1
        """, (user_id,))
        company = cursor.fetchone()
        company_id = company["id"] if company else None

        stats = {"active_jobs": 0, "total_applications": 0, "pending_review": 0, "interviews_scheduled": 0}

        if company_id:
            cursor.execute("SELECT COUNT(*) as cnt FROM Jobs WHERE company_id = %s AND status = 'Open'", (company_id,))
            stats["active_jobs"] = cursor.fetchone()["cnt"]

            cursor.execute("""
                SELECT COUNT(*) as cnt FROM Applications A
                JOIN Jobs J ON A.job_id = J.id WHERE J.company_id = %s
            """, (company_id,))
            stats["total_applications"] = cursor.fetchone()["cnt"]

            cursor.execute("""
                SELECT COUNT(*) as cnt FROM Applications A
                JOIN Jobs J ON A.job_id = J.id
                WHERE J.company_id = %s AND A.status = 'Applied'
            """, (company_id,))
            stats["pending_review"] = cursor.fetchone()["cnt"]

            cursor.execute("""
                SELECT COUNT(*) as cnt FROM Interviews I
                JOIN Applications A ON I.application_id = A.id
                JOIN Jobs J ON A.job_id = J.id
                WHERE J.company_id = %s AND I.status = 'Scheduled'
            """, (company_id,))
            stats["interviews_scheduled"] = cursor.fetchone()["cnt"]

        # Recent applications for recruiter's jobs
        recent_apps = []
        if company_id:
            cursor.execute("""
                SELECT A.id, A.status, A.applied_at,
                       U.first_name, U.last_name, U.profile_pic_url,
                       J.title as job_title
                FROM Applications A
                JOIN Users U ON A.user_id = U.id
                JOIN Jobs J ON A.job_id = J.id
                WHERE J.company_id = %s
                ORDER BY A.applied_at DESC LIMIT 10
            """, (company_id,))
            recent_apps = cursor.fetchall()
            for app in recent_apps:
                if app.get("applied_at"):
                    app["applied_at"] = app["applied_at"].isoformat()

        # Active job listings
        active_jobs = []
        if company_id:
            cursor.execute("""
                SELECT J.id, J.title, J.category, J.work_mode, J.location,
                       J.salary_min, J.salary_max, J.posted_at,
                       COUNT(A.id) as applications_count
                FROM Jobs J
                LEFT JOIN Applications A ON J.id = A.job_id
                WHERE J.company_id = %s AND J.status = 'Open'
                GROUP BY J.id
                ORDER BY J.posted_at DESC
            """, (company_id,))
            active_jobs = cursor.fetchall()
            for job in active_jobs:
                if job.get("posted_at"):
                    job["posted_at"] = job["posted_at"].isoformat()

        return jsonify({
            "success": True,
            "user": user,
            "company": company,
            "stats": stats,
            "recent_applications": recent_apps,
            "active_jobs": active_jobs,
        })

    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500
    finally:
        cursor.close()
        conn.close()


# ============================================================
# 🔹 APPLICATIONS — Submit
# ============================================================
@app.route("/apply", methods=["POST"])
def apply_job():
    data    = request.json or {}
    user_id = data.get("user_id")
    job_id  = data.get("job_id")

    if not user_id or not job_id:
        return jsonify({"success": False, "message": "user_id and job_id are required"}), 400

    conn   = get_db_connection()
    cursor = conn.cursor()

    try:
        # Prevent duplicate applications
        cursor.execute(
            "SELECT id FROM Applications WHERE user_id = %s AND job_id = %s",
            (user_id, job_id)
        )
        if cursor.fetchone():
            return jsonify({"success": False, "message": "Already applied to this job"}), 409

        cursor.execute(
            "INSERT INTO Applications (user_id, job_id, status) VALUES (%s, %s, 'Applied')",
            (user_id, job_id)
        )
        conn.commit()
        return jsonify({"success": True, "message": "Application submitted successfully"})

    except Exception as e:
        conn.rollback()
        return jsonify({"success": False, "error": str(e)}), 500
    finally:
        cursor.close()
        conn.close()


# ============================================================
# 🔹 HEALTH CHECK
# ============================================================
@app.route("/health", methods=["GET"])
def health():
    try:
        conn = get_db_connection()
        conn.ping(reconnect=False)
        conn.close()
        return jsonify({"status": "ok", "db": "connected"})
    except Exception as e:
        return jsonify({"status": "error", "db": str(e)}), 500

# ============================================================
# 🔹 JOBS – Post New Job
# ============================================================
@app.route("/jobs", methods=["POST"])
def post_job():
    data = request.json or {}
    title = data.get("title", "").strip()
    category = data.get("category", "").strip()
    work_mode = data.get("work_mode", "On-site")
    location = data.get("location", "").strip()
    min_experience = data.get("min_experience", 0)
    salary_min = data.get("salary_min", 0)
    salary_max = data.get("salary_max", 0)
    description = data.get("description", "").strip()
    company_id = data.get("company_id")

    if not title or not category or not company_id:
        return jsonify({"success": False, "message": "Title, category and company are required"}), 400

    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute("""
            INSERT INTO Jobs (company_id, title, category, work_mode, location, min_experience, salary_min, salary_max, description)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
        """, (company_id, title, category, work_mode, location, min_experience, salary_min, salary_max, description))
        conn.commit()
        return jsonify({"success": True, "message": "Job posted successfully!", "job_id": cursor.lastrowid}), 201
    except Exception as e:
        conn.rollback()
        return jsonify({"success": False, "message": str(e)}), 500
    finally:
        cursor.close()
        conn.close()

if __name__ == "__main__":
    app.run(debug=True, port=5000)
