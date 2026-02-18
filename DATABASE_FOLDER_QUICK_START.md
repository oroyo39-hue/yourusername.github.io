# Database Folder Setup - Quick Start Guide

## What Was Created

Your portal now has a **local database folder** structure with JSON files:

```
c:\Users\Martin\Desktop\portal\
├── data/                      ← Database folder
│   ├── students.json          ← 5 students (Martin, John, Maria, Robert, Sarah)
│   ├── teachers.json          ← 5 teachers (Ryan, Kristi, Carlos, Diana, Antonio)
│   └── grades.json            ← 7 grade records
│
└── data-loader.js             ← Loads data from folder (NEW)
```

## 3-Step Setup

### Step 1: Files Already Created ✅
- `data/students.json` - 5 student records
- `data/teachers.json` - 5 teacher records  
- `data/grades.json` - 7 grade records
- `data-loader.js` - Data loader module
- All HTML files updated with `<script src="data-loader.js"></script>`

### Step 2: Test It Works
Open any HTML file in browser (e.g., `index.html` or `student-js.html`)

Press F12 → Console → Type:
```javascript
data.getAllStudents()
```

Should return:
```javascript
[
  { id: 'S001', name: 'AUSTRIA, MARTIN...', grade: 11, ... },
  { id: 'S002', name: 'SMITH, JOHN...', grade: 12, ... },
  ...
]
```

### Step 3: Use in Your Code
In **student.js**, **teacher.js**, or **admin.js**:

```javascript
// Get all students
const students = data.getAllStudents();

// Get student grades
const grades = data.getStudentGrades('S001');

// Add new student
data.addStudent({ name: 'New Name', email: '...', grade: 11 });
```

---

## Common Code Snippets

### For student.js - Display Student Grades

Replace your hardcoded `gradeData` with:

```javascript
// At start of student.js:
async function loadStudentData() {
  const studentId = localStorage.getItem('studentId') || 'S001';
  return data.getStudentGrades(studentId);
}

// In your createDOM or initialization:
const gradeData = loadStudentData();  // Now loads from data/grades.json
```

### For teacher.js - Populate Student List

Add this function:

```javascript
function loadStudentDropdown() {
  const students = data.getAllStudents();
  const select = document.getElementById('student-select');
  
  students.forEach(student => {
    const option = document.createElement('option');
    option.value = student.id;
    option.textContent = student.name;
    select.appendChild(option);
  });
}
```

### For admin.js - List All Students

Add this function:

```javascript
function displayAllStudents() {
  const students = data.getAllStudents();
  const table = document.getElementById('students-table');
  
  students.forEach(student => {
    const avg = data.calculateStudentAverage(student.id);
    const row = `
      <tr>
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.grade}</td>
        <td>${avg}</td>
      </tr>
    `;
    table.innerHTML += row;
  });
}
```

---

## Data API Summary

### Students
```javascript
data.getAllStudents()              // Get all 5 students
data.getStudent('S001')            // Get Martin Austria
data.getStudentsByGrade(11)        // Get all grade 11 students
data.addStudent({...})             // Add new student
data.updateStudent(id, {...})      // Modify student
data.deleteStudent(id)             // Remove student
```

### Teachers
```javascript
data.getAllTeachers()              // Get all 5 teachers
data.getTeacher('T001')            // Get Ryan Caldoza
data.getTeachersBySubject('Physics') // Get physics teachers
data.addTeacher({...})             // Add new teacher
data.updateTeacher(id, {...})      // Modify teacher
data.deleteTeacher(id)             // Remove teacher
```

### Grades
```javascript
data.getAllGrades()                // Get all 7 grades
data.getStudentGrades('S001')      // Get Martin's grades (3 records)
data.getTeacherStudents('T001')    // Get Ryan's students (2 records)
data.getGradesBySubject('Physics') // Get all physics grades
data.addGrade({...})               // Add new grade
data.updateGrade(id, {...})        // Modify grade
data.deleteGrade(id)               // Remove grade
```

