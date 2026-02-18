/**
 * Teacher Grades Portal - Pure JavaScript Implementation
 * Dynamically creates all HTML elements and applies styles
 */

(function () {
  'use strict';

  // CSS Styles
  const styles = `
    :root {
      --sidebar-width: 260px;
      --brand-green: #024F17;
      --muted: #6b7280;
      --panel-alpha: 0.94;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Georgia, serif;
      background-image: url("GIST.png");
      background-size: cover;
      background-position: center;
      background-attachment: fixed;
      min-height: 100vh;
      color: #1f2937;
    }

    /* Topbar */
    .topbar {
      position: fixed; left:0; right:0; top:0; height:56px;
      background: var(--brand-green); color:#fff;
      display:flex; align-items:center; justify-content:space-between;
      padding:0 18px; z-index:60; box-shadow:0 1px 0 rgba(0,0,0,0.12);
    }
    .topbar-left { display:flex; align-items:center; gap:10px; }
    .user-subject { text-transform:uppercase; font-size:14px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-right:6px; opacity:0.95; font-weight:700;}
    .topbar-right { display:flex; align-items:center; gap:10px; font-weight:600; }
    .user-name { text-transform:uppercase; font-size:14px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:360px; }

    /* Lock + logout UI */
    .lock-wrap { position: relative; display: inline-block; }
    .lock {
      width:36px;height:36px;border-radius:6px;background:rgba(255,255,255,0.95);
      display:inline-flex;align-items:center;justify-content:center;color:var(--brand-green);font-weight:700; margin-left:8px;
      cursor: pointer;
    }
    .logout-btn {
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      padding: 8px 10px;
      border-radius: 6px;
      background: #fff;
      color: #024F17;
      border: 1px solid rgba(0,0,0,0.06);
      box-shadow: 0 6px 12px rgba(0,0,0,0.12);
      font-weight:700;
      cursor: pointer;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transform: translateY(-6px);
      transition: opacity .12s ease, transform .12s ease;
      z-index: 200;
    }
    .lock-wrap:hover .logout-btn,
    .lock-wrap:focus-within .logout-btn {
      opacity: 1;
      pointer-events: auto;
      transform: translateY(0);
    }

    .app { display:flex; min-height:100vh; }

    /* Sidebar */
    .sidebar {
      width:var(--sidebar-width); margin-top:56px;
      background: rgba(0,0,0,0.45); padding:18px; color:#fff;
      backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
      display:flex; flex-direction:column; gap:12px; min-height: calc(100vh - 56px);
      border-right:1px solid rgba(255,255,255,0.06);
    }
    .brand { text-align:center; }
    .brand h1 { margin:4px 0; font-size:18px; line-height:1; }
    .brand p { margin:0; font-size:12px; opacity:0.95; }
    
    .logo-wrap {
      margin:12px auto;
      width:170px; height:170px;
      background: rgba(255,255,255,0.92);
      border-radius:50%; padding:10px;
      display:flex; align-items:center; justify-content:center; overflow:hidden;
      box-shadow:0 3px 8px rgba(0,0,0,0.12);
      position:relative; cursor:pointer;
    }
    .logo-wrap img { max-width:100%; max-height:100%; display:block; border-radius:50%; }
    .logo-placeholder { color:var(--brand-green); font-weight:700; text-align:center; padding:8px; }

    .logo-actions { display:none; }

    .btn { background:#fff; color:var(--brand-green); border:0; padding:8px 12px; border-radius:6px; cursor:pointer; font-weight:600; font-size:13px; }
    .btn.secondary { background:transparent; color:var(--brand-green); border:1px solid rgba(2,79,23,0.12); }

    nav.menu { margin-top:6px; border-top:1px solid rgba(255,255,255,0.06); padding-top:12px; flex:1; }
    nav .item { display:block; padding:12px 10px; color:rgba(255,255,255,0.95); text-decoration:none; border-radius:6px; margin:6px 4px; }
    nav .item.active { background:var(--brand-green); color:#fff; box-shadow: inset 0 -3px rgba(0,0,0,0.08); }

    main.content { flex:1; padding: 84px 28px 28px 28px; height:100vh; overflow:auto; }
    .container { max-width:1100px; margin:0 auto; }

    .panel { background: rgba(255,255,255,var(--panel-alpha)); border-radius:8px; padding:18px; margin-bottom:18px; box-shadow:0 6px 16px rgba(31,41,55,0.06); }
    .panel h2 { margin:0 0 4px 0; color:#111827; text-align:left; display:inline-block; font-size:16px; font-weight:600; }
    .panel-subtitle { margin: 0 0 12px 0; color:#000; font-size:20px; font-weight:700; text-transform:uppercase; letter-spacing:0.5px; display:block; }
    .panel-title[contenteditable="true"] { display:inline-block; padding:6px 8px; border-radius:6px; min-width:180px; cursor:text; }

    .meta { display:flex; gap:12px; flex-wrap:wrap; justify-content:flex-start; margin-bottom:12px; }
    .meta .item { background:#f8fafc; padding:10px 14px; border-radius:8px; font-size:14px; color:#111827; min-width:140px; text-align:center; }
    .meta .small[contenteditable="true"] { min-width:90px; padding:6px 8px; border-radius:6px; background:transparent; border:1px solid transparent; cursor:text; }
    .controls { display:flex; gap:8px; flex-wrap:wrap; justify-content:flex-start; margin-bottom:12px; align-items:center; }

    .students-area { margin-top:8px; background:rgba(255,255,255,0.98); padding:12px; border-radius:8px; box-shadow:0 6px 12px rgba(0,0,0,0.04); }
    .students-controls { display:flex; gap:8px; align-items:center; margin-bottom:8px; }
    .students-wrapper { margin-top:6px; }
    .students-table { width:100%; border-collapse:collapse; }
    .students-table thead { background:var(--brand-green); color:#fff; }
    .students-table th, .students-table td { padding:8px; border:1px solid #e6eef0; font-size:13px; text-align:left; vertical-align:middle; }
    .students-table input[type="number"], .students-table input[type="text"] { width:100%; padding:6px 8px; border-radius:6px; border:1px solid #d1d5db; box-sizing:border-box; font-size:13px; }
    .small-muted { font-size:12px; color:var(--muted); }
    .tiny-btn { padding:6px 8px; border-radius:6px; background:#fff; border:1px solid #cfcfcf; cursor:pointer; }
    .danger { background:#ffecec; border-color:#ffbcbc; }

    .stats { display:flex; gap:18px; justify-content:flex-end; align-items:center; margin-top:8px; }
    .stat { background:#f8fafc; padding:8px 12px; border-radius:8px; font-size:14px; color:#111827; min-width:140px; text-align:center; }

    @media (max-width:900px) {
      .sidebar { display:none; }
      main.content { padding: 90px 14px 14px 14px; }
    }

    /* Teacher help widget */
    .gd-help {
      position: fixed;
      right: 18px;
      bottom: 18px;
      width: 64px;
      height: 64px;
      border-radius: 999px;
      background: linear-gradient(180deg,#00c66a,#016a34);
      color: white;
      display:flex;
      align-items:center;
      justify-content:center;
      font-weight:800;
      cursor:pointer;
      z-index: 2147483000;
      box-shadow: 0 12px 30px rgba(0,0,0,0.25);
      transition: transform .16s ease, box-shadow .16s ease, width .18s ease, height .18s ease, border-radius .18s ease;
      overflow: visible;
    }
    .gd-help:hover { transform: translateY(-6px); box-shadow: 0 18px 40px rgba(0,0,0,0.3); }
    .gd-help.gd-expanded { width: 380px; height: 460px; border-radius: 12px; padding: 12px; flex-direction: column; align-items: stretch; justify-content: flex-start; }
    .gd-hdr { display:flex; align-items:center; justify-content:space-between; gap:12px; color:#fff; }
    .gd-avatar { width:44px; height:44px; border-radius:8px; background: rgba(255,255,255,0.12); display:flex; align-items:center; justify-content:center; font-weight:900; }
    .gd-title { font-weight:900; font-size:15px; }
    .gd-sub { font-size:12px; opacity:0.95; margin-top:2px; }
    .gd-body { margin-top:10px; display:flex; flex-direction:column; gap:8px; flex:1 1 auto; color:#062215; }
    .gd-messages { flex:1 1 auto; overflow:auto; background:#fff; padding:10px; border-radius:8px; border:1px solid rgba(0,0,0,0.04); }
    .gd-msg { margin:6px 0; padding:8px 10px; border-radius:12px; max-width:84%; font-size:14px; line-height:1.3; }
    .gd-msg.gd-bot { background:#eaf9ef; color:#023a12; font-weight:700; align-self:flex-start; }
    .gd-msg.gd-user { background:#f3f4f6; color:#111827; font-weight:600; align-self:flex-end; }
    .gd-controls { display:flex; gap:8px; margin-top:8px; align-items:center; }
    .gd-input { flex:1; padding:10px; border-radius:8px; border:1px solid #fff2df; font-size:14px; }
    .gd-send { background:#016a34; color:#fff; border:0; padding:10px 12px; border-radius:8px; cursor:pointer; font-weight:800; }
    .gd-chips { display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; }
    .gd-chip { background:#e9fff0; color:#016a34; padding:6px 10px; border-radius:999px; border:1px solid rgba(2,79,23,0.06); cursor:pointer; font-weight:800; font-size:13px; }
    .gd-close { background:transparent; border:0; color:#fff; font-weight:900; font-size:16px; cursor:pointer; }
    @media (max-width:420px) { .gd-help.gd-expanded { width:92%; right:4%; bottom:10px; height:64vh; } }
  `;

  // Inject styles
  function injectStyles() {
    const styleEl = document.createElement('style');
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);
  }

  // Utility functions
  const qs = s => document.querySelector(s);
  const qsa = s => Array.from(document.querySelectorAll(s));

  function percentToGradePoint(p) {
    if (p >= 98) return '1.00';
    if (p >= 95) return '1.25';
    if (p >= 92) return '1.50';
    if (p >= 89) return '1.75';
    if (p >= 86) return '2.00';
    if (p >= 83) return '2.25';
    if (p >= 80) return '2.50';
    if (p >= 77) return '2.75';
    if (p >= 75) return '3.00';
    return '5.00';
  }

  function formatAverageDisplay(percent) {
    if (percent === '' || percent === null || percent === undefined) return '—';
    const p = parseFloat(percent);
    if (isNaN(p)) return '—';
    const gp = percentToGradePoint(p);
    return `${gp} (${Math.round(p)})`;
  }

  function computeRemarks(grade) {
    if (grade === '' || typeof grade === 'undefined' || grade === null || isNaN(grade)) return '—';
    return grade >= 75 ? 'Pass' : 'Fail';
  }

  function studentsStorageKey(panelId) {
    return `grades_students_${panelId}`;
  }

  function saveStudents(panelId, students) {
    // Save to localStorage
    try {
      localStorage.setItem(studentsStorageKey(panelId), JSON.stringify(students));
    } catch (e) { }

    // Also save to IndexedDB
    saveStudentsToDatabase(panelId, students);
  }

  async function saveStudentsToDatabase(panelId, students) {
    try {
      // Check if database is ready
      if (typeof db === 'undefined' || !db.isReady) {
        console.log('Database not ready, skipping save');
        return;
      }

      const teacherId = localStorage.getItem('studentId') || 'unknown-teacher';
      const subject = localStorage.getItem('teacher_subject') || 'General';

      // Save each student's grade as a grade record
      for (const student of students) {
        if (student.id && typeof student.grade !== 'undefined' && student.grade !== '') {
          try {
            await db.addGrade({
              studentId: student.id,
              teacherId: teacherId,
              subject: subject,
              score: parseFloat(student.grade),
              gradePoint: percentToGradePoint(student.grade),
              semester: 'A',
              period: new Date().toISOString()
            });
          } catch (error) {
            console.error('Error saving grade for student', student.id, error);
          }
        }
      }

      console.log('Grades saved to database');
    } catch (error) {
      console.error('Error saving students to database:', error);
    }
  }

  function loadStudents(panelId) {
    try {
      const s = localStorage.getItem(studentsStorageKey(panelId));
      return s ? JSON.parse(s) : [];
    } catch (e) {
      return [];
    }
  }

  // Create DOM structure
  function createDOM() {
    // Topbar
    const topbar = document.createElement('div');
    topbar.className = 'topbar';
    topbar.setAttribute('role', 'banner');
    topbar.setAttribute('aria-label', 'Top bar');

    const topbarLeft = document.createElement('div');
    topbarLeft.className = 'topbar-left';

    const userSubject = document.createElement('div');
    userSubject.className = 'user-subject';
    userSubject.setAttribute('data-default', '');

    topbarLeft.appendChild(userSubject);

    const topbarRight = document.createElement('div');
    topbarRight.className = 'topbar-right';
    topbarRight.setAttribute('role', 'navigation');
    topbarRight.setAttribute('aria-label', 'User');

    const userName = document.createElement('div');
    userName.className = 'user-name';
    userName.setAttribute('data-default', 'AUSTRIA, MARTIN JOE MARABE');
    userName.textContent = 'AUSTRIA, MARTIN JOE MARABE';

    const lockWrap = document.createElement('div');
    lockWrap.className = 'lock-wrap';

    const lock = document.createElement('div');
    lock.id = 'topbar-lock';
    lock.className = 'lock';
    lock.title = 'Account locked / secure';
    lock.setAttribute('tabindex', '0');
    lock.setAttribute('role', 'button');
    lock.setAttribute('aria-label', 'Account actions');
    lock.textContent = '🔒';

    const logoutBtn = document.createElement('button');
    logoutBtn.id = 'logout-btn';
    logoutBtn.className = 'logout-btn';
    logoutBtn.setAttribute('aria-label', 'Log out');
    logoutBtn.textContent = 'Log out';

    lockWrap.appendChild(lock);
    lockWrap.appendChild(logoutBtn);
    topbarRight.appendChild(userName);
    topbarRight.appendChild(lockWrap);
    topbar.appendChild(topbarLeft);
    topbar.appendChild(topbarRight);
    document.body.appendChild(topbar);

    // App container
    const app = document.createElement('div');
    app.className = 'app';

    // Sidebar
    const sidebar = document.createElement('aside');
    sidebar.className = 'sidebar';
    sidebar.setAttribute('role', 'navigation');
    sidebar.setAttribute('aria-label', 'Main sidebar');

    const brand = document.createElement('div');
    brand.className = 'brand';

    const brandH1 = document.createElement('h1');
    brandH1.textContent = 'GIST + Academic';

    const brandP = document.createElement('p');
    brandP.textContent = 'GIST School Management System';

    brand.appendChild(brandH1);
    brand.appendChild(brandP);

    const logoWrap = document.createElement('div');
    logoWrap.id = 'logoWrap';
    logoWrap.className = 'logo-wrap';
    logoWrap.title = 'Institution logo';

    const logoImg = document.createElement('img');
    logoImg.id = 'logoImg';
    logoImg.alt = 'GIST Logo';
    logoImg.src = 'gist.jpg';

    const logoPlaceholder = document.createElement('div');
    logoPlaceholder.id = 'logoPlaceholder';
    logoPlaceholder.className = 'logo-placeholder';
    logoPlaceholder.textContent = 'GIST Logo';
    logoPlaceholder.style.display = 'none';

    logoWrap.appendChild(logoImg);
    logoWrap.appendChild(logoPlaceholder);

    const nav = document.createElement('nav');
    nav.className = 'menu';
    nav.setAttribute('aria-label', 'Main menu');

    const gradesLink = document.createElement('a');
    gradesLink.className = 'item active';
    gradesLink.href = 'teacher-js.html';
    gradesLink.setAttribute('aria-current', 'page');
    gradesLink.textContent = 'Grades';

    const calendarLink = document.createElement('a');
    calendarLink.className = 'item';
    calendarLink.href = 'calendar-js.html';
    calendarLink.textContent = 'Calendar';

    nav.appendChild(gradesLink);
    nav.appendChild(calendarLink);

    sidebar.appendChild(brand);
    sidebar.appendChild(logoWrap);
    sidebar.appendChild(nav);

    // Main content
    const main = document.createElement('main');
    main.className = 'content';
    main.setAttribute('role', 'main');

    const container = document.createElement('div');
    container.className = 'container';

    // Create panels
    const panelsData = [
      {
        id: 'A',
        title: '2nd Year - 1st Semester',
        subtitle: 'Prelim',
        schoolYear: '2025-2026',
        course: 'ITS - Academic Track',
        yearLevel: 'COLLAGE',
        enrollmentStatus: '—'
      },
      {
        id: 'B',
        title: 'Midterm',
        schoolYear: '2025-2026',
        course: 'Senior High School - Academic Track',
        yearLevel: 'Grade 12',
        enrollmentStatus: '—'
      },
      {
        id: 'C',
        title: 'Pre-Final',
        schoolYear: '2025-2026',
        course: 'Senior High School - Academic Track',
        yearLevel: 'Grade 12',
        enrollmentStatus: '—'
      },
      {
        id: 'D',
        title: 'Finals',
        schoolYear: '2025-2026',
        course: 'Senior High School - Academic Track',
        yearLevel: 'Grade 12',
        enrollmentStatus: '—'
      },
      {
        id: 'E',
        title: 'Finals',
        schoolYear: '2025-2026',
        course: 'Senior High School - Academic Track',
        yearLevel: 'Grade 12',
        enrollmentStatus: '—'
      }
    ];

    panelsData.forEach(panelData => {
      const panel = document.createElement('div');
      panel.className = 'panel';
      panel.setAttribute('data-panel', panelData.id);
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-label', `Grades panel ${panelData.id}`);

      const h2 = document.createElement('h2');
      const titleSpan = document.createElement('span');
      titleSpan.className = 'panel-title';
      titleSpan.setAttribute('contenteditable', 'true');
      titleSpan.setAttribute('data-panel', panelData.id);
      titleSpan.textContent = panelData.title;
      h2.appendChild(titleSpan);

      panel.appendChild(h2);

      if (panelData.subtitle) {
        const subtitle = document.createElement('p');
        subtitle.className = 'panel-subtitle';
        subtitle.textContent = panelData.subtitle;
        panel.appendChild(subtitle);
      }

      const meta = document.createElement('div');
      meta.className = 'meta';
      meta.setAttribute('role', 'list');

      const metaData = [
        { label: 'School Year', key: 'school-year', value: panelData.schoolYear },
        { label: 'Course', key: 'course', value: panelData.course },
        { label: 'Year Level', key: 'year-level', value: panelData.yearLevel },
        { label: 'Enrollment Status', key: 'enrollment-status', value: panelData.enrollmentStatus }
      ];

      metaData.forEach(item => {
        const metaItem = document.createElement('div');
        metaItem.className = 'item';
        metaItem.setAttribute('role', 'listitem');

        const strong = document.createElement('strong');
        strong.textContent = item.label;

        const smallDiv = document.createElement('div');
        smallDiv.className = 'small';
        smallDiv.setAttribute('contenteditable', 'true');
        smallDiv.setAttribute('data-meta', item.key);
        smallDiv.setAttribute('data-panel', panelData.id);
        smallDiv.textContent = item.value;

        metaItem.appendChild(strong);
        metaItem.appendChild(smallDiv);
        meta.appendChild(metaItem);
      });

      const controls = document.createElement('div');
      controls.className = 'controls';
      controls.setAttribute('aria-hidden', 'false');

      const actions = [
        { text: 'Add Row', action: 'add-student', secondary: false },
        { text: 'Export CSV', action: 'export-students', secondary: false },
        { text: 'Export JSON', action: 'export-students-json', secondary: false },
        { text: 'Save Panel', action: 'save-students', secondary: false },
        { text: 'Load Students', action: 'load-students', secondary: true }
      ];

      actions.forEach(a => {
        const btn = document.createElement('button');
        btn.className = a.secondary ? 'btn secondary' : 'btn';
        btn.setAttribute('data-action', a.action);
        btn.textContent = a.text;
        controls.appendChild(btn);
      });

      const studentsArea = document.createElement('div');
      studentsArea.className = 'students-area';
      studentsArea.setAttribute('aria-live', 'polite');

      const studentsControls = document.createElement('div');
      studentsControls.className = 'students-controls';

      const smallMuted = document.createElement('div');
      smallMuted.className = 'small-muted';
      smallMuted.textContent = 'Students — enter names and their grade for this panel. Converted grade shows (GP (percent)).';

      studentsControls.appendChild(smallMuted);

      const studentsWrapper = document.createElement('div');
      studentsWrapper.className = 'students-wrapper';

      studentsArea.appendChild(studentsControls);
      studentsArea.appendChild(studentsWrapper);

      const stats = document.createElement('div');
      stats.className = 'stats';
      stats.style.marginTop = '12px';

      const totalStudentsDiv = document.createElement('div');
      totalStudentsDiv.className = 'stat';
      totalStudentsDiv.innerHTML = '<strong>Students</strong><div class="small" data-total-students>0</div>';

      const classAvgDiv = document.createElement('div');
      classAvgDiv.className = 'stat';
      classAvgDiv.innerHTML = '<strong>Class Average</strong><div class="small" data-class-avg>—</div>';

      stats.appendChild(totalStudentsDiv);
      stats.appendChild(classAvgDiv);

      panel.appendChild(h2);
      panel.appendChild(meta);
      panel.appendChild(controls);
      panel.appendChild(studentsArea);
      panel.appendChild(stats);
      container.appendChild(panel);
    });

    main.appendChild(container);
    app.appendChild(sidebar);
    app.appendChild(main);
    document.body.appendChild(app);
  }

  // Create Help Desk Widget
  function createHelpDeskWidget() {
    const widget = document.createElement('div');
    widget.id = 'gdTeacherHelp';
    widget.className = 'gd-help';
    widget.setAttribute('role', 'dialog');
    widget.setAttribute('aria-label', 'Teacher Help');
    widget.setAttribute('tabindex', '0');

    const collapsed = document.createElement('div');
    collapsed.id = 'gdTCollapsed';
    collapsed.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:20px';
    collapsed.textContent = '🛠';

    const expanded = document.createElement('div');
    expanded.id = 'gdTExpanded';
    expanded.style.cssText = 'display:none;width:100%;height:100%;flex-direction:column;color:#fff';

    const header = document.createElement('div');
    header.className = 'gd-hdr';

    const headerLeft = document.createElement('div');
    headerLeft.style.cssText = 'display:flex;gap:10px;align-items:center';

    const avatar = document.createElement('div');
    avatar.className = 'gd-avatar';
    avatar.textContent = 'TC';

    const titleDiv = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'gd-title';
    title.textContent = 'Teacher Help';

    const subtitle = document.createElement('div');
    subtitle.className = 'gd-sub';
    subtitle.textContent = 'Editing & student management';

    titleDiv.appendChild(title);
    titleDiv.appendChild(subtitle);
    headerLeft.appendChild(avatar);
    headerLeft.appendChild(titleDiv);

    const headerRight = document.createElement('div');
    const closeBtn = document.createElement('button');
    closeBtn.id = 'gdTClose';
    closeBtn.className = 'gd-close';
    closeBtn.setAttribute('aria-label', 'Close help');
    closeBtn.textContent = '✕';

    headerRight.appendChild(closeBtn);
    header.appendChild(headerLeft);
    header.appendChild(headerRight);

    const body = document.createElement('div');
    body.className = 'gd-body';

    const messages = document.createElement('div');
    messages.id = 'gdTMessages';
    messages.className = 'gd-messages';
    messages.setAttribute('role', 'log');
    messages.setAttribute('aria-live', 'polite');

    const chips = document.createElement('div');
    chips.className = 'gd-chips';
    chips.id = 'gdTChips';

    const chipTexts = [
      "Can't edit grades",
      "Can't add student name",
      'Student is incomplete',
      'Rows disappear after save',
      'Permission error'
    ];

    chipTexts.forEach(text => {
      const chip = document.createElement('button');
      chip.className = 'gd-chip';
      chip.setAttribute('data-q', text);
      chip.textContent = text;
      chips.appendChild(chip);
    });

    const controls = document.createElement('div');
    controls.className = 'gd-controls';

    const input = document.createElement('input');
    input.id = 'gdTInput';
    input.className = 'gd-input';
    input.placeholder = "Describe your problem (e.g. 'Can't add student name')";
    input.setAttribute('aria-label', 'Help input');

    const send = document.createElement('button');
    send.id = 'gdTSend';
    send.className = 'gd-send';
    send.setAttribute('aria-label', 'Send');
    send.textContent = 'Ask';

    controls.appendChild(input);
    controls.appendChild(send);

    const footer = document.createElement('div');
    footer.style.cssText = 'font-size:12px;color:rgba(255,255,255,0.9);margin-top:6px';
    footer.textContent = 'Automated answers (local only)';

    body.appendChild(messages);
    body.appendChild(chips);
    body.appendChild(controls);
    body.appendChild(footer);

    expanded.appendChild(header);
    expanded.appendChild(body);

    widget.appendChild(collapsed);
    widget.appendChild(expanded);
    document.body.appendChild(widget);
  }

  // Render students table for a panel
  function renderStudentsForPanel(panelId) {
    const panel = document.querySelector(`.panel[data-panel="${panelId}"]`);
    if (!panel) return;
    const wrapper = panel.querySelector('.students-wrapper');
    const students = loadStudents(panelId);

    const tbl = document.createElement('table');
    tbl.className = 'students-table';

    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');
    ['#', 'Student ID', 'Student Name', 'Grade', 'Converted', 'Remarks', 'Actions'].forEach(h => {
      const th = document.createElement('th');
      th.textContent = h;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    tbl.appendChild(thead);

    const tbody = document.createElement('tbody');

    students.forEach((st, i) => {
      const tr = document.createElement('tr');

      const idxTd = document.createElement('td');
      idxTd.textContent = i + 1;
      tr.appendChild(idxTd);

      const idTd = document.createElement('td');
      const idInput = document.createElement('input');
      idInput.type = 'text';
      idInput.value = st.id || '';
      idInput.addEventListener('input', () => {
        st.id = idInput.value;
        saveStudents(panelId, students);
      });
      idTd.appendChild(idInput);
      tr.appendChild(idTd);

      const nameTd = document.createElement('td');
      const nameInput = document.createElement('input');
      nameInput.type = 'text';
      nameInput.value = st.name || '';
      nameInput.addEventListener('input', () => {
        st.name = nameInput.value;
        saveStudents(panelId, students);
      });
      nameTd.appendChild(nameInput);
      tr.appendChild(nameTd);

      const gradeTd = document.createElement('td');
      const gradeInput = document.createElement('input');
      gradeInput.type = 'number';
      gradeInput.step = '0.01';
      gradeInput.min = '0';
      gradeInput.max = '100';
      gradeInput.value = (typeof st.grade !== 'undefined' && st.grade !== null) ? st.grade : '';
      gradeInput.addEventListener('input', () => {
        const v = gradeInput.value;
        st.grade = (v === '') ? '' : parseFloat(v);
        saveStudents(panelId, students);
        convTd.textContent = formatAverageDisplay(st.grade);
        remarksTd.textContent = computeRemarks(st.grade);
        updatePanelStats(panelId);
      });
      gradeTd.appendChild(gradeInput);
      tr.appendChild(gradeTd);

      const convTd = document.createElement('td');
      convTd.textContent = formatAverageDisplay(st.grade);
      tr.appendChild(convTd);

      const remarksTd = document.createElement('td');
      remarksTd.textContent = computeRemarks(st.grade);
      tr.appendChild(remarksTd);

      const actionsTd = document.createElement('td');
      const delBtn = document.createElement('button');
      delBtn.className = 'tiny-btn danger';
      delBtn.textContent = 'Remove';
      delBtn.addEventListener('click', () => {
        const idx = students.indexOf(st);
        if (idx >= 0) {
          students.splice(idx, 1);
          saveStudents(panelId, students);
          renderStudentsForPanel(panelId);
          updatePanelStats(panelId);
        }
      });
      actionsTd.appendChild(delBtn);
      tr.appendChild(actionsTd);

      tbody.appendChild(tr);
    });

    tbl.appendChild(tbody);

    wrapper.innerHTML = '';
    wrapper.appendChild(tbl);

    updatePanelStats(panelId);
  }

  // Update panel statistics
  function updatePanelStats(panelId) {
    const panel = document.querySelector(`.panel[data-panel="${panelId}"]`);
    if (!panel) return;
    const students = loadStudents(panelId);
    const totalEl = panel.querySelector('[data-total-students]');
    const avgEl = panel.querySelector('[data-class-avg]');

    const numericGrades = (students || []).map(s => (typeof s.grade === 'number' ? s.grade : NaN)).filter(g => !isNaN(g));
    const count = students.length;
    if (totalEl) totalEl.textContent = count;
    if (avgEl) {
      if (!numericGrades.length) avgEl.textContent = '—';
      else {
        const sum = numericGrades.reduce((a, b) => a + b, 0);
        const avgPercent = sum / numericGrades.length;
        avgEl.textContent = formatAverageDisplay(avgPercent);
      }
    }
  }

  // Export functions
  function exportStudentsCsv(panelId) {
    const students = loadStudents(panelId);
    const headers = ['Student ID', 'Student Name', 'Grade (pct)', 'Converted (GP)', 'Remarks'];
    const lines = [headers.join(',')];
    students.forEach(s => {
      const pct = (typeof s.grade === 'number') ? s.grade.toFixed(2) : '';
      const conv = (typeof s.grade === 'number') ? percentToGradePoint(s.grade) + ` (${Math.round(s.grade)})` : '';
      const row = [s.id || '', s.name || '', pct, conv, computeRemarks(s.grade)];
      const esc = row.map(v => {
        const str = String(v || '');
        return (str.includes('"') || str.includes(',') || str.includes('\n')) ? `"${str.replace(/"/g, '""')}"` : str;
      });
      lines.push(esc.join(','));
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `students-${panelId}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportStudentsJson(panelId) {
    const students = loadStudents(panelId);
    const out = students.map(s => ({
      id: s.id || '',
      name: s.name || '',
      grade_percent: (typeof s.grade === 'number') ? s.grade : null,
      converted: (typeof s.grade === 'number') ? percentToGradePoint(s.grade) + ` (${Math.round(s.grade)})` : null,
      remarks: computeRemarks(s.grade)
    }));
    const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `students-${panelId}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // Initialize event delegations
  function initializeEventDelegation() {
    document.body.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const panel = btn.closest('.panel');
      if (!panel) return;
      const panelId = panel.dataset.panel;
      const action = btn.getAttribute('data-action');

      if (action === 'add-student') {
        const arr = loadStudents(panelId);
        arr.push({ id: '', name: '', grade: '' });
        saveStudents(panelId, arr);
        renderStudentsForPanel(panelId);
        updatePanelStats(panelId);
        setTimeout(() => {
          const last = panel.querySelector('.students-wrapper tbody tr:last-child');
          if (last) {
            const nameInput = last.querySelector('td:nth-child(3) input');
            if (nameInput) nameInput.focus();
          }
        }, 50);
      } else if (action === 'export-students') {
        exportStudentsCsv(panelId);
      } else if (action === 'export-students-json') {
        exportStudentsJson(panelId);
      } else if (action === 'save-students') {
        try {
          const arr = loadStudents(panelId);
          saveStudents(panelId, arr);
          alert('Panel saved.');
        } catch (e) {
          alert('Save failed');
        }
      } else if (action === 'load-students') {
        renderStudentsForPanel(panelId);
        updatePanelStats(panelId);
      }
    });
  }

  // Update topbar from storage
  function updateTopbarFromStorage() {
    try {
      const nameRaw = localStorage.getItem('fullName') || localStorage.getItem('grades_user_name') || '';
      const subjectRaw = localStorage.getItem('teacher_subject') || '';
      const subjEl = document.querySelector('.topbar .user-subject');
      const nameEl = document.querySelector('.topbar .user-name');
      if (subjEl) {
        if (subjectRaw && subjectRaw.trim()) {
          subjEl.textContent = subjectRaw.trim().toUpperCase();
          subjEl.style.display = 'block';
        } else {
          subjEl.textContent = '';
          subjEl.style.display = 'none';
        }
      }
      if (nameEl) nameEl.textContent = nameRaw ? nameRaw.toUpperCase() : nameEl.getAttribute('data-default') || '';
    } catch (e) { }
  }

  // Initialize logout
  function initializeLogout() {
    const logoutBtn = document.getElementById('logout-btn');
    const lock = document.getElementById('topbar-lock');

    if (!logoutBtn || !lock) return;

    logoutBtn.addEventListener('click', (ev) => {
      ev.preventDefault();
      try {
        localStorage.removeItem('token');
        localStorage.removeItem('studentId');
        localStorage.removeItem('fullName');
        localStorage.removeItem('grades_user_name');
        localStorage.removeItem('grades_user_role');
      } catch (e) { }
      window.location.href = 'index.html';
    });

    // Export button
    const exportBtn = document.getElementById('export-btn');
    lock.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        logoutBtn.focus();
      }
    });

    lock.addEventListener('click', () => logoutBtn.focus());
  }

  // Initialize Help Desk
  function initializeHelpDeskWidget() {
    const widget = document.getElementById('gdTeacherHelp');
    const collapsed = document.getElementById('gdTCollapsed');
    const expanded = document.getElementById('gdTExpanded');
    const messages = document.getElementById('gdTMessages');
    const input = document.getElementById('gdTInput');
    const send = document.getElementById('gdTSend');
    const closeBtn = document.getElementById('gdTClose');
    const chips = document.querySelectorAll('.gd-chip');

    const KB = [
      {
        patterns: [/can't edit/i, /cannot edit/i, /edit grades/i],
        answer: "If you can't edit, confirm panel is not locked and you have teacher permissions. Try refreshing, check browser console for errors, and ensure you press 'Save Panel' after edits. If permissions are missing, contact admin."
      },
      {
        patterns: [/can't add student/i, /add student name/i, /add row/i],
        answer: "Use 'Add Row' to insert a student. If rows disappear after saving, check localStorage availability, or export (CSV) before saving as backup. Try in private mode to rule out extension interference."
      },
      {
        patterns: [/student incomplete/i, /incomplete/i],
        answer: "Incomplete status usually indicates missing grade components or requirements. Check the student's entries and required assessments; consult registrar if student submitted requirements but still marked incomplete."
      },
      {
        patterns: [/rows disappear/i, /saved but gone/i],
        answer: "If rows disappear after save, ensure localStorage isn't blocked, check console for quota errors, and export CSV before trying again. Also test in another browser/profile."
      },
      {
        patterns: [/permission/i, /access denied/i],
        answer: "Permission errors mean your account lacks the needed role. Confirm you're logged in with a teacher account created via Teacher Sign Up. For production, ask admin to grant grading rights."
      }
    ];

    const FALLBACK = "Try: 'Can't edit grades', 'Can't add student name', 'Student is incomplete', 'Rows disappear after save', or 'Permission error'.";
    const CHAT_KEY = 'gd_help_teacher_chat_v1';

    function saveChat() {
      try {
        const nodes = messages.querySelectorAll('.gd-t-msg');
        const arr = Array.from(nodes).map(n => ({
          who: n.classList.contains('gd-bot') ? 'bot' : 'user',
          text: n.textContent
        }));
        sessionStorage.setItem(CHAT_KEY, JSON.stringify(arr));
      } catch (e) { }
    }

    function loadChat() {
      try {
        const raw = sessionStorage.getItem(CHAT_KEY);
        if (!raw) return false;
        const arr = JSON.parse(raw);
        messages.innerHTML = '';
        arr.forEach(m => appendMsg(m.text, m.who));
        return true;
      } catch (e) {
        return false;
      }
    }

    function appendMsg(text, who = 'bot') {
      const d = document.createElement('div');
      d.className = 'gd-t-msg ' + (who === 'bot' ? 'gd-bot' : 'gd-user');
      d.textContent = text;
      messages.appendChild(d);
      messages.scrollTop = messages.scrollHeight;
    }

    function findAnswer(q) {
      const s = (q || '').toLowerCase();
      if (!s.trim()) return null;
      for (const item of KB) {
        for (const re of item.patterns) {
          if (re.test(s)) return item.answer;
        }
      }
      return null;
    }

    function answerQuestion(q, opts) {
      if (!q || !q.trim()) {
        appendMsg("Please describe the issue (e.g. 'Can't edit grades').", 'bot');
        saveChat();
        return;
      }

      const qTrim = String(q).trim();
      const base = qTrim.replace(/[。\.!?！\s]+$/u, '');
      const userDisplay = base + '?';

      appendMsg(userDisplay, 'user');
      saveChat();

      const typing = document.createElement('div');
      typing.className = 'gd-t-msg gd-bot';
      typing.textContent = '…';
      messages.appendChild(typing);
      messages.scrollTop = messages.scrollHeight;

      setTimeout(() => {
        typing.remove();
        let ans = findAnswer(base) || FALLBACK;
        if (opts && opts.appendQuestionMarkToBot) {
          ans = String(ans).replace(/[。\.!?！\s]+$/u, '') + '?';
        }
        appendMsg(ans, 'bot');
        saveChat();
      }, 350 + Math.random() * 500);
    }

    let expandedState = false;

    function expand() {
      if (expandedState) return;
      widget.classList.add('gd-expanded');
      collapsed.style.display = 'none';
      expanded.style.display = 'flex';
      if (!loadChat()) {
        messages.innerHTML = '';
        appendMsg("Hi — I'm the Teacher Help Desk. Ask about editing grades, adding students, or permission issues.");
        saveChat();
      }
      expandedState = true;
      setTimeout(() => input.focus(), 120);
    }

    function collapse() {
      if (!expandedState) return;
      widget.classList.remove('gd-expanded');
      collapsed.style.display = 'flex';
      expanded.style.display = 'none';
      expandedState = false;
    }

    widget.addEventListener('pointerenter', () => expand());
    widget.addEventListener('pointerleave', () => collapse());

    send.addEventListener('click', () => {
      const q = (input.value || '').trim();
      input.value = '';
      answerQuestion(q);
    });

    input.addEventListener('keydown', ev => {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        const q = (input.value || '').trim();
        input.value = '';
        answerQuestion(q);
      }
    });

    chips.forEach(c => {
      c.addEventListener('click', () => {
        const q = c.getAttribute('data-q') || c.textContent;
        try {
          input.value = q;
          input.focus();
        } catch (e) { }

        try {
          sessionStorage.removeItem(CHAT_KEY);
          messages.innerHTML = '';
        } catch (e) { }

        setTimeout(() => {
          const toSend = (input.value || '').trim() || q;
          input.value = '';
          answerQuestion(toSend, { appendQuestionMarkToBot: true });
        }, 120);
      });
    });

    closeBtn?.addEventListener('click', ev => {
      ev.stopPropagation();
      collapse();
    });

    collapse();
  }

  // Initialize everything
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      injectStyles();
      createDOM();
      createHelpDeskWidget();
      const panels = ['A', 'B', 'C'];
      panels.forEach(p => {
        renderStudentsForPanel(p);
        updatePanelStats(p);
      });
      initializeEventDelegation();
      updateTopbarFromStorage();
      initializeLogout();
      initializeHelpDeskWidget();

      // Load logo
      const logoImg = document.getElementById('logoImg');
      const logoPlaceholder = document.getElementById('logoPlaceholder');
      if (logoImg) {
        logoImg.src = 'gist.jpg';
        logoImg.onload = () => {
          logoImg.style.display = 'block';
          if (logoPlaceholder) logoPlaceholder.style.display = 'none';
        };
        logoImg.onerror = () => {
          logoImg.style.display = 'none';
          if (logoPlaceholder) logoPlaceholder.style.display = 'block';
        };
      }

      // Listen for storage changes
      window.addEventListener('storage', (e) => {
        if (!e.key) return;
        if (e.key === 'fullName' || e.key === 'grades_user_name' || e.key === 'teacher_subject') {
          updateTopbarFromStorage();
        }
        if (e.key && e.key.startsWith('grades_students_')) {
          const panelId = e.key.replace('grades_students_', '');
          renderStudentsForPanel(panelId);
          updatePanelStats(panelId);
        }
      });

      // Save before unload
      window.addEventListener('beforeunload', () => {
        panels.forEach(panelId => {
          const arr = loadStudents(panelId);
          saveStudents(panelId, arr);
        });
      });
    });
  } else {
    injectStyles();
    createDOM();
    createHelpDeskWidget();
    const panels = ['A', 'B', 'C'];
    panels.forEach(p => {
      renderStudentsForPanel(p);
      updatePanelStats(p);
    });
    initializeEventDelegation();
    updateTopbarFromStorage();
    initializeLogout();
    initializeHelpDeskWidget();

    const logoImg = document.getElementById('logoImg');
    const logoPlaceholder = document.getElementById('logoPlaceholder');
    if (logoImg) {
      logoImg.src = 'gist.jpg';
      logoImg.onload = () => {
        logoImg.style.display = 'block';
        if (logoPlaceholder) logoPlaceholder.style.display = 'none';
      };
      logoImg.onerror = () => {
        logoImg.style.display = 'none';
        if (logoPlaceholder) logoPlaceholder.style.display = 'block';
      };
    }

    window.addEventListener('storage', (e) => {
      if (!e.key) return;
      if (e.key === 'fullName' || e.key === 'grades_user_name' || e.key === 'teacher_subject') {
        updateTopbarFromStorage();
      }
      if (e.key && e.key.startsWith('grades_students_')) {
        const panelId = e.key.replace('grades_students_', '');
        renderStudentsForPanel(panelId);
        updatePanelStats(panelId);
      }
    });

    window.addEventListener('beforeunload', () => {
      panels.forEach(panelId => {
        const arr = loadStudents(panelId);
        saveStudents(panelId, arr);
      });
    });
  }
})();
