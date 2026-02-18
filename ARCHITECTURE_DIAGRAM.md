# Database Architecture Diagram

## How Everything Connects

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          YOUR PORTAL SYSTEM                              │
└─────────────────────────────────────────────────────────────────────────┘

                              BROWSER
┌──────────── ─────────────────────────────────────────────────────────┐
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │           HTML Files (User Interface)                       │    │
│  │                                                             │    │
│  │  ┌─────────────────────────────────────────────────────┐  │    │
│  │  │ index.html → portal.js (Login)                      │  │    │
│  │  │ student-js.html → student.js (View Grades)          │  │    │
│  │  │ teacher-js.html → teacher.js (Edit Grades)          │  │    │
│  │  │ admin-js.html → admin.js (Dashboard)                │  │    │
│  │  │ calendar-js.html → calendar.js (Calendar)           │  │    │
│  │  │ combined-js.html → combined.js (Grades+Calendar)    │  │    │
│  │  └─────────────────────────────────────────────────────┘  │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                                ↓                                      │
│                    All load data-loader.js FIRST                      │
│                                ↓                                      │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │           data-loader.js (Data Manager)                     │    │
│  │                                                             │    │
│  │  • Loads JSON files from data/ folder                       │    │
│  │  • Provides global 'data' object                            │    │
│  │  • Methods: getStudents(), getTeachers(), getGrades()      │    │
│  │  • Can add/update/delete data in memory                    │    │
│  │                                                             │    │
│  │  data.getAllStudents()    → returns S001-S005             │    │
│  │  data.getAllTeachers()    → returns T001-T005             │    │
│  │  data.getAllGrades()      → returns G001-G007             │    │
│  │  data.getStudentGrades(id) → returns grades for student   │    │
│  │                                                             │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                                ↓                                      │
│                         Portal Scripts                                │
│         ┌────────────────┬──────────────┬──────────┐                 │
│         ↓                ↓              ↓          ↓                 │
│   student.js       teacher.js      admin.js   calendar.js            │
│                                                                       │
│   Uses:                                                               │
│   data.getStudent   data.getAllSt  data.getSu  (no changes)          │
│   Grades(id)        udents()        mmary()                          │
│                     data.addGrade() data.update                      │
│                                      Student()                      │
│                                                                       │
└──────────────────────────────────────────────────────────────────────┘


                              HARD DRIVE
┌──────────────────────────────────────────────────────────────────────┐
│                                                                       │
│  c:\Users\Martin\Desktop\portal\data\                                │
│  │                                                                   │
│  ├── students.json                                                  │
│  │   [                                                              │
│  │     { id: "S001", name: "MARTIN...", grade: 11, ... },          │
│  │     { id: "S002", name: "JOHN...", grade: 12, ... },            │
│  │     ... 5 students total ...                                     │
│  │   ]                                                              │
│  │                                                                  │
│  ├── teachers.json                                                  │
│  │   [                                                              │
│  │     { id: "T001", name: "RYAN...", subject: "Physics", ... },   │
│  │     { id: "T002", name: "KRISTI...", subject: "Research", ... },│
│  │     ... 5 teachers total ...                                     │
│  │   ]                                                              │
│  │                                                                  │
│  └── grades.json                                                    │
│      [                                                              │
│        { id: "G001", studentId: "S001", score: 92, ... },          │
│        { id: "G002", studentId: "S001", score: 88, ... },          │
│        ... 7 grades total ...                                       │
│      ]                                                              │
│                                                                       │
└──────────────────────────────────────────────────────────────────────┘

       ↑                                          ↓
       └──────── fetch() reads JSON files ───────┘
                    (one time on load)
```

---

## Data Flow Example: Student Viewing Grades

```
┌──────────────────────────────────────────────────────────────────┐
│                     STUDENT PORTAL FLOW                          │
└──────────────────────────────────────────────────────────────────┘

1. User opens: student-js.html
   │
   ├─ Browser loads HTML
   │  └─ Loads <script src="data-loader.js"></script>
   │  └─ Loads <script src="student.js"></script>
   │
2. data-loader.js initializes
   │
   ├─ Runs: fetchJSON('data/students.json')
   │        fetchJSON('data/teachers.json')
   │        fetchJSON('data/grades.json')
   │
   └─ Sets: data.isLoaded = true
            data.students = [S001, S002, S003, S004, S005]
            data.teachers = [T001, T002, T003, T004, T005]
            data.grades = [G001, G002, G003, G004, G005, G006, G007]