### Statistics
```javascript
data.calculateStudentAverage('S001')    // Martin's average
data.calculateSubjectAverage('Physics') // Class average for Physics
data.getStudentStats('S001')            // Full stats (avg, high, low, etc)
data.getSummary()                       // Database summary (5 students, etc)
```

---

## Data Structure

### Student Object
```json
{
  "id": "S001",
  "name": "AUSTRIA, MARTIN JOE MARABE",
  "email": "martin@school.edu",
  "phone": "09123456789",
  "grade": 11,
  "enrollmentDate": "2023-06-15",
  "status": "active",
  "address": "123 Main Street, City"
}
```

### Teacher Object
```json
{
  "id": "T001",
  "name": "CALDOZA, RYAN POTOT",
  "email": "ryan@school.edu",
  "subject": "General Physics 2",
  "department": "Science",
  "phone": "09312345678",
  "hireDate": "2020-08-01",
  "status": "active",
  "officeLocation": "Science Building, Room 101"
}
```

### Grade Object
```json
{
  "id": "G001",
  "studentId": "S001",
  "teacherId": "T001",
  "subject": "General Physics 2",
  "score": 92,
  "percentile": "92%",
  "gradePoint": 1.00,
  "remark": "Excellent",
  "semester": "A",
  "period": "2024-01-01"
}
```

---

## Important: Data Persistence

**Current Behavior:**
- ✅ Load data from JSON files on page load
- ✅ Can add/update/delete in memory (current session)
- ❌ Changes NOT saved back to JSON files
- ❌ Refresh page = data reloads from files (changes lost)

**To Keep Changes (2 Options):**

**Option 1: Save to localStorage**
```javascript
// After making changes, save to localStorage:
localStorage.setItem('students', JSON.stringify(data.students));
localStorage.setItem('grades', JSON.stringify(data.grades));

// On next load, restore from localStorage:
const saved = localStorage.getItem('students');
if (saved) data.students = JSON.parse(saved);
```

**Option 2: Send to Node.js Server** (Recommended)
```javascript
// Save to server
fetch('/api/save', {
  method: 'POST',
  body: JSON.stringify({ 
    students: data.students,
    grades: data.grades 
  })
});
```

---

## Folder Contents

Your `data/` folder now contains:

| File | Size | Contains |
|------|------|----------|
| students.json | ~2 KB | 5 students with contact info |
| teachers.json | ~2 KB | 5 teachers with subjects |
| grades.json | ~2 KB | 7 grade records |

All are **plain JSON files** - you can edit them directly in VS Code if needed.

---

## Troubleshooting

**Q: Getting "data is not defined" error?**  
A: Make sure `data-loader.js` loads before your portal script in HTML

**Q: Data not updating?**  
A: Changes stay in memory only. Refresh page reloads from JSON files.

**Q: Want to modify student/teacher/grade data?**  
A: Edit the JSON files directly in VS Code, then refresh browser

**Q: Add more students?**  
A: Open `data/students.json`, add more JSON objects following same format, save, refresh browser

---

## Next Steps

1. ✅ Database folder created  
2. ✅ data-loader.js created
3. ✅ HTML files updated
4. ⏳ **Now:** Test it - open portal, press F12, type `data.getAllStudents()`
5. ⏳ **Next:** Update student.js, teacher.js, admin.js to use data
6. ⏳ **Optional:** Add localStorage to persist changes
7. ⏳ **Optional:** Add Node.js backend to save to files

All files are in: `c:\Users\Martin\Desktop\portal\`

---

## Files Reference

```
📁 data/
  📄 students.json
  📄 teachers.json
  📄 grades.json

📄 data-loader.js                    ← Main data loader module
📄 DATABASE_FOLDER_INTEGRATION.md    ← Detailed integration guide
📄 DATABASE_FOLDER_QUICK_START.md    ← This file

📄 index.html                        (updated)
📄 student-js.html                   (updated)
📄 teacher-js.html                   (updated)
📄 admin-js.html                     (updated)
📄 calendar-js.html                  (updated)
📄 combined-js.html                  (updated)
```

**Ready to use! Open your portal and check the console.**
