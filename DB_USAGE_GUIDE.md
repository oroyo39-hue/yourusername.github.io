# How to Use the Database Manager

## Quick Start (3 steps)

### Step 1: Add Database Script to Your HTML Files

Add this line to **ALL your HTML files** (index.html, student-js.html, teacher-js.html, etc.) **BEFORE** other script tags:

```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Portal</title>
</head>
<body>
  <!-- Your content here -->

  <!-- Database Manager (add this first) -->
  <script src="db-manager.js"></script>
  
  <!-- Sample Data (optional - only needed once) -->
  <script src="sample-data.js"></script>
  
  <!-- Your existing portal script -->
  <script src="portal.js"></script>  <!-- or student.js, teacher.js, etc -->
</body>
</html>
```

### Step 2: Load Sample Data (One Time Only)

Open browser Developer Tools (F12) → Console tab → Run:

```javascript
await populateSampleData()
```

You should see:
```
Starting to populate sample data...
✅ Added student: AUSTRIA, MARTIN JOE MARABE
✅ Added student: SMITH, JOHN DOE
... (more students and teachers)
✅ Sample data population complete!
```

### Step 3: Verify Data Loaded

Still in console, run:

```javascript
await verifySampleData()
```

You should see:
```
=== DATABASE VERIFICATION ===

📚 Students: 5
   - AUSTRIA, MARTIN JOE MARABE (S001)
   - SMITH, JOHN DOE (S002)
   ...

👨‍🏫 Teachers: 5
   - CALDOZA, RYAN POTOT (General Physics 2)
   ...

📊 Grades: 7
```

---

## Use in Your Portal Code

### Get All Students

```javascript
// In portal.js, teacher.js, or admin.js
const allStudents = await db.getAllStudents();
console.log(allStudents);

// Example output:
// [
//   { id: 'S001', name: 'AUSTRIA, MARTIN...', grade: 11, ... },
//   { id: 'S002', name: 'SMITH, JOHN...', grade: 12, ... },
//   ...
// ]
```

### Get All Teachers

```javascript
const allTeachers = await db.getAllTeachers();
console.log(allTeachers);

// Example output:
// [
//   { id: 'T001', name: 'CALDOZA, RYAN...', subject: 'Physics', ... },
//   { id: 'T002', name: 'TABANGCURA, KRISTI...', subject: 'Research', ... },
//   ...
// ]
```

### Get Single Student

```javascript
const student = await db.getStudent('S001');
console.log(student.name);  // AUSTRIA, MARTIN JOE MARABE
```

### Get Student Grades

```javascript
const martinsGrades = await db.getStudentGrades('S001');
console.log(martinsGrades);

// Example output:
// [
//   { studentId: 'S001', subject: 'General Physics 2', score: 92, gradePoint: 1.00 },
//   { studentId: 'S001', subject: 'Research Project', score: 88, gradePoint: 1.50 },
//   ...
// ]
```

### Add New Student

```javascript
await db.addStudent({
  id: 'S006',
  name: 'NEW STUDENT NAME',
  email: 'new@school.edu',
  grade: 11,
  phone: '09123456789'
});
```

### Update Student

```javascript
await db.updateStudent('S001', {
  grade: 12,  // Promoted to grade 12
  status: 'active'
});
```

### Delete Student

```javascript
await db.deleteStudent('S001');
```

### Get Teachers by Subject

```javascript
const physicsTeachers = await db.getTeachersBySubject('General Physics 2');
console.log(physicsTeachers);  // [{ id: 'T001', name: 'CALDOZA, RYAN...', ... }]
```

### Add Grade for Student

```javascript
await db.addGrade({
  studentId: 'S001',
  teacherId: 'T001',
  subject: 'General Physics 2',
  score: 95,
  gradePoint: 1.00,
  semester: 'A'
});
```

### Get Teacher's Students (Grades they gave)

```javascript
const ryanStudents = await db.getTeacherGrades('T001');
console.log(ryanStudents);
// [
//   { studentId: 'S001', ... gradePoint: 1.00, subject: 'General Physics 2' },
//   { studentId: 'S002', ... gradePoint: 2.50, subject: 'General Physics 2' },
//   ...
// ]
```

### Export All Data (Backup)

```javascript
const backup = await db.exportAllData();
console.log(JSON.stringify(backup, null, 2));
// Save this to a file for backup
```

### Import Data (Restore from Backup)

```javascript
// First clear existing data
await db.clearAllData();

// Then import from backup
await db.importData(backupData);
```

---

## Integration Example: Student Portal

Here's how to modify **student.js** to use the database:

```javascript
// In student.js - replace the sample data section with:

async function initializeStudentPortal() {
  const currentStudentId = localStorage.getItem('studentId') || 'S001';
  
  // Get student data from database
  const student = await db.getStudent(currentStudentId);
  const grades = await db.getStudentGrades(currentStudentId);
  
  // Display student name
  console.log(`Student: ${student.name}`);
  
  // Display grades
  grades.forEach(grade => {
    console.log(`${grade.subject}: ${grade.score}% (GP: ${grade.gradePoint})`);
  });
  
  // Populate panels with database grades
  populatePanelsFromDatabase(grades);
}

function populatePanelsFromDatabase(grades) {
  const panelA = document.querySelector('.panel-a');
  
  grades.forEach(grade => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${grade.subject}</td>
      <td>${grade.score}%</td>
      <td>${grade.gradePoint}</td>
    `;
    panelA.querySelector('tbody').appendChild(row);
  });
}
```

---

## Integration Example: Teacher Portal

Here's how to modify **teacher.js** to use the database:

```javascript
// In teacher.js - add this function

async function loadStudentsFromDatabase() {
  const allStudents = await db.getAllStudents();
  
  // Populate search/filter dropdowns
  const studentSelect = document.querySelector('#students-list');
  
  allStudents.forEach(student => {
    const option = document.createElement('option');
    option.value = student.id;
    option.textContent = `${student.name} (${student.id})`;
    studentSelect.appendChild(option);
  });
}

// When teacher loads a student, get their current grades
async function loadStudentGrades(studentId) {
  const grades = await db.getStudentGrades(studentId);
  const student = await db.getStudent(studentId);
  
  console.log(`Grades for ${student.name}:`);
  console.log(grades);
  
  // Display in your table
  displayGradesInTable(grades);
}

// Update grade in database
async function updateStudentGrade(studentId, subject, newScore) {
  const gradePoint = percentToGradePoint(newScore);
  
  // Find and update the grade
  const grades = await db.getStudentGrades(studentId);
  const gradeRecord = grades.find(g => g.subject === subject);
  
  if (gradeRecord) {
    // Update existing grade
    // (Note: IndexedDB doesn't have native update for nested records, 
    // so you may need to track grade IDs separately)
  }
}
```

---

## Common Questions

### Q: Where is the data stored?
**A:** In your browser's IndexedDB (inspect via F12 → Application → IndexedDB → GistPortal)

### Q: How much data can I store?
**A:** Typically 50MB+, varies by browser

### Q: How do I clear all data?
**A:** In console: `await db.clearAllData()`

### Q: How do I backup data?
**A:** In console: 
```javascript
const backup = await db.exportAllData();
console.save(backup, 'portal-backup.json');  // Download JSON file
```

### Q: Will data sync across tabs?
**A:** No, each tab has its own IndexedDB. Use localStorage for shared data between tabs.

### Q: Can I use this with localStorage?
**A:** Yes! Use localStorage for small data (tokens, settings) and IndexedDB for large data (students, grades, teachers).

### Q: How do I migrate from localStorage to IndexedDB?
**A:** 
```javascript
// Get data from localStorage
const oldStudents = JSON.parse(localStorage.getItem('grades_students_A') || '[]');

// Add to IndexedDB
for (const student of oldStudents) {
  await db.addStudent(student);
}
```

---

## File Structure

```
c:\Users\Martin\Desktop\portal\
├── db-manager.js           ← Database manager class
├── sample-data.js          ← Pre-loaded sample students/teachers
├── DB_USAGE_GUIDE.md       ← This file
├── DATABASE_SETUP_GUIDE.md ← Architecture options
├── index.html              ← Updated with <script src="db-manager.js">
├── student-js.html         ← Updated with <script src="db-manager.js">
├── teacher-js.html         ← Updated with <script src="db-manager.js">
├── admin-js.html           ← Updated with <script src="db-manager.js">
├── portal.js               ← Existing auth
├── student.js              ← Can now use db.getStudent(), etc
├── teacher.js              ← Can now use db.getStudentGrades(), etc
├── admin.js                ← Can now use db functions for management
└── calendar.js             ← Can use db if needed
```

---

## Next Steps

1. ✅ Load db-manager.js in your HTML files
2. ✅ Run `await populateSampleData()` once  
3. ✅ Verify with `await verifySampleData()`
4. ✅ Integrate into student.js, teacher.js, admin.js
5. ✅ Replace hardcoded sample data with db queries
6. 🔄 Add functionality to add/edit/delete students and teachers from the UI
7. 🔄 Test cross-portal data sharing

---

## Support Queries

If you need specific help with:
- Querying students by grade: `const gr11 = await db.getStudentsByGrade(11);`
- Querying teachers by subject: `const physics = await db.getTeachersBySubject('Physics');`
- Getting student GPA: Calculate from grades array
- Filtering grades by semester: Filter `grades.filter(g => g.semester === 'A')`
- Adding bulk students: Loop through array and `await db.addStudent()`

All data is persistent across browser sessions - it only clears if you manually delete browser data.
