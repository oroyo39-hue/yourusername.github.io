/**
 * Student Grades Portal - Pure JavaScript Implementation
 * Dynamically creates all HTML elements and applies styles
 */

(function () {
  'use strict';

  // CSS Styles
  const styles = `
    /* Make page scrollable: allow document vertical scrolling and let main content size naturally */
    html, body {
      height: auto;
      min-height: 100%;
      margin: 0;
      padding: 0;
      overflow-y: auto;
    }

    :root {
      --sidebar-width: 260px;
      --brand-green: #024F17;
      --sidebar-dark: #013814;
      --accent-red: #024F17;
      --muted: #6b7280;
      --panel-alpha: 0.94;
    }
    * { box-sizing: border-box; }

    body {
      font-family: Georgia, serif;
      background-image: url("GIST.png");
      background-size: cover;
      background-position: center;
      background-attachment: fixed;
      color: #1f2937;
    }

    .topbar {
      position: fixed;
      left: 0;
      right: 0;
      top: 0;
      height: 56px;
      background: var(--brand-green);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding: 0 18px;
      z-index: 60;
      box-shadow: 0 1px 0 rgba(0,0,0,0.12);
    }
    .topbar .user-info {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: .3px;
    }
    .topbar .user-name { color: #fff; white-space: nowrap; max-width: 360px; overflow: hidden; text-overflow: ellipsis; }

    .lock-wrap { position: relative; display: inline-block; }
    .topbar .lock {
      width: 36px; height: 36px; border-radius: 6px;
      background: rgba(255,255,255,0.95);
      display: inline-flex; align-items:center; justify-content:center;
      color: var(--brand-green); font-weight:700;
      box-shadow: 0 1px 2px rgba(0,0,0,0.15);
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

    .app { display:flex; align-items:flex-start; min-height:100vh; padding-top:56px; }

    .sidebar {
      width:var(--sidebar-width);
      background: rgba(0,0,0,0.45);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      border-right: 1px solid rgba(255,255,255,0.06);
      color:#fff;
      padding:18px;
      display:flex;
      flex-direction:column;
      gap:12px;
      align-self:stretch;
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
      position:relative;
    }
    .logo-wrap img { max-width:100%; max-height:100%; display:block; border-radius:50%; }
    .logo-placeholder { color:var(--brand-green); font-weight:700; font-size:14px; text-align:center; padding:8px; }

    nav.menu { margin-top:6px; border-top:1px solid rgba(255,255,255,0.06); padding-top:12px; flex:1; overflow:auto; }
    nav .item { display:block; padding:12px 10px; color:rgba(255,255,255,0.95); text-decoration:none; border-radius:6px; margin:6px 4px; }
    nav .item:hover { background:rgba(255,255,255,0.03); }
    nav .item.active { background:var(--accent-red); color:#fff; box-shadow: inset 0 -3px rgba(0,0,0,0.08); }

    main.content { flex:1; padding: 84px 28px 28px 28px; min-height: calc(100vh - 56px); overflow:auto; }
    .container { max-width:1100px; margin:0 auto; }

    .panel { background: rgba(255,255,255,var(--panel-alpha)); border-radius:8px; box-shadow:0 6px 16px rgba(31,41,55,0.06); padding:18px; margin-bottom:18px; }
    h2 { margin:0 0 4px 0; color:#111827; text-align:left; font-size:16px; font-weight:600; }
    .panel-subtitle { margin: 0 0 12px 0; color:#000; font-size:20px; font-weight:700; text-transform:uppercase; letter-spacing:0.5px; }
    .meta { display:flex; gap:12px; flex-wrap:wrap; justify-content:flex-start; margin-bottom:12px; }
    .meta .item { background:#f8fafc; padding:10px 14px; border-radius:8px; font-size:14px; color:#111827; min-width:140px; text-align:center; }

    table { width:100%; border-collapse:collapse; margin-top:8px; table-layout: fixed; }
    thead { background:var(--brand-green); color:#fff; }
    th, td { padding:10px 12px; border-bottom:1px solid #eef2f7; text-align:left; font-size:14px; vertical-align:middle; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    th { font-weight:700; }
    td.right { text-align:right; }

    .stats { display:flex; gap:18px; justify-content:flex-end; align-items:center; margin-top:8px; }
    .stat { background:#f8fafc; padding:8px 12px; border-radius:8px; font-size:14px; color:#111827; min-width:140px; text-align:center; }

    @media (max-width:900px) {
      .sidebar { display:none; }
      main.content { padding: 90px 14px 14px 14px; }
    }

    /* Student help widget styles (namespaced to avoid affecting layout) */
    .gd-help { position: fixed; right: 18px; bottom: 18px; width: 64px; height: 64px; border-radius: 999px; background: linear-gradient(180deg,#00c66a,#016a34); color: white; display:flex; align-items:center; justify-content:center; font-weight:800; cursor:pointer; z-index:2147483000; box-shadow: 0 12px 30px rgba(0,0,0,0.25); transition: transform .16s ease, box-shadow .16s ease, width .18s ease, height .18s ease, border-radius .18s ease; overflow: visible; }
    .gd-help:hover { transform: translateY(-6px); box-shadow: 0 18px 40px rgba(0,0,0,0.3); }
    .gd-help.gd-expanded { width: 360px; height: 420px; border-radius: 12px; padding: 12px; flex-direction: column; align-items: stretch; justify-content: flex-start; }

    .gd-hdr{ display:flex; align-items:center; justify-content:space-between; gap:12px; color:#fff; }
    .gd-avatar{ width:44px; height:44px; border-radius:8px; background: rgba(255,255,255,0.12); display:flex; align-items:center; justify-content:center; font-weight:900; }
    .gd-title{ font-weight:900; font-size:15px; }
    .gd-sub{ font-size:12px; opacity:0.95; margin-top:2px; }

    .gd-body{ margin-top:10px; display:flex; flex-direction:column; gap:8px; flex:1 1 auto; color:#062215; }
    .gd-messages{ flex:1 1 auto; overflow:auto; background:#fff; padding:10px; border-radius:8px; border:1px solid rgba(0,0,0,0.04); white-space:normal; word-break:break-word; }
    .gd-msg{ margin:6px 0; padding:8px 10px; border-radius:12px; font-size:14px; line-height:1.3; white-space:normal; word-break:break-word; }
    .gd-msg.gd-bot{ background:#eaf9ef; color:#023a12; font-weight:700; align-self:flex-start; }
    .gd-msg.gd-user{ background:#f3f4f6; color:#111827; font-weight:600; align-self:flex-end; }

    .gd-controls{ display:flex; gap:8px; margin-top:8px; align-items:center; }
    .gd-input{ flex:1; padding:10px; border-radius:8px; border:1px solid #e6f4ea; font-size:14px; }
    .gd-send{ background:#016a34; color:#fff; border:0; padding:10px 12px; border-radius:8px; cursor:pointer; font-weight:800; }
    .gd-chips{ display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; }
    .gd-chip{ background:#e9fff0; color:#016a34; padding:6px 10px; border-radius:999px; border:1px solid rgba(2,79,23,0.06); cursor:pointer; font-weight:800; font-size:13px; }
    .gd-close{ background:transparent; border:0; color:#fff; font-weight:900; font-size:16px; cursor:pointer; }
    @media (max-width:420px){ .gd-help.gd-expanded{ width:92%; right:4%; bottom:10px; height:64vh; } }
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

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"]/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;'
    }[c]));
  }

  // Sample data
  const sampleRows = [
    { code: 'OLSTEMGP23LAB', title: 'GENERAL PHYSICS 2 (LABORATORY)', prof: 'CALDOZA, RYAN POTOT', units: 2.35, section: 'LFCOSH233M006', avgPercent: 98, status: 'Completed' },
    { code: 'OLSTEMOJT', title: 'WORK IMMERSION', prof: 'CALDOZA, RYAN POTOT', units: 4.70, section: 'LFCOSH233M006', avgPercent: 91, status: 'Completed' },
    { code: 'OLHRES23', title: 'RESEARCH PROJECT', prof: 'TABANGCURA, KRISTI MARIE', units: 4.70, section: 'LFCOSH233M006', avgPercent: 85, status: 'Completed' }
  ];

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
    if (percent === null || percent === undefined || percent === '') return '—';
    const p = parseFloat(percent);
    if (isNaN(p)) return '—';
    const gp = percentToGradePoint(p);
    return `${gp} (${Math.round(p)})`;
  }

  // Create DOM structure
  function createDOM() {
    // Topbar
    const topbar = document.createElement('div');
    topbar.className = 'topbar';
    topbar.setAttribute('role', 'banner');
    topbar.setAttribute('aria-label', 'Top bar');

    const userInfo = document.createElement('div');
    userInfo.className = 'user-info';
    userInfo.setAttribute('role', 'navigation');
    userInfo.setAttribute('aria-label', 'User');

    const userName = document.createElement('div');
    userName.className = 'user-name';
    userName.id = 'topbar-user';
    userName.textContent = 'AUSTRIA, MARTIN JOE MARABE';

    const lockWrap = document.createElement('div');
    lockWrap.className = 'lock-wrap';
    lockWrap.setAttribute('aria-hidden', 'false');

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
    userInfo.appendChild(userName);
    userInfo.appendChild(lockWrap);
    topbar.appendChild(userInfo);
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
    logoImg.alt = 'logo';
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
    gradesLink.href = 'student-js.html';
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
        rows: [sampleRows[0]]
      },
      {
        id: 'B',
        title: 'Midterm',
        schoolYear: '2025-2026',
        course: 'Senior High School - Academic Track',
        yearLevel: 'Grade 12',
        rows: [sampleRows[1]]
      },
      {
        id: 'C',
        title: 'Pre-Final',
        schoolYear: '2025-2026',
        course: 'Senior High School - Academic Track',
        yearLevel: 'Grade 12',
        rows: [sampleRows[2]]
      },
      {
        id: 'D',
        title: 'Finals',
        schoolYear: '2025-2026',
        course: 'Senior High School - Academic Track',
        yearLevel: 'Grade 12',
        rows: [sampleRows[0]]
      },
      {
        id: 'E',
        title: 'Finals',
        schoolYear: '2025-2026',
        course: 'Senior High School - Academic Track',
        yearLevel: 'Grade 12',
        rows: [sampleRows[0]]
      }
    ];

    panelsData.forEach(panelData => {
      const panel = document.createElement('div');
      panel.className = 'panel';
      panel.setAttribute('data-panel', panelData.id);
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-label', `Grades panel ${panelData.id}`);

      const h2 = document.createElement('h2');
      h2.className = 'panel-title';
      h2.setAttribute('aria-label', `Panel ${panelData.id} title`);
      h2.textContent = panelData.title;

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
      meta.setAttribute('aria-label', 'Panel metadata');

      const metaItems = [
        { label: 'School Year', value: panelData.schoolYear },
        { label: 'Course', value: panelData.course },
        { label: 'Year Level', value: panelData.yearLevel },
        { label: 'Enrollment Status', value: '—' }
      ];

      metaItems.forEach(item => {
        const metaItem = document.createElement('div');
        metaItem.className = 'item';
        metaItem.setAttribute('role', 'listitem');
        metaItem.innerHTML = `<strong>${escapeHtml(item.label)}</strong><div class="small">${escapeHtml(item.value)}</div>`;
        meta.appendChild(metaItem);
      });

      const table = document.createElement('table');
      table.className = 'grades-table';
      table.setAttribute('aria-label', `Grades table ${panelData.id}`);

      const thead = document.createElement('thead');
      const headerRow = document.createElement('tr');
      const headers = ['#', 'Subject Title', 'Professor', 'Units', 'Section', 'Average', 'Grade Status', ''];
      const headerWidths = ['40px', 'auto', '220px', '80px', '140px', '140px', '120px', '40px'];

      headers.forEach((header, idx) => {
        const th = document.createElement('th');
        th.style.width = headerWidths[idx];
        th.textContent = header;
        if (header === 'Units' || header === 'Average') th.className = 'right';
        headerRow.appendChild(th);
      });
      thead.appendChild(headerRow);
      table.appendChild(thead);

      const tbody = document.createElement('tbody');
      tbody.id = `panel-${panelData.id}-body`;

      panelData.rows.forEach((row, idx) => {
        const tr = document.createElement('tr');
        const avgDisplay = formatAverageDisplay(row.avgPercent);
        tr.innerHTML = `
          <td>${idx + 1}</td>
          <td>${escapeHtml(row.title)}</td>
          <td>${escapeHtml(row.prof)}</td>
          <td class="right">${row.units.toFixed(2)}</td>
          <td>${escapeHtml(row.section)}</td>
          <td class="right"><span class="avg-display">${escapeHtml(avgDisplay)}</span></td>
          <td>${escapeHtml(row.status)}</td>
          <td></td>
        `;
        tbody.appendChild(tr);
      });

      table.appendChild(tbody);

      const stats = document.createElement('div');
      stats.className = 'stats';
      stats.style.marginTop = '12px';

      const totalUnitsDiv = document.createElement('div');
      totalUnitsDiv.className = 'stat';
      totalUnitsDiv.innerHTML = `<strong>Total Units</strong><div class="small" data-total-units>0.00</div>`;

      const weightedAvgDiv = document.createElement('div');
      weightedAvgDiv.className = 'stat';
      weightedAvgDiv.innerHTML = `<strong>Weighted Avg</strong><div class="small" data-weighted-avg>—</div>`;

      stats.appendChild(totalUnitsDiv);
      stats.appendChild(weightedAvgDiv);

      panel.appendChild(h2);
      panel.appendChild(meta);
      panel.appendChild(table);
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
    widget.id = 'gdStudentHelp';
    widget.className = 'gd-help';
    widget.setAttribute('role', 'dialog');
    widget.setAttribute('aria-label', 'Student Help');

    const collapsed = document.createElement('div');
    collapsed.id = 'gdStuCollapsed';
    collapsed.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:20px';
    collapsed.textContent = '❓';

    const expanded = document.createElement('div');
    expanded.id = 'gdStuExpanded';
    expanded.style.cssText = 'display:none;width:100%;height:100%;flex-direction:column;color:#fff';

    const header = document.createElement('div');
    header.className = 'gd-hdr';

    const headerLeft = document.createElement('div');
    headerLeft.style.cssText = 'display:flex;gap:10px;align-items:center';

    const avatar = document.createElement('div');
    avatar.className = 'gd-avatar';
    avatar.textContent = 'ST';

    const titleDiv = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'gd-title';
    title.textContent = 'Student Help';

    const subtitle = document.createElement('div');
    subtitle.className = 'gd-sub';
    subtitle.textContent = 'Grades & access';

    titleDiv.appendChild(title);
    titleDiv.appendChild(subtitle);
    headerLeft.appendChild(avatar);
    headerLeft.appendChild(titleDiv);

    const headerRight = document.createElement('div');
    const closeBtn = document.createElement('button');
    closeBtn.id = 'gdStuClose';
    closeBtn.className = 'gd-close';
    closeBtn.setAttribute('aria-label', 'Close help');
    closeBtn.textContent = '✕';

    headerRight.appendChild(closeBtn);
    header.appendChild(headerLeft);
    header.appendChild(headerRight);

    const body = document.createElement('div');
    body.className = 'gd-body';

    const messages = document.createElement('div');
    messages.id = 'gdStuMessages';
    messages.className = 'gd-messages';
    messages.setAttribute('role', 'log');
    messages.setAttribute('aria-live', 'polite');

    const chips = document.createElement('div');
    chips.className = 'gd-chips';
    chips.id = 'gdStuChips';

    const chipTexts = [
      'No grades showing',
      "Can't view other students' grades",
      "Can't see my subject",
      'Grades out of date',
      'Account or login issue'
    ];

    chipTexts.forEach(text => {
      const chip = document.createElement('button');
      chip.className = 'gd-chip';
      chip.setAttribute('data-q', text);
      chip.textContent = text + '?';
      chips.appendChild(chip);
    });

    const controls = document.createElement('div');
    controls.className = 'gd-controls';

    const input = document.createElement('input');
    input.id = 'gdStuInput';
    input.className = 'gd-input';
    input.placeholder = "Describe your problem (e.g. 'No grades showing')";
    input.setAttribute('aria-label', 'Help input');

    const send = document.createElement('button');
    send.id = 'gdStuSend';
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

  // Calculate panel stats
  function recalcPanelViewOnly(panel) {
    if (!panel) return;
    const tbody = panel.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    let totalUnits = 0, weightedPercentSum = 0;

    rows.forEach(tr => {
      const unitsText = tr.cells[4]?.innerText.trim() || '';
      const avgText = tr.cells[6]?.innerText.trim() || '';
      const percentMatch = avgText.match(/\((\d{1,3})\)/);
      const percent = percentMatch ? parseFloat(percentMatch[1]) : NaN;
      const units = parseFloat(unitsText.replace(',', '.')) || 0;
      totalUnits += units;
      if (!isNaN(percent)) weightedPercentSum += units * percent;
    });

    const totalEl = panel.querySelector('[data-total-units]');
    const weightedEl = panel.querySelector('[data-weighted-avg]');

    if (totalEl) totalEl.textContent = totalUnits ? totalUnits.toFixed(2) : '0.00';

    if (weightedEl) {
      if (!totalUnits || weightedPercentSum === 0) {
        weightedEl.textContent = '—';
      } else {
        const weightedPercent = weightedPercentSum / totalUnits;
        weightedEl.textContent = formatAverageDisplay(weightedPercent);
      }
    }
  }

  // Initialize panels
  function initializePanels() {
    const panels = ['A', 'B', 'C'];
    panels.forEach((panel, idx) => {
      recalcPanelViewOnly(qs(`[data-panel="${panel}"]`));
    });
  }

  // Initialize logout behavior
  function initializeLogout() {
    const logoutBtn = document.getElementById('logout-btn');
    const lock = document.getElementById('topbar-lock');

    if (!logoutBtn || !lock) return;

    function doLogout() {
      try {
        localStorage.removeItem('token');
        localStorage.removeItem('studentId');
        localStorage.removeItem('fullName');
        localStorage.removeItem('grades_user_name');
        localStorage.removeItem('grades_user_role');
        localStorage.removeItem('userRole');
      } catch (e) { }
      window.location.href = 'index.html';
    }

    logoutBtn.addEventListener('click', (ev) => {
      ev.preventDefault();
      doLogout();
    });

    lock.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        logoutBtn.focus();
      }
    });

    lock.addEventListener('click', () => {
      logoutBtn.focus();
    });
  }

  // Initialize user data
  function initializeUserData() {
    try {
      const stored = localStorage.getItem('fullName') || '';
      if (stored) qs('#topbar-user').textContent = stored;
    } catch (e) { }

    try {
      const data = localStorage.getItem('grades_logo');
      if (data) {
        const img = qs('#logoImg');
        img.src = data;
        img.style.display = '';
        qs('#logoPlaceholder').style.display = 'none';
      }
    } catch (e) { }
  }

  // Load grades from IndexedDB
  async function loadStudentGradesFromDB() {
    try {
      const studentId = localStorage.getItem('studentId');
      if (!studentId) {
        console.log('No student ID found');
        return [];
      }

      // Wait for database to be ready
      if (typeof db === 'undefined' || !db.isReady) {
        console.log('Database not ready, waiting...');
        return [];
      }

      // Get grades for this student
      const grades = await db.getStudentGrades(studentId);
      console.log('Loaded grades for student:', studentId, grades);

      // Convert grades to row format
      const rows = grades.map(grade => ({
        code: grade.subject,
        title: grade.subject,
        prof: grade.teacherId,
        units: 3.0,
        section: 'DEFAULT',
        avgPercent: grade.score,
        status: grade.score >= 75 ? 'Completed' : 'In Progress'
      }));

      return rows;
    } catch (error) {
      console.error('Error loading grades from database:', error);
      return [];
    }
  }

  // Update panels with loaded grades
  async function updatePanelsWithGrades() {
    try {
      const rows = await loadStudentGradesFromDB();
      
      if (rows.length === 0) {
        console.log('No grades found for this student');
        return;
      }

      // Update the panel data
      const panelBodies = document.querySelectorAll('[id^="panel-"][id$="-body"]');
      panelBodies.forEach((tbody, panelIndex) => {
        // Clear existing rows
        tbody.innerHTML = '';

        // Add new rows from database
        rows.forEach((row, rowIdx) => {
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td>${rowIdx + 1}</td>
            <td>${escapeHtml(row.code)}</td>
            <td>${escapeHtml(row.title)}</td>
            <td>${escapeHtml(row.prof)}</td>
            <td class="right">${row.units.toFixed(2)}</td>
            <td>${escapeHtml(row.section)}</td>
            <td class="center">${formatAverageDisplay(row.avgPercent)}</td>
            <td class="center">${escapeHtml(row.status)}</td>
            <td></td>
          `;
          tbody.appendChild(tr);
        });
      });
    } catch (error) {
      console.error('Error updating panels:', error);
    }
  }

  // Help Desk Widget Logic
  function initializeHelpDeskWidget() {
    const widget = document.getElementById('gdStudentHelp');
    const collapsed = document.getElementById('gdStuCollapsed');
    const expanded = document.getElementById('gdStuExpanded');
    const messages = document.getElementById('gdStuMessages');
    const input = document.getElementById('gdStuInput');
    const send = document.getElementById('gdStuSend');
    const closeBtn = document.getElementById('gdStuClose');
    const chips = document.querySelectorAll('.gd-chip');

    const KB = [
      {
        patterns: [/no grades?/i, /grades not showing?/i],
        answer: "Check term, refresh, and confirm you're in the right account. If still missing ask your teacher to publish grades."
      },
      {
        patterns: [/can't view other students/i, /other students?/i],
        answer: "Other students' grades are private. Request a class summary from the teacher."
      },
      {
        patterns: [/can't see my subject/i, /subject missing?/i],
        answer: "Verify enrollment and allow processing time. Contact registrar or teacher with your Student ID and subject code."
      },
      {
        patterns: [/grades out of date/i, /old grades?/i],
        answer: "Try clearing cache or using a private window. If still old, ask your teacher to save/publish updates."
      },
      {
        patterns: [/login/i, /account/i, /forgot password?/i],
        answer: "Ensure your Student ID and password match your signup (demo stores locally). For production use Forgot Password or contact support."
      }
    ];

    const FALLBACK = "Try: 'No grades showing', 'Can't see my subject', 'Can't view other students' grades', or 'Account issue'.";
    const CHAT_KEY = 'gd_help_student_chat_v1';

    function normalizeQuestionMark(text) {
      if (!text) return text;
      text = String(text).trim();
      if (/[?？]$/.test(text)) return text;
      return text + '?';
    }

    function saveChat() {
      try {
        const nodes = messages.querySelectorAll('.gd-stu-msg');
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
      d.className = 'gd-stu-msg ' + (who === 'bot' ? 'gd-bot' : 'gd-user');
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

    function answerQuestion(q) {
      if (!q || !q.trim()) {
        appendMsg("Please type your question (e.g. 'No grades showing').", 'bot');
        saveChat();
        return;
      }

      const displayedQ = normalizeQuestionMark(q);
      appendMsg(displayedQ, 'user');
      saveChat();

      const typing = document.createElement('div');
      typing.className = 'gd-stu-msg gd-bot';
      typing.textContent = '…';
      messages.appendChild(typing);
      messages.scrollTop = messages.scrollHeight;

      setTimeout(() => {
        typing.remove();
        const ans = findAnswer(q) || FALLBACK;
        appendMsg(ans, 'bot');
        saveChat();
      }, 300 + Math.random() * 300);
    }

    const INTRO = "Hi — Student Help. Ask about grades or login.";

    let expandedState = false;

    function expand() {
      if (expandedState) return;
      widget.classList.add('gd-expanded');
      collapsed.style.display = 'none';
      expanded.style.display = 'flex';
      if (!loadChat()) {
        messages.innerHTML = '';
        appendMsg(INTRO, 'bot');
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

    widget.addEventListener('pointerenter', expand);
    widget.addEventListener('pointerleave', collapse);

    chips.forEach(c => {
      c.addEventListener('click', (ev) => {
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
          input.value = '';
          answerQuestion(q);
        }, 120);
      });
    });

    send.addEventListener('click', () => {
      const q = (input.value || '').trim();
      input.value = '';
      answerQuestion(q);
      input.focus();
    });

    input.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        const q = (input.value || '').trim();
        input.value = '';
        answerQuestion(q);
        input.focus();
      }
    });

    closeBtn?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      collapse();
    });

    collapse();
  }

  // Initialize everything when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', async function () {
      injectStyles();
      createDOM();
      createHelpDeskWidget();
      initializePanels();
      initializeLogout();
      initializeUserData();
      initializeHelpDeskWidget();
      
      // Load grades from database after a short delay to ensure DB is ready
      setTimeout(async () => {
        await updatePanelsWithGrades();
      }, 500);
    });
  } else {
    injectStyles();
    createDOM();
    createHelpDeskWidget();
    initializePanels();
    initializeLogout();
    initializeUserData();
    initializeHelpDeskWidget();
    
    // Load grades from database after a short delay to ensure DB is ready
    setTimeout(async () => {
      await updatePanelsWithGrades();
    }, 500);
  }
})();
