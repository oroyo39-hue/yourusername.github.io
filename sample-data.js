// Sample Data Setup
// Use this to populate your database with test data
// Run this once in the browser console or call setup() on page load

async function populateSampleData() {
  console.log('Starting to populate sample data...');

  // ===== SAMPLE STUDENTS =====
  const students = [
    {
      id: 'S001',
      name: 'AUSTRIA, MARTIN JOE MARABE',
      email: 'martin.austria@school.edu',
      phone: '09123456789',
      grade: 11,
      enrollmentDate: '2023-06-15',
      status: 'active',
      address: '123 Main Street, City'
    },
    {
      id: 'S002',
      name: 'SMITH, JOHN DOE',
      email: 'john.smith@school.edu',
      phone: '09198765432',
      grade: 12,
      enrollmentDate: '2023-06-15',
      status: 'active',
      address: '456 Oak Avenue, City'
    },
    {
      id: 'S003',
      name: 'GARCIA, MARIA SANTOS',
      email: 'maria.garcia@school.edu',
      phone: '09187654321',
      grade: 11,
      enrollmentDate: '2023-06-15',
      status: 'active',
      address: '789 Pine Road, City'
    },
    {
      id: 'S004',
      name: 'JOHNSON, ROBERT JAMES',
      email: 'robert.johnson@school.edu',
      phone: '09176543210',
      grade: 10,
      enrollmentDate: '2024-06-15',
      status: 'active',
      address: '321 Elm Street, City'
    },
    {
      id: 'S005',
      name: 'WILLIAMS, SARAH ANN',
      email: 'sarah.williams@school.edu',
      phone: '09165432109',
      grade: 12,
      enrollmentDate: '2023-06-15',
      status: 'active',
      address: '654 Maple Drive, City'
    }
  ];

  // ===== SAMPLE TEACHERS =====
  const teachers = [
    {
      id: 'T001',
      name: 'CALDOZA, RYAN POTOT',
      email: 'ryan.caldoza@school.edu',
      subject: 'General Physics 2',
      department: 'Science',
      phone: '09312345678',
      hireDate: '2020-08-01',
      status: 'active',
      officeLocation: 'Science Building, Room 101'
    },
    {
      id: 'T002',
      name: 'TABANGCURA, KRISTI MARIE',
      email: 'kristi.tabangcura@school.edu',
      subject: 'Research Project',
      department: 'Academic',
      phone: '09312346789',
      hireDate: '2021-08-01',
      status: 'active',
      officeLocation: 'Academic Building, Room 205'
    },
    {
      id: 'T003',
      name: 'RODRIGUEZ, CARLOS MIGUEL',
      email: 'carlos.rodriguez@school.edu',
      subject: 'Mathematics',
      department: 'Science',
      phone: '09312347890',
      hireDate: '2019-08-01',
      status: 'active',
      officeLocation: 'Science Building, Room 202'
    },
    {
      id: 'T004',
      name: 'MARTINEZ, DIANA LOUISE',
      email: 'diana.martinez@school.edu',
      subject: 'English Literature',
      department: 'Humanities',
      phone: '09312348901',
      hireDate: '2020-08-01',
      status: 'active',
      officeLocation: 'Humanities Building, Room 304'
    },
    {
      id: 'T005',
      name: 'SANTOS, ANTONIO JOSE',
      email: 'antonio.santos@school.edu',
      subject: 'Chemistry',
      department: 'Science',
      phone: '09312349012',
      hireDate: '2021-08-01',
      status: 'active',
      officeLocation: 'Science Building, Room 103'
    }
  ];

  // ===== SAMPLE GRADES =====
  const grades = [
    // Martin Austria (S001) - Physics
    {
      studentId: 'S001',
      teacherId: 'T001',
      subject: 'General Physics 2',
      score: 92,
      gradePoint: 1.00,
      semester: 'A',
      period: '2024-01-01'
    },
    // Martin Austria (S001) - Research Project
    {
      studentId: 'S001',
      teacherId: 'T002',
      subject: 'Research Project',
      score: 88,
      gradePoint: 1.50,
      semester: 'A',
      period: '2024-01-01'
    },
    // Martin Austria (S001) - Mathematics
    {
      studentId: 'S001',
      teacherId: 'T003',
      subject: 'Mathematics',
      score: 85,
      gradePoint: 1.75,
      semester: 'A',
      period: '2024-01-01'
    },
    // John Smith (S002) - Physics
    {
      studentId: 'S002',
      teacherId: 'T001',
      subject: 'General Physics 2',
      score: 78,
      gradePoint: 2.50,
      semester: 'A',
      period: '2024-01-01'
    },
    // John Smith (S002) - Chemistry
    {
      studentId: 'S002',
      teacherId: 'T005',
      subject: 'Chemistry',
      score: 82,
      gradePoint: 2.00,
      semester: 'A',
      period: '2024-01-01'
    },
    // Maria Garcia (S003) - English
    {
      studentId: 'S003',
      teacherId: 'T004',
      subject: 'English Literature',
      score: 90,
      gradePoint: 1.25,
      semester: 'A',
      period: '2024-01-01'
    },
    // Maria Garcia (S003) - Mathematics
    {
      studentId: 'S003',
      teacherId: 'T003',
      subject: 'Mathematics',
      score: 87,
      gradePoint: 1.50,
      semester: 'A',
      period: '2024-01-01'
    }
  ];

  // Add all students
  console.log('Adding students...');
  for (const student of students) {
    try {
      await db.addStudent(student);
      console.log(`✅ Added student: ${student.name}`);
    } catch (error) {
      console.warn(`⚠️ Student error: ${student.name}`, error.message);
    }
  }

  // Add all teachers
  console.log('Adding teachers...');
  for (const teacher of teachers) {
    try {
      await db.addTeacher(teacher);
      console.log(`✅ Added teacher: ${teacher.name}`);
    } catch (error) {
      console.warn(`⚠️ Teacher error: ${teacher.name}`, error.message);
    }
  }

  // Add all grades
  console.log('Adding grades...');
  for (const grade of grades) {
    try {
      await db.addGrade(grade);
      console.log(`✅ Added grade: ${grade.studentId} - ${grade.subject}`);
    } catch (error) {
      console.warn(`⚠️ Grade error:`, error.message);
    }
  }

  console.log('✅ Sample data population complete!');
  return true;
}

// Verify data was added
async function verifySampleData() {
  console.log('\n=== DATABASE VERIFICATION ===\n');
  
  const students = await db.getAllStudents();
  console.log(`📚 Students: ${students.length}`);
  students.forEach(s => console.log(`   - ${s.name} (${s.id})`));

  const teachers = await db.getAllTeachers();
  console.log(`\n👨‍🏫 Teachers: ${teachers.length}`);
  teachers.forEach(t => console.log(`   - ${t.name} (${t.subject})`));

  const grades = await db.getGrades();
  console.log(`\n📊 Grades: ${grades.length}`);
  
  console.log('\n=== END VERIFICATION ===\n');
}

// Usage in browser console:
// 1. Load db-manager.js first
// 2. Run: await populateSampleData()
// 3. Verify: await verifySampleData()
