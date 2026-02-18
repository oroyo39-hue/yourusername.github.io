# Automatic Folder Saving Setup

Your GIST Portal system now automatically saves all signup and grade data to the `db/` folder on your computer.

---

## 📁 How Data is Saved

### Folder Structure
```
db/
├── students/
│   ├── TVET-C0001-2023.json
│   ├── TVET-C0002-2023.json
│   └── [newly registered students]
├── teachers/
│   ├── T001.json
│   ├── T002.json
│   └── [newly registered teachers]
└── grades/
    ├── TVET-C0001-2023-T001-[timestamp].json
    ├── [grade records]
```

### What Gets Saved Automatically

1. **When Student Signs Up**:
   - A new file is created: `db/students/[STUDENT-ID].json`
   - Contains: ID, name, email, password, grade, status

2. **When Teacher Signs Up**:
   - A new file is created: `db/teachers/[TEACHER-ID].json`
   - Contains: ID, name, email, subject, password, status

3. **When Grades are Entered/Updated**:
   - A new file is created: `db/grades/[STUDENT-ID]-[TEACHER-ID]-[timestamp].json`
   - Contains: Student ID, Teacher ID, score, grade point, timestamp

---

## 🚀 Setup Instructions

### Option 1: Without Server (IndexedDB Only)
- ✅ Works immediately
- ❌ Data saves to browser only (not to folder)
- Use this for testing

### Option 2: With Server (Auto-Save to Folder) ⭐ RECOMMENDED
This option automatically saves all data to the `db/` folder.

#### Step 1: Install Dependencies
Open PowerShell in your web folder and run:
```powershell
npm install
```

This installs required packages (only needs to be done once).

#### Step 2: Start the Server
In the same PowerShell window, run:
```powershell
npm start
```

You should see:
```
🚀 GIST Portal Server running at http://localhost:3000
📁 Student data: [path]\db\students
📁 Teacher data: [path]\db\teachers
📁 Grades data: [path]\db\grades
```

#### Step 3: Open Your App
1. Open browser and go to: `http://localhost:3000`
2. Sign up or log in
3. **Data will automatically save to the `db/` folder!** 🎉

#### Stopping the Server
Press `Ctrl+C` in PowerShell to stop the server.

---

## ✅ Verify It's Working

### Check Saved Files
1. Open File Explorer
2. Navigate to: `c:\Users\Martin\Documents\web\db\`
3. Look for newly created files in `students/`, `teachers/`, or `grades/` folders

### Check Console Logs
While signed in, open Developer Tools (F12) and check the Console tab. You should see messages like:
- ✅ `Student saved to folder: [Name]`
- ✅ `Teacher saved to folder: [Name]`
- ✅ `Grade saved to folder: [Student ID]`

### If Server Not Running
If you don't start the server, you'll see in console:
- `Note: Server not running. Data saved to IndexedDB only.`

Data still saves to IndexedDB, but not to the folder.

---

## 📝 Example Saved Files

### Student File Example
File: `db/students/TVET-C0001-2023.json`
```json
{
  "id": "TVET-C0001-2023",
  "name": "AUSTRIA, MARTIN JOE MARABE",
  "email": "martin@school.edu",
  "password": "student123",
  "phone": "",
  "grade": 11,
  "enrollmentDate": "2026-02-11T10:30:00.000Z",
  "status": "active",
  "address": "",
  "parentContact": ""
}
```

### Teacher File Example
File: `db/teachers/T001.json`
```json
{
  "id": "T001",
  "name": "CALDOZA, RYAN POTOT",
  "email": "ryan@school.edu",
  "subject": "General Physics 2",
  "password": "teacher123",
  "phone": "",
  "department": "",
  "hireDate": "2026-02-11T10:30:00.000Z",
  "status": "active",
  "officeLocation": ""
}
```

### Grade File Example
File: `db/grades/TVET-C0001-2023-T001-1707594000000.json`
```json
{
  "studentId": "TVET-C0001-2023",
  "teacherId": "T001",
  "subject": "General Physics 2",
  "score": 95,
  "gradePoint": 1.25,
  "semester": "A",
  "period": "2026-02-11T10:30:00.000Z",
  "timestamp": "2026-02-11T10:30:00.000Z"
}
```

---

## 🔧 Troubleshooting

### Server Won't Start
```
Error: Cannot find module 'express'
```
**Solution**: Run `npm install` first

### Port 3000 Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Solution**: 
- Close other apps using port 3000, OR
- Modify server.js and change `PORT = 3000` to `PORT = 3001`

### Files Not Saving to Folder
1. Make sure server is running (see console for 🚀 message)
2. Check console (F12) for error messages
3. Verify `db/` folder exists
4. Sign up/login and watch console for save confirmation

### "Student account already exists" Error
- You can't sign up with the same ID twice
- Either use a different ID, or
- Delete the file from `db/students/` and try again

---

## 📋 Quick Checklist

- [ ] Ran `npm install`
- [ ] Started server with `npm start`
- [ ] Browser shows "🚀 Server running at http://localhost:3000"
- [ ] Opened `http://localhost:3000` in browser
- [ ] Signed up with new account
- [ ] Console shows "✅ Student saved to folder"
- [ ] Checked `db/students/` and new file exists ✓

---

## 💡 How It Works

1. **You sign up** → Data goes to IndexedDB (instant)
2. **Server saves to folder** → Also creates .json file in `db/`
3. **On next login** → System loads pre-existing accounts from `db/` folder
4. **Grades entered** → Saved to both IndexedDB and `db/grades/` folder

Both storage methods work together:
- **IndexedDB**: Fast, used for running the app
- **Folder (.json)**: Permanent storage, manual access, backup

---

## 🎉 You're All Set!

Your data is now being saved in two places:
1. **IndexedDB** (browser database) - for app performance
2. **`db/` folder (.json files)** - for permanent storage & backup

No need to export manually anymore. Everything is automatic! 🚀
