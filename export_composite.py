import mysql.connector
import csv
import os

# MySQL Configuration (Make sure this matches your DB credentials)
DB_CONFIG = {
    "host": "localhost",
    "user": "root", 
    "password": "Shyam@3356", # <-- UPDATE THIS
    "database": "job_hunt_db"
}

def export_database_to_excel():
    conn = None
    try:
        # Connect to the database
        conn = mysql.connector.connect(**DB_CONFIG)
        cursor = conn.cursor()
        print("[.] Connected to database successfully.")
        
        # Create a folder for the exported files
        export_dir = "exported_data"
        if not os.path.exists(export_dir):
            os.makedirs(export_dir)
            
        # The list of tables in your schema
        tables = [
            'Users', 
            'Companies', 
            'Jobs', 
            'Applications', 
            'User_Documents', 
            'Interviews', 
            'Skill_Assessments'
        ]
        
        print(f"\n[.] Starting export of {len(tables)} tables...\n")
        
        for table in tables:
            # Fetch all rows from the table
            cursor.execute(f"SELECT * FROM {table}")
            rows = cursor.fetchall()
            
            # Fetch the column names so the Excel sheet has a header row
            headers = [i[0] for i in cursor.description]
            
            # Define the file path
            filepath = os.path.join(export_dir, f"{table}.csv")
            
            # Write to CSV
            with open(filepath, 'w', newline='', encoding='utf-8') as f:
                writer = csv.writer(f)
                writer.writerow(headers) # Write the column names
                writer.writerows(rows)   # Write the actual data
                
            print(f"[✓] Exported {len(rows)} rows to {filepath}")
            
        print("\n[SUCCESS] All data has been successfully exported!")
        print(f"You can find your files in the '{export_dir}' folder.")

    except mysql.connector.Error as err:
        print(f"[DATABASE ERROR] {err}")
    finally:
        if conn and conn.is_connected():
            cursor.close()
            conn.close()
            print("[.] Database connection closed.")

if __name__ == "__main__":
    export_database_to_excel()