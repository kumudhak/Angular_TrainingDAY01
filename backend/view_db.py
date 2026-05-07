"""Simple script to view database contents"""
import sqlite3

conn = sqlite3.connect('dashboard.db')
cursor = conn.cursor()

print("=" * 60)
print("USERS TABLE")
print("=" * 60)
cursor.execute("SELECT id, fullname, email, created_at FROM users")
users = cursor.fetchall()
if users:
    print(f"{'ID':<5} {'Fullname':<20} {'Email':<30} {'Created'}")
    print("-" * 60)
    for row in users:
        print(f"{row[0]:<5} {row[1]:<20} {row[2]:<30} {row[3]}")
else:
    print("No users found")

print("\n" + "=" * 60)
print("CHATS TABLE")
print("=" * 60)
cursor.execute("SELECT id, fullname, message, date FROM chats")
chats = cursor.fetchall()
if chats:
    print(f"{'ID':<5} {'From':<15} {'Message':<30} {'Date'}")
    print("-" * 60)
    for row in chats:
        print(f"{row[0]:<5} {row[1]:<15} {row[2]:<30} {row[3]}")
else:
    print("No chats found")

print("\n" + "=" * 60)
print("UPLOADS TABLE")
print("=" * 60)
cursor.execute("SELECT id, original_name, file_type, created_at FROM uploads")
uploads = cursor.fetchall()
if uploads:
    print(f"{'ID':<5} {'Filename':<30} {'Type':<20} {'Created'}")
    print("-" * 60)
    for row in uploads:
        print(f"{row[0]:<5} {row[1]:<30} {row[2]:<20} {row[3]}")
else:
    print("No uploads found")

conn.close()
