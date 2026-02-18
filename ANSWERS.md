# Your 3 Questions - Answered

## 1️⃣ Do we need to export pictures to the folder?

**Short answer: YES, but no "export" needed - just copy image files there.**

You need to place image files in the folder:
- **GIST.png** — Used as background for all portals (required for background look)
- **gist.jpg** — Logo fallback image (optional, used if custom logo not uploaded)
- **school.jpg** — Used by portal.js login page (optional)

**What to do:**
1. If you have these images, copy them directly to: `c:\Users\Martin\Desktop\portal\`
2. If you don't have them yet, create simple placeholder images and save as GIST.png and gist.jpg
3. All portals will automatically detect and load them

The code already references them by name, so just file in the same folder and they'll work.

---

## 2️⃣ Where can we input the images? How do users add/change images?

**Multiple ways:**

### **Way A: Drop image in sidebar (drag & drop)**
- Open any portal
- Go to sidebar (left side)
- Drag image onto "GIST Logo" circle
- Image replaced instantly, stored in browser

### **Way B: Click "Change logo" button**
- Click "Change logo" button in sidebar
- Select image file from your computer
- Logo updated immediately
- Persists across browser sessions

### **Way C: Stored in localStorage**
- All custom logos stored as base64 in browser's localStorage
- No server needed
- Same logo appears on all portals (shared via localStorage)

### **Way D: Edit image paths in code**
- Modify CSS in each `.js` file where background image is set
- Example in `admin.js`:
  ```javascript
  background-image: url("GIST.png");  // Change this path
  ```
- Could point to subfolder: `url("images/GIST.png")`

---

## 3️⃣ How and where can we connect admin, calendar, search, student, and teacher JS code?

**Good news: They're ALREADY Connected! Here's how:**

### **Navigation Flow:**
```
 User opens index.html or search.html
            ↓
 portal.js (login) loads
            ↓
       User chooses role & logs in
            ↓
 Redirects to correct portal based on role:
    - Student → student-js.html
    - Teacher → teacher-js.html
    - Admin → admin-js.html
            ↓
 All portals share localStorage session data
            ↓
 Click logout → redirects to search.html → loads portal.js again
```

### **Where they connect:**

**1. Portal.js (login portal) - Lines 681, 753, 840**
```javascript
window.location.href = 'teacher-js.html';  // Line 681
window.location.href = 'student-js.html';  // Line 753
window.location.href = 'admin-js.html';    // Line 840
```

**2. All portals (student.js, teacher.js, admin.js) - Logout handlers**
```javascript
window.location.href = 'search.html';  // Redirects to login on logout
```

**3. search.html (logout redirect)**
```html
<script src="portal.js"></script>  <!-- Loads login portal -->
```

**4. Shared Data via localStorage**
All portals read/write same keys:
- `token` — Session token
- `fullName` — User's name
- `studentId` — User ID
- `grades_*` — Grade data

This means:
- User logs in once → token stored
- Can navigate between portals without re-login
- Changes in one portal visible in all portals (student grades updated by teacher portals)

### **To add calendar link to student portal:**

Edit `student.js`, find where nav menu is created (~line 280), add:
```javascript
const calendarLink = document.createElement('a');
calendarLink.className = 'item';
calendarLink.href = 'calendar-js.html';
calendarLink.textContent = 'Calendar';
nav.appendChild(calendarLink);
```

### **To add grades link to calendar portal:**

Edit `calendar.js`, find where nav menu is created (~line 400), add:
```javascript
const gradesLink = document.createElement('a');
gradesLink.className = 'item';
gradesLink.href = 'admin-js.html';  // or student-js.html
gradesLink.textContent = 'Grades';
nav.appendChild(gradesLink);
```

---

## Quick Summary Table

| Question | Answer |
|----------|--------|
| **Where do image files go?** | `c:\Users\Martin\Desktop\portal\` (same folder as HTML files) |
| **What images do we need?** | GIST.png (background), gist.jpg (logo) |
| **How to change logos?** | Click "Change logo" in sidebar, or drag image onto logo circle |
| **Are the portals connected?** | YES - login portal redirects based on role, all share session data, logout goes back to login |
| **Can users navigate between portals?** | YES - add links in sidebar nav menu (code example above) |
| **Do we need search.js?** | NO - search.html is just a redirect file that loads portal.js |

---

## Files You Have

```
✅ index.html           — Main entry (load this to start)
✅ search.html          — Logout redirect (loads portal.js)
✅ portal.js            — Login portal with all 3 roles
✅ student-js.html      — Student portal loader
✅ student.js           — Student grades (view-only)
✅ teacher-js.html      — Teacher portal loader
✅ teacher.js           — Teacher grades (editable)
✅ admin-js.html        — Admin portal loader
✅ admin.js             — Admin dashboard
✅ calendar-js.html     — Calendar loader
✅ calendar.js          — Calendar with events
📌 GIST.png             — ADD THIS (background image)
📌 gist.jpg             — ADD THIS (logo image)
```

Everything except the last 2 image files already exists and is fully functional.
