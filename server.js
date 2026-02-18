const express = require("express");
const fs = require("fs");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// Ensure db folders exist
const studentsDir = path.join(__dirname, 'db', 'students');
const teachersDir = path.join(__dirname, 'db', 'teachers');
const gradesDir = path.join(__dirname, 'db', 'grades');

if (!fs.existsSync(studentsDir)) {
  fs.mkdirSync(studentsDir, { recursive: true });
}

if (!fs.existsSync(teachersDir)) {
  fs.mkdirSync(teachersDir, { recursive: true });
}

if (!fs.existsSync(gradesDir)) {
  fs.mkdirSync(gradesDir, { recursive: true });
}

// ===== STUDENT ROUTES =====

// Save new student
app.post('/api/students/save', (req, res) => {
  try {
    const student = req.body;
    
    if (!student.id || !student.name) {
      return res.json({ success: false, message: 'Student ID and name are required' });
    }

    const filePath = path.join(studentsDir, `${student.id}.json`);

    // Check if already exists
    if (fs.existsSync(filePath)) {
      return res.json({ success: false, message: 'Student account already exists' });
    }

    // Save student file
    fs.writeFileSync(filePath, JSON.stringify(student, null, 2));
    console.log(`✅ Student saved: ${student.name} (${student.id})`);

    res.json({ success: true, message: 'Student saved successfully' });
  } catch (error) {
    console.error('Error saving student:', error);
    res.json({ success: false, message: 'Error saving student: ' + error.message });
  }
});

// Get student
app.get('/api/students/:id', (req, res) => {
  try {
    const studentId = req.params.id;
    const filePath = path.join(studentsDir, `${studentId}.json`);

    if (fs.existsSync(filePath)) {
      const student = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      res.json({ success: true, student });
    } else {
      res.json({ success: false, message: 'Student not found' });
    }
  } catch (error) {
    console.error('Error getting student:', error);
    res.json({ success: false, message: 'Error: ' + error.message });
  }
});

// Get all students
app.get('/api/students', (req, res) => {
  try {
    if (!fs.existsSync(studentsDir)) {
      return res.json({ success: true, students: [] });
    }

    const files = fs.readdirSync(studentsDir).filter(f => f.endsWith('.json'));
    const students = files.map(file => {
      const data = fs.readFileSync(path.join(studentsDir, file), 'utf8');
      return JSON.parse(data);
    });

    res.json({ success: true, students });
  } catch (error) {
    console.error('Error getting students:', error);
    res.json({ success: false, message: 'Error: ' + error.message });
  }
});

// ===== TEACHER ROUTES =====

// Save new teacher
app.post('/api/teachers/save', (req, res) => {
  try {
    const teacher = req.body;
    
    if (!teacher.id || !teacher.name) {
      return res.json({ success: false, message: 'Teacher ID and name are required' });
    }

    const filePath = path.join(teachersDir, `${teacher.id}.json`);

    // Check if already exists
    if (fs.existsSync(filePath)) {
      return res.json({ success: false, message: 'Teacher account already exists' });
    }

    // Save teacher file
    fs.writeFileSync(filePath, JSON.stringify(teacher, null, 2));
    console.log(`✅ Teacher saved: ${teacher.name} (${teacher.id})`);

    res.json({ success: true, message: 'Teacher saved successfully' });
  } catch (error) {
    console.error('Error saving teacher:', error);
    res.json({ success: false, message: 'Error saving teacher: ' + error.message });
  }
});

// Get teacher
app.get('/api/teachers/:id', (req, res) => {
  try {
    const teacherId = req.params.id;
    const filePath = path.join(teachersDir, `${teacherId}.json`);

    if (fs.existsSync(filePath)) {
      const teacher = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      res.json({ success: true, teacher });
    } else {
      res.json({ success: false, message: 'Teacher not found' });
    }
  } catch (error) {
    console.error('Error getting teacher:', error);
    res.json({ success: false, message: 'Error: ' + error.message });
  }
});

// Get all teachers
app.get('/api/teachers', (req, res) => {
  try {
    if (!fs.existsSync(teachersDir)) {
      return res.json({ success: true, teachers: [] });
    }

    const files = fs.readdirSync(teachersDir).filter(f => f.endsWith('.json'));
    const teachers = files.map(file => {
      const data = fs.readFileSync(path.join(teachersDir, file), 'utf8');
      return JSON.parse(data);
    });

    res.json({ success: true, teachers });
  } catch (error) {
    console.error('Error getting teachers:', error);
    res.json({ success: false, message: 'Error: ' + error.message });
  }
});

// ===== GRADES ROUTES =====

// Save grade
app.post('/api/grades/save', (req, res) => {
  try {
    const { studentId, teacherId, grade } = req.body;
    
    if (!studentId || !teacherId) {
      return res.json({ success: false, message: 'Student ID and Teacher ID are required' });
    }

    const fileName = `${studentId}-${teacherId}-${Date.now()}.json`;
    const filePath = path.join(gradesDir, fileName);

    fs.writeFileSync(filePath, JSON.stringify({ studentId, teacherId, grade, timestamp: new Date().toISOString() }, null, 2));
    console.log(`✅ Grade saved: ${studentId} - ${grade}`);

    res.json({ success: true, message: 'Grade saved successfully' });
  } catch (error) {
    console.error('Error saving grade:', error);
    res.json({ success: false, message: 'Error: ' + error.message });
  }
});

// Get grades for student
app.get('/api/grades/student/:studentId', (req, res) => {
  try {
    const studentId = req.params.studentId;

    if (!fs.existsSync(gradesDir)) {
      return res.json({ success: true, grades: [] });
    }

    const files = fs.readdirSync(gradesDir).filter(f => f.startsWith(`${studentId}-`) && f.endsWith('.json'));
    const grades = files.map(file => {
      const data = fs.readFileSync(path.join(gradesDir, file), 'utf8');
      return JSON.parse(data);
    });

    res.json({ success: true, grades });
  } catch (error) {
    console.error('Error getting grades:', error);
    res.json({ success: false, message: 'Error: ' + error.message });
  }
});

// Get grades for teacher
app.get('/api/grades/teacher/:teacherId', (req, res) => {
  try {
    const teacherId = req.params.teacherId;

    if (!fs.existsSync(gradesDir)) {
      return res.json({ success: true, grades: [] });
    }

    const files = fs.readdirSync(gradesDir).filter(f => f.includes(`-${teacherId}-`) && f.endsWith('.json'));
    const grades = files.map(file => {
      const data = fs.readFileSync(path.join(gradesDir, file), 'utf8');
      return JSON.parse(data);
    });

    res.json({ success: true, grades });
  } catch (error) {
    console.error('Error getting grades:', error);
    res.json({ success: false, message: 'Error: ' + error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 GIST Portal Server running at http://localhost:${PORT}`);
  console.log(`📁 Student data: ${studentsDir}`);
  console.log(`📁 Teacher data: ${teachersDir}`);
  console.log(`📁 Grades data: ${gradesDir}`);
});
