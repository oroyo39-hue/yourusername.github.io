# How to Integrate Database Folder with Your Portals

## Folder Structure

```
c:\Users\Martin\Desktop\portal\
│
├── data/                          ← NEW: Database folder
│   ├── students.json              ← 5 students
│   ├── teachers.json              ← 5 teachers
│   └── grades.json                ← Student grades
│
├── data-loader.js                 ← NEW: Data loader module
├── student.js                     ← Update to use data.getStudentGrades()
├── teacher.js                     ← Update to use data.getStudentGrades()
├── admin.js                       ← Update to use data.getAllStudents(), etc
├── portal.js                      ← No changes needed
├── calendar.js                    ← No changes needed
│
└── HTML files (with data-loader.js)
    ├── index.html
    ├── student-js.html
    ├── teacher-js.html
    ├── admin-js.html
    └── calendar-js.html
```

---

## Step 1: Update HTML Files

Add `data-loader.js` to your HTML **BEFORE** your portal scripts:

### student-js.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Grades - View Only</title>
</head>
<body>
  <!-- Data Loader (Load First!) -->
  <script src="data-loader.js"></script>
  
  <!-- Database Manager (optional - keep if using IndexedDB) -->
  <script src="db-manager.js"></script>
  
  <!-- Student Portal -->
  <script src="student.js"></script>
</body>
</html>
```

### teacher-js.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Teacher Portal</title>
</head>
<body>
  <!-- Data Loader (Load First!) -->
  <script src="data-loader.js"></script>
  
  <!-- Database Manager (optional) -->
  <script src="db-manager.js"></script>
  
  <!-- Teacher Portal -->
  <script src="teacher.js"></script>
</body>
</html>
```

### admin-js.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Admin Dashboard</title>
</head>
<body>
  <!-- Data Loader (Load First!) -->
  <script src="data-loader.js"></script>
  
  <!-- Database Manager (optional) -->
  <script src="db-manager.js"></script>
  
  <!-- Admin Portal -->
  <script src="admin.js"></script>
</body>
</html>
```

---

## Step 2: Use Data Loader in Your Code

The data loader provides a global `data` object with these methods:

### Get All Students
```javascript
const allStudents = data.getAllStudents();
console.log(allStudents);
```

### Get Single Student
```javascript
const martin = data.getStudent('S001');
console.log(martin.name);  // AUSTRIA, MARTIN JOE MARABE
```

### Get Student's Grades
```javascript
const grades = data.getStudentGrades('S001');
// [{ subject: 'Physics', score: 92, gradePoint: 1.00 }, ...]
```

### Get All Teachers
```javascript
const allTeachers = data.getAllTeachers();
```

### Get Grades By Subject
```javascript
const physicsGrades = data.getGradesBySubject('General Physics 2');
```

### Add New Student (in-memory only)
```javascript
data.addStudent({
  id: 'S006',
  name: 'New Name',
  email: 'new@school.edu',
  grade: 11
});
```

### Update Student
```javascript
data.updateStudent('S001', { grade: 12 });
```

### Get Student Statistics
```javascript
const stats = data.getStudentStats('S001');
// { studentName: 'MARTIN...', average: 88.33, highest: 92, lowest: 85, ... }
```

---

## Step 3: Integration Examples

### Example 1: Update student.js

**Before (using hardcoded data):**
```javascript
const gradeData = [
  { subject: 'Physics', score: 92, gp: 1.00 },
  { subject: 'Chemistry', score: 88, gp: 1.50 }
];
```

**After (using database):**
```javascript
async function loadStudentPortal() {
  await data.loadAllData();  // Load from data/ folder
  
  const studentId = localStorage.getItem('studentId') || 'S001';
  const student = data.getStudent(studentId);
  const gradeData = data.getStudentGrades(studentId);
  
  console.log(`Welcome ${student.name}`);
  console.log(`Grades:`, gradeData);
  
  // Your existing createDOM() function can now use gradeData
  createDOM(gradeData);
}

// Call on page load
loadStudentPortal();
```

### Example 2: Update teacher.js

**Add this function to teacher.js:**
```javascript
async function loadTeacherPortal() {
  await data.loadAllData();
  
  const allStudents = data.getAllStudents();
  
  // Create student dropdown
  const studentSelect = document.getElementById('student-select');
  allStudents.forEach(student => {
    const option = document.createElement('option');
    option.value = student.id;
    option.textContent = student.name;
    studentSelect.appendChild(option);
  });
}

// When teacher selects a student
function onStudentSelected(studentId) {
  const grades = data.getStudentGrades(studentId);
  displayGradesInTable(grades);
}

// When teacher adds/updates a grade
function saveGrade(studentId, subject, score) {
  const gradePoint = percentToGradePoint(score);
  
  data.addGrade({
    studentId: studentId,
    teacherId: 'T001',  // From localStorage
    subject: subject,
    score: score,
    gradePoint: gradePoint,
    semester: 'A'
  });
  
  console.log('Grade saved!');
}
```

### Example 3: Update admin.js

**Add this function to admin.js:**
```javascript
async function loadAdminPortal() {
  await data.loadAllData();
  
  // Get all data
  const students = data.getAllStudents();
  const teachers = data.getAllTeachers();
  const summary = data.getSummary();
  
  console.log('Admin Dashboard:');
  console.log(`Total Students: ${summary.totalStudents}`);
  console.log(`Total Teachers: ${summary.totalTeachers}`);
  console.log(`Total Grades: ${summary.totalGrades}`);
  
  // Populate student list
  populateStudentList(students);
  populateTeacherList(teachers);
}