3. student.js initializes
   │
   ├─ Gets studentId from localStorage (e.g., 'S001')
   │
   ├─ Calls: data.getStudentGrades('S001')
   │         │
   │         └─ Returns: [
   │                      { id: "G001", subject: "Physics", score: 92 },
   │                      { id: "G002", subject: "Research", score: 88 },
   │                      { id: "G003", subject: "Math", score: 85 }
   │                    ]
   │
   ├─ Calls: data.calculateStudentAverage('S001')
   │         │
   │         └─ Returns: 88.33 (average of 92, 88, 85)
   │
   └─ Displays on screen
      ├─ Student Name: AUSTRIA, MARTIN JOE MARABE
      ├─ Grades Table:
      │  ├─ Physics: 92% (GP: 1.00)
      │  ├─ Research: 88% (GP: 1.50)
      │  └─ Math: 85% (GP: 1.75)
      └─ Weighted Average: 88.33%

4. User clicks "Refresh" or revisits
   │
   └─ Repeats from Step 2 (reloads from JSON files)
```

---

## Data Flow Example: Teacher Adding a Grade

```
┌──────────────────────────────────────────────────────────────────┐
│                   TEACHER PORTAL FLOW                            │
└──────────────────────────────────────────────────────────────────┘

1. Teacher opens teacher-js.html
   │
   └─ data-loader.js loads all data from JSON files
      (same as student portal above)

2. Teacher selects a student
   │
   ├─ Dropdown calls: data.getAllStudents()
   │                  │
   │                  └─ Returns: [S001, S002, S003, S004, S005]
   │
   └─ Displays: "MARTIN (Grade 11)", "JOHN (Grade 12)", etc.

3. Teacher enters grade: Subject=Physics, Score=95
   │
   ├─ Calls: data.addGrade({
   │            studentId: 'S001',
   │            teacherId: 'T001',
   │            subject: 'General Physics 2',
   │            score: 95,
   │            gradePoint: 1.00,
   │            semester: 'A'
   │          })
   │
   └─ Grade added to: data.grades array (IN MEMORY ONLY)
      ├─ data.grades now has 8 entries (was 7)
      ├─ But NOT saved to grades.json file
      └─ If user refreshes, this grade disappears

4. To keep the grade (persistence):
   │
   ├─ Option A: Save to localStorage
   │            localStorage.setItem('teacher_grades', 
   │                  JSON.stringify(data.grades))
   │
   │            On reload, load from localStorage:
   │            const saved = localStorage.getItem('teacher_grades');
   │            if (saved) data.grades = JSON.parse(saved);
   │
   └─ Option B: Send to Node.js server
              fetch('/api/save-grades', {
                method: 'POST',
                body: JSON.stringify(data.grades)
              });

5. Teacher refreshes page
   │
   └─ If saved to localStorage: data restored from localStorage
      If not saved: data reloaded from JSON files (grade lost)
