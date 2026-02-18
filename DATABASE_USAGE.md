# Database System - Usage Guide

## Overview

Your grading portal now includes a **persistent local database system** using IndexedDB. This allows all user data, authentication, and grades to persist across browser sessions. When students and teachers log in another day, they only need to log in again and their data will be there.

## What's New

### 1. **Persistent User Authentication**
- Student and teacher accounts are saved to IndexedDB when they sign up
- Login credentials are stored and validated from the database
- No more need to re-enter information if already signed up

### 2. **Student Grade Privacy**
- Each student only sees **their own grades** when they log in
- Grades are associated with their Student ID in the database
- Teachers cannot see other teachers' grades
- Students cannot see other students' grades

### 3. **Teacher Grade Persistence**
- When a teacher enters or updates a student's grade, it saves to IndexedDB
- Teachers can edit grades and have them persist across sessions
- Grades are linked to both the teacher and student ID
- Changes are immediately saved (no separate save button needed for grade updates)

### 4. **IndexedDB Storage**
The system uses IndexedDB with these object stores:

```
Database: "GistPortal"
├── students (key: id)
│   ├── Stores: id, name, email, password, grade, status
├── teachers (key: id)
│   ├── Stores: id, name, email, subject, password, status
├── grades (key: id, autoIncrement)
│   ├── Stores: studentId, teacherId, subject, score, gradePoint, semester, period
└── sessions (key: userId)
    └── Stores: userId, role, timestamp
```

## How to Use

### For Students

#### Sign Up (First Time)
1. Open `index.html` in your browser
2. Click **Student** tab
3. Choose **"No account? Sign Up"**
4. Enter:
   - **Full Name** (format: "Surname, Given Name Middle Name")
   - **Student ID** (format: "TVET-C0***-****")
   - **Email**
   - **Password**
5. Click **Sign Up**
6. Your account is now saved in the database!

#### Log In (Any Time)
1. Open `index.html`
2. Click **Student** tab
3. Enter Student ID and Password
4. Click **Log In**
5. You'll see only **your grades** from the database

#### View Your Grades
- Once logged in, your personal grades will display
- Only grades associated with your Student ID are shown
- Grades are loaded from the IndexedDB database

### For Teachers

#### Sign Up (First Time)
1. Open `index.html` in your browser
2. Click **Teacher** tab
3. Choose **"No account? Sign Up"**
4. Enter:
   - **Full Name**
   - **Teacher ID**
   - **Subject** (e.g., "General Physics 2", "Mathematics")
   - **Email**
   - **Password**
5. Click **Sign Up**
6. Your account is now saved!

#### Log In (Any Time)
1. Open `index.html`
2. Click **Teacher** tab
3. Enter Teacher ID and Password
4. Click **Log In**
5. You'll see the grades management panel

#### Enter/Update Grades
1. After logging in, you'll see the grades panel
2. Enter student information and grades in the table:
   - **Student ID**: (e.g., "TVET-C0001-2023")
   - **Student Name**: Full name of the student
   - **Grade**: Enter numerical grade (0-100)
3. **Grades are automatically saved to the database** as you type
4. The "Converted" column shows the grade point automatically
5. Click **Remove** to delete a student record

### For Admin

#### Log In
1. Open `index.html`
2. Click **Admin** tab
3. Default credentials:
   - **Username**: `admin@gist.local`
   - **Password**: `Admin123!`

---

## Database Features

### Automatic Grade Conversion
- 98+ = 1.00
- 95-97 = 1.25
- 92-94 = 1.50
- 89-91 = 1.75
- 86-88 = 2.00
- 83-85 = 2.25
- 80-82 = 2.50
- 77-79 = 2.75
- 75-76 = 3.00
- Below 75 = 5.00

### Pass/Fail Determination
- **Pass**: Grade >= 75
- **Fail**: Grade < 75

### Data Persistence
- All data is stored in your browser's IndexedDB
- Data persists across:
  - Browser page refreshes
  - Browser restarts
  - Multiple sessions
- Data is **local to your device** (not sent to any server by default)

---

## Troubleshooting

### "Database not ready" error
- The database takes a moment to initialize
- The system has a 5-second fallback
- Try refreshing the page if you see this

### Grades not showing up
- Make sure you're logged in with the correct Student ID
- The database loads grades for the logged-in student only
- Check browser console (F12) for any error messages

### Can't log in
- Verify Student ID or Teacher ID format
- Check your password spelling (case-sensitive)
- If you haven't signed up yet, use the Sign Up option

### Data seems to have disappeared
- IndexedDB data is stored per browser/device
- If you use a different browser, data won't transfer
- Check if you're using Private/Incognito mode (data may not persist)
- Use the browser's Developer Tools (F12) → Application → IndexedDB to inspect

---

## Technical Details

### Files Involved
- `db-manager.js` - Database manager (IndexedDB API wrapper)
- `portal.js` - Authentication system
- `student.js` - Student grades display
- `teacher.js` - Teacher grades management
- `db-manager.js` - Loaded in all HTML files for database access

### Key Functions

#### Database Manager (`db-manager.js`)
```javascript
// Student operations
await db.addStudent(studentData)
await db.getStudent(studentId)
await db.getAllStudents()
await db.updateStudent(id, updates)
await db.deleteStudent(id)

// Teacher operations
await db.addTeacher(teacherData)
await db.getTeacher(teacherId)
await db.validateTeacherLogin(teacherId, password)

// Grade operations
await db.addGrade(gradeData)
await db.getStudentGrades(studentId)
await db.getTeacherGrades(teacherId)
await db.updateGrade(gradeId, updates)

// Authentication
await db.validateStudentLogin(studentId, password)
await db.studentExists(studentId)
```

### Database Initialization
The database initializes automatically when the page loads:
```javascript
// In HTML files
<script src="db-manager.js"></script>
// This creates global 'db' instance and initializes IndexedDB
```

---

## Security Notes

- Passwords are stored in IndexedDB (local storage)
- This is suitable for local/educational use
- For production, use proper server-side authentication
- Data is not encrypted in transit (stored locally on device)

---

## Migration from Old System

If you had existing data in localStorage:
1. The old localStorage-based system still works as fallback
2. New data will be stored in IndexedDB
3. To migrate old data, you may manually copy from localStorage via browser console
4. Future versions will auto-migrate

---

## Support & Debugging

### Enable Debug Logging
- Open browser console (F12)
- All database operations log to console
- Look for messages like "Grade added for student..." 

### Inspect Database
1. Open Developer Tools (F12)
2. Go to **Application** tab
3. Click **IndexedDB** → **GistPortal**
4. Browse student, teacher, and grade records

---

## Future Enhancements

Potential improvements:
- Server-side database for multi-device sync
- Encrypted password storage
- Grade history/audit trail
- Batch grade imports
- Grade notifications

---

**Setup Complete!** Your system is ready to use with full database persistence. 🎉
