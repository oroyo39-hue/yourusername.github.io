(function(){
  'use strict';

  /* =====================
     Utilities
     ===================== */
  const qs = s => document.querySelector(s);
  const qsa = s => Array.from(document.querySelectorAll(s));

  /* =====================
     CSS Injection
     ===================== */
  function injectStyles(){
    const style = document.createElement('style');
    style.textContent = `
      :root{
        --sidebar-width: 260px;
        --brand-green: #024F17;
        --sidebar-dark: #013814;
        --accent-red: #024F17;
        --muted: #6b7280;
        --panel-alpha: 0.94;
      }
      *{box-sizing:border-box}
      html,body{height:100%;margin:0;font-family:Georgia,serif;color:#1f2937}

      body{
        background-image: url("GIST.png");
        background-size: cover;
        background-position:center;
        background-attachment: fixed;
        background-color: #efefef;
      }
      body::after{
        content:""; position:fixed; inset:0; background: rgba(255,255,255,0.14); pointer-events:none; z-index:0;
      }

      .topbar{
        position:fixed; left:0; right:0; top:0; height:56px;
        background:var(--brand-green); color:#fff;
        display:flex; align-items:center; justify-content:flex-end;
        padding:0 18px; z-index:100; box-shadow:0 1px 0 rgba(0,0,0,0.12);
      }
      .topbar .user-info{ display:flex; gap:10px; align-items:center; font-weight:600; text-transform:uppercase; }
      .topbar .lock{ width:36px; height:36px; border-radius:6px; background:rgba(255,255,255,0.95); display:inline-flex;align-items:center;justify-content:center;color:var(--brand-green); font-weight:700; }

      .app{ display:flex; min-height:100vh; position:relative; z-index:10; }

      aside.sidebar{
        width:var(--sidebar-width);
        position:fixed; left:0; top:56px; bottom:0;
        background: rgba(0,0,0,0.45);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        border-right:1px solid rgba(255,255,255,0.06);
        color:#fff;
        padding:18px;
        display:flex; flex-direction:column; gap:12px;
        z-index:90;
        overflow:auto;
      }
      .brand { text-align:center; }
      .brand h1, .brand p { margin:4px 0; }
      .logo-wrap { margin:12px auto; width:170px; height:170px; background: rgba(255,255,255,0.92); border-radius:50%; padding:10px; display:flex; align-items:center; justify-content:center; overflow:hidden; box-shadow:0 3px 8px rgba(0,0,0,0.12); }
      .logo-wrap img { max-width:100%; max-height:100%; display:block; border-radius:50%; }
      .logo-placeholder { color:var(--brand-green); font-weight:700; font-size:14px; text-align:center; padding:8px; }

      .logo-actions { display:flex; gap:8px; justify-content:center; margin-top:6px; }
      .btn { background:#fff; color:var(--brand-green); border:0; padding:8px 12px; border-radius:6px; cursor:pointer; font-weight:600; font-size:13px; }
      .btn.secondary { background:transparent; color:rgba(255,255,255,0.95); border:1px solid rgba(255,255,255,0.06); }

      nav.menu { margin-top:6px; border-top:1px solid rgba(255,255,255,0.06); padding-top:12px; flex:1; }
      nav .item { display:flex; align-items:center; justify-content:space-between; padding:12px 10px; color:rgba(255,255,255,0.95); text-decoration:none; border-radius:6px; margin:6px 4px; }
      nav .item:hover { background: rgba(255,255,255,0.06); cursor:pointer; }
      nav .item.active { }
      nav .item.sidebar-selected {
        background: #0b5f2f;
        box-shadow: 0 6px 18px rgba(7,35,120,0.08);
      }
      .badge {
        background: rgba(255,255,255,0.1);
        color: #fff;
        padding:4px 8px;
        border-radius:12px;
        font-size:12px;
        border:1px solid rgba(255,255,255,0.06);
        min-width:62px;
        text-align:center;
      }
      .item.sidebar-selected .badge {
        background: #fff;
        color: var(--brand-green);
        border-color: rgba(0,0,0,0.04);
        font-weight:700;
      }

      main.main {
        margin-left: var(--sidebar-width);
        margin-top: 56px;
        padding: 24px;
        min-height: calc(100vh - 56px);
        width: calc(100% - var(--sidebar-width));
        overflow:auto;
        position:relative;
      }

      .calendar-wrapper { max-width:1100px; margin:0 auto; }
      .month-title { text-align:center; font-weight:700; color:#0b3b78; margin-bottom:6px; }

      .calendar-card {
        background: rgba(255,255,255,0.98);
        border-radius:8px;
        padding:12px;
        box-shadow:0 10px 30px rgba(7,35,120,0.06);
        border:1px solid #e6edf4;
      }

      .cal-nav { display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; font-weight:700; color:#0b3b78; }
      .nav-arrow { cursor:pointer; padding:6px 8px; border-radius:6px; border:1px solid transparent; background:transparent; }
      .nav-arrow:hover { background:#f3f6fb; border-color:#e6eef6; }

      .cal-table { width:100%; border-collapse:collapse; table-layout:fixed; }
      .cal-table thead th { background:var(--brand-green); color:#fff; padding:8px; font-weight:700; text-align:center; font-size:14px; }
      .cal-table td { height:56px; text-align:center; padding:6px; vertical-align:middle; font-size:14px; color:#213; }
      .cal-table td.inactive { color:#bfc6cf; opacity:0.95; }
      .cal-table td.today { background:var(--brand-green); color:#fff; border-radius:6px; }
      .cal-table td.selected { background:#0f4a8a; color:#fff; border-radius:6px; box-shadow:0 6px 18px rgba(7,35,120,0.12); }

      .events-card { background: rgba(255,255,255,0.98); border-radius:8px; padding:12px; border:1px solid #e6eef4; box-shadow:0 8px 18px rgba(7,35,120,0.06); }
      .events-list { list-style:none; margin:0; padding:0; min-height:60px; }
      .events-list li{ padding:10px; border-bottom:1px solid #eef3f7; display:flex; gap:10px; align-items:flex-start; }
      .events-list .dot{ width:10px; height:10px; border-radius:50%; background:var(--brand-green); margin-top:6px; }
      .no-announcement{ color:var(--muted); padding:12px 6px; }

      .breadcrumb { margin-bottom:12px; font-size:13px; color:#6b7280; }

      .kicker { font-size:13px; color:var(--muted); margin-bottom:8px; }
      .events-card h4 { margin:0 0 8px 0; }

      @media (max-width:980px){
        aside.sidebar{ position:fixed; left:0; top:56px; bottom:0; }
        main.main{ margin-left:0; width:100%; padding:100px 12px 40px 12px; }
      }
    `;
    document.head.appendChild(style);
  }

  /* =====================
     DOM Creation
     ===================== */
  function createDOM(){
    const body = document.body;
    body.innerHTML = '';

    // Topbar
    const topbar = document.createElement('div');
    topbar.className = 'topbar';
    topbar.setAttribute('role', 'banner');
    topbar.innerHTML = `
      <div class="user-info" role="navigation" aria-label="User">
        <div class="user-name">AUSTRIA, MARTIN JOE MARABE</div>
      </div>
    `;
    body.appendChild(topbar);

    // App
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
    sidebar.appendChild(brand);

    const logoWrap = document.createElement('div');
    logoWrap.id = 'logoWrap';
    logoWrap.className = 'logo-wrap';
    logoWrap.title = 'Click to change logo (or drop image)';
    const logoImg = document.createElement('img');
    logoImg.id = 'logoImg';
    logoImg.alt = 'logo';
    logoImg.style.display = 'none';
    const logoPlaceholder = document.createElement('div');
    logoPlaceholder.id = 'logoPlaceholder';
    logoPlaceholder.className = 'logo-placeholder';
    logoPlaceholder.textContent = 'GIST Logo\n(click to add)';
    logoWrap.appendChild(logoImg);
    logoWrap.appendChild(logoPlaceholder);
    sidebar.appendChild(logoWrap);

    const logoActions = document.createElement('div');
    logoActions.className = 'logo-actions';
    const changeLogoBtn = document.createElement('button');
    changeLogoBtn.id = 'changeLogo';
    changeLogoBtn.className = 'btn';
    changeLogoBtn.textContent = 'Change logo';
    const removeLogoBtn = document.createElement('button');
    removeLogoBtn.id = 'removeLogo';
    removeLogoBtn.className = 'btn secondary';
    removeLogoBtn.textContent = 'Remove';
    logoActions.appendChild(changeLogoBtn);
    logoActions.appendChild(removeLogoBtn);
    sidebar.appendChild(logoActions);

    const logoFile = document.createElement('input');
    logoFile.id = 'logoFile';
    logoFile.type = 'file';
    logoFile.accept = 'image/*';
    logoFile.style.display = 'none';
    logoFile.setAttribute('aria-hidden', 'true');
    sidebar.appendChild(logoFile);

    const nav = document.createElement('nav');
    nav.className = 'menu';
    nav.setAttribute('aria-label', 'Main menu');

    const gradesItem = document.createElement('a');
    gradesItem.id = 'gradesItem';
    gradesItem.className = 'item';
    // Determine which form to return to based on user role
    const userRole = localStorage.getItem('userRole');
    gradesItem.href = (userRole === 'teacher') ? 'teacher-js.html' : 'student-js.html';
    gradesItem.textContent = 'Grades';
    nav.appendChild(gradesItem);

    const calendarItem = document.createElement('a');
    calendarItem.id = 'sidebarCalendar';
    calendarItem.className = 'item';
    calendarItem.href = 'calendar_sidebar_under_topbar.html';
    const calSpan = document.createElement('span');
    calSpan.textContent = 'Calendar';
    const calBadge = document.createElement('span');
    calBadge.id = 'calendarBadge';
    calBadge.className = 'badge';
    calBadge.setAttribute('aria-hidden', 'true');
    calBadge.textContent = '—';
    calendarItem.appendChild(calSpan);
    calendarItem.appendChild(calBadge);
    nav.appendChild(calendarItem);

    sidebar.appendChild(nav);
    app.appendChild(sidebar);

    // Main content
    const main = document.createElement('main');
    main.className = 'main';
    main.setAttribute('role', 'main');

    const wrapper = document.createElement('div');
    wrapper.className = 'calendar-wrapper';

    const calendarCard = document.createElement('div');
    calendarCard.className = 'calendar-card';

    const breadcrumb = document.createElement('div');
    breadcrumb.className = 'breadcrumb';
    breadcrumb.innerHTML = '<span>You are here</span> <span style="opacity:.6">/</span> <strong>Calendar</strong>';
    calendarCard.appendChild(breadcrumb);

    const monthTitle = document.createElement('div');
    monthTitle.id = 'monthTitle';
    monthTitle.className = 'month-title';
    monthTitle.textContent = 'January 2026';
    calendarCard.appendChild(monthTitle);

    const calNav = document.createElement('div');
    calNav.className = 'cal-nav';
    const prevBtn = document.createElement('button');
    prevBtn.id = 'prevMonth';
    prevBtn.className = 'nav-arrow';
    prevBtn.textContent = '«';
    const navSpacer = document.createElement('div');
    const nextBtn = document.createElement('button');
    nextBtn.id = 'nextMonth';
    nextBtn.className = 'nav-arrow';
    nextBtn.textContent = '»';
    calNav.appendChild(prevBtn);
    calNav.appendChild(navSpacer);
    calNav.appendChild(nextBtn);
    calendarCard.appendChild(calNav);

    const table = document.createElement('table');
    table.id = 'calTable';
    table.className = 'cal-table';
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    ['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(day => {
      const th = document.createElement('th');
      th.textContent = day;
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    tbody.id = 'calBody';
    table.appendChild(tbody);
    calendarCard.appendChild(table);

    wrapper.appendChild(calendarCard);

    const spacer = document.createElement('div');
    spacer.style.height = '18px';
    wrapper.appendChild(spacer);

    const eventsCard = document.createElement('div');
    eventsCard.className = 'events-card';
    eventsCard.style.marginTop = '18px';
    const eventsTitle = document.createElement('h4');
    eventsTitle.textContent = 'Events';
    eventsCard.appendChild(eventsTitle);
    const eventsKicker = document.createElement('div');
    eventsKicker.className = 'kicker';
    eventsKicker.textContent = 'Upcoming / Selected date';
    eventsCard.appendChild(eventsKicker);
    const eventsList = document.createElement('ul');
    eventsList.id = 'eventsList';
    eventsList.className = 'events-list';
    const noEventLi = document.createElement('li');
    noEventLi.className = 'no-announcement';
    noEventLi.textContent = 'No announcement.';
    eventsList.appendChild(noEventLi);
    eventsCard.appendChild(eventsList);

    wrapper.appendChild(eventsCard);
    main.appendChild(wrapper);
    app.appendChild(main);

    body.appendChild(app);
  }

  /* =====================
     Logo Handling
     ===================== */
  function loadLogo(){
    const logoImg = qs('#logoImg');
    const logoPlaceholder = qs('#logoPlaceholder');
    const data = localStorage.getItem('portal_logo');
    if (data){
      logoImg.src = data;
      logoImg.style.display = 'block';
      logoPlaceholder.style.display = 'none';
    } else {
      logoImg.style.display = 'none';
      logoPlaceholder.style.display = 'block';
    }
  }

  function setLogoFromFile(file){
    const reader = new FileReader();
    reader.onload = e => {
      localStorage.setItem('portal_logo', e.target.result);
      loadLogo();
    };
    reader.readAsDataURL(file);
  }

  function attachLogoHandlers(){
    const logoFile = qs('#logoFile');
    const changeLogoBtn = qs('#changeLogo');
    const removeLogoBtn = qs('#removeLogo');

    if (changeLogoBtn) changeLogoBtn.addEventListener('click', () => logoFile.click());
    if (logoFile) logoFile.addEventListener('change', e => {
      if (e.target.files && e.target.files[0]) setLogoFromFile(e.target.files[0]);
      logoFile.value = '';
    });
    if (removeLogoBtn) removeLogoBtn.addEventListener('click', () => {
      localStorage.removeItem('portal_logo');
      loadLogo();
    });
  }

  /* =====================
     Calendar Logic
     ===================== */
  function attachCalendarHandlers(){
    const monthTitle = qs('#monthTitle');
    const calBody = qs('#calBody');
    const prevBtn = qs('#prevMonth');
    const nextBtn = qs('#nextMonth');
    const eventsList = qs('#eventsList');
    const sidebarCalendarItem = qs('#sidebarCalendar');
    const calendarBadge = qs('#calendarBadge');
    const gradesItem = qs('#gradesItem');

    // Events store
    const EVENTS = {};
    window._EVENTS = EVENTS;

    // State
    let viewYear = 2026;
    let viewMonth = 0; // January
    let selected = { year: 2026, month: 0, day: 1 };

    function pad(n){ return n < 10 ? '0' + n : n; }
    function makeKey(y,m,d){ return `${y}-${pad(m+1)}-${pad(d)}`; }

    function updateSidebarBadge(y,m,d){
      const formatted = `${pad(d)}/${pad(m+1)}/${y}`;
      calendarBadge.textContent = formatted;
      sidebarCalendarItem.classList.add('sidebar-selected');
    }

    function renderEvents(y,m,d){
      const k = makeKey(y,m,d);
      eventsList.innerHTML = '';
      const evs = EVENTS[k];
      if (!evs || evs.length === 0){
        const li = document.createElement('li');
        li.className = 'no-announcement';
        li.textContent = 'No announcement.';
        eventsList.appendChild(li);
        return;
      }
      evs.forEach(ev => {
        const li = document.createElement('li');
        const dot = document.createElement('span');
        dot.className = 'dot';
        const wrap = document.createElement('div');
        const t = document.createElement('div');
        t.textContent = ev.title;
        t.style.fontWeight = '700';
        const m = document.createElement('div');
        m.textContent = ev.time || '';
        m.style.color = 'var(--muted)';
        m.style.fontSize = '13px';
        wrap.appendChild(t);
        wrap.appendChild(m);
        li.appendChild(dot);
        li.appendChild(wrap);
        eventsList.appendChild(li);
      });
    }

    function renderCalendar(y,m){
      monthTitle.textContent = new Date(y,m,1).toLocaleString(undefined,{ month:'long', year:'numeric' });
      calBody.innerHTML = '';

      const first = new Date(y,m,1);
      const start = first.getDay();
      const daysInMonth = new Date(y,m+1,0).getDate();

      let dayIndex = 1 - start;
      for (let row=0; row<6; row++){
        const tr = document.createElement('tr');
        for (let col=0; col<7; col++, dayIndex++){
          const td = document.createElement('td');
          const dateObj = new Date(y,m,dayIndex);
          const inMonth = dateObj.getMonth() === m;
          td.textContent = dateObj.getDate();

          if (!inMonth){
            td.classList.add('inactive');
          } else {
            if (dateObj.getFullYear() === selected.year && dateObj.getMonth() === selected.month && dateObj.getDate() === selected.day){
              td.classList.add('selected');
            }
            td.style.cursor = 'pointer';
            td.addEventListener('click', ()=> {
              selected = { year: dateObj.getFullYear(), month: dateObj.getMonth(), day: dateObj.getDate() };
              renderCalendar(viewYear, viewMonth);
              renderEvents(selected.year, selected.month, selected.day);
              updateSidebarBadge(selected.year, selected.month, selected.day);
            });
          }
          tr.appendChild(td);
        }
        calBody.appendChild(tr);
      }

      if (selected.year === y && selected.month === m){
        renderEvents(selected.year, selected.month, selected.day);
        updateSidebarBadge(selected.year, selected.month, selected.day);
      } else {
        renderEvents(y,m,1);
      }
    }

    prevBtn.addEventListener('click', ()=> {
      viewMonth--;
      if (viewMonth < 0){ viewMonth = 11; viewYear--; }
      renderCalendar(viewYear, viewMonth);
    });

    nextBtn.addEventListener('click', ()=> {
      viewMonth++;
      if (viewMonth > 11){ viewMonth = 0; viewYear++; }
      renderCalendar(viewYear, viewMonth);
    });

    gradesItem.classList.remove('active');

    renderCalendar(viewYear, viewMonth);
    updateSidebarBadge(selected.year, selected.month, selected.day);
  }

  /* =====================
     Initialization
     ===================== */
  function init(){
    injectStyles();
    createDOM();
    attachLogoHandlers();
    attachCalendarHandlers();
    loadLogo();
  }

  document.addEventListener('DOMContentLoaded', init);
  if (document.readyState === 'loading') return;
  init();
})();
