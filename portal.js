/**
 * Grading Portal - Sign Up / Login with Help Desk
 * Pure JavaScript implementation with dynamic DOM creation
 */

(function() {
  'use strict';

  // CSS Styles
  const styles = `
    /* === KEEP ORIGINAL LAYOUT / FORM SIZE EXACTLY AS BEFORE === */
    html, body { height: 100%; margin: 0; padding: 0; overflow: hidden; }
    body {
      height: 100vh; width: 100vw;
      font-family: 'Bodoni MT', Bodoni, serif;
      background: url('school.jpg') no-repeat center center fixed;
      background-size: cover; min-height: 100vh;
    }
    .center-fixed-wrap {
      position: fixed; inset: 0;
      display:flex; align-items:center; justify-content:center;
      width:100vw; height:118vh; z-index:2; gap:38px;
    }
    .container {
      background: rgba(20,20,20,0.3); border-radius:30px; box-shadow:0 0 24px #bebebe;
      padding:40px 22px; min-width:300px; width:100%; max-width:500px; text-align:center;
    }
    .logo { width:150px; height:150px; margin:0 auto 30px; display:block; }
    h2 { margin-bottom:12px; color:#024f17; }
    .tabs { display:flex; justify-content:center; gap:12px; margin-bottom:18px; }

    .tab-btn {
      background:#fff; color:#000; border:none; padding:10px 18px; cursor:pointer;
      border-radius:10px; font-weight:bold;
      transition: background .16s ease, color .16s ease, transform .08s ease;
    }
    .tab-btn:hover, .tab-btn:focus, .tab-btn.active {
      background:#024f17 !important; color:#fff !important; transform:translateY(-1px);
    }

    form { display:flex; flex-direction:column; gap:12px; margin-top:5px; }
    input { padding:9px 12px; border:1px solid #aac4e9; border-radius:7px; font-size:18px; }
    .login-btn { background:#024f17; color:#fff; border:none; padding:12px; border-radius:7px; font-size:15px; cursor:pointer; font-weight:bold; }
    .signup-btn { background:#fff; color:#024f17; border:none; padding:12px; border-radius:7px; font-size:15px; cursor:pointer; font-weight:bold; }
    .small-link { font-size:13px; color:#024f17; cursor:pointer; text-decoration:underline; background:none; border:none; }
    .message { min-height:18px; margin-bottom:12px; color:#024f17; font-weight:600; display:none; }
    @media (max-width:600px){ .container { width:98vw; } }

    /* Throbber / spinner overlay for sign-up and login feedback */
    .spinner-overlay {
      position: fixed;
      inset: 0;
      display: none;
      align-items: center;
      justify-content: center;
      background: rgba(0,0,0,0.45);
      z-index: 9999;
    }
    .spinner {
      width: 64px;
      height: 64px;
      border: 8px solid rgba(255,255,255,0.85);
      border-top: 8px solid #024f17;
      border-radius: 50%;
      animation: spin 0.9s linear infinite;
      box-shadow: 0 2px 10px rgba(0,0,0,0.3);
      background: transparent;
    }
    .spinner-label {
      margin-top: 12px;
      color: #fff;
      font-weight: 700;
      text-align: center;
      font-size: 14px;
      font-family: sans-serif;
    }
    .spinner-box {
      display:flex;
      flex-direction:column;
      align-items:center;
    }
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    /* Help widget styles (namespaced to avoid affecting layout) */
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

    .gd-help.gd-expanded {
      width: 360px;
      height: 480px;
      border-radius: 12px;
      padding: 12px;
      flex-direction: column;
      align-items: stretch;
      justify-content: flex-start;
    }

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
    .gd-input { flex:1; padding:10px; border-radius:8px; border:1px solid #e6f4ea; font-size:14px; }
    .gd-send { background:#016a34; color:#fff; border:0; padding:10px 12px; border-radius:8px; cursor:pointer; font-weight:800; }

    .gd-chips { display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; }
    .gd-chip { background:#e9fff0; color:#016a34; padding:6px 10px; border-radius:999px; border:1px solid rgba(2,79,23,0.06); cursor:pointer; font-weight:800; font-size:13px; }

    .gd-close { background:transparent; border:0; color:#fff; font-weight:900; font-size:16px; cursor:pointer; }

    @media (max-width:420px) {
      .gd-help.gd-expanded { width: 92%; right: 4%; bottom: 10px; height: 64vh; }
    }
  `;

  // Inject styles
  function injectStyles() {
    const styleEl = document.createElement('style');
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);
  }

  // Create HTML structure
  function createDOM() {
    // Main wrapper
    const wrapper = document.createElement('div');
    wrapper.className = 'center-fixed-wrap';

    // Container
    const container = document.createElement('div');
    container.className = 'container';

    // Logo
    const logo = document.createElement('img');
    logo.src = 'gist.jpg';
    logo.className = 'logo';
    logo.alt = 'Logo';

    // Title
    const title = document.createElement('h2');
    title.textContent = 'Grading Portal';

    // Tabs
    const tabsDiv = document.createElement('div');
    tabsDiv.className = 'tabs';

    const studentTabBtn = document.createElement('button');
    studentTabBtn.id = 'tab-student';
    studentTabBtn.className = 'tab-btn';
    studentTabBtn.textContent = 'Student';
    studentTabBtn.onclick = () => showTab('student', 'login');

    const teacherTabBtn = document.createElement('button');
    teacherTabBtn.id = 'tab-teacher';
    teacherTabBtn.className = 'tab-btn';
    teacherTabBtn.textContent = 'Teacher';
    teacherTabBtn.onclick = () => showTab('teacher', 'login');

    const adminTabBtn = document.createElement('button');
    adminTabBtn.id = 'tab-admin';
    adminTabBtn.className = 'tab-btn';
    adminTabBtn.textContent = 'Admin';
    adminTabBtn.onclick = () => showTab('admin', 'login');

    tabsDiv.appendChild(studentTabBtn);
    tabsDiv.appendChild(teacherTabBtn);
    tabsDiv.appendChild(adminTabBtn);

    // Message div
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';
    messageDiv.id = 'message';

    // STUDENT LOGIN FORM
    const studentLoginDiv = document.createElement('div');
    studentLoginDiv.className = 'form-section';
    studentLoginDiv.id = 'student-login';
    studentLoginDiv.style.display = 'none';

    const studentLoginForm = document.createElement('form');
    studentLoginForm.id = 'student-login-form';

    const studentLoginH3 = document.createElement('h3');
    studentLoginH3.textContent = 'Student Log In';

    const studentIdInput = document.createElement('input');
    studentIdInput.id = 'li-studentId';
    studentIdInput.type = 'text';
    studentIdInput.placeholder = 'Student ID (e.g. TVET-C0***-****)';
    studentIdInput.required = true;
    studentIdInput.pattern = '^TVET-C0\\d{3}-\\d{4}$';
    studentIdInput.title = 'Student ID must match: TVET-C0***-**** (starts with TVET-C0)';

    const passwordInput = document.createElement('input');
    passwordInput.id = 'li-password';
    passwordInput.type = 'password';
    passwordInput.placeholder = 'Password';
    passwordInput.required = true;

    const loginBtn = document.createElement('button');
    loginBtn.type = 'submit';
    loginBtn.className = 'login-btn';
    loginBtn.textContent = 'Log In';

    const signupLink = document.createElement('button');
    signupLink.type = 'button';
    signupLink.className = 'small-link';
    signupLink.textContent = 'No account? Sign Up';
    signupLink.onclick = () => toSignUp('student');

    studentLoginForm.appendChild(studentLoginH3);
    studentLoginForm.appendChild(studentIdInput);
    studentLoginForm.appendChild(passwordInput);
    studentLoginForm.appendChild(loginBtn);
    studentLoginForm.appendChild(signupLink);
    studentLoginDiv.appendChild(studentLoginForm);

    // STUDENT SIGNUP FORM
    const studentSignupDiv = document.createElement('div');
    studentSignupDiv.className = 'form-section';
    studentSignupDiv.id = 'student-signup';
    studentSignupDiv.style.display = 'none';

    const studentSignupForm = document.createElement('form');
    studentSignupForm.id = 'student-signup-form';

    const studentSignupH3 = document.createElement('h3');
    studentSignupH3.textContent = 'Student Sign Up';

    const fullNameInput = document.createElement('input');
    fullNameInput.id = 'su-fullName';
    fullNameInput.type = 'text';
    fullNameInput.placeholder = 'Full Name';
    fullNameInput.required = true;
    fullNameInput.pattern = '^[A-Za-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u00FF\'`\\.\\-]+\\s*,\\s*[A-Za-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u00FF\'`\\.\\-]+(?:\\s+[A-Za-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u00FF\'`\\.\\-]+){1,}$';
    fullNameInput.title = 'Enter full name as: Surname, Given Name Middle Name (e.g. Oroyo, Adrian Keith C.)';

    const studentSuId = document.createElement('input');
    studentSuId.id = 'su-studentId';
    studentSuId.type = 'text';
    studentSuId.placeholder = 'Student ID (e.g. TVET-C0***-****)';
    studentSuId.required = true;
    studentSuId.pattern = '^TVET-C0\\d{3}-\\d{4}$';
    studentSuId.title = 'Student ID must match: TVET-C0***-**** (starts with TVET-C0)';

    const emailInput = document.createElement('input');
    emailInput.id = 'su-email';
    emailInput.type = 'email';
    emailInput.placeholder = 'Email';
    emailInput.required = true;

    const passwordSuInput = document.createElement('input');
    passwordSuInput.id = 'su-password';
    passwordSuInput.type = 'password';
    passwordSuInput.placeholder = 'Create Password';
    passwordSuInput.required = true;

    const signupBtn = document.createElement('button');
    signupBtn.type = 'submit';
    signupBtn.className = 'signup-btn';
    signupBtn.textContent = 'Sign Up';

    const loginLinkSu = document.createElement('button');
    loginLinkSu.type = 'button';
    loginLinkSu.className = 'small-link';
    loginLinkSu.textContent = 'Have account? Log In';
    loginLinkSu.onclick = () => toLogin('student');

    studentSignupForm.appendChild(studentSignupH3);
    studentSignupForm.appendChild(fullNameInput);
    studentSignupForm.appendChild(studentSuId);
    studentSignupForm.appendChild(emailInput);
    studentSignupForm.appendChild(passwordSuInput);
    studentSignupForm.appendChild(signupBtn);
    studentSignupForm.appendChild(loginLinkSu);
    studentSignupDiv.appendChild(studentSignupForm);

    // TEACHER LOGIN FORM
    const teacherLoginDiv = document.createElement('div');
    teacherLoginDiv.className = 'form-section';
    teacherLoginDiv.id = 'teacher-login';
    teacherLoginDiv.style.display = 'none';

    const teacherLoginForm = document.createElement('form');
    teacherLoginForm.id = 'teacher-login-form';

    const teacherLoginH3 = document.createElement('h3');
    teacherLoginH3.textContent = 'Teacher Log In';

    const teacherIdInput = document.createElement('input');
    teacherIdInput.id = 'li-teacherId';
    teacherIdInput.type = 'text';
    teacherIdInput.placeholder = 'Teacher ID (T001)';
    teacherIdInput.maxLength = '4';
    teacherIdInput.required = true;
    teacherIdInput.pattern = '^T\\d{3}$';
    teacherIdInput.title = 'T format (e.g. T001)';

    const teacherPasswordInput = document.createElement('input');
    teacherPasswordInput.id = 'li-teacher-password';
    teacherPasswordInput.type = 'password';
    teacherPasswordInput.placeholder = 'Password';
    teacherPasswordInput.required = true;

    const teacherLoginBtn = document.createElement('button');
    teacherLoginBtn.type = 'submit';
    teacherLoginBtn.className = 'login-btn';
    teacherLoginBtn.textContent = 'Log In';

    const teacherSignupLink = document.createElement('button');
    teacherSignupLink.type = 'button';
    teacherSignupLink.className = 'small-link';
    teacherSignupLink.textContent = 'No account? Sign Up';
    teacherSignupLink.onclick = () => toSignUp('teacher');

    teacherLoginForm.appendChild(teacherLoginH3);
    teacherLoginForm.appendChild(teacherIdInput);
    teacherLoginForm.appendChild(teacherPasswordInput);
    teacherLoginForm.appendChild(teacherLoginBtn);
    teacherLoginForm.appendChild(teacherSignupLink);
    teacherLoginDiv.appendChild(teacherLoginForm);

    // TEACHER SIGNUP FORM
    const teacherSignupDiv = document.createElement('div');
    teacherSignupDiv.className = 'form-section';
    teacherSignupDiv.id = 'teacher-signup';
    teacherSignupDiv.style.display = 'none';

    const teacherSignupForm = document.createElement('form');
    teacherSignupForm.id = 'teacher-signup-form';

    const teacherSignupH3 = document.createElement('h3');
    teacherSignupH3.textContent = 'Teacher Sign Up';

    const teacherFullNameInput = document.createElement('input');
    teacherFullNameInput.id = 'tu-fullName';
    teacherFullNameInput.type = 'text';
    teacherFullNameInput.placeholder = 'Full Name';
    teacherFullNameInput.required = true;
    teacherFullNameInput.pattern = '^[A-Za-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u00FF\'`\\.\\-]+\\s*,\\s*[A-Za-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u00FF\'`\\.\\-]+(?:\\s+[A-Za-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u00FF\'`\\.\\-]+){1,}$';
    teacherFullNameInput.title = 'Enter full name as: Surname, Given Name Middle Name (e.g. Oroyo, Adrian Keith C.)';

    const teacherTuId = document.createElement('input');
    teacherTuId.id = 'tu-teacherId';
    teacherTuId.type = 'text';
    teacherTuId.placeholder = 'Teacher ID (T001)';
    teacherTuId.maxLength = '4';
    teacherTuId.required = true;
    teacherTuId.pattern = '^T\\d{3}$';
    teacherTuId.title = 'T format (e.g. T001)';

    const subjectInput = document.createElement('input');
    subjectInput.id = 'tu-subject';
    subjectInput.type = 'text';
    subjectInput.placeholder = 'Subject (e.g. Mathematics)';
    subjectInput.required = true;
    subjectInput.title = 'Enter the subject you teach';

    const teacherEmailInput = document.createElement('input');
    teacherEmailInput.id = 'tu-email';
    teacherEmailInput.type = 'email';
    teacherEmailInput.placeholder = 'Email';
    teacherEmailInput.required = true;

    const teacherPasswordSuInput = document.createElement('input');
    teacherPasswordSuInput.id = 'tu-password';
    teacherPasswordSuInput.type = 'password';
    teacherPasswordSuInput.placeholder = 'Create Password';
    teacherPasswordSuInput.required = true;

    const teacherSignupBtn = document.createElement('button');
    teacherSignupBtn.type = 'submit';
    teacherSignupBtn.className = 'signup-btn';
    teacherSignupBtn.textContent = 'Sign Up';

    const teacherLoginLinkSu = document.createElement('button');
    teacherLoginLinkSu.type = 'button';
    teacherLoginLinkSu.className = 'small-link';
    teacherLoginLinkSu.textContent = 'Have account? Log In';
    teacherLoginLinkSu.onclick = () => toLogin('teacher');

    teacherSignupForm.appendChild(teacherSignupH3);
    teacherSignupForm.appendChild(teacherFullNameInput);
    teacherSignupForm.appendChild(teacherTuId);
    teacherSignupForm.appendChild(subjectInput);
    teacherSignupForm.appendChild(teacherEmailInput);
    teacherSignupForm.appendChild(teacherPasswordSuInput);
    teacherSignupForm.appendChild(teacherSignupBtn);
    teacherSignupForm.appendChild(teacherLoginLinkSu);
    teacherSignupDiv.appendChild(teacherSignupForm);

    // ADMIN LOGIN FORM
    const adminLoginDiv = document.createElement('div');
    adminLoginDiv.className = 'form-section';
    adminLoginDiv.id = 'admin-login';
    adminLoginDiv.style.display = 'none';

    const adminLoginForm = document.createElement('form');
    adminLoginForm.id = 'admin-login-form';

    const adminLoginH3 = document.createElement('h3');
    adminLoginH3.textContent = 'Admin Log In';

    const adminUsernameInput = document.createElement('input');
    adminUsernameInput.id = 'admin-username';
    adminUsernameInput.type = 'text';
    adminUsernameInput.placeholder = 'Admin Username (e.g. admin@gist.local)';
    adminUsernameInput.required = true;

    const adminPasswordInput = document.createElement('input');
    adminPasswordInput.id = 'admin-password';
    adminPasswordInput.type = 'password';
    adminPasswordInput.placeholder = 'Password (e.g. Admin123!)';
    adminPasswordInput.required = true;

    const adminLoginBtn = document.createElement('button');
    adminLoginBtn.type = 'submit';
    adminLoginBtn.className = 'login-btn';
    adminLoginBtn.textContent = 'Log In';

    const adminErrorDiv = document.createElement('div');
    adminErrorDiv.id = 'admin-error';
    adminErrorDiv.role = 'alert';
    adminErrorDiv.style.minHeight = '18px';
    adminErrorDiv.style.marginTop = '8px';

    adminLoginForm.appendChild(adminLoginH3);
    adminLoginForm.appendChild(adminUsernameInput);
    adminLoginForm.appendChild(adminPasswordInput);
    adminLoginForm.appendChild(adminLoginBtn);
    adminLoginForm.appendChild(adminErrorDiv);
    adminLoginDiv.appendChild(adminLoginForm);

    // Append all form sections to container
    container.appendChild(logo);
    container.appendChild(title);
    container.appendChild(tabsDiv);
    container.appendChild(messageDiv);
    container.appendChild(studentLoginDiv);
    container.appendChild(studentSignupDiv);
    container.appendChild(teacherLoginDiv);
    container.appendChild(teacherSignupDiv);
    container.appendChild(adminLoginDiv);

    wrapper.appendChild(container);
    document.body.appendChild(wrapper);

    // Create spinner overlay
    const spinner = document.createElement('div');
    spinner.id = 'signup-spinner';
    spinner.className = 'spinner-overlay';
    spinner.setAttribute('aria-hidden', 'true');
    spinner.setAttribute('role', 'status');
    spinner.setAttribute('aria-live', 'polite');

    const spinnerBox = document.createElement('div');
    spinnerBox.className = 'spinner-box';

    const spinnerEl = document.createElement('div');
    spinnerEl.className = 'spinner';
    spinnerEl.setAttribute('aria-hidden', 'true');

    const spinnerLabel = document.createElement('div');
    spinnerLabel.id = 'spinner-label';
    spinnerLabel.className = 'spinner-label';
    spinnerLabel.textContent = 'Processing…';

    spinnerBox.appendChild(spinnerEl);
    spinnerBox.appendChild(spinnerLabel);
    spinner.appendChild(spinnerBox);
    document.body.appendChild(spinner);

    // Create Help Desk Widget
    createHelpDeskWidget();
  }

  // Create Help Desk Widget
  function createHelpDeskWidget() {
    const helpDesk = document.createElement('div');
    helpDesk.id = 'helpDesk';
    helpDesk.className = 'gd-help';
    helpDesk.setAttribute('role', 'dialog');
    helpDesk.setAttribute('aria-label', 'Help: Sign up & Login');
    helpDesk.setAttribute('aria-hidden', 'false');

    // Collapsed view
    const hdCollapsed = document.createElement('div');
    hdCollapsed.id = 'hdCollapsed';
    hdCollapsed.setAttribute('role', 'button');
    hdCollapsed.setAttribute('aria-pressed', 'false');
    hdCollapsed.setAttribute('tabindex', '0');
    hdCollapsed.setAttribute('aria-label', 'Open help');
    hdCollapsed.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:20px';
    hdCollapsed.textContent = '❓';

    // Expanded view
    const hdExpanded = document.createElement('div');
    hdExpanded.id = 'hdExpanded';
    hdExpanded.style.cssText = 'display:none;width:100%;height:100%;flex-direction:column;color:#fff';

    // Header
    const gdHdr = document.createElement('div');
    gdHdr.className = 'gd-hdr';

    const headerLeft = document.createElement('div');
    headerLeft.style.cssText = 'display:flex;gap:10px;align-items:center';

    const gdAvatar = document.createElement('div');
    gdAvatar.className = 'gd-avatar';
    gdAvatar.textContent = 'AI';

    const titleDiv = document.createElement('div');
    const gdTitle = document.createElement('div');
    gdTitle.className = 'gd-title';
    gdTitle.textContent = 'Sign-up & Login Help';

    const gdSub = document.createElement('div');
    gdSub.className = 'gd-sub';
    gdSub.textContent = 'Student · Teacher · Admin';

    titleDiv.appendChild(gdTitle);
    titleDiv.appendChild(gdSub);
    headerLeft.appendChild(gdAvatar);
    headerLeft.appendChild(titleDiv);

    const headerRight = document.createElement('div');
    const hdClose = document.createElement('button');
    hdClose.id = 'hdClose';
    hdClose.className = 'gd-close';
    hdClose.setAttribute('aria-label', 'Close help');
    hdClose.textContent = '✕';

    headerRight.appendChild(hdClose);
    gdHdr.appendChild(headerLeft);
    gdHdr.appendChild(headerRight);

    // Body
    const gdBody = document.createElement('div');
    gdBody.className = 'gd-body';

    const gdMessages = document.createElement('div');
    gdMessages.id = 'hdMessages';
    gdMessages.className = 'gd-messages';
    gdMessages.setAttribute('role', 'log');
    gdMessages.setAttribute('aria-live', 'polite');

    const gdChips = document.createElement('div');
    gdChips.className = 'gd-chips';
    gdChips.id = 'hdChips';
    gdChips.setAttribute('aria-hidden', 'false');

    const chipTexts = [
      ['How to sign up as student', 'How to sign up (Student)'],
      ['Student ID format', 'Student ID format'],
      ['How to sign up as teacher', 'How to sign up (Teacher)'],
      ['Teacher ID format', 'Teacher ID format'],
      ['Admin login demo creds', 'Admin login (demo)'],
      ['Login failed', 'Login failed']
    ];

    chipTexts.forEach(([dataQ, displayText]) => {
      const chip = document.createElement('button');
      chip.className = 'gd-chip';
      chip.setAttribute('data-q', dataQ);
      chip.textContent = displayText;
      gdChips.appendChild(chip);
    });

    const gdControls = document.createElement('div');
    gdControls.className = 'gd-controls';

    const gdInput = document.createElement('input');
    gdInput.id = 'hdInput';
    gdInput.className = 'gd-input';
    gdInput.placeholder = 'Ask about sign up / login and press Enter…';
    gdInput.setAttribute('aria-label', 'Help input');

    const gdSend = document.createElement('button');
    gdSend.id = 'hdSend';
    gdSend.className = 'gd-send';
    gdSend.setAttribute('aria-label', 'Send');
    gdSend.textContent = 'Ask';

    gdControls.appendChild(gdInput);
    gdControls.appendChild(gdSend);

    const gdFooter = document.createElement('div');
    gdFooter.style.cssText = 'font-size:12px;color:rgba(255,255,255,0.9);margin-top:6px';
    gdFooter.textContent = 'Automated answers · Local only';

    gdBody.appendChild(gdMessages);
    gdBody.appendChild(gdChips);
    gdBody.appendChild(gdControls);
    gdBody.appendChild(gdFooter);

    hdExpanded.appendChild(gdHdr);
    hdExpanded.appendChild(gdBody);

    helpDesk.appendChild(hdCollapsed);
    helpDesk.appendChild(hdExpanded);
    document.body.appendChild(helpDesk);
  }

  // Global UI helpers
  window.showTab = function(role, type) {
    document.querySelectorAll('.form-section').forEach(e => e.style.display = 'none');
    const el = document.getElementById(role + '-' + type);
    if (el) el.style.display = 'block';
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const tabEl = document.getElementById('tab-' + role);
    if (tabEl) tabEl.classList.add('active');
    const msg = document.getElementById('message');
    if (msg) {
      msg.textContent = '';
      msg.style.display = 'none';
    }
  };

  window.toSignUp = function(role) {
    window.showTab(role, 'signup');
  };

  window.toLogin = function(role) {
    window.showTab(role, 'login');
  };

  // Authentication logic
  function initializeAuth() {
    // Wait for database to be ready
    const waitForDB = setInterval(() => {
      if (typeof db !== 'undefined' && db.isReady) {
        clearInterval(waitForDB);
        setupAuthForms();
      }
    }, 100);

    // Fallback if DB takes too long
    setTimeout(() => clearInterval(waitForDB), 5000);

    async function setupAuthForms() {
      const SPINNER_DELAY = 1200;

      function showSpinner(label) {
        const s = document.getElementById('signup-spinner');
        const lbl = document.getElementById('spinner-label');
        if (!s) return;
        if (lbl && label) lbl.textContent = label;
        s.style.display = 'flex';
        s.setAttribute('aria-hidden', 'false');
      }

      function hideSpinner() {
        const s = document.getElementById('signup-spinner');
        if (!s) return;
        s.style.display = 'none';
        s.setAttribute('aria-hidden', 'true');
      }

      // Student Signup
      const sSignup = document.getElementById('student-signup-form');
      if (sSignup) {
        sSignup.addEventListener('submit', async function (e) {
          e.preventDefault();
          const fullName = (document.getElementById('su-fullName')?.value || '').trim();
          const studentId = (document.getElementById('su-studentId')?.value || '').trim();
          const email = (document.getElementById('su-email')?.value || '').trim();
          const password = (document.getElementById('su-password')?.value || '');
          
          if (!studentId || !password || !fullName) {
            alert('All fields are required.');
            return;
          }
          
          try {
            // Check if account already exists
            const exists = await db.studentExists(studentId);
            if (exists) {
              alert('Account already exists for this Student ID. Please log in instead.');
              window.toLogin('student');
              return;
            }
            
            // Add student to database
            showSpinner('Signing up…');
            await db.addStudent({
              id: studentId,
              name: fullName,
              email: email,
              password: password,
              grade: 11,
              status: 'active'
            });
            
            setTimeout(() => {
              hideSpinner();
              alert('Sign up successful! Please log in.');
              window.toLogin('student');
            }, SPINNER_DELAY);
          } catch (error) {
            hideSpinner();
            alert('Sign up failed: ' + error.message);
            console.error('Signup error:', error);
          }
        });
      }

      // Student Login
      const sLogin = document.getElementById('student-login-form');
      if (sLogin) {
        sLogin.addEventListener('submit', async function (e) {
          e.preventDefault();
          const studentId = (document.getElementById('li-studentId')?.value || '').trim();
          const password = (document.getElementById('li-password')?.value || '');
          
          if (!studentId || !password) {
            alert('Enter Student ID and password.');
            return;
          }
          
          try {
            showSpinner('Logging in…');
            const result = await db.validateStudentLogin(studentId, password);
            
            if (result.valid) {
              try {
                localStorage.setItem('studentId', studentId);
                localStorage.setItem('fullName', result.student.name || studentId);
                localStorage.setItem('userRole', 'student');
              } catch (e) { }
              
              setTimeout(() => {
                hideSpinner();
                window.location.href = 'student-js.html';
              }, SPINNER_DELAY);
            } else {
              hideSpinner();
              alert('Login failed: ' + result.message);
            }
          } catch (error) {
            hideSpinner();
            alert('Login error: ' + error.message);
            console.error('Login error:', error);
          }
        });
      }

      // Teacher Signup
      const tSignup = document.getElementById('teacher-signup-form');
      if (tSignup) {
        tSignup.addEventListener('submit', async function (e) {
          e.preventDefault();
          const fullName = (document.getElementById('tu-fullName')?.value || '').trim();
          const teacherId = (document.getElementById('tu-teacherId')?.value || '').trim();
          const subject = (document.getElementById('tu-subject')?.value || '').trim();
          const email = (document.getElementById('tu-email')?.value || '').trim();
          const password = (document.getElementById('tu-password')?.value || '');
          
          if (!teacherId || !password || !fullName || !subject) {
            alert('All fields are required.');
            return;
          }
          
          try {
            // Check if account already exists
            const exists = await db.teacherExists(teacherId);
            if (exists) {
              alert('Account already exists for this Teacher ID. Please log in instead.');
              window.toLogin('teacher');
              return;
            }
            
            // Add teacher to database
            showSpinner('Signing up…');
            await db.addTeacher({
              id: teacherId,
              name: fullName,
              email: email,
              subject: subject,
              password: password,
              status: 'active'
            });
            
            setTimeout(() => {
              hideSpinner();
              alert('Sign up successful! Please log in.');
              window.toLogin('teacher');
            }, SPINNER_DELAY);
          } catch (error) {
            hideSpinner();
            alert('Sign up failed: ' + error.message);
            console.error('Signup error:', error);
          }
        });
      }

      // Teacher Login
      const tLogin = document.getElementById('teacher-login-form');
      if (tLogin) {
        tLogin.addEventListener('submit', async function (e) {
          e.preventDefault();
          const teacherId = (document.getElementById('li-teacherId')?.value || '').trim();
          const password = (document.getElementById('li-teacher-password')?.value || '').trim();
          
          if (!teacherId || !password) {
            alert('Enter Teacher ID and password.');
            return;
          }
          
          try {
            showSpinner('Logging in…');
            const result = await db.validateTeacherLogin(teacherId, password);
            
            if (result.valid) {
              try {
                localStorage.setItem('studentId', teacherId);
                localStorage.setItem('fullName', result.teacher.name || teacherId);
                localStorage.setItem('userRole', 'teacher');
                localStorage.setItem('teacher_subject', result.teacher.subject || '');
              } catch (e) { }
              
              setTimeout(() => {
                hideSpinner();
                window.location.href = 'teacher-js.html';
              }, SPINNER_DELAY);
            } else {
              hideSpinner();
              alert('Login failed: ' + result.message);
            }
          } catch (error) {
            hideSpinner();
            alert('Login error: ' + error.message);
            console.error('Login error:', error);
          }
        });
      }

      // Admin Login
      const adminForm = document.getElementById('admin-login-form');
      if (adminForm) {
        adminForm.addEventListener('submit', async function (ev) {
          ev.preventDefault();
          const username = (document.getElementById('admin-username')?.value || '').trim();
          const password = (document.getElementById('admin-password')?.value || '').trim();
          
          try {
            showSpinner('Logging in…');
            const result = await db.validateAdminLogin(username, password);
            
            if (result.valid) {
              try {
                localStorage.setItem('grades_user_name', result.admin.name);
                localStorage.setItem('grades_user_role', 'admin');
              } catch (e) { }
              
              setTimeout(() => {
                hideSpinner();
                window.location.href = 'admin-js.html';
              }, SPINNER_DELAY);
            } else {
              hideSpinner();
              const errEl = document.getElementById('admin-error');
              if (errEl) {
                errEl.textContent = 'Invalid admin username or password.';
                errEl.style.color = '#ff4444';
              } else {
                alert('Invalid admin username or password.');
              }
            }
          } catch (error) {
            hideSpinner();
            alert('Login error: ' + error.message);
          }
        });
      }
    }
  }

  // Help Desk Widget Logic
  function initializeHelpDesk() {
    const widget = document.getElementById('helpDesk');
    const collapsed = document.getElementById('hdCollapsed');
    const expandedEl = document.getElementById('hdExpanded');
    const messages = document.getElementById('hdMessages');
    const input = document.getElementById('hdInput');
    const send = document.getElementById('hdSend');
    const closeBtn = document.getElementById('hdClose');
    const chips = document.querySelectorAll('#hdChips .gd-chip');

    const KB = [
      {
        id: 'student-signup',
        patterns: [/how to sign up as student/i, /student sign up/i, /^how to sign up.*student/i],
        answer: "Open the Student tab → Sign Up. Enter Full Name as 'Surname, Given Name Middle Name', your Student ID (format below), an email and a password. After sign up, use the Student → Log In form."
      },
      {
        id: 'student-id',
        patterns: [/student id format/i, /student id/i, /tvet-c0/i],
        answer: "Student ID format: TVET-C0###-#### (example: TVET-C0***-****). Use uppercase letters and hyphens exactly as shown."
      },
      {
        id: 'teacher-signup',
        patterns: [/how to sign up as teacher/i, /teacher sign up/i, /^how to sign up.*teacher/i],
        answer: "Open the Teacher tab → Sign Up. Provide Full Name, Teacher ID (use format below), Subject (e.g. Mathematics), email and password. The subject appears in the teacher portal after login."
      },
      {
        id: 'teacher-id',
        patterns: [/teacher id format/i, /teacher id/i, /no:\d+/i],
        answer: "Teacher ID format: No:<digits> — example: No:12345. Start the ID with 'No:' followed by digits (at least 4)."
      },
      {
        id: 'admin-demo',
        patterns: [/admin login demo creds/i, /admin login/i, /admin creds/i],
        answer: "Local demo admin username: 'admin@gist.local' and password: 'Admin123!'. In production, use your assigned admin account or contact support."
      },
      {
        id: 'login-failed',
        patterns: [/login failed/i, /can't login/i, /cannot login/i],
        answer: "Verify your exact ID/username and password. This demo stores credentials locally in the browser (localStorage). If you forgot your demo password, create a new demo account. In production, use Forgot Password or contact admin/support."
      },
    ];

    const FALLBACK = "Try a chip like 'How to sign up (Student)' or 'Student ID format' — click any to see its answer.";
    const CHAT_KEY = 'help_signup_login_chat_v1';

    function saveChat() {
      try {
        const nodes = messages.querySelectorAll('.gd-msg');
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
        arr.forEach(m => appendMessage(m.text, m.who));
        return true;
      } catch (e) {
        return false;
      }
    }

    function appendMessage(text, who = 'bot') {
      const div = document.createElement('div');
      div.className = 'gd-msg ' + (who === 'bot' ? 'gd-bot' : 'gd-user');
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    }

    function removeLastPair() {
      try {
        const nodes = Array.from(messages.querySelectorAll('.gd-msg'));
        for (let i = nodes.length - 1; i >= 0; i--) {
          const node = nodes[i];
          if (node.classList.contains('gd-user')) {
            const next = node.nextElementSibling;
            node.remove();
            if (next && next.classList.contains('gd-bot')) next.remove();
            break;
          }
        }
        saveChat();
      } catch (e) { }
    }

    function findAnswer(q) {
      const s = (q || '').toLowerCase();
      if (!s.trim()) return null;
      for (const item of KB) {
        for (const re of item.patterns) {
          if (re.test(s)) return item.answer;
        }
      }
      if (s.includes('student') && s.includes('sign')) return KB.find(k => k.id === 'student-signup').answer;
      if (s.includes('teacher') && s.includes('sign')) return KB.find(k => k.id === 'teacher-signup').answer;
      return null;
    }

    function answerQuestion(q) {
      if (!q || !q.trim()) {
        appendMessage("Please type your question (e.g. 'How to sign up as student').", 'bot');
        saveChat();
        return;
      }

      let userText = String(q).trim();
      if (!/[?？]$/.test(userText)) userText = userText + '?';

      appendMessage(userText, 'user');
      saveChat();

      const typing = document.createElement('div');
      typing.className = 'gd-msg gd-bot';
      typing.textContent = '…';
      messages.appendChild(typing);
      messages.scrollTop = messages.scrollHeight;

      setTimeout(() => {
        typing.remove();
        const ans = findAnswer(q) || FALLBACK;
        appendMessage(ans, 'bot');
        saveChat();
      }, 250 + Math.random() * 350);
    }

    let expanded = false;

    function expand() {
      if (expanded) return;
      widget.classList.add('gd-expanded');
      collapsed.setAttribute('aria-pressed', 'true');
      collapsed.style.display = 'none';
      expandedEl.style.display = 'flex';
      if (!loadChat()) {
        messages.innerHTML = '';
        appendMessage("Hi — I'm the Help Desk. Ask about signing up or logging in.", 'bot');
        saveChat();
      }
      expanded = true;
      setTimeout(() => input.focus(), 120);
    }

    function collapse() {
      if (!expanded) return;
      widget.classList.remove('gd-expanded');
      collapsed.setAttribute('aria-pressed', 'false');
      collapsed.style.display = 'flex';
      expandedEl.style.display = 'none';
      expanded = false;
    }

    // Event bindings
    collapsed.addEventListener('click', (ev) => {
      ev.stopPropagation();
      expand();
    });
    collapsed.addEventListener('touchstart', (ev) => {
      ev.stopPropagation();
      expand();
    }, { passive: true });
    collapsed.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        expand();
      }
    });

    document.addEventListener('click', (ev) => {
      if (expanded && !widget.contains(ev.target)) collapse();
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && expanded) collapse();
    });
    closeBtn?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      collapse();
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

    chips.forEach(ch => ch.addEventListener('click', (ev) => {
      ev.preventDefault();
      const q = ch.getAttribute('data-q') || ch.textContent;
      removeLastPair();
      setTimeout(() => {
        answerQuestion(q);
      }, 90);
    }));

    collapse();
  }

  // Initialize everything when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      injectStyles();
      createDOM();
      initializeAuth();
      initializeHelpDesk();
      window.showTab('student', 'login');
    });
  } else {
    injectStyles();
    createDOM();
    initializeAuth();
    initializeHelpDesk();
    window.showTab('student', 'login');
  }
})();
