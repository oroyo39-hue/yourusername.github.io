// Database Manager using IndexedDB
// Save as: db-manager.js
// Usage: <script src="db-manager.js"></script> before other scripts

class LocalDatabase {
  constructor(dbName = 'GistPortal') {
    this.dbName = dbName;
    this.db = null;
    this.isReady = false;
  }

  /**
   * Initialize the IndexedDB database
   */
  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, 1);

      request.onerror = () => {
        console.error('Database failed to open');
        reject(request.error);
      };

      request.onsuccess = () => {
        this.db = request.result;
        this.isReady = true;
        console.log('Database initialized successfully');
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        console.log('Database upgrade needed - creating stores...');

        // Create Students store
        if (!db.objectStoreNames.contains('students')) {
          const studentStore = db.createObjectStore('students', { keyPath: 'id' });
          studentStore.createIndex('email', 'email', { unique: false });
          studentStore.createIndex('grade', 'grade', { unique: false });
          studentStore.createIndex('name', 'name', { unique: false });
          console.log('Students store created');
        }

        // Create Teachers store
        if (!db.objectStoreNames.contains('teachers')) {
          const teacherStore = db.createObjectStore('teachers', { keyPath: 'id' });
          teacherStore.createIndex('email', 'email', { unique: false });
          teacherStore.createIndex('subject', 'subject', { unique: false });
          teacherStore.createIndex('name', 'name', { unique: false });
          console.log('Teachers store created');
        }

        // Create Grades store (links students to grades)
        if (!db.objectStoreNames.contains('grades')) {
          const gradesStore = db.createObjectStore('grades', { keyPath: 'id', autoIncrement: true });
          gradesStore.createIndex('studentId', 'studentId', { unique: false });
          gradesStore.createIndex('teacherId', 'teacherId', { unique: false });
          gradesStore.createIndex('subject', 'subject', { unique: false });
          console.log('Grades store created');
        }

        // Create Sessions store for login info
        if (!db.objectStoreNames.contains('sessions')) {
          const sessionStore = db.createObjectStore('sessions', { keyPath: 'userId' });
          sessionStore.createIndex('role', 'role', { unique: false });
          sessionStore.createIndex('timestamp', 'timestamp', { unique: false });
          console.log('Sessions store created');
        }
      };
    });
  }

  // ===== STUDENT OPERATIONS =====

  /**
   * Add a new student
   */
  async addStudent(student) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('students', 'readwrite');
    const store = tx.objectStore('students');
    
    const studentData = {
      id: student.id || `S${Date.now()}`,
      name: student.name,
      email: student.email,
      password: student.password || '',
      phone: student.phone || '',
      grade: student.grade || 10,
      enrollmentDate: student.enrollmentDate || new Date().toISOString(),
      status: student.status || 'active',
      address: student.address || '',
      parentContact: student.parentContact || ''
    };

    return new Promise((resolve, reject) => {
      const request = store.add(studentData);
      request.onsuccess = () => {
        console.log(`Student added: ${studentData.name}`);
        
        // Also save to server/folder
        this.saveStudentToFolder(studentData).catch(e => console.log('Folder save skipped:', e.message));
        
        resolve(studentData);
      };
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Save student to folder via server
   */
  async saveStudentToFolder(studentData) {
    try {
      const response = await fetch('/api/students/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData)
      });
      
      const result = await response.json();
      if (result.success) {
        console.log(`✅ Student saved to folder: ${studentData.name}`);
      } else {
        console.log(`⚠️ Folder save failed: ${result.message}`);
      }
    } catch (error) {
      console.log('Note: Server not running. Data saved to IndexedDB only.');
    }
  }

  /**
   * Get all students
   */
  async getAllStudents() {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('students', 'readonly');
    const store = tx.objectStore('students');
    
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Get student by ID
   */
  async getStudent(id) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('students', 'readonly');
    const store = tx.objectStore('students');
    
    return new Promise((resolve, reject) => {
      const request = store.get(id);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Get students by grade
   */
  async getStudentsByGrade(grade) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('students', 'readonly');
    const index = tx.objectStore('students').index('grade');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll(grade);
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Update student
   */
  async updateStudent(id, updates) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const student = await this.getStudent(id);
    if (!student) throw new Error('Student not found');
    
    const updated = { ...student, ...updates };
    const tx = this.db.transaction('students', 'readwrite');
    const store = tx.objectStore('students');
    
    return new Promise((resolve, reject) => {
      const request = store.put(updated);
      request.onsuccess = () => {
        console.log(`Student updated: ${updated.name}`);
        resolve(updated);
      };
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Delete student
   */
  async deleteStudent(id) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('students', 'readwrite');
    const store = tx.objectStore('students');
    
    return new Promise((resolve, reject) => {
      const request = store.delete(id);
      request.onsuccess = () => {
        console.log(`Student deleted: ${id}`);
        resolve(true);
      };
      request.onerror = () => reject(request.error);
    });
  }

  // ===== TEACHER OPERATIONS =====

  /**
   * Add a new teacher
   */
  async addTeacher(teacher) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('teachers', 'readwrite');
    const store = tx.objectStore('teachers');
    
    const teacherData = {
      id: teacher.id || `T${Date.now()}`,
      name: teacher.name,
      email: teacher.email,
      subject: teacher.subject,
      password: teacher.password || '',
      phone: teacher.phone || '',
      department: teacher.department || '',
      hireDate: teacher.hireDate || new Date().toISOString(),
      status: teacher.status || 'active',
      officeLocation: teacher.officeLocation || ''
    };

    return new Promise((resolve, reject) => {
      const request = store.add(teacherData);
      request.onsuccess = () => {
        console.log(`Teacher added: ${teacherData.name}`);
        
        // Also save to server/folder
        this.saveTeacherToFolder(teacherData).catch(e => console.log('Folder save skipped:', e.message));
        
        resolve(teacherData);
      };
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Save teacher to folder via server
   */
  async saveTeacherToFolder(teacherData) {
    try {
      const response = await fetch('/api/teachers/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(teacherData)
      });
      
      const result = await response.json();
      if (result.success) {
        console.log(`✅ Teacher saved to folder: ${teacherData.name}`);
      } else {
        console.log(`⚠️ Folder save failed: ${result.message}`);
      }
    } catch (error) {
      console.log('Note: Server not running. Data saved to IndexedDB only.');
    }
  }

  /**
   * Get all teachers
   */
  async getAllTeachers() {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('teachers', 'readonly');
    const store = tx.objectStore('teachers');
    
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Get teacher by ID
   */
  async getTeacher(id) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('teachers', 'readonly');
    const store = tx.objectStore('teachers');
    
    return new Promise((resolve, reject) => {
      const request = store.get(id);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Get teachers by subject
   */
  async getTeachersBySubject(subject) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('teachers', 'readonly');
    const index = tx.objectStore('teachers').index('subject');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll(subject);
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Update teacher
   */
  async updateTeacher(id, updates) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const teacher = await this.getTeacher(id);
    if (!teacher) throw new Error('Teacher not found');
    
    const updated = { ...teacher, ...updates };
    const tx = this.db.transaction('teachers', 'readwrite');
    const store = tx.objectStore('teachers');
    
    return new Promise((resolve, reject) => {
      const request = store.put(updated);
      request.onsuccess = () => {
        console.log(`Teacher updated: ${updated.name}`);
        resolve(updated);
      };
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Delete teacher
   */
  async deleteTeacher(id) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('teachers', 'readwrite');
    const store = tx.objectStore('teachers');
    
    return new Promise((resolve, reject) => {
      const request = store.delete(id);
      request.onsuccess = () => {
        console.log(`Teacher deleted: ${id}`);
        resolve(true);
      };
      request.onerror = () => reject(request.error);
    });
  }

  // ===== GRADE OPERATIONS =====

  /**
   * Add a grade record
   */
  async addGrade(grade) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('grades', 'readwrite');
    const store = tx.objectStore('grades');
    
    const gradeData = {
      studentId: grade.studentId,
      teacherId: grade.teacherId,
      subject: grade.subject,
      score: grade.score,
      gradePoint: grade.gradePoint,
      semester: grade.semester || 'A',
      period: grade.period || new Date().toISOString()
    };

    return new Promise((resolve, reject) => {
      const request = store.add(gradeData);
      request.onsuccess = () => {
        console.log(`Grade added for student ${grade.studentId}`);
        
        // Also save to server/folder
        this.saveGradeToFolder(gradeData).catch(e => console.log('Folder save skipped:', e.message));
        
        resolve(gradeData);
      };
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Save grade to folder via server
   */
  async saveGradeToFolder(gradeData) {
    try {
      const response = await fetch('/api/grades/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gradeData)
      });
      
      const result = await response.json();
      if (result.success) {
        console.log(`✅ Grade saved to folder for ${gradeData.studentId}`);
      } else {
        console.log(`⚠️ Grade folder save failed`);
      }
    } catch (error) {
      console.log('Note: Server not running. Grade saved to IndexedDB only.');
    }
  }

  /**
   * Get grades for a student
   */
  async getStudentGrades(studentId) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('grades', 'readonly');
    const index = tx.objectStore('grades').index('studentId');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll(studentId);
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Get grades for a teacher (students they teach)
   */
  async getTeacherGrades(teacherId) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('grades', 'readonly');
    const index = tx.objectStore('grades').index('teacherId');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll(teacherId);
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Clear all data (for testing)
   */
  async clearAllData() {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const stores = ['students', 'teachers', 'grades', 'sessions'];
    
    for (const storeName of stores) {
      const tx = this.db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      
      await new Promise((resolve, reject) => {
        const request = store.clear();
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
    }
    
    console.log('All data cleared');
  }

  /**
   * Export all data as JSON (for backup)
   */
  async exportAllData() {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const students = await this.getAllStudents();
    const teachers = await this.getAllTeachers();
    const grades = await this.getGrades();
    
    return {
      students,
      teachers,
      grades,
      exportDate: new Date().toISOString()
    };
  }

  /**
   * Download all data as JSON file
   */
  async downloadAllData() {
    try {
      const data = await this.exportAllData();
      const jsonString = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `gist-portal-backup-${new Date().getTime()}.json`;
      link.click();
      URL.revokeObjectURL(url);
      console.log('✅ All data downloaded successfully');
      return true;
    } catch (error) {
      console.error('❌ Download failed:', error);
      throw error;
    }
  }

  /**
   * Download student data as individual file
   */
  async downloadStudentData(studentId) {
    try {
      const student = await this.getStudent(studentId);
      const grades = await this.getStudentGrades(studentId);
      
      if (!student) throw new Error('Student not found');
      
      const data = {
        student,
        grades,
        exportDate: new Date().toISOString()
      };
      
      const jsonString = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `student-${studentId}-${new Date().getTime()}.json`;
      link.click();
      URL.revokeObjectURL(url);
      console.log(`✅ Student ${studentId} data downloaded`);
      return true;
    } catch (error) {
      console.error('❌ Download failed:', error);
      throw error;
    }
  }

  /**
   * Download teacher data as individual file
   */
  async downloadTeacherData(teacherId) {
    try {
      const teacher = await this.getTeacher(teacherId);
      const grades = await this.getTeacherGrades(teacherId);
      
      if (!teacher) throw new Error('Teacher not found');
      
      const data = {
        teacher,
        grades,
        exportDate: new Date().toISOString()
      };
      
      const jsonString = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `teacher-${teacherId}-${new Date().getTime()}.json`;
      link.click();
      URL.revokeObjectURL(url);
      console.log(`✅ Teacher ${teacherId} data downloaded`);
      return true;
    } catch (error) {
      console.error('❌ Download failed:', error);
      throw error;
    }
  }

  /**
   * Import data from JSON (for restore)
   */
  async importData(data) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    try {
      if (data.students) {
        for (const student of data.students) {
          await this.addStudent(student);
        }
      }
      
      if (data.teachers) {
        for (const teacher of data.teachers) {
          await this.addTeacher(teacher);
        }
      }
      
      if (data.grades) {
        for (const grade of data.grades) {
          await this.addGrade(grade);
        }
      }
      
      console.log('Data imported successfully');
      return true;
    } catch (error) {
      console.error('Import failed:', error);
      throw error;
    }
  }

  /**
   * Get all grades
   */
  async getGrades() {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('grades', 'readonly');
    const store = tx.objectStore('grades');
    
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  // ===== AUTHENTICATION OPERATIONS =====

  /**
   * Check if student exists by ID
   */
  async studentExists(studentId) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const student = await this.getStudent(studentId);
    return student !== null && student !== undefined;
  }

  /**
   * Check if teacher exists by ID
   */
  async teacherExists(teacherId) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const teacher = await this.getTeacher(teacherId);
    return teacher !== null && teacher !== undefined;
  }

  /**
   * Validate student login
   */
  async validateStudentLogin(studentId, password) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const student = await this.getStudent(studentId);
    if (!student) return { valid: false, message: 'Student not found' };
    
    if (student.password !== password) {
      return { valid: false, message: 'Invalid password' };
    }
    
    return { valid: true, student };
  }

  /**
   * Validate teacher login
   */
  async validateTeacherLogin(teacherId, password) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const teacher = await this.getTeacher(teacherId);
    if (!teacher) return { valid: false, message: 'Teacher not found' };
    
    if (teacher.password !== password) {
      return { valid: false, message: 'Invalid password' };
    }
    
    return { valid: true, teacher };
  }

  /**
   * Validate admin login
   */
  async validateAdminLogin(adminId, password) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    // For now, simple admin validation (can be extended)
    // Check if user exists in admins store (if needed in future)
    if (adminId === 'admin' && password === 'admin123') {
      return { valid: true, admin: { id: 'admin', name: 'Administrator' } };
    }
    
    return { valid: false, message: 'Invalid credentials' };
  }

  /**
   * Save login session
   */
  async saveSession(userId, role) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('sessions', 'readwrite');
    const store = tx.objectStore('sessions');
    
    const sessionData = {
      userId,
      role,
      timestamp: new Date().toISOString(),
      lastActivity: new Date().toISOString()
    };

    return new Promise((resolve, reject) => {
      const request = store.put(sessionData);
      request.onsuccess = () => {
        console.log(`Session saved for ${userId}`);
        resolve(sessionData);
      };
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Update grade by ID
   */
  async updateGrade(gradeId, updates) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('grades', 'readwrite');
    const store = tx.objectStore('grades');
    
    return new Promise((resolve, reject) => {
      const getRequest = store.get(gradeId);
      
      getRequest.onsuccess = () => {
        const grade = getRequest.result;
        if (!grade) {
          reject(new Error('Grade not found'));
          return;
        }
        
        const updated = { ...grade, ...updates };
        const putRequest = store.put(updated);
        
        putRequest.onsuccess = () => {
          console.log(`Grade updated: ID ${gradeId}`);
          resolve(updated);
        };
        putRequest.onerror = () => reject(putRequest.error);
      };
      
      getRequest.onerror = () => reject(getRequest.error);
    });
  }

  /**
   * Get all students (for dropdown/lists)
   */
  async getAllStudentsList() {
    return this.getAllStudents();
  }

  /**
   * Get all teachers (for dropdown/lists)
   */
  async getAllTeachersList() {
    return this.getAllTeachers();
  }

  /**
   * Load existing accounts from local db folder (JSON files)
   */
  async loadExistingAccounts() {
    try {
      // Check if accounts already loaded
      const existingStudents = await this.getAllStudents();
      if (existingStudents.length > 0) {
        console.log('Accounts already loaded');
        return;
      }

      // Load sample students
      const studentIds = ['TVET-C0001-2023', 'TVET-C0002-2023', 'TVET-C0003-2023'];
      for (const studentId of studentIds) {
        try {
          const response = await fetch(`db/students/${studentId}.json`);
          if (response.ok) {
            const studentData = await response.json();
            await this.addStudent(studentData);
            console.log(`Loaded student: ${studentData.name}`);
          }
        } catch (error) {
          console.log(`Could not load student ${studentId}:`, error.message);
        }
      }

      // Load sample teachers
      const teacherIds = ['T001', 'T002', 'T003'];
      for (const teacherId of teacherIds) {
        try {
          const response = await fetch(`db/teachers/${teacherId}.json`);
          if (response.ok) {
            const teacherData = await response.json();
            await this.addTeacher(teacherData);
            console.log(`Loaded teacher: ${teacherData.name}`);
          }
        } catch (error) {
          console.log(`Could not load teacher ${teacherId}:`, error.message);
        }
      }

      console.log('✅ Existing accounts loaded from db folder');
    } catch (error) {
      console.error('Error loading existing accounts:', error);
    }
  }
}

// Create global instance
const db = new LocalDatabase();

// Auto-initialize when script loads
document.addEventListener('DOMContentLoaded', async () => {
  if (!db.isReady) {
    try {
      await db.init();
      console.log('✅ Database ready');
      
      // Load existing accounts from db folder
      await db.loadExistingAccounts();
    } catch (error) {
      console.error('❌ Database initialization failed:', error);
    }
  }
});
