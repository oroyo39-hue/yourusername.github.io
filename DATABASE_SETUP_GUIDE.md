# Local Database Setup Guide

## Option 1: localStorage (Current - Simple)

**Pros**: Currently in use, no extra setup needed  
**Cons**: Limited to 5-10MB, stored as strings

### Folder Structure for localStorage
```
c:\Users\Martin\Desktop\portal\
├── data/
│   ├── students.json        ← Template (reference only)
│   ├── teachers.json        ← Template (reference only)
│   └── README.md
├── index.html
├── portal.js
└── [other portals]
```

### How to Use (data stored IN BROWSER, not files)

```javascript
// Save student data
const students = [
  { id: '123456', name: 'AUSTRIA, MARTIN', email: 'martin@example.com', grade: 11 },
  { id: '234567', name: 'SMITH, JOHN', email: 'john@example.com', grade: 12 }
];
localStorage.setItem('students_db', JSON.stringify(students));

// Load student data
const loadedStudents = JSON.parse(localStorage.getItem('students_db') || '[]');

// Save teacher data
const teachers = [
  { id: 'T001', name: 'CALDOZA, RYAN', subject: 'Physics', email: 'ryan@example.com' },
  { id: 'T002', name: 'TABANGCURA, KRISTI', subject: 'Chemistry', email: 'kristi@example.com' }
];
localStorage.setItem('teachers_db', JSON.stringify(teachers));

// Load teacher data
const loadedTeachers = JSON.parse(localStorage.getItem('teachers_db') || '[]');
```

---

## Option 2: IndexedDB (Recommended for More Data)

**Pros**: Much more storage (GB+), structured queries, better performance  
**Cons**: Slightly more complex setup

### Create IndexedDB Manager

```javascript
// Create file: db-manager.js
class LocalDatabase {
  constructor(dbName = 'GistPortal') {
    this.dbName = dbName;
    this.db = null;
  }

  // Initialize database
  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, 1);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;

        // Create Students store
        if (!db.objectStoreNames.contains('students')) {
          const studentStore = db.createObjectStore('students', { keyPath: 'id' });
          studentStore.createIndex('email', 'email', { unique: true });
          studentStore.createIndex('grade', 'grade', { unique: false });
        }

        // Create Teachers store
        if (!db.objectStoreNames.contains('teachers')) {
          const teacherStore = db.createObjectStore('teachers', { keyPath: 'id' });
          teacherStore.createIndex('subject', 'subject', { unique: false });
          teacherStore.createIndex('email', 'email', { unique: true });
        }

        // Create Grades store (links students to grades)
        if (!db.objectStoreNames.contains('grades')) {
          const gradesStore = db.createObjectStore('grades', { keyPath: 'id', autoIncrement: true });
          gradesStore.createIndex('studentId', 'studentId', { unique: false });
          gradesStore.createIndex('teacherId', 'teacherId', { unique: false });
        }
      };
    });
  }

  // Add student
  async addStudent(student) {
    const tx = this.db.transaction('students', 'readwrite');
    const store = tx.objectStore('students');
    return new Promise((resolve, reject) => {
      const request = store.add({
        id: student.id || Date.now().toString(),
        name: student.name,
        email: student.email,
        phone: student.phone || '',
        grade: student.grade || 10,
        enrollmentDate: student.enrollmentDate || new Date().toISOString(),
        status: student.status || 'active'
      });
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // Add teacher
  async addTeacher(teacher) {
    const tx = this.db.transaction('teachers', 'readwrite');
    const store = tx.objectStore('teachers');
    return new Promise((resolve, reject) => {
      const request = store.add({
        id: teacher.id || Date.now().toString(),
        name: teacher.name,
        email: teacher.email,
        subject: teacher.subject,
        phone: teacher.phone || '',
        department: teacher.department || '',
        hireDate: teacher.hireDate || new Date().toISOString(),
        status: teacher.status || 'active'
      });
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // Get all students
  async getAllStudents() {
    const tx = this.db.transaction('students', 'readonly');
    const store = tx.objectStore('students');
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // Get all teachers
  async getAllTeachers() {
    const tx = this.db.transaction('teachers', 'readonly');
    const store = tx.objectStore('teachers');
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // Get student by ID
  async getStudent(id) {
    const tx = this.db.transaction('students', 'readonly');
    const store = tx.objectStore('students');
    return new Promise((resolve, reject) => {
      const request = store.get(id);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // Get teacher by ID
  async getTeacher(id) {
    const tx = this.db.transaction('teachers', 'readonly');
    const store = tx.objectStore('teachers');
    return new Promise((resolve, reject) => {
      const request = store.get(id);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // Delete student
  async deleteStudent(id) {
    const tx = this.db.transaction('students', 'readwrite');
    const store = tx.objectStore('students');
    return new Promise((resolve, reject) => {
      const request = store.delete(id);
      request.onsuccess = () => resolve(true);
      request.onerror = () => reject(request.error);
    });
  }

  // Delete teacher
  async deleteTeacher(id) {
    const tx = this.db.transaction('teachers', 'readwrite');
    const store = tx.objectStore('teachers');
    return new Promise((resolve, reject) => {
      const request = store.delete(id);
      request.onsuccess = () => resolve(true);
      request.onerror = () => reject(request.error);
    });
  }

  // Update student
  async updateStudent(id, updates) {
    const student = await this.getStudent(id);
    if (!student) throw new Error('Student not found');
    const updated = { ...student, ...updates };
    const tx = this.db.transaction('students', 'readwrite');
    const store = tx.objectStore('students');
    return new Promise((resolve, reject) => {
      const request = store.put(updated);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // Update teacher
  async updateTeacher(id, updates) {
    const teacher = await this.getTeacher(id);
    if (!teacher) throw new Error('Teacher not found');
    const updated = { ...teacher, ...updates };
    const tx = this.db.transaction('teachers', 'readwrite');
    const store = tx.objectStore('teachers');
    return new Promise((resolve, resolve) => {
      const request = store.put(updated);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
}

// Initialize globally
const db = new LocalDatabase();
window.db = db;
```