```

---

## Method Reference Table

```
┌────────────────────┬──────────────────────────┬─────────────────────┐
│ Category           │ Method                   │ Returns             │
├────────────────────┼──────────────────────────┼─────────────────────┤
│                    │ data.getAllStudents()    │ Array of 5 students │
│ Get Students       │ data.getStudent(id)      │ 1 student object    │
│                    │ data.getStudentsByGrade()│ Filtered by grade   │
├────────────────────┼──────────────────────────┼─────────────────────┤
│                    │ data.getAllTeachers()    │ Array of 5 teachers │
│ Get Teachers       │ data.getTeacher(id)      │ 1 teacher object    │
│                    │ data.getTeachersBySubject│ Filtered by subject │
├────────────────────┼──────────────────────────┼─────────────────────┤
│                    │ data.getAllGrades()      │ Array of 7 grades   │
│ Get Grades         │ data.getStudentGrades(id│ Grades for 1 student│
│                    │ data.getTeacherStudents()│ Students taught     │
│                    │ data.getGradesBySubject()│ Filtered by subject │
├────────────────────┼──────────────────────────┼─────────────────────┤
│                    │ data.addStudent(obj)     │ New student object  │
│ Create             │ data.addTeacher(obj)     │ New teacher object  │
│                    │ data.addGrade(obj)       │ New grade object    │
├────────────────────┼──────────────────────────┼─────────────────────┤
│                    │ data.updateStudent(id)   │ Updated object      │
│ Update             │ data.updateTeacher(id)   │ Updated object      │
│                    │ data.updateGrade(id)     │ Updated object      │
├────────────────────┼──────────────────────────┼─────────────────────┤
│                    │ data.deleteStudent(id)   │ true/false          │
│ Delete             │ data.deleteTeacher(id)   │ true/false          │
│                    │ data.deleteGrade(id)     │ true/false          │
├────────────────────┼──────────────────────────┼─────────────────────┤
│                    │ data.calculate...Average │ Numeric average     │
│ Calculate          │ data.getStudentStats()   │ Stats object        │
│                    │ data.getSummary()        │ Summary object      │
└────────────────────┴──────────────────────────┴─────────────────────┘
```

---

## File Size Reference

```
data/students.json      ~2 KB   (5 students)
data/teachers.json      ~2 KB   (5 teachers)
data/grades.json        ~2 KB   (7 grades)
data-loader.js          ~15 KB  (380 lines)
total                   ~21 KB  (very small!)
```

---

## Key Differences: Data Storage Options

```
┌──────────────────────────────────────────────────────────────────────┐
│                                                                       │
│  Option 1: JSON Files (Current) - data-loader.js                    │
│  ├─ Storage: data/ folder with JSON files                           │
│  ├─ Visible: Can edit files in VS Code                              │
│  ├─ Persistence: Changes in memory only (reload loses changes)       │
│  ├─ Scalability: ~MB of data                                        │
│  └─ Best for: Learning, static data configs                         │
│                                                                       │
│  Option 2: IndexedDB (Alternative) - db-manager.js                  │
│  ├─ Storage: Browser IndexedDB (Application tab in DevTools)        │
│  ├─ Visible: Via DevTools, not as files                             │
│  ├─ Persistence: Changes persist across page refreshes              │
│  ├─ Scalability: ~GB of data                                        │
│  └─ Best for: Progressive web apps, rich features                   │
│                                                                       │
│  Option 3: Node.js Backend (Future) - Node.js + database            │
│  ├─ Storage: Files or real database (MySQL, MongoDB)                │
│  ├─ Visible: Via file system or database tools                      │
│  ├─ Persistence: Permanent on server                                │
│  ├─ Scalability: Unlimited                                          │
│  └─ Best for: Production deployment                                 │
│                                                                       │
└──────────────────────────────────────────────────────────────────────┘

RECOMMENDATION: Start with Option 1 (current setup), upgrade to
Option 2 or 3 later when needed.
```

---

## Useful Console Commands

After opening portal in browser (F12 → Console):

```javascript
// See all students
data.getAllStudents()

// See all teachers  
data.getAllTeachers()

// See all grades
data.getAllGrades()

// Check data loaded
console.log(data.isLoaded)

// Get specific student grades
data.getStudentGrades('S001')

// Check average for student
data.calculateStudentAverage('S001')

// Get dashboard summary
data.getSummary()

// Export all data as JSON
data.exportData()

// Simulate adding a student (in-memory only)
data.addStudent({ name: 'Test', grade: 11, email: 'test@test.com' })

// See in-memory changes
data.getAllStudents()  // Will show new student
```

---

## Architecture Layers

```
┌─────────────────────────────────────┐
│   Presentation Layer (UI)           │
│   (HTML + CSS + Student/Teacher JS) │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│   Business Logic Layer              │
│   (student.js, teacher.js, admin.js)│
│   Uses: data.getStudents(), etc     │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│   Data Access Layer                 │
│   (data-loader.js)                  │
│   Methods: getAllStudents(), etc    │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│   Data Source Layer                 │
│   (data/ folder with JSON files)    │
│   Files: students.json, etc         │
└─────────────────────────────────────┘
```

---

## Complete Data Structure

```
Students:
├─ S001: AUSTRIA, MARTIN JOE MARABE (Grade 11)
├─ S002: SMITH, JOHN DOE (Grade 12)
├─ S003: GARCIA, MARIA SANTOS (Grade 11)
├─ S004: JOHNSON, ROBERT JAMES (Grade 10)
└─ S005: WILLIAMS, SARAH ANN (Grade 12)

Teachers:
├─ T001: CALDOZA, RYAN POTOT (Physics)
├─ T002: TABANGCURA, KRISTI MARIE (Research)
├─ T003: RODRIGUEZ, CARLOS MIGUEL (Math)
├─ T004: MARTINEZ, DIANA LOUISE (English)
└─ T005: SANTOS, ANTONIO JOSE (Chemistry)

Grades:
├─ G001: S001 → T001 (Physics: 92%)
├─ G002: S001 → T002 (Research: 88%)
├─ G003: S001 → T003 (Math: 85%)
├─ G004: S002 → T001 (Physics: 78%)
├─ G005: S002 → T005 (Chemistry: 82%)
├─ G006: S003 → T004 (English: 90%)
└─ G007: S003 → T003 (Math: 87%)
```

---

This diagram shows how all pieces of your system connect together
and how data flows from JSON files → JavaScript → Browser UI.
