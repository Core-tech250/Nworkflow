import mysql.connector
from faker import Faker
import random
from datetime import datetime, timedelta
import time

fake = Faker('en_IN')

# MySQL Configuration
DB_CONFIG = {
    "host": "localhost",
    "user": "root", 
    "password": "Shyam@3356", # <-- UPDATE THIS
    "database": "job_hunt_db"
}

# Targeted Data Volumes
TARGET_USERS = 150
TARGET_COMPANIES = 40     
TARGET_JOBS = 80          
TARGET_APPLICATIONS = 200 
TARGET_ASSESSMENTS = 60

# Global ID Buckets
db_seeker_ids = [] 
db_recruiter_ids = []  
db_company_ids = []    
db_job_ids = []
db_application_ids = []

def generate_users_and_docs(cursor, count):
    print(f"[.] Seeding Users and User_Documents...")
    skills_pool = [
        "Figma, UI Design, React, Tailwind, Prototyping, A/B Testing",
        "Python, Django, MySQL, AWS, Docker",
        "Project Management, Agile, Scrum, Jira",
        "React, Node.js, Express, MongoDB, Tailwind CSS"
    ]

    for _ in range(count):
        f_name = fake.first_name()
        l_name = fake.last_name()
        role = 'Seeker' if random.random() < 0.8 else 'Employer'
        
        # Base User Table (NOW INCLUDES PROFILE STRENGTH AND PIC)
        user_data = (
            f_name, l_name, fake.unique.email(), fake.unique.phone_number(),
            'dummy_pass_123', role, random.randint(0, 10), 
            random.choice(skills_pool) if role == 'Seeker' else None,
            random.randint(70, 95), # profile_strength
            f"https://i.pravatar.cc/150?u={f_name}" # profile_pic_url
        )

        cursor.execute("""
            INSERT INTO Users (first_name, last_name, email_id, mobile_number, password, role, years_of_experience, skills, profile_strength, profile_pic_url)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """, user_data)
        
        uid = cursor.lastrowid
        if role == 'Seeker':
            db_seeker_ids.append(uid)
            # Documents table is now clean and only holds document info
            doc_data = [
                (uid, f"{f_name}_Resume.pdf", "https://storage.link/resume.pdf", 'Resume'),
                (uid, f"{f_name}_Portfolio.pdf", "https://storage.link/portfolio.pdf", 'Portfolio')
            ]
            cursor.executemany("""
                INSERT INTO User_Documents (user_id, document_name, document_url, document_type) 
                VALUES (%s, %s, %s, %s)
            """, doc_data)
        else:
            db_recruiter_ids.append(uid)

def generate_companies(cursor):
    print(f"[.] Seeding Companies...")
    for rec_id in db_recruiter_ids:
        c_name = fake.company()
        cursor.execute("""
            INSERT INTO Companies (recruiter_id, company_name, company_discription, industry, logo_url, description)
            VALUES (%s, %s, %s, %s, %s, %s)
        """, (rec_id, c_name, fake.catch_phrase(), fake.bs(), f"https://ui-avatars.com/api/?name={c_name.replace(' ', '+')}", fake.paragraph()))
        db_company_ids.append(cursor.lastrowid)

def generate_jobs(cursor, count):
    print(f"[.] Seeding Jobs...")
    categories = ['IT & Software', 'Design', 'Core Engineering', 'Management']
    for _ in range(count):
        cat = random.choice(categories)
        s_min = random.randint(6, 18)
        cursor.execute("""
            INSERT INTO Jobs (company_id, title, category, work_mode, location, min_experience, salary_min, salary_max, description)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
        """, (random.choice(db_company_ids), fake.job(), cat, random.choice(['Remote', 'Hybrid', 'On-site']), 
              fake.city(), random.randint(0, 6), s_min, s_min + random.randint(4, 12), fake.paragraph()))
        db_job_ids.append(cursor.lastrowid)

def generate_applications_and_interviews(cursor, count):
    print(f"[.] Seeding Applications and Interviews...")
    unique_apps = set()
    while len(db_application_ids) < count:
        s_id, j_id = random.choice(db_seeker_ids), random.choice(db_job_ids)
        if (s_id, j_id) in unique_apps: continue
        
        status = random.choices(['Applied', 'Under Review', 'Shortlisted', 'Rejected'], weights=[0.4, 0.3, 0.2, 0.1])[0]
        cursor.execute("INSERT INTO Applications (user_id, job_id, status, applied_at) VALUES (%s, %s, %s, %s)",
                       (s_id, j_id, status, fake.date_this_month()))
        
        app_id = cursor.lastrowid
        db_application_ids.append(app_id)
        unique_apps.add((s_id, j_id))

        if status == 'Shortlisted':
            interview_date = datetime.now() + timedelta(days=random.randint(-2, 10))
            cursor.execute("""
                INSERT INTO Interviews (application_id, interview_date, meeting_link, interview_type, status)
                VALUES (%s, %s, %s, %s, %s)
            """, (app_id, interview_date, "https://meet.google.com/xyz-work-flo", 
                  random.choice(['Video Call', 'Technical', 'HR']), 'Scheduled' if interview_date > datetime.now() else 'Completed'))

def generate_assessments(cursor, count):
    print(f"[.] Seeding Skill Assessments...")
    tests = ['React Mastery', 'Advanced Figma', 'Python Logic', 'Project Lifecycle']
    for _ in range(count):
        cursor.execute("""
            INSERT INTO Skill_Assessments (user_id, test_name, score_percentage, status, scheduled_at)
            VALUES (%s, %s, %s, %s, %s)
        """, (random.choice(db_seeker_ids), random.choice(tests), random.randint(65, 100), 'Completed', datetime.now() - timedelta(days=random.randint(1, 20))))

def run_seeder():
    conn = None
    try:
        conn = mysql.connector.connect(**DB_CONFIG)
        cursor = conn.cursor()
        
        # Execute in order of foreign key dependency
        generate_users_and_docs(cursor, TARGET_USERS)
        generate_companies(cursor)
        generate_jobs(cursor, TARGET_JOBS)
        generate_applications_and_interviews(cursor, TARGET_APPLICATIONS)
        generate_assessments(cursor, TARGET_ASSESSMENTS)
        
        conn.commit()
        print("\n[SUCCESS] Seeded all tables. Clean architecture achieved!")
    except mysql.connector.Error as err:
        print(f"[DATABASE ERROR] {err}")
        if conn: conn.rollback()
    finally:
        if conn:
            cursor.close()
            conn.close()

if __name__ == "__main__":
    run_seeder()