### Usage Example

```javascript
// Initialize on app startup
await db.init();

// Add a student
await db.addStudent({
  id: '123456',
  name: 'AUSTRIA, MARTIN JOE MARABE',
  email: 'martin@example.com',
  phone: '09123456789',
  grade: 11,
  status: 'active'
});

// Add a teacher
await db.addTeacher({
  id: 'T001',
  name: 'CALDOZA, RYAN POTOT',
  email: 'ryan@example.com',
  subject: 'Physics',
  department: 'Science'
});

// Get all students
const allStudents = await db.getAllStudents();
console.log(allStudents);

// Update student
await db.updateStudent('123456', { grade: 12 });

// Delete student
await db.deleteStudent('123456');
```

---

## Option 3: Backend with Node.js + File System (Scalable)

**Pros**: Unlimited storage, true database, multi-user support  
**Cons**: Requires server setup

### Folder Structure
```
c:\Users\Martin\Desktop\portal\
├── server/                          ← Node.js backend
│   ├── server.js
│   ├── package.json
│   └── data/                        ← Data files
│       ├── students/
│       │   ├── S001.json
│       │   ├── S002.json
│       │   └── index.json          ← Master list
│       ├── teachers/
│       │   ├── T001.json
│       │   ├── T002.json
│       │   └── index.json          ← Master list
│       └── grades/
│           ├── grades_A.json
│           └── grades_B.json
│
├── client/                          ← Browser app (current)
│   ├── index.html
│   ├── portal.js
│   └── [all other JS files]
```

### Backend Example (server.js)

