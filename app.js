(() => {
  const app = document.getElementById('app');
  const dialog = document.getElementById('dialog');
  const toastEl = document.getElementById('toast');
  const STORAGE_KEY = 'campus-learning-state';
  const today = new Date(2026, 11, 5);

  const subjects = [
    {
      id: 'it211',
      code: 'IT211',
      name: 'Data Structures',
      teacher: 'Maria Ella Cayanong',
      teacherShort: 'Prof. Maria Ella Cayanong',
      schedule: 'Tue & Thu · 9:00–10:30 AM',
      room: 'Room 302',
      units: 3,
      progress: 90,
      icon: 'code',
      description: 'Learn how data is organized, stored, and processed through fundamental structures and algorithms.',
      modules: [
        'Introduction to Data Structures',
        'Arrays and Linked Lists',
        'Stacks and Queues',
        'Trees and Graphs',
        'Sorting and Searching',
        'Advanced and Specialized Data Structures'
      ]
    },
    {
      id: 'it212',
      code: 'IT212',
      name: 'Fundamentals of Database Systems',
      teacher: 'Janelle Hadi Mejia',
      teacherShort: 'Prof. Janelle Hadi Mejia',
      schedule: 'Mon & Wed · 1:00–2:30 PM',
      room: 'Lab 204',
      units: 3,
      progress: 75,
      icon: 'database',
      description: 'Explore database design, relational models, SQL, and the foundations of managing information.',
      modules: [
        'Database Concepts',
        'Entity Relationship Models',
        'Relational Algebra',
        'SQL Fundamentals',
        'Normalization',
        'Transactions and Security'
      ]
    },
    {
      id: 'it214',
      code: 'IT214',
      name: 'Object Oriented Programming',
      teacher: 'John Irvin Flores',
      teacherShort: 'Prof. John Irvin Flores',
      schedule: 'Wed & Fri · 10:00–11:30 AM',
      room: 'Room 205',
      units: 3,
      progress: 63,
      icon: 'layers',
      description: 'Build a strong foundation in object oriented programming, classes, inheritance, and reusable software design.',
      modules: [
        'Objects and Classes',
        'Encapsulation',
        'Inheritance',
        'Polymorphism',
        'Interfaces',
        'Design Patterns'
      ]
    },
    {
      id: 'it215',
      code: 'IT215',
      name: 'Accounting Principles',
      teacher: 'Fiona Katii Pajajara',
      teacherShort: 'Prof. Fiona Katii Pajajara',
      schedule: 'Mon & Thu · 2:00–3:30 PM',
      room: 'Room 108',
      units: 3,
      progress: 57,
      icon: 'calc',
      description: 'Understand core accounting concepts, financial statements, and practical business records.',
      modules: [
        'Accounting Basics',
        'Recording Transactions',
        'Adjustments',
        'Financial Statements',
        'Merchandising',
        'Review and Practice'
      ]
    },
    {
      id: 'it213',
      code: 'IT213',
      name: 'Platform Technologies',
      teacher: 'Amor Quimson',
      teacherShort: 'Prof. Amor Quimson',
      schedule: 'Wed & Fri · 8:00–9:30 AM',
      room: 'Room 101',
      units: 3,
      progress: 42,
      icon: 'cpu',
      description: 'Explore the platforms, services, and infrastructure behind modern information systems.',
      modules: [
        'Platform Overview',
        'Operating Environments',
        'Cloud Services',
        'Web Technologies',
        'Mobile Platforms',
        'Integration'
      ]
    }
  ];

  const activities = [
    {
      id: 'binary-quiz',
      subject: 'it211',
      title: 'Binary trees quiz',
      type: 'Quiz',
      points: 20,
      due: '2026-12-08T11:59:00',
      status: 'To do',
      description: 'Read the lesson and complete this individual quiz. Review binary tree traversals and tree properties before you begin.',
      attachment: 'Binary Trees Quiz.pdf'
    },
    {
      id: 'algorithm-reflection',
      subject: 'it211',
      title: 'Algorithm reflection',
      type: 'Assignment',
      points: 20,
      due: '2026-12-09T23:59:00',
      status: 'Missing',
      description: 'Write a 300-word reflection in paragraph form about algorithms. Submit your work as a PDF file.',
      attachment: 'Instructions.pdf'
    },
    {
      id: 'linked-list',
      subject: 'it211',
      title: 'Linked list implementation',
      type: 'Lab activity',
      points: 50,
      due: '2026-12-10T15:00:00',
      status: 'Submitted',
      description: 'Implement a linked list with insert, remove, and search operations. Include a short explanation of your approach.',
      attachment: 'Lab activity guide.pdf'
    },
    {
      id: 'stacks-queues',
      subject: 'it211',
      title: 'Stacks & queues',
      type: 'Quiz',
      points: 20,
      due: '2026-12-03T10:15:00',
      status: 'Graded',
      grade: '18/20',
      description: 'Practice stack and queue operations with the examples from Module 3.',
      attachment: 'Practice sheet.pdf'
    },
    {
      id: 'database-er',
      subject: 'it212',
      title: 'ER diagram',
      type: 'Assignment',
      points: 40,
      due: '2026-12-12T23:59:00',
      status: 'To do',
      description: 'Create an entity relationship diagram for the campus library scenario. Include entities, attributes, and relationships.',
      attachment: 'Library scenario.pdf'
    },
    {
      id: 'database-quiz',
      subject: 'it212',
      title: 'SQL fundamentals quiz',
      type: 'Quiz',
      points: 20,
      due: '2026-12-15T11:00:00',
      status: 'To do',
      description: 'Check your understanding of SELECT queries, filters, and sorting.',
      attachment: 'SQL review.pdf'
    },
    {
      id: 'oop-layout',
      subject: 'it214',
      title: 'Responsive layout',
      type: 'Lab activity',
      points: 50,
      due: '2026-12-11T23:59:00',
      status: 'Missing',
      description: 'Create a responsive page using the layout techniques from this week.',
      attachment: 'Activity brief.pdf'
    },
    {
      id: 'accounting-review',
      subject: 'it215',
      title: 'Chapter 4 practice',
      type: 'Assignment',
      points: 25,
      due: '2026-12-14T16:00:00',
      status: 'To do',
      description: 'Complete the practice questions on adjusting entries.',
      attachment: 'Chapter 4 questions.pdf'
    }
  ];

  const announcements = [
    {
      id: 'exam',
      tag: 'General Announcement',
      group: 'Campus updates',
      title: 'FINAL EXAMINATION',
      date: 'December 4 · 8:00 AM',
      teacher: 'Campus Office',
      body: 'Please be guided accordingly as we approach our Final Examination. Check your subject pages for the exam schedule, room assignments, and any reminders from your instructors.',
      pinned: true
    },
    {
      id: 'days',
      tag: 'BS Information Technology',
      group: 'Program announcement',
      title: 'BS INFORMATION TECHNOLOGY – IT DAYS 2026',
      date: 'December 2 · 2:30 PM',
      teacher: 'Department of Information Technology',
      body: 'The BS Information Technology program announces its upcoming IT Days, happening on December 10–12, 2026. Please check the program bulletin for the full schedule and registration details.',
      pinned: false
    },
    {
      id: 'theme',
      tag: 'University Student Government',
      group: 'Student council',
      title: 'PANAGTIGI THEME SELECTION',
      date: 'November 30 · 10:56 AM',
      teacher: 'University Student Government',
      body: 'The Student Council invites everyone to take part in selecting the official theme for the upcoming PANAGTIGI celebration. Submit your choice through the student portal.',
      pinned: false
    }
  ];

  const defaults = {
    student: {
      first: 'James',
      last: 'Patrick Pajo',
      section: 'BSIT - 2A',
      id: '2025303001',
      email: 'tiomali.mythos@gmail.com',
      phone: '09912345678'
    },
    enrolled: ['it211', 'it212', 'it214', 'it215', 'it213'],
    submissions: {},
    readAnnouncements: [],
    completedModules: [],
    reminders: true,
    location: true
  };

  let saved = {};
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (raw && typeof raw === 'object') saved = raw;
  } catch {
    saved = {};
  }

  const validSubjectIds = new Set(subjects.map(s => s.id));
  const db = {
    student: { ...defaults.student, ...(saved.student && typeof saved.student === 'object' ? saved.student : {}) },
    enrolled: Array.isArray(saved.enrolled)
      ? saved.enrolled.filter(id => validSubjectIds.has(id))
      : [...defaults.enrolled],
    submissions: saved.submissions && typeof saved.submissions === 'object' ? saved.submissions : {},
    readAnnouncements: Array.isArray(saved.readAnnouncements) ? saved.readAnnouncements : [],
    completedModules: Array.isArray(saved.completedModules) ? saved.completedModules : [],
    reminders: typeof saved.reminders === 'boolean' ? saved.reminders : defaults.reminders,
    location: typeof saved.location === 'boolean' ? saved.location : defaults.location
  };

  if (db.student.first === 'Mythos' && db.student.last === 'Tiomali') {
    db.student.first = 'James';
    db.student.last = 'Patrick Pajo';
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(db)); } catch { /* Keep session usable without storage */ }
  }

  // Application state
  let currentView = 'auth';
  let authMode = 'welcome';
  let monthDate = new Date(today.getFullYear(), today.getMonth(), 1);
  let selectedDay = today.getDate();
  let selectedSubject = db.enrolled[0] || 'it211';
  let selectedActivity = 'binary-quiz';
  let subjectTab = 'activities';
  let activityFilter = 'All';
  let todoFilter = 'All subjects';
  let subjectQuery = '';
  let announcementFilter = 'All updates';
  let notificationOpen = false;
  let profileEditing = false;

  // Helpers
  const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));

  const persist = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch {
      /* Keep the demo usable when browser storage is unavailable. */
    }
  };

  const initials = () => {
    const f = (db.student.first || '').trim();
    const l = (db.student.last || '').trim();
    if (f && l) return (f[0] + l[0]).toUpperCase();
    if (f) return f.slice(0, 2).toUpperCase();
    return 'ST';
  };

  const subject = id => subjects.find(s => s.id === id) || subjects[0];
  const actualStatus = a => db.submissions[a.id]?.status || a.status;
  const fmtDue = value => new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  }).format(new Date(value));
  const enrolledSubjects = () => subjects.filter(s => db.enrolled.includes(s.id));
  const allActivities = () => activities.filter(a => db.enrolled.includes(a.subject));
  const activitiesOf = id => allActivities().filter(a => a.subject === id);
  const pending = () => allActivities().filter(a => ['To do', 'Missing'].includes(actualStatus(a)));

  const getViewName = view => {
    const map = {
      home: 'Home',
      subjects: 'Enrolled Subjects',
      calendar: 'Calendar',
      progress: 'Progress',
      grades: 'Academic Record',
      missing: 'Missing Activities',
      announcements: 'Announcements',
      notifications: 'Notifications',
      profile: 'My Profile',
      settings: 'Settings',
      subject: subject(selectedSubject).name,
      activity: subject(selectedSubject).name,
      enroll: 'Enroll in a subject'
    };
    return map[view] || 'Home';
  };

  // Crisp inline SVG icon library
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z"/>',
    subjects: '<rect x="3" y="4" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="4" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    progress: '<path d="M3 17l6-6 4 4 8-8"/><path d="M17 7h4v4"/>',
    announcements: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V4s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
    notifications: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    profile: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.8-3.5 5-5 8-5s6.2 1.5 8 5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 1 1 0 4h-.09c-.74-.02-1.25.4-1.51 1z"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>',
    quiz: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/>',
    layers: '<path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
    calc: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h2M14 10h2M8 14h2M14 14h2M8 18h2M14 18h2"/>',
    cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m11 12 9-9M17 6l2 2M19 4l2 2"/>',
    chevLeft: '<path d="m15 18-6-6 6-6"/>',
    chevRight: '<path d="m9 18 6-6-6-6"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'
  };

  const iconSvg = (name, cls = '') =>
    `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.file}</svg>`;

  const brandMarkSvg = () =>
    `<svg class="brand-logo" viewBox="4 4 120 120" fill="none" aria-hidden="true"><path d="M 81.8 41.0 A 30 30 0 1 0 81.8 87.0" stroke="currentColor" stroke-width="14.5" stroke-linecap="round"/><path d="M 88.5 49.5 C 89.6 58.6 93.4 62.4 102.5 63.5 C 93.4 64.6 89.6 68.4 88.5 77.5 C 87.4 68.4 83.6 64.6 74.5 63.5 C 83.6 62.4 87.4 58.6 88.5 49.5 Z" fill="currentColor"/><circle cx="62.5" cy="64" r="5" fill="currentColor" opacity="0.24"/></svg>`;

  const navItems = [
    ['home', 'home', 'Home'],
    ['subjects', 'subjects', 'Enrolled Subjects'],
    ['calendar', 'calendar', 'Calendar'],
    ['progress', 'progress', 'Progress'],
    ['announcements', 'announcements', 'Announcements'],
    ['notifications', 'notifications', 'Notifications']
  ];

  const isNavActive = id =>
    currentView === id || (id === 'subjects' && ['subject', 'activity', 'enroll'].includes(currentView));

  const navButton = ([id, icon, label], showBadge = true) => {
    const active = isNavActive(id);
    const count = id === 'notifications' ? pending().length : 0;
    return `<button type="button" class="nav-button ${active ? 'active' : ''}" aria-current="${active ? 'page' : 'false'}" data-action="nav" data-view="${id}"><span class="nav-icon">${iconSvg(icon)}</span><span>${label}</span>${showBadge && count ? `<span class="nav-badge" aria-label="${count} pending">${count}</span>` : ''}</button>`;
  };

  const sidebar = () => `
    <aside class="sidebar">
      <div class="brand">
        <span class="brand-mark" aria-hidden="true">${brandMarkSvg()}</span>
        <span>Campus<small>Online learning</small></span>
      </div>
      <div class="nav-label">Student workspace</div>
      <nav class="nav" aria-label="Primary">${navItems.map(item => navButton(item, true)).join('')}</nav>
      <div class="nav-label">Account</div>
      <nav class="nav" aria-label="Account">
        ${navButton(['profile', 'profile', 'My Profile'], false)}
        ${navButton(['settings', 'settings', 'Settings'], false)}
      </nav>
      <div class="sidebar-spacer"></div>
      <button type="button" class="nav-button" data-action="logout">
        <span class="nav-icon">${iconSvg('logout')}</span>
        <span>Log out</span>
      </button>
      <div class="student-mini" id="sidebar-student">
        <div class="avatar">${initials()}</div>
        <div>
          <strong>${esc(db.student.first)} ${esc(db.student.last)}</strong>
          <span>${esc(db.student.section)}</span>
        </div>
      </div>
    </aside>`;

  const notificationPop = () => `
    <div class="notification-pop" role="region" aria-label="Quick notifications">
      <div class="card-head">
        <h3>Notifications</h3>
        <button type="button" class="text-button" data-action="nav" data-view="notifications">View all</button>
      </div>
      ${pending().slice(0, 2).map(a => activityItem(a, true)).join('') || '<p class="helper">You are all caught up.</p>'}
      ${announcementItem(announcements[0])}
    </div>`;

  const topbarInner = () => `
    <div class="crumb">
      <button type="button" class="icon-button mobile-menu" data-action="nav" data-view="home" aria-label="Home">${iconSvg('home')}</button>
      <span>Student portal</span>
      <span class="crumb-sep" aria-hidden="true">/</span>
      <span class="crumb-current">${esc(getViewName(currentView))}</span>
    </div>
    <div class="top-actions">
      <button type="button" class="icon-button" data-action="notifications-pop" aria-label="Notifications" aria-expanded="${notificationOpen ? 'true' : 'false'}">
        ${iconSvg('notifications')}
        ${pending().length ? '<i class="notify-dot" aria-hidden="true"></i>' : ''}
      </button>
      <button type="button" class="icon-button top-profile-btn" data-action="nav" data-view="profile" aria-label="My profile">
        <span class="avatar top-avatar">${initials()}</span>
        <span>${esc(db.student.first)}</span>
      </button>
    </div>
    ${notificationOpen ? notificationPop() : ''}`;

  const topbar = () => `<header class="topbar" id="topbar">${topbarInner()}</header>`;

  const mobileNav = () => `<nav class="mobile-nav" aria-label="Mobile navigation">${navItems.map(item => navButton(item, false)).join('')}</nav>`;

  const shell = content => `
    <div class="shell">
      ${sidebar()}
      <main class="main">
        ${topbar()}
        <section class="page page-enter" id="page-content">${content}</section>
      </main>
      ${mobileNav()}
    </div>`;

  // Shared UI Components
  const stat = (label, value, note, icon) => `
    <article class="stat">
      <div class="stat-top">
        <span>${label}</span>
        <span class="stat-icon">${iconSvg(icon)}</span>
      </div>
      <div class="stat-value">${value}</div>
      <div class="stat-note">${note}</div>
    </article>`;

  const activityItem = (a, compact = false) => {
    const s = subject(a.subject);
    const status = actualStatus(a);
    const iconName = a.type === 'Quiz' ? 'quiz' : a.type === 'Lab activity' ? 'code' : 'file';
    const badgeClass = status === 'Submitted' || status === 'Graded' ? 'green' : status === 'Missing' ? 'red' : '';
    const badgeText = status === 'Graded' ? esc(a.grade || 'Graded') : esc(status);

    return `
      <div class="activity-item" role="button" tabindex="0" data-action="open-activity" data-id="${a.id}">
        <span class="activity-icon">${iconSvg(iconName)}</span>
        <div style="flex:1;min-width:0">
          <strong>${esc(a.title)}</strong>
          <small>${esc(s.code)} · ${esc(a.type)} · ${a.points} points${compact ? '' : ` · Due ${fmtDue(a.due)}`}</small>
        </div>
        <span class="badge ${badgeClass}">${badgeText}</span>
      </div>`;
  };

  const subjectRow = s => `
    <div class="subject-row" role="button" tabindex="0" data-action="open-subject" data-id="${s.id}">
      <span class="subject-icon">${iconSvg(s.icon)}</span>
      <div class="subject-row-main">
        <strong>${esc(s.name)}</strong>
        <small>${esc(s.code)} · ${esc(s.teacher)}</small>
        <div class="progress-track"><span style="width:${s.progress}%"></span></div>
      </div>
      <div class="subject-row-end">
        <b>${s.progress}%</b>
        <span>${s.units} units ›</span>
      </div>
    </div>`;

  const announcementItem = n => `
    <div class="announcement-item" role="button" tabindex="0" data-action="open-announcement" data-id="${n.id}">
      <span class="activity-icon">${iconSvg(n.pinned ? 'announcements' : 'file')}</span>
      <div style="flex:1;min-width:0">
        <div class="announcement-header">
          <strong>${esc(n.title)}</strong>
          ${n.pinned ? '<span class="badge">Pinned</span>' : ''}
        </div>
        <small>${esc(n.tag)} · ${esc(n.date)}</small>
        <div class="announcement-body">${esc(n.body.slice(0, 125))}${n.body.length > 125 ? '…' : ''}</div>
        <span class="announcement-foot">${esc(n.teacher)} · ${db.readAnnouncements.includes(n.id) ? 'Read' : 'New'}</span>
      </div>
    </div>`;

  const pageHead = (eyebrow, title, sub = '', action = '') => `
    <div class="page-head">
      <div>
        <p class="eyebrow">${eyebrow}</p>
        <h1>${title}</h1>
        ${sub ? `<p class="subheading">${sub}</p>` : ''}
      </div>
      ${action}
    </div>`;

  // Pages
  const home = () => {
    const courses = enrolledSubjects();
    const due = pending().slice().sort((a, b) => new Date(a.due) - new Date(b.due)).slice(0, 4);
    const completedCount = allActivities().filter(a => ['Submitted', 'Graded'].includes(actualStatus(a))).length;
    const avg = Math.round(courses.reduce((n, s) => n + s.progress, 0) / (courses.length || 1));

    return `
      ${pageHead('Campus / Enrolled', `Welcome back, ${esc(db.student.first)}`, 'A little progress each day adds up. Here’s your learning overview.')}
      <section class="welcome">
        <div class="welcome-content">
          <span class="script">Welcome back,</span>
          <h2>${esc(db.student.first)} ${esc(db.student.last)}</h2>
          <p>Your learning journey is right on track. Keep showing up for yourself.</p>
          <span class="term"><span class="term-dot" aria-hidden="true"></span> ${esc(db.student.section)} · 1st semester · AY 2026–2027</span>
        </div>
        <div class="welcome-art" aria-hidden="true">✦</div>
      </section>
      <div class="grid stats">
        ${stat('Enrolled subjects', courses.length, 'Your active classes', 'subjects')}
        ${stat('Activities to do', pending().length, 'Stay on top of your work', 'quiz')}
        ${stat('Activities completed', completedCount, 'Nice work so far', 'check')}
        ${stat('Learning progress', `${avg}%`, 'Across all your subjects', 'progress')}
      </div>
      <div class="grid columns">
        <article class="card">
          <div class="card-head">
            <h2>Your subjects</h2>
            <button type="button" class="text-button" data-action="nav" data-view="subjects">View all ${iconSvg('arrowRight')}</button>
          </div>
          <div class="subject-list">
            ${courses.slice(0, 4).map(subjectRow).join('') || '<div class="empty">No subjects yet. Use an enrollment code to join a class.</div>'}
          </div>
        </article>
        <article class="card">
          <div class="card-head">
            <h2>Coming up</h2>
            <button type="button" class="text-button" data-action="nav" data-view="missing">See all ${iconSvg('arrowRight')}</button>
          </div>
          <div class="activity-list">
            ${due.map(a => activityItem(a, true)).join('') || '<div class="empty"><div class="empty-icon">✓</div>You’re all caught up!</div>'}
          </div>
          <div class="separator"></div>
          <div class="card-head">
            <h3>Campus updates</h3>
            <button type="button" class="text-button" data-action="nav" data-view="announcements">See all</button>
          </div>
          ${announcementItem(announcements[0])}
        </article>
      </div>`;
  };

  const subjectCard = s => `
    <article class="card subject-card" data-theme="${s.id}" role="button" tabindex="0" data-action="open-subject" data-id="${s.id}">
      <div class="subject-cover" data-letter="${esc(s.code.slice(-2))}">
        <span class="badge">${esc(s.code)}</span>
      </div>
      <div class="subject-card-body">
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.teacher)} · ${s.units} units</p>
        <div class="subject-meta">
          <span>Progress</span>
          <strong>${s.progress}%</strong>
        </div>
        <div class="progress-track"><span style="width:${s.progress}%"></span></div>
      </div>
    </article>`;

  const filteredSubjects = () =>
    enrolledSubjects().filter(s =>
      `${s.name} ${s.code} ${s.teacher}`.toLowerCase().includes(subjectQuery.trim().toLowerCase())
    );

  const subjectListPage = () => {
    const list = filteredSubjects();
    return `
      ${pageHead(
        'Campus / Classes',
        'Enrolled subjects',
        'Your classes, course materials, and instructor activities.',
        `<button type="button" class="btn" data-action="nav" data-view="enroll">${iconSvg('plus')} Enroll in a subject</button>`
      )}
      <div class="toolbar">
        <label class="search">
          ${iconSvg('search')}
          <input id="subject-search" value="${esc(subjectQuery)}" placeholder="Search subjects or instructors…" aria-label="Search subjects or instructors" />
        </label>
        <span class="badge" id="subject-count">${list.length} subject${list.length === 1 ? '' : 's'}</span>
      </div>
      <div class="grid subject-grid" id="subject-results">
        ${list.map(subjectCard).join('') || '<article class="card empty" style="grid-column:1/-1">No subjects match your search.</article>'}
      </div>`;
  };

  const subjectPage = () => {
    const s = subject(selectedSubject);
    const list = activitiesOf(s.id);
    const filtered = list.filter(a => {
      const status = actualStatus(a);
      if (activityFilter === 'All') return true;
      if (activityFilter === 'Completed') return ['Submitted', 'Graded'].includes(status);
      if (activityFilter === 'To do') return ['To do', 'Missing'].includes(status);
      return status === activityFilter;
    });
    const countToDo = list.filter(a => ['To do', 'Missing'].includes(actualStatus(a))).length;
    const countDone = list.filter(a => ['Submitted', 'Graded'].includes(actualStatus(a))).length;

    return `
      ${pageHead(`My subjects / ${esc(s.code)}`, esc(s.name), `${esc(s.teacher)} · ${s.units} units`)}
      <div class="subject-banner">
        <div class="subject-banner-top">
          <div>
            <span class="badge">${esc(s.code)}</span>
            <h2>${esc(s.name)}</h2>
            <p>${esc(s.description)}</p>
          </div>
          <span class="subject-icon" style="width:52px;height:52px">${iconSvg(s.icon)}</span>
        </div>
        <div class="subject-facts">
          <span class="fact">${iconSvg('clock')} ${esc(s.schedule)}</span>
          <span class="fact">${iconSvg('pin')} ${esc(s.room)}</span>
          <span class="fact">${iconSvg('profile')} ${esc(s.teacher)}</span>
        </div>
      </div>
      <div class="grid columns">
        <article class="card">
          <div class="subject-tabs" role="tablist">
            <button type="button" role="tab" aria-selected="${subjectTab === 'activities'}" class="subject-tab ${subjectTab === 'activities' ? 'active' : ''}" data-action="subject-tab" data-tab="activities">
              Instructor activities <span class="badge">${list.length}</span>
            </button>
            <button type="button" role="tab" aria-selected="${subjectTab === 'materials'}" class="subject-tab ${subjectTab === 'materials' ? 'active' : ''}" data-action="subject-tab" data-tab="materials">
              Materials
            </button>
            <button type="button" role="tab" aria-selected="${subjectTab === 'about'}" class="subject-tab ${subjectTab === 'about' ? 'active' : ''}" data-action="subject-tab" data-tab="about">
              About
            </button>
          </div>
          ${subjectTab === 'activities' ? `
            <div class="toolbar">
              <div class="filter-row">
                ${['All', 'To do', 'Completed', 'Missing'].map(x => `
                  <button type="button" class="filter ${activityFilter === x ? 'active' : ''}" data-action="activity-filter" data-filter="${x}">
                    ${x === 'To do' ? `To do (${countToDo})` : x === 'Completed' ? `Completed (${countDone})` : x === 'All' ? `All (${list.length})` : x}
                  </button>
                `).join('')}
              </div>
            </div>
            <div class="activity-list">
              ${filtered.map(a => activityItem(a)).join('') || '<div class="empty">Nothing in this section yet.</div>'}
            </div>
          ` : subjectTab === 'materials' ? `
            <div class="module-list">
              ${s.modules.map((m, i) => {
                const modKey = `${s.id}-m${i + 1}`;
                const done = db.completedModules.includes(modKey);
                return `
                  <div class="module-row" role="button" tabindex="0" data-action="toggle-module" data-module="${modKey}" data-title="${esc(m)}">
                    <span class="module-num">${iconSvg(done ? 'check' : 'file')}</span>
                    <div style="flex:1;min-width:0">
                      <strong>Module ${i + 1}</strong>
                      <small>${esc(m)}</small>
                    </div>
                    <span class="badge ${done ? 'green' : ''}">${done ? 'Reviewed' : 'Mark read'}</span>
                  </div>`;
              }).join('')}
            </div>
          ` : `
            <p class="helper">${esc(s.description)}</p>
            <div class="separator"></div>
            <div class="profile-detail"><span>${iconSvg('profile')}</span><span>${esc(s.teacher)}</span></div>
            <div class="profile-detail"><span>${iconSvg('clock')}</span><span>${esc(s.schedule)}</span></div>
            <div class="profile-detail"><span>${iconSvg('pin')}</span><span>${esc(s.room)}</span></div>
          `}
        </article>
        <article class="card">
          <div class="card-head"><h2>Class overview</h2></div>
          <div class="stat-top"><span>Your progress</span><b style="color:var(--orange2)">${s.progress}%</b></div>
          <div class="progress-track" style="height:8px;margin:10px 0 18px"><span style="width:${s.progress}%"></span></div>
          <div class="stat-top"><span>Activities</span><strong>${list.length}</strong></div>
          <div class="separator"></div>
          <div class="stat-top"><span>To do</span><span class="badge">${countToDo}</span></div>
          <div class="separator"></div>
          <div class="stat-top"><span>Completed</span><span class="badge green">${countDone}</span></div>
          <div class="separator"></div>
          <p class="helper">Keep your course work in one place. Select an activity to read the instructions and submit your work.</p>
        </article>
      </div>`;
  };

  const activityPage = () => {
    const a = activities.find(x => x.id === selectedActivity);
    if (!a) return home();
    const s = subject(a.subject);
    const status = actualStatus(a);
    const submission = db.submissions[a.id];
    const badgeClass = status === 'Submitted' || status === 'Graded' ? 'green' : status === 'Missing' ? 'red' : '';

    return `
      ${pageHead(`My subjects / ${esc(s.name)}`, esc(s.name), 'Activity details and submission')}
      <div class="grid columns">
        <article class="card">
          <span class="badge">${esc(s.code)}</span>
          <h2 style="font-size:22px;margin:12px 0 6px">${esc(a.title)}</h2>
          <p class="muted" style="font-size:13px;margin:0">${esc(a.type)} · ${a.points} points · Due ${fmtDue(a.due)}</p>
          <div class="separator"></div>
          <h3 style="font-size:14px;margin:0 0 8px">Instructions</h3>
          <p style="font-size:14px;line-height:1.75;color:#e0d6ee;margin:0 0 16px">${esc(a.description)}</p>
          <div class="inline-note">For submission, prepare your work as a file and attach it below. Your work will be visible to your instructor after you submit.</div>
          <h3 style="font-size:14px;color:var(--orange2);margin:20px 0 10px">Attachments</h3>
          <div class="activity-item" role="button" tabindex="0" data-action="preview-attachment" data-file="${esc(a.attachment)}" data-title="${esc(a.title)}">
            <span class="activity-icon">${iconSvg('file')}</span>
            <div style="flex:1;min-width:0">
              <strong>${esc(a.attachment)}</strong>
              <small>PDF document · Course material</small>
            </div>
            <span class="muted">${iconSvg('download')}</span>
          </div>
        </article>
        <article class="card">
          <div class="card-head">
            <h2>Your work</h2>
            <span class="badge ${badgeClass}">${esc(status)}</span>
          </div>
          ${submission ? `
            <div class="inline-note">Submitted ${esc(submission.date)}${submission.file ? ` · ${esc(submission.file)}` : ''}</div>
            ${submission.comment ? `<p class="helper" style="margin-top:12px"><strong>Note:</strong> ${esc(submission.comment)}</p>` : ''}
            <div class="separator"></div>
            <p class="helper">Your work has been turned in. Contact your instructor if you need to make a change.</p>
          ` : `
            <form id="submission-form">
              <div class="field">
                <label for="comment">Private comment</label>
                <textarea id="comment" name="comment" placeholder="Add a note for your instructor (optional)"></textarea>
              </div>
              <div class="field" style="margin-top:14px">
                <label for="file">Attach your work</label>
                <input id="file" name="file" type="file" accept=".pdf,.doc,.docx,.txt,.zip,.png,.jpg" required />
              </div>
              <p class="helper">Accepted: PDF, Word, text, ZIP, or image files. This demo saves the file name in your browser.</p>
              <button class="btn block" type="submit">Submit assignment</button>
            </form>
          `}
          <button type="button" class="btn secondary block" style="margin-top:10px" data-action="open-subject" data-id="${s.id}">Back to ${esc(s.name)}</button>
        </article>
      </div>`;
  };

  const calendar = () => {
    const year = monthDate.getFullYear();
    const month = monthDate.getMonth();
    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0);
    const prevLast = new Date(year, month, 0).getDate();
    const offset = (first.getDay() + 6) % 7;
    if (selectedDay > last.getDate()) selectedDay = last.getDate();

    const events = allActivities();
    let cells = '';
    for (let i = 0; i < 42; i++) {
      let d;
      let other = false;
      if (i < offset) {
        d = prevLast - offset + i + 1;
        other = true;
      } else if (i >= offset + last.getDate()) {
        d = i - (offset + last.getDate()) + 1;
        other = true;
      } else {
        d = i - offset + 1;
      }

      const ev = !other && events.some(a => {
        const dt = new Date(a.due);
        return dt.getDate() === d && dt.getMonth() === month && dt.getFullYear() === year;
      });
      const isToday = !other && year === today.getFullYear() && month === today.getMonth() && d === today.getDate();
      cells += `<button type="button" class="day ${other ? 'muted' : ''} ${isToday ? 'today' : ''} ${!other && d === selectedDay ? 'selected' : ''} ${ev ? 'has-event' : ''}" data-action="select-day" data-day="${d}" ${other ? 'disabled' : ''}>${d}</button>`;
    }

    const selectedDate = new Date(year, month, selectedDay);
    const dayEvents = events.filter(a => {
      const d = new Date(a.due);
      return d.getDate() === selectedDay && d.getMonth() === month && d.getFullYear() === year;
    });

    return `
      ${pageHead('Campus / Planner', 'Calendar schedule', 'Keep track of classes, due dates, and campus events.')}
      <div class="grid columns">
        <article class="card calendar">
          <div class="calendar-top">
            <h2>${new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(monthDate)}</h2>
            <div class="calendar-nav">
              <button type="button" data-action="month" data-step="-1" aria-label="Previous month">${iconSvg('chevLeft')}</button>
              <button type="button" data-action="month" data-step="1" aria-label="Next month">${iconSvg('chevRight')}</button>
            </div>
          </div>
          <div class="calendar-grid">
            ${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(x => `<span>${x}</span>`).join('')}
            ${cells}
          </div>
        </article>
        <article class="card">
          <div class="card-head">
            <h2>${selectedDate.toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric' })}</h2>
            <span class="badge">${dayEvents.length} ${dayEvents.length === 1 ? 'activity' : 'activities'}</span>
          </div>
          <div class="day-agenda">
            ${dayEvents.map(a => `
              <div class="agenda-row" role="button" tabindex="0" data-action="open-activity" data-id="${a.id}">
                <span class="agenda-time">${new Date(a.due).toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' })}</span>
                <span class="agenda-dot"></span>
                <div style="flex:1;min-width:0">
                  <strong>${esc(a.title)}</strong>
                  <small>${esc(subject(a.subject).name)} · ${esc(a.type)}</small>
                </div>
              </div>
            `).join('') || `<div class="empty"><div class="empty-icon">${iconSvg('sun')}</div>No activities due on this day.</div>`}
          </div>
          <div class="separator"></div>
          <p class="helper">Orange dots mark dates with upcoming activities. Select any scheduled item to open it.</p>
        </article>
      </div>`;
  };

  const progressPage = () => {
    const list = enrolledSubjects();
    const avg = Math.round(list.reduce((n, s) => n + s.progress, 0) / (list.length || 1));
    const completed = allActivities().filter(a => ['Submitted', 'Graded'].includes(actualStatus(a))).length;

    return `
      ${pageHead(
        'Campus / Semester',
        'Progress',
        'Your learning overview for 1st semester · AY 2026–2027',
        `<button type="button" class="btn secondary" data-action="nav" data-view="grades">Academic record</button>`
      )}
      <div class="grid stats">
        ${stat('Overall progress', `${avg}%`, 'Across your enrolled subjects', 'progress')}
        ${stat('Subjects', list.length, 'Current semester', 'subjects')}
        ${stat('Activities completed', completed, 'Submitted or graded', 'check')}
        ${stat('Still to do', pending().length, 'Activities needing attention', 'quiz')}
      </div>
      <div class="card">
        <div class="card-head">
          <h2>Your subjects</h2>
          <span class="muted" style="font-size:12px">Learning progress</span>
        </div>
        <div class="subject-list">
          ${list.map(s => `
            <div class="subject-row" role="button" tabindex="0" data-action="open-subject" data-id="${s.id}">
              <span class="subject-icon">${iconSvg(s.icon)}</span>
              <div class="subject-row-main">
                <strong>${esc(s.code)} · ${esc(s.name)}</strong>
                <small>${activitiesOf(s.id).filter(a => ['Submitted', 'Graded'].includes(actualStatus(a))).length} activities completed</small>
                <div class="progress-track"><span style="width:${s.progress}%"></span></div>
              </div>
              <div class="subject-row-end">
                <b>${s.progress}%</b>
                <span>In progress</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>`;
  };

  const gradesPage = () => `
    ${pageHead('Campus / Academic record', 'Grades', 'Your current standing for 1st semester · AY 2026–2027')}
    <div class="card">
      <div class="card-head">
        <h2>Subject grades</h2>
        <span class="badge">Current semester</span>
      </div>
      <div class="table-wrap">
        <table class="grade-table">
          <thead>
            <tr>
              <th>Course code</th>
              <th>Subject</th>
              <th>Units</th>
              <th>Activities graded</th>
              <th>Current standing</th>
            </tr>
          </thead>
          <tbody>
            ${enrolledSubjects().map(s => {
              const acts = activitiesOf(s.id);
              const graded = acts.filter(a => actualStatus(a) === 'Graded');
              return `
                <tr>
                  <td>${esc(s.code)}</td>
                  <td>${esc(s.name)}</td>
                  <td>${s.units}</td>
                  <td>${graded.length} of ${acts.length}</td>
                  <td><span class="score">${esc(graded[0]?.grade || 'In progress')}</span></td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
      <div class="separator"></div>
      <p class="helper">Final grades and remarks are provisional until the term closes. Your instructor may update scores as activities are graded.</p>
    </div>`;

  const missingPage = () => {
    const list = allActivities()
      .filter(a => ['To do', 'Missing'].includes(actualStatus(a)) && (todoFilter === 'All subjects' || subject(a.subject).code === todoFilter))
      .sort((a, b) => new Date(a.due) - new Date(b.due));

    return `
      ${pageHead('Campus / Catch up', 'Activities to do', 'A clear list of work that still needs your attention.')}
      <div class="toolbar">
        <div class="filter-row">
          ${['All subjects', ...enrolledSubjects().map(s => s.code)].map(f => `
            <button type="button" class="filter ${todoFilter === f ? 'active' : ''}" data-action="activity-filter" data-filter="${f}">${esc(f)}</button>
          `).join('')}
        </div>
      </div>
      <div class="grid columns">
        <article class="card">
          <div class="card-head">
            <h2>To do</h2>
            <span class="badge">${list.length} ${list.length === 1 ? 'activity' : 'activities'}</span>
          </div>
          <div class="activity-list">
            ${list.map(a => activityItem(a)).join('') || '<div class="empty"><div class="empty-icon">✓</div>You are all caught up.</div>'}
          </div>
        </article>
        <aside class="card">
          <h3 style="margin:0 0 10px;font-size:16px">A small reminder</h3>
          <p class="helper">Break larger assignments into small steps. You can open any activity to review its instructions and submit your work.</p>
          <button type="button" class="btn secondary block" style="margin-top:12px" data-action="nav" data-view="calendar">Open calendar</button>
        </aside>
      </div>`;
  };

  const announcementPage = () => {
    let list = announcements;
    if (announcementFilter === 'Unread') list = list.filter(n => !db.readAnnouncements.includes(n.id));
    else if (announcementFilter === 'Pinned') list = list.filter(n => n.pinned);

    return `
      ${pageHead('Campus / Your noticeboard', 'Campus, connected.', 'Announcements and important updates from your classes and campus.')}
      <div class="toolbar">
        <div class="filter-row">
          ${['All updates', 'Unread', 'Pinned'].map(f => `
            <button type="button" class="filter ${announcementFilter === f ? 'active' : ''}" data-action="announcement-filter" data-filter="${f}">${f}</button>
          `).join('')}
        </div>
        <span class="muted" style="font-size:12px">${list.length} ${list.length === 1 ? 'update' : 'updates'}</span>
      </div>
      <div class="grid columns">
        <article class="card">
          <div class="announcement-list">
            ${list.map(announcementItem).join('') || '<div class="empty">You are all caught up on announcements.</div>'}
          </div>
        </article>
        <aside class="card">
          <div class="card-head">
            <h2>Noticeboard</h2>
            <span class="activity-icon">${iconSvg('announcements')}</span>
          </div>
          <p class="helper">Important class and campus notices appear here. Open an announcement to read the full message.</p>
          <div class="separator"></div>
          <div class="stat-top"><span>Total updates</span><strong>${announcements.length}</strong></div>
          <div class="separator"></div>
          <div class="stat-top"><span>Unread</span><strong>${announcements.filter(n => !db.readAnnouncements.includes(n.id)).length}</strong></div>
        </aside>
      </div>`;
  };

  const notificationsPage = () => {
    const a = pending();
    return `
      ${pageHead('Campus / Notifications', 'Notifications', 'A quick look at what needs your attention.')}
      <div class="card">
        <div class="card-head">
          <h2>Activity reminders</h2>
          <span class="badge">${a.length} new</span>
        </div>
        <div class="activity-list">
          ${a.map(x => activityItem(x)).join('') || '<div class="empty">No new activity reminders.</div>'}
        </div>
        <div class="separator"></div>
        <div class="card-head">
          <h2>Announcements</h2>
          <button type="button" class="text-button" data-action="nav" data-view="announcements">Open noticeboard ${iconSvg('arrowRight')}</button>
        </div>
        <div class="announcement-list">
          ${announcements.slice(0, 2).map(announcementItem).join('')}
        </div>
      </div>`;
  };

  const profilePage = () => `
    ${pageHead('Account / Student', 'My profile', 'Your student information and account preferences.')}
    <div class="grid profile-grid">
      <article class="card profile-card">
        <div class="avatar large">${initials()}</div>
        <h2>${esc(db.student.first)} ${esc(db.student.last)}</h2>
        <p>${esc(db.student.section)}</p>
        <div class="profile-detail"><span>${iconSvg('subjects')}</span><span>${esc(db.student.id)}</span></div>
        <div class="profile-detail"><span>${iconSvg('mail')}</span><span>${esc(db.student.email)}</span></div>
        <div class="profile-detail"><span>${iconSvg('phone')}</span><span>${esc(db.student.phone)}</span></div>
        <div class="profile-detail"><span>${iconSvg('home')}</span><span>Student account</span></div>
        <button type="button" class="btn secondary block" style="margin-top:18px" data-action="nav" data-view="settings">Account settings</button>
      </article>
      <article class="card">
        <div class="card-head">
          <h2>Personal information</h2>
          <button type="button" class="text-button" data-action="edit-profile">${profileEditing ? 'Editing…' : 'Edit profile'}</button>
        </div>
        <form id="profile-form">
          <div class="form-grid">
            <div class="field"><label for="pf-first">First name</label><input id="pf-first" name="first" value="${esc(db.student.first)}" required ${profileEditing ? '' : 'disabled'} /></div>
            <div class="field"><label for="pf-last">Last name</label><input id="pf-last" name="last" value="${esc(db.student.last)}" required ${profileEditing ? '' : 'disabled'} /></div>
            <div class="field"><label for="pf-id">Student ID</label><input id="pf-id" name="id" value="${esc(db.student.id)}" required ${profileEditing ? '' : 'disabled'} /></div>
            <div class="field"><label for="pf-section">Section</label><input id="pf-section" name="section" value="${esc(db.student.section)}" required ${profileEditing ? '' : 'disabled'} /></div>
            <div class="field"><label for="pf-email">Email address</label><input id="pf-email" name="email" type="email" value="${esc(db.student.email)}" required ${profileEditing ? '' : 'disabled'} /></div>
            <div class="field"><label for="pf-phone">Phone number</label><input id="pf-phone" name="phone" value="${esc(db.student.phone)}" required ${profileEditing ? '' : 'disabled'} /></div>
          </div>
          <div class="right" style="margin-top:16px" ${profileEditing ? '' : 'hidden'}>
            <button type="button" class="btn secondary" data-action="cancel-profile">Cancel</button>
            <button class="btn" id="profile-save" type="submit">Save changes</button>
          </div>
        </form>
        <div class="separator"></div>
        <div class="card-head"><h2>Quick settings</h2></div>
        <div class="settings-row">
          <span class="setting-icon">${iconSvg('notifications')}</span>
          <div><strong>Activity reminders</strong><small>Receive updates about due activities</small></div>
          <input class="switch" type="checkbox" data-action="toggle-pref" data-pref="reminders" ${db.reminders ? 'checked' : ''} aria-label="Activity reminders" />
        </div>
        <div class="settings-row">
          <span class="setting-icon">${iconSvg('pin')}</span>
          <div><strong>Location services</strong><small>Manage location preference</small></div>
          <input class="switch" type="checkbox" data-action="toggle-pref" data-pref="location" ${db.location ? 'checked' : ''} aria-label="Location services" />
        </div>
      </article>
    </div>`;

  const settingsPage = () => `
    ${pageHead('Account / Preferences', 'Settings', 'Manage your student portal preferences.')}
    <div class="grid columns">
      <article class="card">
        <div class="card-head"><h2>Preferences</h2></div>
        <div class="settings-row">
          <span class="setting-icon">${iconSvg('notifications')}</span>
          <div><strong>Notifications</strong><small>Activity reminders and class announcements</small></div>
          <input class="switch" type="checkbox" data-action="toggle-pref" data-pref="reminders" ${db.reminders ? 'checked' : ''} aria-label="Notifications" />
        </div>
        <div class="settings-row">
          <span class="setting-icon">${iconSvg('pin')}</span>
          <div><strong>Location</strong><small>Allow the portal to use your location</small></div>
          <input class="switch" type="checkbox" data-action="toggle-pref" data-pref="location" ${db.location ? 'checked' : ''} aria-label="Location" />
        </div>
        <button type="button" class="settings-row" data-action="auth-mode" data-mode="reset">
          <span class="setting-icon">${iconSvg('key')}</span>
          <span><strong>Change password</strong><small>Update your sign-in password</small></span>
          <span>${iconSvg('chevRight')}</span>
        </button>
        <button type="button" class="settings-row" data-action="logout">
          <span class="setting-icon">${iconSvg('logout')}</span>
          <span><strong>Log out</strong><small>Sign out from this browser</small></span>
          <span>${iconSvg('chevRight')}</span>
        </button>
      </article>
      <aside class="card">
        <h3 style="margin:0 0 8px;font-size:16px">Your account</h3>
        <p class="helper">Signed in as ${esc(db.student.email)}. Your class work is saved in this browser for this demo.</p>
        <button type="button" class="btn outline" style="margin-top:8px" data-action="nav" data-view="profile">View profile</button>
      </aside>
    </div>`;

  const enrollPage = () => `
    ${pageHead('My subjects / Enrollment', 'Join a new class', 'Enter the enrollment code shared by your instructor.')}
    <div class="grid columns">
      <article class="card">
        <form id="enroll-form">
          <div class="field">
            <label for="enrollment-code">Subject enrollment code</label>
            <input id="enrollment-code" name="code" placeholder="e.g. CS207-2A" autocomplete="off" required />
          </div>
          <p class="helper">Codes are case-insensitive. No spaces needed.</p>
          <button class="btn" type="submit">${iconSvg('search')} Find subject</button>
        </form>
        <div id="enroll-result"></div>
      </article>
      <aside class="card">
        <div class="card-head">
          <h2>Already enrolled</h2>
          <span class="badge">${enrolledSubjects().length}</span>
        </div>
        <div class="subject-list">
          ${enrolledSubjects().map(subjectRow).join('')}
        </div>
      </aside>
    </div>`;

  // Auth views
  const authInner = () => {
    if (authMode === 'welcome') {
      return `
        <div class="landing-copy">
          <h2 class="landing-title"><span>ONLINE</span><strong>LEARNING<br />PLATFORM</strong></h2>
          <p class="subheading">Your classes, activities, and campus updates in one place. Let’s get started.</p>
          <button type="button" class="btn block" data-action="auth-mode" data-mode="login">Get started ${iconSvg('arrowRight')}</button>
          <div class="separator"></div>
          <p class="helper" style="margin-bottom:10px">Already have an account?</p>
          <button type="button" class="btn secondary block" data-action="auth-mode" data-mode="login">Log in</button>
          <button type="button" class="btn outline block" style="margin-top:10px" data-action="auth-mode" data-mode="signup">Create an account</button>
        </div>`;
    }
    if (authMode === 'login') {
      return `
        <button type="button" class="auth-back" data-action="auth-mode" data-mode="welcome">${iconSvg('arrowLeft')} Back</button>
        <span class="script">Welcome</span>
        <h2>Log in</h2>
        <p class="subheading">Pick up where you left off.</p>
        <form id="login-form">
          <div class="field">
            <label for="login-id">Email / Student ID</label>
            <input id="login-id" name="identity" autocomplete="username" placeholder="Enter your email or student ID" required />
          </div>
          <div class="field">
            <label for="login-pw">Password</label>
            <input id="login-pw" name="password" type="password" autocomplete="current-password" placeholder="Enter your password" required />
          </div>
          <label class="helper check-label"><input type="checkbox" name="remember" /> Remember me</label>
          <button class="btn block" type="submit">Log in</button>
          <button class="btn secondary block" style="margin-top:10px" type="button" data-action="demo-login">Continue as demo student</button>
        </form>
        <div class="auth-links">
          <button type="button" data-action="auth-mode" data-mode="forgot">Forgot password?</button>
          <span>New here? <button type="button" data-action="auth-mode" data-mode="signup">Create an account</button></span>
        </div>`;
    }
    if (authMode === 'signup') {
      return `
        <button type="button" class="auth-back" data-action="auth-mode" data-mode="login">${iconSvg('arrowLeft')} Back to log in</button>
        <span class="script">Online learning</span>
        <h2>Create your account</h2>
        <p class="subheading">Your next chapter starts here.</p>
        <form id="signup-form">
          <div class="field"><label for="su-name">Full name</label><input id="su-name" name="name" placeholder="Enter your full name" required /></div>
          <div class="field"><label for="su-section">Section</label><input id="su-section" name="section" placeholder="e.g. BSIT 2-A" required /></div>
          <div class="field"><label for="su-email">Email</label><input id="su-email" name="email" type="email" placeholder="Enter your email" required /></div>
          <div class="field"><label for="su-pw">Password</label><input id="su-pw" name="password" type="password" minlength="6" placeholder="Create a password (6+ characters)" required /></div>
          <button class="btn block" type="submit">Create account</button>
        </form>
        <div class="auth-links">
          <span>Already have an account? <button type="button" data-action="auth-mode" data-mode="login">Log in</button></span>
        </div>`;
    }
    if (authMode === 'forgot') {
      return `
        <button type="button" class="auth-back" data-action="auth-mode" data-mode="login">${iconSvg('arrowLeft')} Back to log in</button>
        <span class="script">Online learning</span>
        <h2>Forgot password?</h2>
        <p class="subheading">Enter your email and we’ll help you get back into your account.</p>
        <form id="forgot-form">
          <div class="field"><label for="fg-email">Email address</label><input id="fg-email" name="email" type="email" placeholder="Enter your email" required /></div>
          <button class="btn block" type="submit">Continue</button>
        </form>`;
    }
    if (authMode === 'verify') {
      return `
        <button type="button" class="auth-back" data-action="auth-mode" data-mode="forgot">${iconSvg('arrowLeft')} Back</button>
        <span class="script">Check your email</span>
        <h2>Enter verification code</h2>
        <p class="subheading">Enter the 6-digit verification code sent to ${esc(db.student.email)}. Demo code: <b style="color:var(--orange2)">248613</b>.</p>
        <form id="verify-form">
          <div class="field"><label for="vf-code">Verification code</label><input id="vf-code" name="code" inputmode="numeric" maxlength="6" placeholder="6-digit code" required /></div>
          <button class="btn block" type="submit">Continue</button>
        </form>
        <div class="auth-links">
          <button type="button" data-action="resend-code">Resend code</button>
        </div>`;
    }
    return `
      <button type="button" class="auth-back" data-action="auth-mode" data-mode="login">${iconSvg('arrowLeft')} Back to log in</button>
      <span class="script">One last step</span>
      <h2>Reset password</h2>
      <p class="subheading">Choose a new password for your student account.</p>
      <form id="reset-form">
        <div class="field"><label for="rs-pw">New password</label><input id="rs-pw" name="password" type="password" minlength="6" placeholder="Enter a new password" required /></div>
        <div class="field"><label for="rs-cf">Confirm password</label><input id="rs-cf" name="confirm" type="password" minlength="6" placeholder="Re-enter your new password" required /></div>
        <button class="btn block" type="submit">Done</button>
      </form>`;
  };

  const authPage = () => `
    <div class="auth-wrap">
      <section class="auth-art">
        <div class="auth-brand"><span class="brand-mark" aria-hidden="true">${brandMarkSvg()}</span> Online Learning Platform</div>
        <div class="auth-story">
          <span class="script">Your next chapter</span>
          <h1>LEARN.<br />GROW.<br />GO FURTHER.</h1>
          <p>A welcoming space to keep up with your classes, stay connected to your campus, and make progress one step at a time.</p>
        </div>
        <div class="auth-foot">Student learning portal · AY 2026–2027</div>
      </section>
      <section class="auth-panel">
        <div class="auth-card">
          <div class="auth-card-inner auth-swap" id="auth-card-inner">${authInner()}</div>
        </div>
      </section>
    </div>`;

  // Page content builder
  const buildPageHtml = () => {
    switch (currentView) {
      case 'home': return home();
      case 'subjects': return subjectListPage();
      case 'subject': return subjectPage();
      case 'activity': return activityPage();
      case 'calendar': return calendar();
      case 'progress': return progressPage();
      case 'grades': return gradesPage();
      case 'missing': return missingPage();
      case 'announcements': return announcementPage();
      case 'notifications': return notificationsPage();
      case 'profile': return profilePage();
      case 'settings': return settingsPage();
      case 'enroll': return enrollPage();
      default: return home();
    }
  };

  const updateShellChrome = () => {
    const topbarEl = document.getElementById('topbar');
    if (topbarEl) topbarEl.innerHTML = topbarInner();

    const pendingCount = pending().length;
    document.querySelectorAll('.nav-button[data-view]').forEach(btn => {
      const view = btn.dataset.view;
      const active = isNavActive(view);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
      if (view === 'notifications') {
        const badge = btn.querySelector('.nav-badge');
        if (pendingCount) {
          if (badge) {
            badge.textContent = pendingCount;
            badge.setAttribute('aria-label', `${pendingCount} pending`);
          } else if (!btn.closest('.mobile-nav')) {
            btn.insertAdjacentHTML('beforeend', `<span class="nav-badge" aria-label="${pendingCount} pending">${pendingCount}</span>`);
          }
        } else if (badge) {
          badge.remove();
        }
      }
    });

    const mini = document.getElementById('sidebar-student');
    if (mini) {
      mini.innerHTML = `
        <div class="avatar">${initials()}</div>
        <div>
          <strong>${esc(db.student.first)} ${esc(db.student.last)}</strong>
          <span>${esc(db.student.section)}</span>
        </div>`;
    }
  };

  function render({ animate = true } = {}) {
    if (currentView === 'auth') {
      app.dataset.screen = authMode;
      const inner = document.getElementById('auth-card-inner');
      if (inner) {
        inner.innerHTML = authInner();
        if (animate) {
          inner.classList.remove('auth-swap');
          void inner.offsetWidth;
          inner.classList.add('auth-swap');
        }
      } else {
        app.innerHTML = authPage();
      }
      return;
    }

    app.dataset.screen = currentView;
    const pageEl = document.getElementById('page-content');
    if (pageEl) {
      updateShellChrome();
      pageEl.innerHTML = buildPageHtml();
      if (animate) {
        pageEl.classList.remove('page-enter');
        void pageEl.offsetWidth;
        pageEl.classList.add('page-enter');
      } else {
        pageEl.classList.remove('page-enter');
      }
    } else {
      app.innerHTML = shell(buildPageHtml());
    }
  }

  let toastTimer;
  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  function showDialog(title, body, actions = '') {
    dialog.innerHTML = `
      <div class="dialog-head">
        <h2 id="dialog-title">${title}</h2>
        <button type="button" class="dialog-close" data-action="close-dialog" aria-label="Close dialog">${iconSvg('close')}</button>
      </div>
      ${body}
      <div class="dialog-actions">
        ${actions || '<button type="button" class="btn" data-action="close-dialog">Got it</button>'}
      </div>`;
    dialog.showModal();
  }

  function saveProfile(form = document.getElementById('profile-form')) {
    if (!form || !form.reportValidity()) return;
    const data = new FormData(form);
    db.student.first = String(data.get('first') || db.student.first).trim() || db.student.first;
    db.student.last = String(data.get('last') || db.student.last).trim() || db.student.last;
    db.student.id = String(data.get('id') || db.student.id).trim() || db.student.id;
    db.student.section = String(data.get('section') || db.student.section).trim() || db.student.section;
    db.student.email = String(data.get('email') || db.student.email).trim() || db.student.email;
    db.student.phone = String(data.get('phone') || db.student.phone).trim() || db.student.phone;
    profileEditing = false;
    persist();
    render({ animate: false });
    toast('Profile saved.');
  }

  function openActivity(id) {
    const a = activities.find(x => x.id === id);
    if (!a) return;
    selectedActivity = id;
    selectedSubject = a.subject;
    notificationOpen = false;
    currentView = 'activity';
    render({ animate: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openSubject(id) {
    selectedSubject = id;
    subjectTab = 'activities';
    activityFilter = 'All';
    notificationOpen = false;
    currentView = 'subject';
    render({ animate: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Unified keyboard accessibility for role="button" cards/rows
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && notificationOpen) {
      notificationOpen = false;
      updateShellChrome();
      return;
    }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const item = e.target.closest('[role="button"][data-action]');
    if (!item) return;
    e.preventDefault();
    item.click();
  });

  // Unified click delegation across #app and #dialog
  document.addEventListener('click', e => {
    if (notificationOpen && !e.target.closest('.notification-pop') && !e.target.closest('[data-action="notifications-pop"]')) {
      notificationOpen = false;
      updateShellChrome();
    }

    const button = e.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;

    if (action === 'close-dialog') {
      dialog.close();
    } else if (action === 'nav') {
      currentView = button.dataset.view;
      notificationOpen = false;
      profileEditing = false;
      subjectQuery = '';
      render({ animate: true });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'open-subject') {
      openSubject(button.dataset.id);
    } else if (action === 'open-activity') {
      openActivity(button.dataset.id);
    } else if (action === 'subject-tab') {
      subjectTab = button.dataset.tab;
      render({ animate: false });
    } else if (action === 'activity-filter') {
      if (currentView === 'missing') todoFilter = button.dataset.filter;
      else activityFilter = button.dataset.filter;
      render({ animate: false });
    } else if (action === 'announcement-filter') {
      announcementFilter = button.dataset.filter;
      render({ animate: false });
    } else if (action === 'open-announcement') {
      const n = announcements.find(x => x.id === button.dataset.id);
      if (!n) return;
      notificationOpen = false;
      if (!db.readAnnouncements.includes(n.id)) {
        db.readAnnouncements.push(n.id);
        persist();
      }
      showDialog(
        esc(n.title),
        `<p><span class="badge">${esc(n.tag)}</span> &nbsp; <span class="muted">${esc(n.date)}</span></p><p>${esc(n.body)}</p><p class="helper">Posted by ${esc(n.teacher)}</p>`
      );
      render({ animate: false });
    } else if (action === 'toggle-module') {
      const modKey = button.dataset.module;
      const idx = db.completedModules.indexOf(modKey);
      if (idx === -1) {
        db.completedModules.push(modKey);
        toast(`Marked "${button.dataset.title}" as reviewed.`);
      } else {
        db.completedModules.splice(idx, 1);
        toast(`Unmarked "${button.dataset.title}".`);
      }
      persist();
      render({ animate: false });
    } else if (action === 'preview-attachment') {
      showDialog(
        esc(button.dataset.file),
        `<p>Course attachment for <strong>${esc(button.dataset.title)}</strong>.</p><p class="helper">In this offline demo, attachment files are simulated locally in your browser.</p>`,
        `<button type="button" class="btn secondary" data-action="close-dialog">Close</button><button type="button" class="btn" data-action="download-attachment" data-file="${esc(button.dataset.file)}">${iconSvg('download')} Save copy</button>`
      );
    } else if (action === 'download-attachment') {
      dialog.close();
      toast(`Saved ${button.dataset.file} (demo).`);
    } else if (action === 'month') {
      monthDate = new Date(monthDate.getFullYear(), monthDate.getMonth() + Number(button.dataset.step), 1);
      selectedDay = 1;
      render({ animate: false });
    } else if (action === 'select-day') {
      selectedDay = Number(button.dataset.day);
      render({ animate: false });
    } else if (action === 'notifications-pop') {
      notificationOpen = !notificationOpen;
      updateShellChrome();
    } else if (action === 'logout') {
      currentView = 'auth';
      authMode = 'login';
      notificationOpen = false;
      profileEditing = false;
      render({ animate: true });
    } else if (action === 'demo-login') {
      currentView = 'home';
      render({ animate: true });
      toast(`Welcome back, ${db.student.first}!`);
    } else if (action === 'auth-mode') {
      currentView = 'auth';
      authMode = button.dataset.mode;
      notificationOpen = false;
      render({ animate: true });
    } else if (action === 'resend-code') {
      toast('A new demo code is ready: 248613');
    } else if (action === 'edit-profile') {
      profileEditing = true;
      render({ animate: false });
      const firstInput = document.getElementById('pf-first');
      if (firstInput) firstInput.focus();
      toast('You can now edit your profile.');
    } else if (action === 'cancel-profile') {
      profileEditing = false;
      render({ animate: false });
    } else if (action === 'toggle-pref') {
      db[button.dataset.pref] = button.checked;
      persist();
      toast('Preference updated.');
    } else if (action === 'confirm-enroll') {
      const id = button.dataset.id;
      if (!db.enrolled.includes(id)) {
        db.enrolled.push(id);
        persist();
        toast(`${subject(id).name} added to your subjects.`);
      } else {
        toast('You’re already enrolled in this subject.');
      }
      openSubject(id);
    }
  });

  // Live search without destroying input focus or replaying page animations
  app.addEventListener('input', e => {
    if (e.target.id !== 'subject-search') return;
    subjectQuery = e.target.value;
    const list = filteredSubjects();
    const grid = document.getElementById('subject-results');
    const count = document.getElementById('subject-count');
    if (grid) {
      grid.innerHTML = list.map(subjectCard).join('') || '<article class="card empty" style="grid-column:1/-1">No subjects match your search.</article>';
    }
    if (count) {
      count.textContent = `${list.length} subject${list.length === 1 ? '' : 's'}`;
    }
  });

  app.addEventListener('change', e => {
    if (e.target.id === 'file' && e.target.files[0]) {
      toast(`Attached ${e.target.files[0].name}`);
    }
  });

  app.addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);

    if (form.id === 'login-form') {
      const identity = String(data.get('identity') || '').trim();
      const pass = String(data.get('password') || '');
      if (!identity || !pass) {
        toast('Enter your student ID or email and password.');
        return;
      }
      currentView = 'home';
      render({ animate: true });
      toast('Welcome back!');
    } else if (form.id === 'signup-form') {
      const parts = String(data.get('name') || '').trim().split(/\s+/).filter(Boolean);
      const email = String(data.get('email') || '').trim();
      db.student.first = parts.shift() || 'Student';
      db.student.last = parts.join(' ');
      db.student.section = String(data.get('section') || 'Student').trim();
      db.student.email = email;
      persist();
      currentView = 'auth';
      authMode = 'login';
      render({ animate: true });
      toast('Account created. You can now log in.');
    } else if (form.id === 'forgot-form') {
      db.student.email = String(data.get('email') || db.student.email).trim();
      authMode = 'verify';
      render({ animate: true });
      toast('Demo verification code: 248613');
    } else if (form.id === 'verify-form') {
      if (String(data.get('code') || '').trim() !== '248613') {
        toast('That code doesn’t match. Try 248613.');
        return;
      }
      authMode = 'reset';
      render({ animate: true });
    } else if (form.id === 'reset-form') {
      if (data.get('password') !== data.get('confirm')) {
        toast('Your passwords do not match.');
        return;
      }
      authMode = 'login';
      render({ animate: true });
      toast('Password reset. Please log in.');
    } else if (form.id === 'profile-form') {
      saveProfile(form);
    } else if (form.id === 'enroll-form') {
      const code = String(data.get('code') || '').replace(/\s/g, '').toUpperCase();
      const known = {
        'CS207-2A': 'it213',
        'IT211-2A': 'it211',
        'IT212-2A': 'it212',
        'IT214-2A': 'it214',
        'IT215-2A': 'it215'
      };
      const found = known[code];
      const result = document.getElementById('enroll-result');
      if (!found) {
        result.innerHTML = '<div class="inline-note" style="margin-top:16px">We couldn’t find that class code. Check the code with your instructor and try again.</div>';
        return;
      }
      const s = subject(found);
      result.innerHTML = `
        <div class="card" style="margin-top:18px;background:var(--surface2)">
          <div class="subject-row" style="padding:4px 0;background:none;border:0;box-shadow:none;transform:none;cursor:default">
            <span class="subject-icon">${iconSvg(s.icon)}</span>
            <div class="subject-row-main">
              <strong>${esc(s.name)}</strong>
              <small>${esc(s.code)} · ${esc(s.teacher)}</small>
              <small>${esc(s.schedule)} · ${esc(s.room)}</small>
            </div>
          </div>
          <button type="button" class="btn block" style="margin-top:14px" data-action="confirm-enroll" data-id="${s.id}">
            ${db.enrolled.includes(s.id) ? 'Open subject' : `${iconSvg('plus')} Enroll in this subject`}
          </button>
        </div>`;
    } else if (form.id === 'submission-form') {
      const a = activities.find(x => x.id === selectedActivity);
      const file = form.querySelector('[name=file]')?.files?.[0];
      if (!a || !file) {
        toast('Attach your work before submitting.');
        return;
      }
      db.submissions[a.id] = {
        status: 'Submitted',
        file: file.name,
        comment: String(data.get('comment') || '').trim(),
        date: new Date().toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })
      };
      persist();
      render({ animate: false });
      toast('Successfully submitted!');
    }
  });

  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close();
  });

  render({ animate: true });
})();
