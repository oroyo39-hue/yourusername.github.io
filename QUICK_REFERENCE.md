# GIST Portal System - Quick Reference

## Portal Navigation Flow

```
                      ┌─────────────────────┐
                      │   User Opens        │
                      │  index.html or      │
                      │  search.html        │
                      └──────────┬──────────┘
                                 │
                                 ▼
                      ┌─────────────────────┐
                      │   Portal.js         │
                      │   Login/Signup      │
                      │   (3 role options)  │
                      └──────────┬──────────┘
                                 │
                    ┌────────────┼────────────┐
                    │            │            │
                    ▼            ▼            ▼
         ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
         │ Student Role │  │ Teacher Role │  │  Admin Role  │
         └──────┬───────┘  └──────┬───────┘  └──────┬───────┘
                │                 │                 │
                ▼                 ▼                 ▼
         student-js.html  teacher-js.html   admin-js.html
         (View only       (Edit grades     (Full manage)
          grades)          + export)


         ┌────────────────────────────────────────┐
         │     All Portals Have Logout Button   │
         │         (in top-right)                │
         └──────────────────┬─────────────────────┘
                            │
                            │ Click Logout
                            ▼
                      ┌─────────────────┐
                      │  search.html    │◄─── Clears localStorage
                      │ (redirects to   │     session data
                      │  portal.js)     │
                      └─────────────────┘
```

---

## File & Link Mapping

| Filename | Purpose | Entry Method |
|----------|---------|--------------|
| **index.html** | Main entry point | Direct open in browser |
| **search.html** | Logout redirect | Auto-redirect from portals |
| **portal.js** | Login/auth logic | Loaded by index.html or search.html |
| **student.js** | View-only grades | Loaded by student-js.html after login |
| **teacher.js** | Edit grades + export | Loaded by teacher-js.html after login |
| **admin.js** | Admin dashboard | Loaded by admin-js.html after login |
| **calendar.js** | Calendar viewer | Loaded by calendar-js.html |

---

## localStorage Keys (Shared Session Data)

All portals read/write to these keys:

```javascript
// User Session
localStorage.setItem('token', 'demo-token-xxx');           // Session token
localStorage.setItem('fullName', 'AUSTRIA, MARTIN ...');   // Display name
localStorage.setItem('studentId', '123456');               // User ID
localStorage.setItem('teacher_subject', 'Physics');        // Teacher's subject

// Grades/Admin Data
localStorage.setItem('grades_user_name', 'Teacher Name');
localStorage.setItem('grades_user_role', 'teacher');
localStorage.setItem('grades_panel_A', JSON.stringify([])); // Subject rows
localStorage.setItem('grades_students_A', JSON.stringify([])); // Student grades

// Cosmetics
localStorage.setItem('portal_logo', 'data:image/png;base64,...'); // Logo image
```

---

## Login Demo Credentials

Place these credentials in `portal.js` auth functions:

### Student
```
ID:       123456
Password: password123
```

### Teacher
```
ID:       teacher001
Password: teacherpass
Subject:  Physics
```

### Admin
```
Username: admin
Password: admin123
```

---

## How to Add a New Navigation Link

### Example: Add Calendar to Student Portal Sidebar

Edit `student.js` and find:
```javascript
const nav = document.createElement('nav');
nav.className = 'menu';
// ... existing links
```

Add this code:
```javascript
const calendarLink = document.createElement('a');
calendarLink.className = 'item';
calendarLink.href = 'calendar-js.html';
calendarLink.textContent = 'Calendar';
nav.appendChild(calendarLink);
```

Similarly, you can add links to:
- `student-js.html` (View Grades)
- `teacher-js.html` (Edit Grades)
- `admin-js.html` (Grade Management)
- `calendar-js.html` (Calendar)

---

## Image Files Needed

Place in `c:\Users\Martin\Desktop\portal\`:

| File | Purpose | Fallback |
|------|---------|----------|
| **GIST.png** | Page background | Gray color |
| **gist.jpg** | Logo placeholder | Text "GIST Logo" |
| **school.jpg** | Portal.js background | No image |

All images are optional for functionality; pages will work without them.

---

## Browser Storage Notes

- All data uses **localStorage** (persistent across browser sessions)
- Logo image stored as **base64 data URI** (no file upload to server needed)
- Clear browser cache if images don't update
- Logout clears session keys but NOT persistent data (grades, events, etc.)

---

## Quick Start

```bash
1. Copy GIST.png and gist.jpg to c:\Users\Martin\Desktop\portal\
2. Open c:\Users\Martin\Desktop\portal\index.html in browser
3. Login with demo credentials above
4. Navigate through portals (student/teacher/admin/calendar)
5. Click logout to return to login
```

---

## Customization

### Change Login Credentials
Edit `portal.js` and find `initializeAuth()` function, update demo users.

### Change Colors
Edit CSS variables in each `.js` file:
```javascript
--brand-green: #024F17   // Main color
--muted: #6b7280        // Secondary color
```

### Add New Portal
1. Create `yourportal.js` (copy structure from admin.js)
2. Create `yourportal-js.html` (loader)
3. Add link in other portals
4. Update login redirect in `portal.js`

---

## Support Notes

- All code is **vanilla JavaScript** (no dependencies)
- Dynamic DOM creation (no template files needed)
- Responsive design (works on mobile/tablet/desktop)
- localStorage API required (won't work in private browsing on some browsers)