```javascript
const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

const DATA_DIR = path.join(__dirname, 'data');
const STUDENTS_DIR = path.join(DATA_DIR, 'students');
const TEACHERS_DIR = path.join(DATA_DIR, 'teachers');

// Middleware
app.use(express.json());
app.use(express.static('../client'));

// Ensure directories exist
if (!fs.existsSync(STUDENTS_DIR)) fs.mkdirSync(STUDENTS_DIR, { recursive: true });
if (!fs.existsSync(TEACHERS_DIR)) fs.mkdirSync(TEACHERS_DIR, { recursive: true });

// ===== STUDENT ENDPOINTS =====

// Get all students
app.get('/api/students', (req, res) => {
  const index = path.join(STUDENTS_DIR, 'index.json');
  if (!fs.existsSync(index)) return res.json([]);
  const data = JSON.parse(fs.readFileSync(index, 'utf8'));
  res.json(data);
});

// Get single student
app.get('/api/students/:id', (req, res) => {
  const file = path.join(STUDENTS_DIR, `${req.params.id}.json`);
  if (!fs.existsSync(file)) return res.status(404).json({ error: 'Student not found' });
  res.json(JSON.parse(fs.readFileSync(file, 'utf8')));
});

// Create student
app.post('/api/students', (req, res) => {
  const { id, name, email, phone, grade } = req.body;
  const student = { id, name, email, phone, grade, createdAt: new Date() };
  
  // Save individual file
  fs.writeFileSync(path.join(STUDENTS_DIR, `${id}.json`), JSON.stringify(student, null, 2));
  
  // Update index
  const index = path.join(STUDENTS_DIR, 'index.json');
  const students = fs.existsSync(index) ? JSON.parse(fs.readFileSync(index, 'utf8')) : [];
  students.push(student);
  fs.writeFileSync(index, JSON.stringify(students, null, 2));
  
  res.json(student);
});

// Update student
app.put('/api/students/:id', (req, res) => {
  const file = path.join(STUDENTS_DIR, `${req.params.id}.json`);
  if (!fs.existsSync(file)) return res.status(404).json({ error: 'Student not found' });
  
  const student = { ...JSON.parse(fs.readFileSync(file, 'utf8')), ...req.body };
  fs.writeFileSync(file, JSON.stringify(student, null, 2));
  res.json(student);
});

// Delete student
app.delete('/api/students/:id', (req, res) => {
  const file = path.join(STUDENTS_DIR, `${req.params.id}.json`);
  if (!fs.existsSync(file)) return res.status(404).json({ error: 'Student not found' });
  
  fs.unlinkSync(file);
  res.json({ success: true });
});

// ===== TEACHER ENDPOINTS =====

app.get('/api/teachers', (req, res) => {
  const index = path.join(TEACHERS_DIR, 'index.json');
  if (!fs.existsSync(index)) return res.json([]);
  res.json(JSON.parse(fs.readFileSync(index, 'utf8')));
});

app.post('/api/teachers', (req, res) => {
  const { id, name, email, subject, department } = req.body;
  const teacher = { id, name, email, subject, department, createdAt: new Date() };
  
  fs.writeFileSync(path.join(TEACHERS_DIR, `${id}.json`), JSON.stringify(teacher, null, 2));
  
  const index = path.join(TEACHERS_DIR, 'index.json');
  const teachers = fs.existsSync(index) ? JSON.parse(fs.readFileSync(index, 'utf8')) : [];
  teachers.push(teacher);
  fs.writeFileSync(index, JSON.stringify(teachers, null, 2));
  
  res.json(teacher);
});

// Start server
app.listen(3000, () => console.log('Server running on http://localhost:3000'));
```

### Data File Examples

**data/students/index.json**
```json
[
  {
    "id": "S001",
    "name": "AUSTRIA, MARTIN JOE MARABE",
    "email": "martin@example.com",
    "phone": "09123456789",
    "grade": 11,
    "status": "active",
    "createdAt": "2024-01-15"
  },
  {
    "id": "S002",
    "name": "SMITH, JOHN DOE",
    "email": "john@example.com",
    "phone": "09198765432",
    "grade": 12,
    "status": "active",
    "createdAt": "2024-01-16"
  }
]
```

**data/teachers/index.json**
```json
[
  {
    "id": "T001",
    "name": "CALDOZA, RYAN POTOT",
    "email": "ryan@example.com",
    "subject": "General Physics 2",
    "department": "Science",
    "status": "active",
    "createdAt": "2024-01-10"
  },
  {
    "id": "T002",
    "name": "TABANGCURA, KRISTI MARIE",
    "email": "kristi@example.com",
    "subject": "Research Project",
    "department": "Academic",
    "status": "active",
    "createdAt": "2024-01-11"
  }
]
```

---

## Comparison Table

| Feature | localStorage | IndexedDB | Backend |
|---------|--------------|-----------|---------|
| Storage | 5-10 MB | GB+ | Unlimited |
| Setup | ✅ Already done | ⚠️ Medium | 🔴 Complex |
| Query | Basic | Advanced | Advanced |
| Multi-user | ❌ No | ❌ No | ✅ Yes |
| Offline | ✅ Yes | ✅ Yes | ⚠️ Partial |
| Cost | Free | Free | Server fees |

---

## Recommendation

For your current project:

**Phase 1 (Current)**: Use **localStorage** with better organization
**Phase 2 (Growth)**: Migrate to **IndexedDB** for more data
**Phase 3 (Production)**: Move to **Backend + Database** for multi-user access

---

## Let me create the setup for you!

Which option would you like me to implement?

1. **Organized localStorage** (simplest, immediate)
2. **IndexedDB setup** (more scalable)
3. **Node.js backend** (production-ready)
