# How to Add Database to student.js, teacher.js, admin.js

This guide shows EXACTLY where and how to add database loading to your existing portal code.

---

## For student.js (View-Only Grades)

### Find This Section (around line 100-200)
Look for where you have hardcoded grade data:

```javascript
// OLD CODE - with hardcoded sample data
const gradeData = [
  { subject: 'Physics', score: 92, gp: 1.00 },
  { subject: 'Chemistry', score: 88, gp: 1.50 }
];
```

### Replace It With This:

```javascript
// NEW CODE - loads from data/ folder
async function getStudentGrades() {
  // Wait for data to load (auto-loads from data/grades.json)
  await new Promise(resolve => {
    const checkLodaded = setInterval(() => {
      if (data.isLoaded) {
        clearInterval(checkLoaded);
        resolve();
      }
    }, 50);
  });
  
  // Get current student ID from login
  const studentId = localStorage.getItem('studentId') || 'S001';
  
  // Get grades from database
  const grades = data.getStudentGrades(studentId);
  
  console.log(`Found ${grades.length} grades for student ${studentId}`);
  return grades;
}

// Call this in your createDOM or initialization
async function initializeStudentPortal() {
  const gradeData = await getStudentGrades();
  
  // Now use gradeData like before - it comes from database!
  createDOM(gradeData);  // Your existing function
}

// On page load
window.addEventListener('DOMContentLoaded', initializeStudentPortal);
```

### Or (Simpler Version) If Your Code is Synchronous:

Add this at the VERY TOP of your `createDOM()` function:

```javascript
function createDOM() {
  // Get current student grades from database
  const studentId = localStorage.getItem('studentId') || 'S001';
  const gradeData = data.getStudentGrades(studentId);
  
  console.log('Using grades from database:', gradeData);
  
  // Rest of your existing createDOM code...
  const container = document.getElementById('container');
  // ... continue as normal ...
}
```

---

## For teacher.js (Editable Grades)

### Find the Student List Section
Look for where students are displayed:

```javascript
// OLD - hardcoded student list
const students = [
  { id: 'S001', name: 'MARTIN', grades: [...] },
  { id: 'S002', name: 'JOHN', grades: [...] }
];
```

### Replace With This:

```javascript
// NEW - loads from database
function getTeacherControlPanel() {
  // Get all students from database
  const students = data.getAllStudents();
  
  console.log(`Loaded ${students.length} students`);
  return students;
}

// In your student-select dropdown or list:
function populateStudentList() {
  const students = getTeacherControlPanel();
  const selectBox = document.getElementById('student-select');
  
  students.forEach(student => {
    const option = document.createElement('option');
    option.value = student.id;
    option.textContent = `${student.name} (Grade ${student.grade})`;
    selectBox.appendChild(option);
  });
}

// When teacher selects a student, show their grades:
selectBox.addEventListener('change', (e) => {
  const studentId = e.target.value;
  const grades = data.getStudentGrades(studentId);
  displayGradesForEdit(grades);  // Your existing function
});

// When teacher saves a new grade:
function saveTeacherGrade(studentId, subject, score) {
  const gradePoint = percentToGradePoint(score);  // Your existing function
  
  // Add to database
  data.addGrade({
    studentId: studentId,
    teacherId: localStorage.getItem('teacherId') || 'T001',
    subject: subject,
    score: score,
    gradePoint: gradePoint,
    semester: 'A'
  });
  
  console.log('Grade saved!');
  
  // Also save to localStorage for persistence
  localStorage.setItem('teacher_grades', JSON.stringify(data.getAllGrades()));
}
```

### Add This to Show Class Statistics:

```javascript
function showClassStats() {
  const average = data.calculateSubjectAverage('General Physics 2');
  const total = data.getAllGrades().length;
  
  document.getElementById('class-avg').textContent = `Class Avg: ${average}%`;
  document.getElementById('grade-count').textContent = `Total Grades: ${total}`;
}
```

---

## For admin.js (Dashboard)

### Find the Admin Panel Section
Look for where dashboard data is shown:

```javascript
// OLD - static data
const dashboardStats = {
  students: 100,
  teachers: 5,
  grades: 350
};
```

### Replace With This:

```javascript
// NEW - live data from database
function getAdminDashboard() {
  // Get summary from database
  const summary = data.getSummary();
  
  return {
    totalStudents: summary.totalStudents,
    totalTeachers: summary.totalTeachers,
    totalGrades: summary.totalGrades,
    subjects: summary.subjects.length,
    departments: summary.departments.length
  };
}

// Display on dashboard
function displayAdminDashboard() {
  const stats = getAdminDashboard();
  
  document.getElementById('total-students').textContent = stats.totalStudents;
  document.getElementById('total-teachers').textContent = stats.totalTeachers;
  document.getElementById('total-grades').textContent = stats.totalGrades;
  
  console.log('✅ Dashboard updated with live data');
}
```

### For Admin Student Management:

```javascript
// List all students in a table
function displayAllStudents() {
  const students = data.getAllStudents();
  const table = document.querySelector('table tbody');
  
  students.forEach(student => {
    const avg = data.calculateStudentAverage(student.id);  // Calculate average
    const stats = data.getStudentStats(student.id);        // Get all stats
    
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.grade}</td>
      <td>${student.email}</td>
      <td>${stats.totalGrades} grades</td>
      <td>${avg}%</td>
      <td>
        <button onclick="editStudent('${student.id}')">Edit</button>
        <button onclick="deleteStudent('${student.id}')">Delete</button>
      </td>
    `;
    table.appendChild(row);
  });
}

