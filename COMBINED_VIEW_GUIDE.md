# Combined Grades & Calendar View

## What's New

Created a **Combined View** that displays **Student Grades (left) + Calendar (right)** side-by-side on one page.

## How to Access

### Option 1: From Student Portal
1. Open `student-js.html`
2. Click "Calendar" link in sidebar
3. This currently takes you to calendar-js.html

### Option 2: Direct Access (Recommended)
Open `combined-js.html` directly in your browser to see both:
- ✅ Your current grades (left panel)
- ✅ Interactive calendar (right panel)

### Option 3: From Calendar Portal
1. Open `calendar-js.html`
2. Click "Grades" link in sidebar
3. Add a link to "Combined View" option

## Portal Navigation

```
index.html or search.html
    ↓
portal.js (Login)
    ↓
Choose role ↓
    ├─ Student → student-js.html (view grades only)
    │   ├─ [Calendar link] → calendar-js.html
    │   └─ [Could add] → combined-js.html
    │
    ├─ Teacher → teacher-js.html (edit grades)
    │   └─ [Calendar link] → calendar-js.html
    │
    └─ Admin → admin-js.html (manage all)
        └─ [Calendar link] → calendar-js.html

Direct Option: combined-js.html (grades + calendar together)
```

## Updated Links

| File | Calendar Link | Points To |
|------|---------------|-----------|
| student.js | Updated ✅ | calendar-js.html |
| calendar.js | Updated ✅ | student-js.html |
| combined.js | NEW | Has both built-in |

## Layout (Combined View)

```
┌─────────────────────────────────────────────────────────┐
│                      TOPBAR (Username + Logout)          │
├──────────┬────────────────────────────────────────────┬─┤
│          │                                            │ │
│ SIDEBAR  │     LEFT: Your Grades                   │ │
│ (Menu)   │   ┌──────────────────────┐              │ │
│          │   │ School Year: ...      │              │ │
│ • Grades │   │ Term: ...             │              │ │
│ • Calen- │   │ Course: ...           │              │ │
│   dar    │   │                       │              │ │
│  Only    │   │ ┌─────────────────┐   │              │ │
│          │   │ │ Subject | Units │   │    RIGHT:    │ │
│          │   │ │ Grades  | Avg   │   │    Calendar  │ │
│          │   │ └─────────────────┘   │              │ │
│          │   │ Weighted Avg: 2.50    │  ┌─────────┐ │ │
│          │   └──────────────────────┘  │ Jan 2026│ │ │
│          │                            │ ┌─────┐ │ │ │
│          │                            │ │  Su │ │ │ │
│          │                            │ │ ..1 │ │ │ │
│          │                            │ │ ..8 │ │ │ │
│          │                            │ └─────┘ │ │ │
│          │                            │ Events  │ │ │
│          │                            └─────────┘ │ │
│          │                                        │ │
└──────────┴────────────────────────────────────────┴─┘
```

## Responsive Behavior

- **Wide screens (1200px+)**: Side-by-side layout
- **Tablets/Narrow (< 1200px)**: Stacked vertically
- **Mobile**: Calendar appears below grades

## Features

✅ **Left Panel (Grades)**
- Current semester/year info
- Subject list with grades
- Weighted average calculation
- View-only interface

✅ **Right Panel (Calendar)**
- Interactive month calendar
- Previous/Next month navigation
- Clickable dates for selection
- Events list (if added)
- Date badge display

✅ **Full Integration**
- Logout button works
- User profile synced from localStorage
- Logo loads from localStorage
- Responsive design

## How to Navigate Between Portals

### From Student-only portal:
```
student-js.html 
    ↓ (click Calendar link)
    ↓
combined-js.html (or calendar-js.html)
```

### From Calendar-only portal:
```
calendar-js.html 
    ↓ (click Grades link)
    ↓
combined-js.html (or student-js.html)
```

### Direct Combined Access:
```
combined-js.html (shows both at once!)
```

## File Structure

```
c:\Users\Martin\Desktop\portal\
├── student-js.html          → Student view (grades only)
├── student.js
│
├── calendar-js.html         → Calendar view (calendar only)
├── calendar.js
│
├── combined-js.html         ← NEW (grades + calendar)
├── combined.js              ← NEW
│
├── admin-js.html            → Admin dashboard
├── admin.js
│
├── teacher-js.html          → Teacher editor
├── teacher.js
│
└── [other files]
```

## How to Add "Combined View" Link to Student Portal

Edit `student.js` and find the calendar link (~line 280):

```javascript
const calendarLink = document.createElement('a');
calendarLink.className = 'item';
calendarLink.href = 'combined-js.html';  // ← Change this
calendarLink.textContent = 'Calendar';
```

Or add BOTH options:

```javascript
const calendarLink = document.createElement('a');
calendarLink.className = 'item';
calendarLink.href = 'combined-js.html';  // ← Combined view (recommended)
calendarLink.textContent = 'Calendar & Grades';

const calendarOnlyLink = document.createElement('a');
calendarOnlyLink.className = 'item';
calendarOnlyLink.href = 'calendar-js.html';
calendarOnlyLink.textContent = 'Calendar Only';

nav.appendChild(calendarLink);
nav.appendChild(calendarOnlyLink);
```

## Quick Links

- **Try combined view**: Open `combined-js.html` in browser
- **Edit links**: Update href in student.js, calendar.js, admin.js
- **Customize layout**: Modify CSS in combined.js `const styles`
- **Add more content**: Edit `createDOM()` function in combined.js

---

**Recommendation**: Use `combined-js.html` as the default view since it shows both grades and calendar together, giving students maximum information on one screen.
