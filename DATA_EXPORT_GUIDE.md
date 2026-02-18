# Data Export Guide

Your GIST Portal now has **three ways to export and download your data** as JSON files.

---

## 1. 📥 Export Button in Student/Teacher Dashboard

### For Students:
1. **Log in** as a student
2. Look at the top-right corner next to **"🔒 Log out"**
3. Hover over the **"🔒"** lock icon
4. Click **"Export Data"**
5. Your data will download as: `student-YOURID-[timestamp].json`

### For Teachers:
1. **Log in** as a teacher
2. Look at the top-right corner next to **"🔒 Log out"**
3. Hover over the **"🔒"** lock icon
4. Click **"Export Data"**
5. Your data will download as: `teacher-YOURID-[timestamp].json`

**What's included:**
- Your profile information (name, email, ID, subject, grade)
- All your grades/records
- Export timestamp

---

## 2. 💻 Download ALL Data (Browser Console)

To download **all students, teachers, and grades** at once:

1. Open your browser's **Developer Tools** (Press `F12`)
2. Go to the **Console** tab
3. Copy and paste this command:

```javascript
db.downloadAllData();
```

4. Press **Enter**
5. A file will download: `gist-portal-backup-[timestamp].json`

**What's included:**
- All student records
- All teacher records
- All grade records
- Export timestamp

---

## 3. 🔍 View Data in Browser Storage (No Download)

To view your data without downloading, use Developer Tools:

1. Open **Developer Tools** (Press `F12`)
2. Go to **Application** tab
3. In the left menu, click **IndexedDB** → **GistPortal**

### View Students:
- Click **students** → You'll see all student records

### View Teachers:
- Click **teachers** → You'll see all teacher records

### View Grades:
- Click **grades** → You'll see all grade entries

---

## 📄 Exported File Format

### Student Export Example:
```json
{
  "student": {
    "id": "TVET-C0001-2023",
    "name": "AUSTRIA, MARTIN JOE MARABE",
    "email": "martin@school.edu",
    "grade": 11,
    "status": "active"
  },
  "grades": [
    {
      "id": 1,
      "studentId": "TVET-C0001-2023",
      "teacherId": "T001",
      "subject": "General Physics 2",
      "score": 95,
      "gradePoint": 1.25,
      "semester": "A",
      "period": "2026-02-11T10:30:00.000Z"
    }
  ],
  "exportDate": "2026-02-11T10:30:00.000Z"
}
```

### Teacher Export Example:
```json
{
  "teacher": {
    "id": "T001",
    "name": "CALDOZA, RYAN POTOT",
    "email": "ryan@school.edu",
    "subject": "General Physics 2",
    "status": "active"
  },
  "grades": [
    {
      "id": 1,
      "studentId": "TVET-C0001-2023",
      "teacherId": "T001",
      "subject": "General Physics 2",
      "score": 95,
      "gradePoint": 1.25,
      "semester": "A",
      "period": "2026-02-11T10:30:00.000Z"
    }
  ],
  "exportDate": "2026-02-11T10:30:00.000Z"
}
```

---

## 💾 Saving Downloaded Files

### On Windows:
- Files download to your **Downloads** folder by default
- Right-click the file and select **"Save as"** to choose a different location

### On Mac:
- Files download to your **Downloads** folder
- Click the download icon in your browser to access it

### Organizing Your Backups:
1. Create a folder: **"GIST Portal Backups"**
2. Move downloaded files there
3. Label with dates for easy tracking

---

## 📤 Importing Data (Restore)

If you need to **restore data from a backup**:

1. Open Developer Tools (Press `F12`)
2. Go to **Console** tab
3. Copy and paste:

```javascript
// First, read your backup file
fetch('path/to/your/backup-file.json')
  .then(r => r.json())
  .then(data => db.importData(data))
  .then(() => alert('✅ Data restored successfully!'))
  .catch(e => alert('❌ Error: ' + e.message));
```

4. Replace `path/to/your/backup-file.json` with your actual file path

---

## 🔒 Data Privacy & Security

- **Exported files are plain text JSON** - anyone with the file can read your data
- **Passwords are included** - store backup files securely!
- **Only your device has your data** - no server storage by default
- **Consider encrypting** sensitive backups

---

## Troubleshooting Export

### "Database not ready" error:
- Refresh the page and try again
- Wait 2-3 seconds for the database to initialize

### Export button not appearing:
- Make sure you're logged in
- Try refreshing the page
- Check browser console for errors (F12 → Console)

### File didn't download:
- Check your browser's download settings
- Try opening the browser's download manager (Ctrl+Shift+J)
- Disable any ad blockers that might be blocking downloads

---

## Use Cases

### 1. Regular Backups
Export your complete data monthly to keep backups safe

### 2. Record Keeping
Download student grades at end of semester for records

### 3. Data Transfers
Export data from one device/browser and import on another

### 4. Compliance
Keep records for audits or documentation requirements

---

**Need Help?** Check your browser console (F12) for any error messages that can help diagnose issues.