// Edit button
function editStudent(studentId) {
  const student = data.getStudent(studentId);
  
  // Show form with existing data
  document.getElementById('student-name').value = student.name;
  document.getElementById('student-grade').value = student.grade;
  document.getElementById('student-email').value = student.email;
  
  // Save button
  document.getElementById('save-btn').onclick = () => {
    data.updateStudent(studentId, {
      name: document.getElementById('student-name').value,
      grade: parseInt(document.getElementById('student-grade').value),
      email: document.getElementById('student-email').value
    });
    
    console.log('Student updated!');
    location.reload();  // Refresh to show updated data
  };
}

// Delete button
function deleteStudent(studentId) {
  if (confirm('Are you sure you want to delete this student?')) {
    data.deleteStudent(studentId);
    console.log('Student deleted!');
    location.reload();  // Refresh
  }
}

// List all teachers
function displayAllTeachers() {
  const teachers = data.getAllTeachers();
  const list = document.getElementById('teachers-list');
  
  teachers.forEach(teacher => {
    const studentCount = data.getTeacherStudents(teacher.id).length;
    
    const item = document.createElement('div');
    item.innerHTML = `
      <strong>${teacher.name}</strong> - ${teacher.subject}
      <p>Students: ${studentCount}</p>
      <button onclick="editTeacher('${teacher.id}')">Edit</button>
    `;
    list.appendChild(item);
  });
}
```

### Track Changes (for persistence):

```javascript
// After making any changes, save to localStorage
function saveChanges() {
  localStorage.setItem('admin_students', JSON.stringify(data.students));
  localStorage.setItem('admin_teachers', JSON.stringify(data.teachers));
  localStorage.setItem('admin_grades', JSON.stringify(data.grades));
  
  console.log('✅ Changes saved to localStorage');
}

// On next page load, restore from localStorage
function restoreFromLocalStorage() {
  const saved_students = localStorage.getItem('admin_students');
  const saved_teachers = localStorage.getItem('admin_teachers');
  const saved_grades = localStorage.getItem('admin_grades');
  
  if (saved_students) data.students = JSON.parse(saved_students);
  if (saved_teachers) data.teachers = JSON.parse(saved_teachers);
  if (saved_grades) data.grades = JSON.parse(saved_grades);
  
  console.log('✅ Data restored from localStorage');
}

// Call this on page load
window.addEventListener('DOMContentLoaded', restoreFromLocalStorage);
```

---

## Complete Example: Minimal Modification

If you want to **keep your existing code** and just load data from database:

### In any portal (student.js, teacher.js, admin.js):

```javascript
// At the START of your file (top of createDOM or init function):

// OPTION A: If you have async initialization
async function initMyPortal() {
  // Wait for data to load
  const waitForData = setInterval(() => {
    if (data.isLoaded) {
      clearInterval(waitForData);
      
      // Now get your data from database instead of hardcoded
      const myStudents = data.getAllStudents();
      const myGrades = data.getAllGrades();
      
      // Pass to your existing functions
      createDOM(myStudents, myGrades);
    }
  }, 50);
}

// OPTION B: If you want synchronous (simpler)
// Just replace hardcoded data like this:

// OLD:
// const students = [ ... hardcoded ... ];

// NEW:
const students = data.getAllStudents();

// Then use 'students' in rest of your code as before!
```

---

## Testing: View Your Data

After making changes, test in the console:

```javascript
// Students
data.getAllStudents()        // Should show 5 students
data.getStudent('S001')      // Should show Martin Austria

// Teachers
data.getAllTeachers()        // Should show 5 teachers
data.getTeacher('T001')      // Should show Ryan Caldoza

// Grades
data.getAllGrades()          // Should show 7 grades
data.getStudentGrades('S001') // Should show Martin's 3 grades

// Stats
data.calculateStudentAverage('S001')  // Should be ~88.33
data.getSummary()                     // Should show 5, 5, 7
```

---

## Common Issues & Fixes

### Issue: "data is undefined"
**Fix:** Make sure `data-loader.js` is loaded BEFORE your portal script
```html
<!-- Correct order: -->
<script src="data-loader.js"></script>     <!-- FIRST -->
<script src="student.js"></script>         <!-- SECOND -->
```

### Issue: getStudentGrades() returns empty array
**Fix:** Make sure data has loaded. Wait for `data.isLoaded === true`
```javascript
if (!data.isLoaded) {
  console.log('Waiting for data...');
  return [];  // Data not ready yet
}
const grades = data.getStudentGrades('S001');
```

### Issue: Changes disappear on refresh
**Fix:** Add localStorage save (see code above)
```javascript
// After changing data:
localStorage.setItem('grades', JSON.stringify(data.grades));

// On load:
const saved = localStorage.getItem('grades');
if (saved) data.grades = JSON.parse(saved);
```

---

## Summary

| Portal | What to Change | How |
|--------|---|---|
| **student.js** | Hardcoded grades | `data.getStudentGrades(studentId)` |
| **teacher.js** | Hardcoded students | `data.getAllStudents()` |
| **admin.js** | Hardcoded stats | `data.getSummary()` |

All three follow same pattern: **Replace hardcoded arrays with data.* calls**

---

## Need More Help?

See full documentation:
- `DATABASE_FOLDER_INTEGRATION.md` - Detailed examples
- `DATABASE_FOLDER_QUICK_START.md` - API reference
- `DATABASE_FOLDER_SUMMARY.md` - Overview of what was created

All files in: `c:\Users\Martin\Desktop\portal\`
