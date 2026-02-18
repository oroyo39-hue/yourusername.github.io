# GIST Portal System - Setup & Navigation Guide

## Folder Structure

```
c:\Users\Martin\Desktop\portal\
├── GIST.png                    ← Add background image here
├── gist.jpg                    ← Add logo fallback image here (optional)
├── school.jpg                  ← Optional: used by portal.js background
│
├── index.html                  ← Main entry point (redirects to login)
├── portal.js                   ← Login/Signup portal (entry point)
├── search.html                 ← Logout redirect (goes back to login)
│
├── student-js.html             ← Student portal (view-only grades)
├── student.js
│
├── teacher-js.html             ← Teacher portal (editable grades)
├── teacher.js
│
├── admin-js.html               ← Admin portal (combined grades management)
├── admin.js
│
├── calendar-js.html            ← Calendar portal
├── calendar.js
│
└── index-js.html               ← Original portal.js loader (can use either this or search.html)
```

---

## Portal Flow & Navigation

### 1. **Entry Point** → `index.html` or `search.html`
   - Opens login/signup portal
   - Users select role: Student, Teacher, or Admin

### 2. **Authentication**
   - **Student Login** → redirects to `student-js.html`
   - **Teacher Login** → redirects to `teacher-js.html`
   - **Admin Login** → redirects to `admin-js.html`
   - Session data stored in `localStorage` (shared across all portals)

### 3. **Logout**
   - All portals have logout button in topbar
   - Clicking logout → redirects to `search.html`
   - `search.html` loads `portal.js` (back to login)
   - Session data cleared from localStorage

### 4. **Sidebar Navigation** (where implemented)
   - Calendar portal has links to Grades and Calendar
   - Admin portal has link to Calendar (see admin.js code)

---

## Shared Data via localStorage

All portals share these keys:

| Key | Purpose | Set By | Used By |
|-----|---------|--------|---------|
| `token` | Session token | portal.js login | All portals |
| `fullName` | User's full name | portal.js signup | All portals (topbar display) |
| `studentId` | Student/User ID | portal.js | All portals |
| `teacher_subject` | Teacher's subject | portal.js signup | teacher.js, student.js |
| `grades_user_name` | User name for grades | admin.js | admin.js topbar |
| `grades_user_role` | User role (admin/teacher/student) | portal.js | All grade portals |
| `portal_logo` | Logo image (base64) | All portals | All portals (sidebar) |
| `grades_logo` | Alternative logo storage | All portals | All portals |
| `grades_panel_*` | Subject rows per panel | admin.js | admin.js |
| `grades_students_*` | Student grades per panel | teacher.js, admin.js | All grade portals |

---

## How to Use

### **Option 1: Start from index.html (Recommended)**
```
Open: c:\Users\Martin\Desktop\portal\index.html
↓
Login Portal loads
↓
Choose role & login
↓
Redirected to appropriate portal
```

### **Option 2: Start from search.html**
```
Same flow as above (search.html loads portal.js)
```

### **Option 3: Direct Access (Development)**
Open portals directly (skips login):
- `student-js.html` - For testing student view
- `teacher-js.html` - For testing teacher editor
- `admin-js.html` - For testing admin dashboard
- `calendar-js.html` - For testing calendar

---

## Demo Login Credentials

### **Student**
- ID: `123456`
- Password: `password123`

### **Teacher**
- ID: `teacher001`
- Password: `teacherpass`

### **Admin**
- Username: `admin`
- Password: `admin123`

(Edit these in `portal.js` `initializeAuth()` function if needed)

---

## Image Setup

### Required Images
Place these in `c:\Users\Martin\Desktop\portal\`:

1. **GIST.png** - Background image
   - Usage: All portals use this as page background
   - Recommended size: 1920x1080 or larger
   - Format: PNG or JPG

2. **gist.jpg** - Logo fallback
   - Usage: Shown if custom logo not uploaded
   - Recommended size: 250x250
   - Format: PNG or JPG, should be square

3. **school.jpg** - Portal.js background (optional)
   - Usage: Login page background
   - Recommended size: 1920x1080

### How to Add Images
1. Copy image files to `c:\Users\Martin\Desktop\portal\`
2. Name them exactly as above (case-sensitive)
3. Refresh browser - they'll load automatically

### Change Logo via UI
- Click "Change logo" button in any portal's sidebar
- Select an image file
- Logo is stored in browser's localStorage as base64
- Persists across browser sessions on same device

---

## Connecting Portals - Summary

✅ **Already Connected:**
- Login portal → Student/Teacher/Admin redirect (based on role)
- All portals → Logout → Back to login
- Student portal → Can navigate to Calendar (if sidebar updated)
- Shared localStorage (user data synced across devices in real-time)

✅ **Session Management:**
- User logs in once
- Token stored in localStorage
- User can navigate between portals without re-login
- Logout clears token and returns to login screen

---

## To Add More Navigation Links

### Example: Add Calendar link to Student Portal

Find this in `student.js`:
```javascript
const nav = document.createElement('nav');
nav.className = 'menu';
nav.setAttribute('aria-label', 'Main menu');
// ... existing menu items
```

Add a Calendar link:
```javascript
const calendarLink = document.createElement('a');
calendarLink.className = 'item';
calendarLink.href = 'calendar-js.html';
calendarLink.textContent = 'Calendar';
nav.appendChild(calendarLink);
```

---

## Troubleshooting

**Issue:** Images not showing
- **Solution:** Ensure GIST.png and gist.jpg are in the same folder as HTML files

**Issue:** Logout not working
- **Solution:** Check that search.html exists and loads portal.js

**Issue:** Profile not updating across portals
- **Solution:** Check browser localStorage isn't disabled; clear browser cache and try again

**Issue:** Portal won't load
- **Solution:** Open browser console (F12) and check for JavaScript errors

---

## File Descriptions

| File | Purpose |
|------|---------|
| `index.html` | Entry point that loads portal.js |
| `search.html` | Logout redirect (loads portal.js) |
| `portal.js` | Login/signup form with 3 roles |
| `student.js` | View-only student grades portal |
| `teacher.js` | Editable teacher grades portal |
| `admin.js` | Combined grades admin dashboard |
| `calendar.js` | Calendar with events management |

All portals are pure JavaScript with dynamic DOM creation (no HTML template files needed except loaders).

---

## Serve Locally (enable fetching `data/*.json`)

Browsers block fetch requests from pages opened with the `file://` protocol. To allow `fetch('data/students.json')` you must serve the project over HTTP.

Recommended quick options (run in `c:\Users\Martin\Desktop\portal`):

- Python 3 (built-in):
```bash
python -m http.server 8000
```
- Node (no global install):
```bash
npx http-server -p 8000
```
- VS Code: install the **Live Server** extension and click **Go Live**.

Then open in your browser:

http://localhost:8000

After serving, refresh the page — the app will be able to fetch files from `data/` and the file-origin CORS errors will disappear.

If you prefer not to run a server, the app already falls back to embedded data so it will still work when opened directly from the filesystem.
