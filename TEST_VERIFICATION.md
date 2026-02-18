# Database System - Test Verification Guide

## Quick Test Steps

Follow these steps to verify the database system is working correctly:

### Test 1: Student Sign Up & Login

**Expected Behavior:** Student account is saved to database and can be retrieved on login

#### Steps:
1. Open `index.html` in your browser
2. Click the **Student** tab  
3. Click **"No account? Sign Up"**
4. Fill in the form:
   - Full Name: `TEST, USER ONE`
   - Student ID: `TVET-C0999-2023`
   - Email: `test1@school.edu`
   - Password: `password123`
5. Click **Sign Up**
6. You should see: "Sign up successful! Please log in."
7. You're automatically switched to **Login** tab

#### Verify Login:
8. Enter the same credentials:
   - Student ID: `TVET-C0999-2023`
   - Password: `password123`
9. Click **Log In**
10. You should be redirected to `student-js.html`
11. Check the topbar shows your name

✅ **If successful:** Student data was saved to IndexedDB and retrieved on login

---

### Test 2: Student Grade Privacy

**Expected Behavior:** Each student only sees their own grades

#### Setup (Teacher Side First):
1. Open `index.html` 
2. Click **Teacher** tab
3. Click **"No account? Sign Up"**
4. Fill in:
   - Full Name: `TEACHER, TEST`
   - Teacher ID: `T999`
   - Subject: `English Literature`
   - Email: `teacher1@school.edu`
   - Password: `password123`
5. Click **Sign Up** → **Log In** with same credentials
6. You'll see the teacher grades panel

#### Add Grades:
7. In the grades table, enter a student record:
   - Student ID: `TVET-C0999-2023` (from Test 1)
   - Student Name: `TEST, USER ONE`
   - Grade: `95`
8. The grade auto-saves (watch the "Converted" column show `1.25 (95)`)
9. The grade should now be in the database

#### Verify Student Sees Grade:
10. Open **another browser tab** (or clear localStorage)
11. Go to `index.html` 
12. Log in as Student:
    - Student ID: `TVET-C0999-2023`
    - Password: `password123`
13. On `student-js.html`, you should see your grade displayed

#### Verify Student Can't See Others' Grades:
14. Go back to browser Console (F12)
15. Manually change localStorage: 
    ```javascript
    localStorage.setItem('studentId', 'TVET-C0001-2023');  // Different student ID
    ```
16. Refresh the page
17. The grades should NOT show (or show empty) because this is a different student

✅ **If successful:** Grade privacy is working - only the correct student sees their grades

---

### Test 3: Data Persistence Across Sessions

**Expected Behavior:** Data persists when you close and reopen browser

#### Steps:
1. Complete Tests 1 & 2 above
2. Open browser Developer Tools (F12)
3. Go to **Application** → **IndexedDB** → **GistPortal**
4. Click **students** - you should see the test student record
5. Click **grades** - you should see the grade record
6. **Close the browser completely**
7. **Reopen the browser** and go back to `index.html`
8. Log in again with the same credentials (Test 1 credentials)
9. You should successfully log in
10. Check Developer Tools IndexedDB again - data is still there

✅ **If successful:** Data persists across browser sessions

---

### Test 4: Teacher Grade Updates Persist

**Expected Behavior:** When teacher updates grades, they're saved to database

#### Steps:
1. Log in as the teacher (from Test 2)
   - Teacher ID: `T999`
   - Password: `password123`
2. Enter a grade for a new student:
   - Student ID: `TVET-C0888-2023`
   - Student Name: `NEW STUDENT`
   - Grade: `88`
3. Watch the "Converted" column auto-update to `1.50 (88)`
4. Open Developer Tools (F12) → **Application** → **IndexedDB** → **GistPortal** → **grades**
5. Refresh the grades table - you should see your new grade entries
6. **Close the browser completely**
7. **Reopen** and log in again as teacher
8. The grade data should still be there in IndexedDB

✅ **If successful:** Teacher grades are persisted to database

---

### Test 5: Grade Conversion Logic

**Expected Behavior:** Grades are converted to grade points correctly

#### Check Grade Points:
1. Log in as teacher
2. Enter these grades and check the "Converted" column:
   - Grade 98 → Should show `1.00 (98)` ✓
   - Grade 95 → Should show `1.25 (95)` ✓
   - Grade 92 → Should show `1.50 (92)` ✓
   - Grade 88 → Should show `1.50 (88)` ✓
   - Grade 85 → Should show `1.75 (85)` ✓
   - Grade 75 → Should show `3.00 (75)` ✓
   - Grade 74 → Should show `5.00 (74)` ✓

✅ **If all match:** Grade conversion is working correctly

---

### Test 6: Browser Console Verification

**Expected Behavior:** Database operations log to console

#### Steps:
1. Open Developer Tools (F12) → **Console** tab
2. Do any action (sign up, log in, enter grades)
3. Look for messages like:
   - "✅ Database ready"
   - "Database initialized successfully"
   - "Student added: TEST, USER ONE"
   - "Grade added for student..."

#### Inspect Database Records:
4. In console, run:
   ```javascript
   // Get all students
   db.getAllStudents().then(s => console.log('Students:', s));
   
   // Get all grades
   db.getGrades().then(g => console.log('Grades:', g));
   
   // Get specific student's grades
   db.getStudentGrades('TVET-C0999-2023').then(g => console.log('Student Grades:', g));
   ```

✅ **If commands work:** Database API is functional

---

## Troubleshooting Test Failures

### Issue: "Database not ready" 
- Solution: Wait 1-2 seconds and refresh the page
- The database takes a moment to initialize on first load

### Issue: Grades not showing for student
- Check that the Student ID matches exactly (case-sensitive)
- Verify in IndexedDB that grades exist for that student ID
- Try clearing localStorage and logging in again

### Issue: "No account found" when trying to login
- Verify the exact Student/Teacher ID you used to sign up
- Try the sign up process again for a new test account
- Check IndexedDB to verify the account exists

### Issue: Can't see IndexedDB data
- Make sure you're in the correct browser (some use separate storage)
- Verify IndexedDB is enabled (not disabled by browser settings)
- Try F12 → Application → Clear site data → reload

---

## Advanced Testing (Optional)

### Test Budget Tracking
If applicable to your use case:
```javascript
// In console, list all data:
(async () => {
  const students = await db.getAllStudents();
  const teachers = await db.getAllTeachers();
  const grades = await db.getGrades();
  console.log(`
    Students: ${students.length}
    Teachers: ${teachers.length}
    Grades: ${grades.length}
  `);
})();
```

### Test Data Export
```javascript
// Export all data as JSON
(async () => {
  const data = await db.exportAllData();
  console.log(JSON.stringify(data, null, 2));
  // Copy and save this JSON for backup
})();
```

---

## Success Checklist

- [ ] Student can sign up and account is saved
- [ ] Student can log in with saved credentials  
- [ ] Student only sees their own grades
- [ ] Teacher can add/edit grades
- [ ] Grades persist after browser close/reopen
- [ ] Grade points calculate correctly
- [ ] IndexedDB shows all records in Dev Tools
- [ ] Console logs database operations

---

**All tests pass?** 🎉 Your database system is working correctly!

**Issues?** Check the console (F12 → Console) for error messages and refer to [DATABASE_USAGE.md](DATABASE_USAGE.md) for troubleshooting.