function populateStudentList(students) {
  const list = document.getElementById('students-list');
  students.forEach(student => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.email}</td>
      <td>${student.grade}</td>
      <td>
        <button onclick="editStudent('${student.id}')">Edit</button>
        <button onclick="deleteStudent('${student.id}')">Delete</button>
      </td>
    `;
    list.appendChild(row);
  });
}

function editStudent(studentId) {
  const student = data.getStudent(studentId);
  // Show edit form with student data
  console.log('Editing:', student);
}

function deleteStudent(studentId) {
  if (confirm('Delete this student?')) {
    data.deleteStudent(studentId);
    location.reload();  // Refresh to show updated list
  }
}

// When admin changes student grade
function updateStudentGrade(studentId, gradeId, newScore) {
  const gradePoint = percentToGradePoint(newScore);
  
  data.updateGrade(gradeId, {
    score: newScore,
    gradePoint: gradePoint
  });
  
  console.log('Grade updated!');
}
```

---

## Data Loader API Reference

### Student Methods
```javascript
data.getAllStudents()              // Returns array of all students
data.getStudent(studentId)         // Get one student by ID
data.getStudentsByGrade(grade)    // Get all students in grade 11, 12, etc
data.addStudent(studentObj)        // Add new student
data.updateStudent(id, updates)    // Update student fields
data.deleteStudent(studentId)      // Remove student
```

### Teacher Methods
```javascript
data.getAllTeachers()              // Returns array of all teachers
data.getTeacher(teacherId)         // Get one teacher by ID
data.getTeachersBySubject(subject) // Get all teachers teaching Physics, etc
data.addTeacher(teacherObj)        // Add new teacher
data.updateTeacher(id, updates)    // Update teacher fields
data.deleteTeacher(teacherId)      // Remove teacher
```

### Grade Methods
```javascript
data.getAllGrades()                // Returns array of all grades
data.getStudentGrades(studentId)   // All grades for Martin (S001)
data.getTeacherStudents(teacherId) // All students taught by Ryan (T001)
data.getGradesBySubject(subject)   // All Physics grades
data.getGradesBySemester(semester) // All semester A grades
data.addGrade(gradeObj)            // Add new grade
data.updateGrade(gradeId, updates) // Update grade
data.deleteGrade(gradeId)          // Remove grade
```

### Utility Methods
```javascript
data.calculateStudentAverage(studentId)    // Get average score for student
data.calculateSubjectAverage(subject)      // Get average score for subject
data.getStudentStats(studentId)            // Get full student statistics
data.getSummary()                          // Get database summary
data.exportData()                          // Export as JSON (for backup)
```

---

## Important Notes

### Data Persistence
- **In-Memory Only**: When you add/update/delete data, it's stored in memory (current session only)
- **Not Saved to Files**: Changes don't automatically save back to JSON files
- **Refresh Reloads**: When you refresh the page, data reloads from JSON files

### To Make Data Persistent

You have 2 options:

**Option A: Use localStorage** (in addition to JSON files)
```javascript
// Save to localStorage
localStorage.setItem('grades', JSON.stringify(data.getAllGrades()));

// Load from localStorage (if exists)
const savedGrades = JSON.parse(localStorage.getItem('grades') || '[]');
if (savedGrades.length > 0) {
  data.grades = savedGrades;
}
```

**Option B: Use Node.js Server** (recommended for production)
```javascript
// POST request to save grades
fetch('/api/grades', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data.getAllGrades())
});
```

---

## Quick Copy-Paste Integration

Add this to your student.js, teacher.js, or admin.js:

```javascript
// Initialize portal with database
async function initPortal() {
  // Wait for data to load
  await new Promise(resolve => {
    const checkData = setInterval(() => {
      if (data.isLoaded) {
        clearInterval(checkData);
        resolve();
      }
    }, 100);
  });
  
  console.log('✅ Data loaded, initializing portal...');
  
  // Now use data.getStudents(), data.getGrades(), etc
  const allStudents = data.getAllStudents();
  console.log(`Found ${allStudents.length} students`);
}

// Call on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPortal);
} else {
  initPortal();
}
```

---

## Troubleshooting

### Problem: "data is not defined"
**Solution:** Make sure `data-loader.js` is loaded BEFORE your portal script in HTML

```html
<!-- Correct order: -->
<script src="data-loader.js"></script>     <!-- FIRST -->
<script src="student.js"></script>         <!-- SECOND -->
```

### Problem: data.getStudentGrades() returns empty
**Solution:** Make sure data has loaded first. Wait for `data.isLoaded === true`

```javascript
// Instead of:
const grades = data.getStudentGrades('S001');

// Use:
await new Promise(resolve => {
  const interval = setInterval(() => {
    if (data.isLoaded) {
      clearInterval(interval);
      resolve();
    }
  }, 100);
});
const grades = data.getStudentGrades('S001');
```

### Problem: Changes don't persist after page refresh
**Solution:** This is expected - JSON files are read-only from browser. To make changes permanent:
1. Use localStorage to save changes
2. Set up a Node.js backend to save to files

---

## Next Steps

1. ✅ Add `data-loader.js` to your HTML files (before portal scripts)
2. ✅ Test by opening portal in browser → F12 console → type `data.getAllStudents()`
3. ✅ Replace hardcoded sample data in your JS with `data.getStudents()`, `data.getGrades()`, etc
4. ⏳ Add localStorage persistence if you want changes to survive refresh
5. ⏳ Add Node.js backend if you want changes saved to files permanently

All files are in: `c:\Users\Martin\Desktop\portal\`
