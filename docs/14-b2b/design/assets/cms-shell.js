/* Khung CMS: sidebar giống elearning-cms/src/layout/components/SideBar.tsx, thêm nhóm "Doanh nghiệp (B2B)". */
(function () {
  var ROOT = document.currentScript.src.replace(/assets\/cms-shell\.js.*$/, '');
  var I = {
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    mailX: '<path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h9"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/><path d="m17 17 4 4M21 17l-4 4"/>',
    log: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    plus: '<path d="M5 12h14M12 5v14"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>', check: '<path d="M20 6 9 17l-5-5"/>', right: '<path d="m9 18 6-6-6-6"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>', send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>', download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    arrows: '<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'
  };
  function icon(n, c) { return '<svg class="icon ' + (c || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[n] || '') + '</svg>'; }
  function toast(m) {
    var t = document.querySelector('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = m; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }
  function mount(active) {
    document.body.classList.add('cms');
    var items = [['home', 'Trang chủ'], ['users', 'Người dùng'], ['book', 'Sản phẩm'], ['cart', 'Đơn hàng'], ['card', 'Gói đăng ký']];
    var side = '<nav class="cms-side" aria-label="CMS"><img src="' + ROOT + 'assets/logo-weup-red.svg" alt="WeUp">' +
      items.map(function (x) { return '<a class="cms-item" href="#" data-soon>' + icon(x[0]) + '<span>' + x[1] + '</span></a>'; }).join('') +
      '<div class="cms-grp">Doanh nghiệp (B2B)</div>' +
      '<a class="cms-item' + (active === 'orgs' ? ' is-active' : '') + '" href="' + ROOT + 'cms/orgs.html">' + icon('building') + '<span>Doanh nghiệp</span></a>' +
      '<a class="cms-item' + (active === 'invites' ? ' is-active' : '') + '" href="' + ROOT + 'cms/invites-failed.html">' + icon('mailX') + '<span>Lời mời lỗi</span><span class="cnt">17</span></a></nav>';
    document.body.insertAdjacentHTML('afterbegin', '<div class="cms-app">' + side + '<main class="cms-main" id="main"><div data-root></div><p class="demo-flag">Prototype CMS. Mọi tên doanh nghiệp, người và số liệu là dữ liệu minh hoạ.</p></main></div>');
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-toast]'); if (t) { e.preventDefault(); toast(t.getAttribute('data-toast')); }
      if (e.target.closest('[data-soon]')) { e.preventDefault(); toast('Màn CMS hiện có, không thuộc phạm vi B2B.'); }
      var o = e.target.closest('[data-open]'); if (o) { var d = document.getElementById(o.getAttribute('data-open')); if (d) d.classList.add('open'); }
      if (e.target.closest('[data-close]')) { var dd = e.target.closest('.cdrawer'); if (dd) dd.classList.remove('open'); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') document.querySelectorAll('.cdrawer.open').forEach(function (d) { d.classList.remove('open'); }); });
    return document.querySelector('[data-root]');
  }
  var ORGS = [
    { id: 'ht', short: 'HT', name: 'Tập đoàn Minh Hoạ Hưng Thịnh', code: 'MH-HT', slug: 'hung-thinh', status: 'active', pk: 3, held: 591, bought: 610, over: true, fails: 14, hr: 'Phạm Minh Châu', upd: '04/12' },
    { id: 'ap', short: 'AP', name: 'Công ty Minh Hoạ An Phát', code: 'MH-AP', slug: 'an-phat', status: 'active', pk: 1, held: 40, bought: 50, over: false, fails: 2, hr: 'Phạm Minh Châu', upd: '03/12' },
    { id: 'sm', short: 'SM', name: 'Công ty Minh Hoạ Sao Mai', code: 'MH-SM', slug: 'sao-mai', status: 'pending', pk: 1, held: 96, bought: 120, over: false, fails: 1, hr: 'Đã mời, chưa nhận', upd: '04/12' },
    { id: 'pn', short: 'PN', name: 'Công ty Minh Hoạ Phương Nam', code: 'MH-PN', slug: 'phuong-nam', status: 'active', pk: 2, held: 182, bought: 200, over: false, fails: 0, hr: 'Lê Hải Yến', upd: '28/11' },
    { id: 'bm', short: 'BM', name: 'Công ty Minh Hoạ Bình Minh', code: 'MH-BM', slug: 'binh-minh', status: 'suspended', pk: 0, held: 0, bought: 80, over: false, fails: 0, hr: 'Trần Văn Khoa', upd: '15/11' }
  ];
  var ST = { active: ['green', 'Hoạt động'], pending: ['blue', 'Đang thiết lập'], suspended: ['gray', 'Tạm ngưng'], archived: ['gray', 'Lưu trữ'] };
  /* Tham số cấu hình (b2b-spec §9.2 nhóm A). def = mặc định cố định trong hệ thống; CMS chỉ ghi đè theo DN. */
  var SETTINGS = [
    { key: 'completion.mediaThresholdPct', grp: 'done', name: 'Ngưỡng nghe / xem để hoàn thành', use: 'Bài video, bài audio, từng chương sách nói, podcast', unit: '%', min: 50, max: 100, def: 90, change: 'Áp cho lần lưu tiến độ tiếp theo. Bài đã hoàn thành không bị tính lại.' },
    { key: 'reminder.dueSoonDays', grp: 'remind', name: 'Coi là sắp hết hạn khi còn', use: 'Mục "Quá hạn và sắp hết hạn" trên Hôm nay của người học', unit: 'ngày', min: 1, max: 30, def: 7, change: 'Có hiệu lực ngay.' },
    { key: 'reminder.dueBeforeDays', grp: 'remind', name: 'Nhắc trước hạn học', use: 'Email và chuông cho người học, tối đa 3 mốc', unit: 'ngày', list: true, min: 1, max: 30, def: [7, 1], change: 'Áp từ lần chạy nhắc tiếp theo. Mốc đã gửi không gửi lại.' },
    { key: 'reminder.overdueIntervalDays', grp: 'remind', name: 'Nhắc quá hạn, tối đa 1 lần mỗi', use: 'Email và chuông cho người học đang quá hạn', unit: 'ngày', min: 1, max: 30, def: 7, change: 'Áp từ lần chạy nhắc tiếp theo.' },
    { key: 'review.pendingAlertDays', grp: 'remind', name: 'Báo bài chờ chấm lâu khi quá', use: 'Việc cần xử lý trên Tổng quan của HR', unit: 'ngày', min: 1, max: 14, def: 3, change: 'Có hiệu lực ngay.' },
    { key: 'seat.overAllocationGraceDays', grp: 'pkg', name: 'Ân hạn vượt chỗ', use: 'Gói vượt chỗ quá số ngày này thì ngừng cấp quyền học tới khi hết vượt', unit: 'ngày', min: 7, max: 90, def: 30, change: 'Có hiệu lực ngay với gói đang vượt của doanh nghiệp này. Giảm ân hạn có thể khoá gói ngay khi lưu.' },
    { key: 'reminder.overAllocationBeforeDays', grp: 'pkg', name: 'Nhắc HR trước khi khoá gói vượt chỗ', use: 'Email và chuông cho HR, tối đa 3 mốc, nhỏ hơn ân hạn', unit: 'ngày', list: true, min: 1, max: 89, def: [7, 1], change: 'Áp từ lần chạy nhắc tiếp theo.' },
    { key: 'reminder.contractBeforeDays', grp: 'pkg', name: 'Nhắc gói sắp hết hiệu lực', use: 'Email và chuông cho HR và CEO, tối đa 3 mốc', unit: 'ngày', list: true, min: 1, max: 90, def: [30, 7], change: 'Áp từ lần chạy nhắc tiếp theo.' },
    { key: 'invite.expiryDays', grp: 'pkg', name: 'Hạn link mời', use: 'Lời mời nhân viên và HR', unit: 'ngày', min: 3, max: 30, def: 14, change: 'Chỉ áp cho lời mời gửi sau khi lưu. Lời mời đã gửi giữ hạn cũ.' }
  ];
  var GROUPS = [['done', 'Hoàn thành học'], ['remind', 'Nhắc học và chấm bài'], ['pkg', 'Gói và lời mời']];
  /* Ghi đè theo DN (minh hoạ). */
  var OVERRIDES = {
    ht: {
      'reminder.dueBeforeDays': { v: [10, 3, 1], ref: 'PL-HT-03', reason: 'Chương trình an toàn lao động cần nhắc sớm hơn', by: 'Lê Ngọc (WeUp)', at: '02/12/2026' },
      'reminder.contractBeforeDays': { v: [60, 30, 7], ref: 'PL-HT-03', reason: 'Tập đoàn cần 60 ngày để duyệt ngân sách gia hạn', by: 'Lê Ngọc (WeUp)', at: '02/12/2026' }
    },
    pn: {
      'seat.overAllocationGraceDays': { v: 45, ref: 'HĐ-2026-095 / PL-01', reason: 'Hợp đồng cho 45 ngày để bổ sung chỗ', by: 'Lê Ngọc (WeUp)', at: '10/11/2026' },
      'invite.expiryDays': { v: 21, ref: 'HĐ-2026-095 / PL-01', reason: 'Nhân viên làm theo ca, cần thời gian nhận lời mời', by: 'Lê Ngọc (WeUp)', at: '10/11/2026' }
    }
  };
  function fmtSetting(s, v) { return s.list ? v.join(', ') + ' ' + s.unit : s.unit === '%' ? v + '%' : v + ' ' + s.unit; }
  window.CMS = { mount: mount, icon: icon, toast: toast, ORGS: ORGS, ST: ST, ROOT: ROOT, qs: new URLSearchParams(location.search),
    SETTINGS: SETTINGS, GROUPS: GROUPS, OVERRIDES: OVERRIDES, fmtSetting: fmtSetting };
})();
