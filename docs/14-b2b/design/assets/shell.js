/*
 * Khung chung của prototype cổng B2B: header, sidebar theo vai trò, thanh điều hướng dưới,
 * banner chế độ truy cập, thanh "Điều khiển prototype".
 * Tham số URL: role=learner|manager|hr|ceo, access=ok|setup_only|read_only,
 *              state=normal|loading|empty|error|noseat, scale=small|large, chrome=0 (ẩn thanh điều khiển, dùng khi đẩy lên Figma).
 */
(function () {
  var SCRIPT = document.currentScript;
  var ROOT = SCRIPT.src.replace(/assets\/shell\.js.*$/, '');

  var I = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    library: '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    dashboard: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    userPlus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    pie: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    circle: '<circle cx="12" cy="12" r="10"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    mailX: '<path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h9"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/><path d="m17 17 4 4M21 17l-4 4"/>',
    fileX: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m14.5 12.5-5 5M9.5 12.5l5 5"/>',
    userX: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m17 8 5 5M22 8l-5 5"/>',
    seat: '<path d="M7 18v-6a5 5 0 1 1 10 0v6"/><path d="M5 21a1 1 0 0 0 1-1v-1a2 2 0 0 0-4 0v1a1 1 0 0 0 1 1z"/><path d="M21 21a1 1 0 0 0 1-1v-1a2 2 0 0 0-4 0v1a1 1 0 0 0 1 1z"/><path d="M5 18h14"/>',
    hourglass: '<path d="M5 22h14M5 2h14"/><path d="M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22"/><path d="M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>',
    message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>',
    quiz: '<path d="M9 11h.01M15 11h.01"/><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',
    eye: '<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>',
    trendUp: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    grip: '<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
    video: '<path d="m16 13 5.22 3.48a.5.5 0 0 0 .78-.42V7.87a.5.5 0 0 0-.75-.43L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>',
    edit: '<path d="M12 20h9"/><path d="M16.38 3.62a1 1 0 0 1 3 3L7.37 18.64a2 2 0 0 1-.86.5l-2.87.84a.5.5 0 0 1-.62-.62l.84-2.87a2 2 0 0 1 .5-.86z"/>',
    trash: '<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    pause: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
    logOut: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    trendDown: '<path d="m22 17-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>'
  };
  function icon(name, cls) {
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (I[name] || '') + '</svg>';
  }

  /* Màn đã dựng (built) hay chưa. Màn chưa dựng bấm vào sẽ báo "ở đợt sau". */
  var PAGES = {
    today:       { href: 'learner/today.html', label: 'Hôm nay', icon: 'sun', built: true },
    path:        { href: 'learner/path.html', label: 'Lộ trình của tôi', icon: 'route', built: true },
    library:     { href: 'learner/library.html', label: 'Kho học', icon: 'library', built: true },
    player:      { href: 'learner/player.html', label: 'Trình học', icon: 'play', built: true },
    course:      { href: 'learner/course.html', label: 'Khoá học', icon: 'video', built: true },
    ebook:       { href: 'learner/ebook.html', label: 'Đọc sách', icon: 'book', built: true },
    audiobook:   { href: 'learner/audiobook.html', label: 'Sách nói', icon: 'headphones', built: true },
    podcast:     { href: 'learner/podcast.html', label: 'Podcast', icon: 'mic', built: true },
    quiz:        { href: 'learner/quiz.html', label: 'Quiz', icon: 'quiz', built: true },
    submission:  { href: 'learner/submission.html', label: 'Nộp bài', icon: 'upload', built: true },
    grading:     { href: 'manager/grading.html', label: 'Chờ chấm', icon: 'inbox', built: true },
    team:        { href: 'manager/team.html', label: 'Nhóm của tôi', icon: 'users', built: true },
    person:      { href: 'shared/person.html', label: 'Hồ sơ thành viên', icon: 'users', built: true },
    overview:    { href: 'admin/overview.html', label: 'Tổng quan', icon: 'dashboard', built: true },
    members:     { href: 'admin/members.html', label: 'Nhân sự', icon: 'userPlus', built: true },
    departments: { href: 'admin/departments.html', label: 'Phòng ban', icon: 'building', built: true },
    programs:    { href: 'admin/programs.html', label: 'Chương trình', icon: 'layers', built: true },
    programEdit: { href: 'admin/program-edit.html', label: 'Soạn chương trình', icon: 'layers', built: true },
    assign:      { href: 'admin/assign.html', label: 'Giao học', icon: 'send', built: true },
    assignNew:   { href: 'admin/assign-new.html', label: 'Tạo đợt giao', icon: 'send', built: true },
    reports:     { href: 'admin/reports.html', label: 'Báo cáo', icon: 'chart', built: true },
    summary:     { href: 'ceo/summary.html', label: 'Tổng hợp', icon: 'pie', built: true },
    spacePicker: { href: 'entry/space-picker.html', label: 'Chọn không gian', icon: 'building', built: true },
    invite:      { href: 'entry/invite.html', label: 'Lời mời', icon: 'mailX', built: true },
    handoff:     { href: 'entry/handoff.html', label: 'Chuyển không gian', icon: 'refresh', built: true },
    blocked:     { href: 'entry/blocked.html', label: 'Không truy cập được', icon: 'lock', built: true }
  };

  var GROUPS = {
    learn: { label: 'Học tập', items: ['today', 'path', 'library'] },
    team:  { label: 'Quản lý nhóm', items: ['grading', 'team'] },
    admin: { label: 'Quản trị', items: ['overview', 'members', 'departments', 'programs', 'assign', 'reports'] },
    ceo:   { label: 'Báo cáo', items: ['summary'] }
  };
  /* Nhóm menu theo vai trò (mô phỏng allowedActions từ server). */
  var ROLE_GROUPS = {
    learner: ['learn'],
    manager: ['learn', 'team'],
    hr: ['learn', 'team', 'admin'],
    ceo: ['learn', 'ceo']
  };
  /* Màn đầu theo vai trò cao nhất (spec §12.2). */
  var ROLE_HOME = { learner: 'today', manager: 'grading', hr: 'overview', ceo: 'summary' };
  var ROLE_LABEL = { learner: 'Nhân viên', manager: 'Manager', hr: 'HR / Admin', ceo: 'CEO' };

  var ORGS = {
    small: { name: 'Công ty Minh Hoạ An Phát', short: 'AP', people: 40 },
    large: { name: 'Tập đoàn Minh Hoạ Hưng Thịnh', short: 'HT', people: 600 }
  };

  var qs = new URLSearchParams(location.search);
  var P = {
    role: qs.get('role') || null,
    access: qs.get('access') || 'ok',
    state: qs.get('state') || 'normal',
    scale: qs.get('scale') || 'small',
    chrome: qs.get('chrome') !== '0'
  };

  function query(over) {
    var p = Object.assign({}, P, over || {});
    var q = new URLSearchParams();
    q.set('role', p.role);
    if (p.access !== 'ok') q.set('access', p.access);
    if (p.state !== 'normal') q.set('state', p.state);
    if (p.scale !== 'small') q.set('scale', p.scale);
    if (!p.chrome) q.set('chrome', '0');
    /* Tham số riêng của màn (id, from, dept, filter...). */
    Object.keys(over || {}).forEach(function (k) {
      if (['role', 'access', 'state', 'scale', 'chrome'].indexOf(k) < 0 && over[k] != null) q.set(k, over[k]);
    });
    return '?' + q.toString();
  }
  function href(pageId, over) {
    var pg = PAGES[pageId];
    return ROOT + pg.href + query(Object.assign({ state: 'normal' }, over || {}));
  }

  function toast(msg) {
    var t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  /* Liên kết tới màn chưa dựng: chặn và báo. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-page]');
    if (!a) return;
    var pg = PAGES[a.getAttribute('data-page')];
    if (pg && !pg.built) { e.preventDefault(); toast('Màn "' + pg.label + '" sẽ có ở đợt thiết kế sau.'); }
  });

  function link(pageId, inner, cls, over) {
    return '<a class="' + (cls || '') + '" data-page="' + pageId + '" href="' + href(pageId, over) + '">' + inner + '</a>';
  }

  function renderHeader(org) {
    return '' +
      '<header class="app-header">' +
        '<button class="icon-btn menu-btn" type="button" aria-label="Mở menu" data-drawer>' + icon('menu') + '</button>' +
        '<a href="' + href(ROLE_HOME[P.role]) + '" data-page="' + ROLE_HOME[P.role] + '" aria-label="Trang đầu của bạn"><img class="logo" src="' + ROOT + 'assets/logo-weup-red.svg" alt="WeUp"></a>' +
        '<button class="org-switch" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Đổi doanh nghiệp, đang ở ' + org.name + '" data-org>' +
          '<span class="org-logo" aria-hidden="true">' + org.short + '</span>' +
          '<span class="org-name">' + org.name + '</span>' + icon('chevronDown', 'icon-sm') +
        '</button>' +
        '<span class="space-tag">Không gian doanh nghiệp</span>' +
        '<span class="header-spacer"></span>' +
        '<a class="header-link" href="' + ROOT + 'entry/space-picker.html">' + icon('arrowLeft', 'icon-sm') + '<span>Về Cá nhân</span></a>' +
        '<button class="icon-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Thông báo" data-bell>' + icon('bell') + '<span class="dot num">3</span></button>' +
        '<span class="avatar" aria-label="Tài khoản">MA</span>' +
      '</header>';
  }

  function renderSidebar(active, counts) {
    var html = '<nav class="sidebar" aria-label="Điều hướng cổng doanh nghiệp">';
    ROLE_GROUPS[P.role].forEach(function (g) {
      var grp = GROUPS[g];
      var items = grp.items.filter(function (id) {
        /* setup_only: chỉ HR thấy Quản trị; read_only: chỉ còn Báo cáo, Tổng quan, Tổng hợp. */
        if (P.access === 'setup_only' && g !== 'admin') return false;
        if (P.access === 'read_only') return ['reports', 'overview', 'summary', 'today', 'path'].indexOf(id) >= 0;
        return true;
      });
      if (!items.length) return;
      html += '<div class="nav-group"><div class="nav-group-label">' + grp.label + '</div><ul class="nav-list">';
      items.forEach(function (id) {
        var pg = PAGES[id];
        var c = counts && counts[id] ? '<span class="count num">' + counts[id] + '</span>' : '';
        html += '<li>' + link(id, icon(pg.icon) + '<span>' + pg.label + '</span>' + c, 'nav-item' + (id === active ? ' is-active' : ''),
          {}) + '</li>';
      });
      html += '</ul></div>';
    });
    html += '<div class="sidebar-personal"><a class="nav-item" href="' + ROOT + 'entry/space-picker.html">' + icon('arrowLeft') + '<span>Về Cá nhân</span></a></div>';
    return html + '</nav><div class="drawer-scrim" data-drawer></div>';
  }

  function renderBottomNav(active) {
    return '<nav class="bottom-nav" aria-label="Học tập">' +
      ['today', 'path', 'library'].map(function (id) {
        var pg = PAGES[id];
        return link(id, icon(pg.icon, 'icon-lg') + '<span>' + (id === 'path' ? 'Lộ trình' : pg.label) + '</span>', id === active ? 'is-active' : '');
      }).join('') + '</nav>';
  }

  function accessBanner() {
    if (P.access === 'setup_only') {
      return '<div class="banner banner-info" role="status">' + icon('info') +
        '<p><strong>Doanh nghiệp đang thiết lập.</strong> Nhân viên chưa vào học được cho tới khi WeUp xác nhận bàn giao. Bạn vẫn chuẩn bị phòng ban, nhân sự và chương trình được.</p></div>';
    }
    if (P.access === 'read_only') {
      return '<div class="banner banner-warn" role="status">' + icon('lock') +
        '<p><strong>Chế độ chỉ xem.</strong> Các gói của doanh nghiệp đã kết thúc ngày 30/11/2026. Bạn vẫn xem và xuất được báo cáo; muốn học tiếp, liên hệ WeUp để gia hạn.</p></div>';
    }
    return '';
  }

  /* Menu đổi doanh nghiệp (người thuộc nhiều DN) — spec §12.1. */
  function renderOrgMenu(org) {
    var other = P.scale === 'large' ? ORGS.small : ORGS.large;
    return '<div class="org-menu" role="menu" aria-label="Đổi không gian">' +
      '<p class="om-label">Doanh nghiệp của bạn</p>' +
      '<a class="om-item is-cur" role="menuitem" href="#" aria-current="true"><span class="org-logo">' + org.short + '</span><span>' + org.name + '</span>' + icon('check', 'icon-sm') + '</a>' +
      '<a class="om-item" role="menuitem" href="' + ROOT + 'entry/handoff.html' + query({ scale: P.scale === 'large' ? 'small' : 'large' }) + '"><span class="org-logo">' + other.short + '</span><span>' + other.name + '</span></a>' +
      '<hr><a class="om-item" role="menuitem" href="' + ROOT + 'entry/space-picker.html' + query() + '">' + icon('arrowLeft', 'icon-sm') + '<span>Về không gian Cá nhân</span></a></div>';
  }
  /* Chuông thông báo theo vai trò (B40): email + trong cổng, realtime. */
  function renderNotif() {
    var N = {
      learner: [['send', 'Bạn được giao "Kỹ năng giao tiếp với khách hàng"', 'Hạn 18/12 · Phòng Nhân sự', '10 phút trước', 1, 'path'],
        ['message', 'Trần Quốc Bảo đã nhận xét bài "Kịch bản xử lý khiếu nại"', 'Cần làm lại', 'Hôm qua', 1, 'submission'],
        ['clock', '"An toàn thông tin 2026" còn 2 ngày tới hạn', 'Hạn 06/12', 'Hôm qua', 1, 'course'],
        ['checkCircle', 'Bài "Quy trình tiếp nhận yêu cầu" đạt', 'Lê Thu Hà', '02/12', 0, 'path']],
      manager: [['inbox', 'Đỗ Gia Huy nộp lại bài "Kịch bản xử lý khiếu nại"', 'Lần 2', '1 giờ trước', 1, 'grading'],
        ['hourglass', 'Bài của Phạm Thu Trang chờ chấm quá 3 ngày', 'Nộp 30/11', 'Hôm nay', 1, 'grading'],
        ['alert', '3 người trong nhóm có nhiệm vụ quá hạn', 'Tuân thủ bắt buộc 2026', '01/12', 0, 'team']],
      hr: [['seat', 'Gói Khối Văn phòng vượt 12 chỗ', 'Ngừng cấp quyền học sau 9 ngày', '08:00', 1, 'members'],
        ['mailX', '14 lời mời gửi lỗi', 'Hộp thư không nhận thư', 'Hôm nay', 1, 'members'],
        ['download', 'File báo cáo đã sẵn sàng', 'tong-hop-phong-ban_thang-11-2026.xlsx', '08:05', 1, 'reports'],
        ['calendar', 'Gói Khối Bán hàng hết hạn sau 30 ngày nữa', 'Liên hệ WeUp để gia hạn', '01/12', 0, 'overview']],
      ceo: [['chart', 'Báo cáo tháng 11 đã chốt số liệu', 'Hoàn thành 62% · đúng hạn 86%', '01/12', 1, 'summary']]
    }[P.role] || [];
    var unread = N.filter(function (x) { return x[4]; }).length;
    var btn = document.querySelector('[data-bell]');
    if (btn) { btn.setAttribute('aria-label', 'Thông báo, ' + unread + ' chưa đọc'); var dt = btn.querySelector('.dot'); if (dt) { if (unread) dt.textContent = unread; else dt.remove(); } }
    return '<section class="notif" aria-label="Thông báo"><div class="n-head"><h2>Thông báo</h2>' + (unread ? '<button class="btn btn-link" type="button" data-read-all>Đánh dấu đã đọc</button>' : '') + '</div>' +
      '<ul class="n-list">' + N.map(function (x) {
        return '<li><a class="n-item' + (x[4] ? ' unread' : '') + '" data-page="' + x[5] + '" href="' + href(x[5]) + '"><span class="n-ico">' + icon(x[0], 'icon-sm') + '</span><span><b>' + x[1] + '</b><span class="meta">' + x[2] + ' · ' + x[3] + '</span></span></a></li>';
      }).join('') + '</ul><p class="n-foot meta">Thông báo cũng được gửi qua email. Chỉ hiện thông báo của doanh nghiệp này.</p></section>';
  }

  /* ---------- Thanh nghe thu nhỏ (sách nói / podcast) ----------
     Trạng thái giữ trong localStorage để còn khi chuyển trang; chỉ một nội dung phát một lúc. */
  var MINI_KEY = 'b2b-mini-player';
  var mini = {
    get: function () { try { return JSON.parse(localStorage.getItem(MINI_KEY) || 'null'); } catch (e) { return null; } },
    set: function (v) { try { localStorage.setItem(MINI_KEY, JSON.stringify(v)); } catch (e) {} },
    clear: function () { try { localStorage.removeItem(MINI_KEY); } catch (e) {} }
  };
  /* ---------- Bảng điều khiển audio (phương án V2 "Dòng thời gian cả cuốn", chọn 07/12) ----------
     Một component cho: trang sách nói, podcast audio, bài audio trong khoá học, thanh thu nhỏ.
     o = { title, sub, icon, t, dur, playing, speed, prev, next (true/false/undefined = ẩn), doc, mini, href (mở trang nghe), close, cls }
     Nút mang data-a: prev | back | play | fwd | next | speed | doc | mini | close | seek. Trang tự xử lý sự kiện. */
  function mmssA(x) { x = Math.max(0, Math.round(x)); var h = Math.floor(x / 3600), m = Math.floor(x % 3600 / 60); return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x % 60).padStart(2, '0'); }
  function audioConsole(o) {
    var pct = o.dur ? Math.min(100, o.t / o.dur * 100) : 0;
    var who = '<span class="ac-cover" aria-hidden="true">' + icon(o.icon || 'headphones') + '</span><span class="ac-txt"><b>' + o.title + '</b><small>' + (o.sub || '') + '</small></span>';
    var nav = function (dir, ok) { return ok === undefined ? '' : '<button class="ac-btn" type="button" data-a="' + dir + '" aria-label="' + (dir === 'prev' ? 'Chương trước' : 'Chương sau') + '"' + (ok ? '' : ' disabled') + '>' + icon(dir === 'prev' ? 'arrowLeft' : 'arrowRight') + '</button>'; };
    return '<div class="aconsole ' + (o.cls || '') + '" role="region" aria-label="Điều khiển phát">' +
      (o.href ? '<a class="ac-who" href="' + o.href + '" title="Mở trang nghe">' + who + '</a>' : '<div class="ac-who">' + who + '</div>') +
      '<div class="ac-mid"><div class="ac-btns">' + nav('prev', o.prev) +
        '<button class="ac-btn ac-hide-s" type="button" data-a="back" aria-label="Lùi 10 giây">−10</button>' +
        '<button class="ac-play" type="button" data-a="play" aria-label="' + (o.playing ? 'Tạm dừng' : 'Phát') + '">' + icon(o.playing ? 'pause' : 'play') + '</button>' +
        '<button class="ac-btn ac-hide-s" type="button" data-a="fwd" aria-label="Tới 10 giây">+10</button>' + nav('next', o.next) + '</div>' +
        '<div class="ac-scrub"><span class="num">' + mmssA(o.t) + '</span><div class="ac-track" role="slider" tabindex="0" aria-label="Vị trí" aria-valuemin="0" aria-valuemax="' + Math.round(o.dur) + '" aria-valuenow="' + Math.round(o.t) + '" aria-valuetext="' + mmssA(o.t) + ' trên ' + mmssA(o.dur) + '" data-a="seek">' +
        '<span class="fill" style="width:' + pct + '%"></span><span class="knob" style="left:' + pct + '%"></span></div><span class="num">' + mmssA(o.dur) + '</span></div></div>' +
      '<div class="ac-end">' + (o.speed ? '<button class="btn ac-speed" type="button" data-a="speed" aria-label="Tốc độ phát, đang ' + o.speed + 'x">' + o.speed + 'x</button>' : '') +
        (o.doc ? '<button class="ac-btn" type="button" data-a="doc" aria-label="Tài liệu chương">' + icon('file', 'icon-sm') + '</button>' : '') +
        (o.mini ? '<button class="ac-btn" type="button" data-a="mini" aria-label="Thu nhỏ, nghe tiếp khi làm việc khác">' + icon('chevronDown', 'icon-sm') + '</button>' : '') +
        (o.href && o.close ? '<a class="ac-btn" href="' + o.href + '" aria-label="Mở trang nghe">' + icon('chevronRight', 'icon-sm') + '</a>' : '') +
        (o.close ? '<button class="ac-btn" type="button" data-a="close" aria-label="Đóng thanh nghe">' + icon('x', 'icon-sm') + '</button>' : '') + '</div></div>';
  }
  function scrubAt(e, el, dur) { var r = el.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * dur; }

  function renderMini() {
    /* ?mini=demo bật sẵn thanh nghe (dùng khi chụp màn / đẩy Figma, kể cả khi chrome=0). */
    if (qs.get('mini') === 'demo') { mini.set({ kind: 'audiobook', c: 'c7', title: 'Xử lý tình huống khách hàng khó', sub: 'Chương 2: Ba câu không bao giờ nên nói', t: 118, dur: 310, playing: false }); }
    var m = mini.get();
    if (!m || (!P.chrome && qs.get('mini') !== 'demo')) return;
    if (!document.querySelector('link[href$="player.css"]')) {
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = ROOT + 'assets/player.css'; document.head.appendChild(l);
    }
    var timer = null, el = document.createElement('div');
    el.className = 'mini-dock'; document.body.appendChild(el); document.body.classList.add('has-mini');
    var page = m.kind === 'podcast' ? 'podcast' : 'audiobook';
    function draw() {
      el.innerHTML = audioConsole({ title: m.title, sub: m.sub, icon: m.kind === 'podcast' ? 'mic' : 'headphones', t: m.t, dur: m.dur, playing: m.playing, href: href(page, { c: m.c }), close: true, cls: 'is-mini' });
    }
    function run() { clearInterval(timer); if (m.playing) timer = setInterval(function () { m.t = Math.min(m.dur, m.t + 1); if (m.t >= m.dur) m.playing = false; mini.set(m); draw(); }, 1000); }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return;
      var v = b.getAttribute('data-a');
      if (v === 'play') { m.playing = !m.playing; run(); }
      else if (v === 'close') { clearInterval(timer); mini.clear(); el.remove(); document.body.classList.remove('has-mini'); return; }
      else if (v === 'back') m.t = Math.max(0, m.t - 10);
      else if (v === 'fwd') m.t = Math.min(m.dur, m.t + 10);
      else if (v === 'seek') m.t = scrubAt(e, b, m.dur);
      mini.set(m); draw();
    });
    draw(); run();
  }

  function renderProto(pageRoles) {
    if (!P.chrome) return '';
    function sel(name, label, opts) {
      return '<label>' + label + '<select data-proto="' + name + '">' + opts.map(function (o) {
        return '<option value="' + o[0] + '"' + (P[name] === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select></label>';
    }
    return '<div class="proto"><div class="proto-panel" role="group" aria-label="Điều khiển prototype">' +
      sel('role', 'Vai trò (đổi sẽ về màn đầu của vai trò)', Object.keys(ROLE_LABEL).map(function (r) { return [r, ROLE_LABEL[r]]; })) +
      sel('access', 'Chế độ truy cập DN', [['ok', 'Hoạt động'], ['setup_only', 'Chỉ thiết lập (trước bàn giao)'], ['read_only', 'Chỉ xem (gói đã kết thúc)']]) +
      sel('state', 'Trạng thái dữ liệu', [['normal', 'Bình thường'], ['loading', 'Đang tải'], ['empty', 'Trống'], ['error', 'Lỗi một khối'], ['noseat', 'Không có gói hiệu lực']]) +
      sel('scale', 'Quy mô dữ liệu minh hoạ', [['small', 'Nhỏ (40 người, 1 gói)'], ['large', 'Lớn (600 người, 3 gói)']]) +
      '<a href="' + ROOT + 'index.html">Bản đồ màn</a>' +
      '<p class="proto-note">Thanh này chỉ có trong prototype. Thêm ?chrome=0 để ẩn.</p>' +
      '</div><button class="proto-toggle" type="button" aria-expanded="false">Prototype</button></div>';
  }

  function bind(pageId) {
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-drawer]')) document.body.classList.toggle('drawer-open');
      var orgBtn = e.target.closest('[data-org]');
      var orgMenu = document.querySelector('.org-menu');
      if (orgMenu && !e.target.closest('.org-menu')) orgMenu.classList.toggle('open', !!orgBtn && !orgMenu.classList.contains('open'));
      if (orgBtn) orgBtn.setAttribute('aria-expanded', orgMenu.classList.contains('open'));
      var bell = e.target.closest('[data-bell]');
      var np = document.querySelector('.notif');
      if (np && !e.target.closest('.notif')) np.classList.toggle('open', !!bell && !np.classList.contains('open'));
      if (bell) bell.setAttribute('aria-expanded', np.classList.contains('open'));
      if (e.target.closest('[data-read-all]')) { document.querySelectorAll('.n-item.unread').forEach(function (x) { x.classList.remove('unread'); }); var d = document.querySelector('[data-bell] .dot'); if (d) d.remove(); }
      /* Menu thao tác: nút [data-menu] mở .menu kế bên; bấm ngoài thì đóng. */
      var mb = e.target.closest('[data-menu]');
      document.querySelectorAll('.menu.open').forEach(function (m) { if (!mb || m !== mb.nextElementSibling) m.classList.remove('open'); });
      if (mb) { var m = mb.nextElementSibling; m.classList.toggle('open'); mb.setAttribute('aria-expanded', m.classList.contains('open')); }
      /* Ngăn kéo: [data-open-drawer=id] mở, [data-close-drawer] đóng. */
      var od = e.target.closest('[data-open-drawer]');
      if (od) { var d = document.getElementById(od.getAttribute('data-open-drawer')); if (d) { d.classList.add('open'); var f = d.querySelector('input,select,textarea,button'); if (f) f.focus(); } }
      if (e.target.closest('[data-close-drawer]')) { var dd = e.target.closest('.drawer'); if (dd) dd.classList.remove('open'); }
      var tg = e.target.closest('.proto-toggle');
      if (tg) { var pr = tg.parentElement; pr.classList.toggle('open'); tg.setAttribute('aria-expanded', pr.classList.contains('open')); }
    });
    document.addEventListener('change', function (e) {
      var s = e.target.closest('[data-proto]');
      if (!s) return;
      var over = {}; over[s.getAttribute('data-proto')] = s.value;
      if (over.role) { location.href = href(ROLE_HOME[over.role], { role: over.role }); return; }
      location.search = query(over);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      document.body.classList.remove('drawer-open');
      document.querySelectorAll('.drawer.open, .menu.open').forEach(function (x) { x.classList.remove('open'); });
    });
  }

  /*
   * B2B.mount({ page, defaultRole, bottomNav, counts }) dựng khung và trả về phần tử <main>.
   */
  function mount(opt) {
    if (!P.role) P.role = opt.defaultRole;
    var org = ORGS[P.scale] || ORGS.small;
    if (opt.bottomNav) document.body.classList.add('has-bottom-nav');
    /* Số bài chờ chấm trên menu (Manager: nhóm mình; HR: toàn DN). */
    var counts = opt.counts ? opt.counts(P)
      : (P.role === 'manager' || P.role === 'hr') ? { grading: P.scale === 'large' ? (P.role === 'hr' ? 13 : 6) : 2 } : null;
    document.body.insertAdjacentHTML('afterbegin',
      renderHeader(org) +
      '<div class="app-body">' + renderSidebar(opt.navActive || opt.page, counts) +
      '<main class="main" id="main"><div class="page">' + accessBanner() + '<div data-page-root></div>' +
      '<p class="demo-flag">Mọi tên người, tên doanh nghiệp và số liệu trên màn này là dữ liệu minh hoạ.</p></div></main></div>' +
      (opt.bottomNav ? renderBottomNav(opt.page) : '') + renderProto());
    bind(opt.page);
    document.title = PAGES[opt.page].label + ' · ' + org.name + ' · WeUp for Business';
    document.querySelector('.app-header').insertAdjacentHTML('beforeend', renderOrgMenu(org) + renderNotif());
    if (!opt.noMini) renderMini();
    return { root: document.querySelector('[data-page-root]'), org: org };
  }

  window.B2B = { P: P, qs: qs, mini: mini, audioConsole: audioConsole, scrubAt: scrubAt, mmss: mmssA, icon: icon, href: href, link: link, mount: mount, toast: toast, PAGES: PAGES, ROOT: ROOT };
})();
