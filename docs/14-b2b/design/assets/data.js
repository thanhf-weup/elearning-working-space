/*
 * Dữ liệu minh hoạ dùng chung cho mọi màn (để số liệu giữa Tổng hợp, Nhóm, Hồ sơ người khớp nhau).
 * Sinh tất định theo seed: mở lại trang vẫn ra cùng số. Không phải dữ liệu thật.
 */
(function () {
  var P = (window.B2B && B2B.P) || { scale: 'small' };
  var big = P.scale === 'large';

  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  var r = rng(big ? 7919 : 104729);
  function pick(a) { return a[Math.floor(r() * a.length)]; }
  function between(a, b) { return Math.round(a + r() * (b - a)); }

  var HO = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Vũ', 'Đặng', 'Bùi', 'Đỗ', 'Ngô', 'Dương', 'Lý'];
  var DEM = ['Văn', 'Thị', 'Minh', 'Quốc', 'Thu', 'Hữu', 'Ngọc', 'Thanh', 'Gia', 'Đức', 'Phương', 'Hải'];
  var TEN = ['An', 'Bình', 'Châu', 'Dũng', 'Giang', 'Hà', 'Hạnh', 'Hiếu', 'Huy', 'Khánh', 'Lan', 'Linh', 'Long', 'Mai', 'Nam', 'Ngân', 'Phong', 'Quân', 'Quyên', 'Sơn', 'Tâm', 'Thảo', 'Trang', 'Trung', 'Tú', 'Vy', 'Yến'];

  var DEPTS = big ? [
    ['kd-bac', 'Kinh doanh miền Bắc', 120], ['kd-nam', 'Kinh doanh miền Nam', 110], ['cskh', 'Chăm sóc khách hàng', 90],
    ['kho', 'Vận hành kho', 85], ['cntt', 'Công nghệ', 60], ['mkt', 'Marketing', 50], ['tc', 'Kế toán – Tài chính', 45], ['hcns', 'Hành chính nhân sự', 40]
  ] : [
    ['kd', 'Kinh doanh', 14], ['cskh', 'Chăm sóc khách hàng', 12], ['hcns', 'Hành chính nhân sự', 8], ['tc', 'Kế toán', 6]
  ];
  var PROGRAMS = big
    ? ['Tuân thủ bắt buộc 2026', 'An toàn thông tin 2026', 'Chăm sóc khách hàng Q4', 'Kỹ năng mềm khối văn phòng', 'Hội nhập nhân viên mới']
    : ['An toàn thông tin 2026', 'Chăm sóc khách hàng Q4', 'Hội nhập nhân viên mới'];

  var people = [];
  var id = 1;
  /* Mức hoàn thành khác nhau theo phòng ban để báo cáo có phòng cần chú ý. */
  var BIAS = big ? [0.38, 0.62, 0.55, 0.3, 0.78, 0.5, 0.7, 0.66] : [0.45, 0.6, 0.72, 0.35];
  function emailOf(name) {
    return name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').split(' ').reverse().join('.') + '@minhhoa.vn';
  }
  DEPTS.forEach(function (d, di) {
    for (var i = 0; i < d[2]; i++) {
      var name = pick(HO) + ' ' + pick(DEM) + ' ' + pick(TEN);
      var assigned = between(2, big ? 6 : 4);
      var done = Math.max(0, Math.min(assigned, Math.round(assigned * (BIAS[di] + (r() - 0.5) * 0.6))));
      var late = Math.min(assigned - done, r() < (0.5 - BIAS[di] / 2) ? between(1, 2) : 0);
      var minutes = r() < 0.08 ? 0 : between(10, 300);
      people.push({
        id: 'm' + (id++), name: name, dept: d[0], deptName: d[1],
        email: emailOf(name),
        assigned: assigned, done: done, late: late, open: assigned - done - late,
        /* Tháng 12 mới tới ngày 04: có giờ học tháng này thì học gần nhất trong 0–3 ngày. */
        minutes: minutes, lastActive: minutes ? between(0, 3) : null,
        pendingSubs: 0
      });
    }
  });
  /* Người cố định dùng trong các màn (nhân vật minh hoạ chính). */
  var MAIN = people.map(function (p) { return p.dept; }).indexOf('cskh') + 1;
  Object.assign(people[MAIN], { name: 'Nguyễn Minh Anh', email: 'anh.minh.nguyen@minhhoa.vn', assigned: 5, done: 1, late: 0, open: 4, minutes: 93, lastActive: 0, pendingSubs: 0 });

  /* Người có bài chờ chấm khớp với màn Chờ chấm (nhóm Chăm sóc khách hàng). */
  var PENDING = big ? ['Vũ Ngọc Hạnh', 'Lê Hữu Phong', 'Bùi Thanh Tâm', 'Ngô Phương Linh', 'Phạm Thu Trang', 'Đỗ Gia Huy'] : ['Phạm Thu Trang', 'Đỗ Gia Huy'];
  people.filter(function (p, i) { return p.dept === 'cskh' && i !== MAIN; }).slice(0, PENDING.length).forEach(function (p, i) {
    p.name = PENDING[i]; p.email = emailOf(p.name); p.pendingSubs = 1;
    if (!p.minutes) { p.minutes = 45; p.lastActive = 1; }
  });

  /* ---------- Trạng thái thành viên, gói, vai trò (Đợt 3) ---------- */
  var PACKAGES = big ? [
    { id: 'vp', name: 'Gói Khối Văn phòng', bought: 300, until: '31/12/2027' },
    { id: 'bh', name: 'Gói Khối Bán hàng', bought: 250, until: '31/03/2027' },
    { id: 'ql', name: 'Gói Quản lý', bought: 60, until: '31/12/2027' }
  ] : [{ id: 'tc', name: 'Gói Tiêu chuẩn', bought: 50, until: '30/06/2027' }];
  var MANAGERS = big ? {
    'kd-bac': ['Phan Văn Đức'], 'kd-nam': ['Mai Quốc Việt'], cskh: ['Trần Quốc Bảo', 'Lê Thu Hà'], kho: ['Nguyễn Hữu Tài'],
    cntt: [], mkt: ['Đinh Bảo Ngọc'], tc: ['Hồ Thị Thanh'], hcns: ['Phạm Minh Châu']
  } : { kd: ['Phan Văn Đức'], cskh: ['Trần Quốc Bảo', 'Lê Thu Hà'], hcns: ['Phạm Minh Châu'], tc: ['Hồ Thị Thanh'] };
  /* Thứ tự xáo trộn tất định để gán trạng thái. */
  var order = people.map(function (_, i) { return i; }).filter(function (i) { return i !== MAIN && !people[i].pendingSubs; });
  for (var k = order.length - 1; k > 0; k--) { var j = Math.floor(r() * (k + 1)); var t = order[k]; order[k] = order[j]; order[j] = t; }
  var N = big ? { invited: 32, suspended: 10, imported: 9, nopkg: 23 } : { invited: 4, suspended: 1, imported: 0, nopkg: 0 };
  people.forEach(function (p) {
    p.status = 'active';
    p.roles = ['Nhân viên'];
    p.packages = big ? [(p.dept === 'kd-bac' || p.dept === 'kd-nam') ? 'bh' : 'vp'] : ['tc'];
  });
  var c = 0;
  order.slice(c, c += N.invited).forEach(function (i) { var p = people[i]; p.status = 'invited'; p.minutes = 0; p.lastActive = null; p.invitedAt = (big ? 20 : 28) + (i % 9) + '/11'; p.sendFail = i % 5 === 0; });
  order.slice(c, c += N.suspended).forEach(function (i) { var p = people[i]; p.status = 'suspended'; p.minutes = 0; p.lastActive = null; });
  order.slice(c, c += N.imported).forEach(function (i) { var p = people[i]; p.status = 'imported'; p.minutes = 0; p.lastActive = null; });
  order.slice(c, c += N.nopkg).forEach(function (i) { people[i].packages = []; });
  /* Lời mời gửi lỗi khớp Tổng quan: 14 (lớn) / 2 (nhỏ). */
  var fails = people.filter(function (p) { return p.status === 'invited'; });
  fails.forEach(function (p, i) { p.sendFail = i < (big ? 14 : 2); });
  /* Gán gói cho khớp số chỗ ở Tổng quan: Bán hàng 231, Văn phòng 312 (vượt 12), Quản lý 48. */
  if (big) {
    var withPkg = people.filter(function (p) { return p.packages.length; });
    withPkg.forEach(function (p, i) { p.packages = i < 231 ? ['bh'] : i < 543 ? ['vp'] : ['ql']; });
    withPkg.slice(231, 245).forEach(function (p) { p.packages.push('ql'); });
  }
  function seats(pkgId) {
    var c = { active: 0, invited: 0, suspended: 0, imported: 0 };
    people.forEach(function (p) { if (p.packages.indexOf(pkgId) >= 0) c[p.status]++; });
    /* Lời mời chờ nhận gồm cả người đã import chưa gửi mời (đều giữ chỗ, B06). */
    return { active: c.active, invited: c.invited + c.imported, paused: c.suspended, held: c.active + c.invited + c.imported + c.suspended };
  }

  var PROGRAMS_FULL = (big ? [
    { id: 'p1', name: 'Tuân thủ bắt buộc 2026', items: 6, version: 3, draft: false, assigned: 581, updated: '18/11/2026' },
    { id: 'p2', name: 'An toàn thông tin 2026', items: 9, version: 2, draft: true, assigned: 581, updated: '02/12/2026' },
    { id: 'p3', name: 'Chăm sóc khách hàng Q4', items: 12, version: 1, draft: false, assigned: 226, updated: '05/10/2026' },
    { id: 'p4', name: 'Kỹ năng mềm khối văn phòng', items: 8, version: 1, draft: false, assigned: 307, updated: '21/10/2026' },
    { id: 'p5', name: 'Hội nhập nhân viên mới', items: 5, version: 4, draft: false, assigned: 41, updated: '28/11/2026' },
    { id: 'p6', name: 'Lãnh đạo nhóm cho quản lý mới', items: 7, version: 0, draft: true, assigned: 0, updated: '03/12/2026' }
  ] : [
    { id: 'p2', name: 'An toàn thông tin 2026', items: 9, version: 2, draft: true, assigned: 38, updated: '02/12/2026' },
    { id: 'p3', name: 'Chăm sóc khách hàng Q4', items: 12, version: 1, draft: false, assigned: 12, updated: '05/10/2026' },
    { id: 'p5', name: 'Hội nhập nhân viên mới', items: 5, version: 4, draft: false, assigned: 6, updated: '28/11/2026' },
    { id: 'p6', name: 'Kỹ năng bán hàng tư vấn', items: 0, version: 0, draft: true, assigned: 0, updated: '04/12/2026' }
  ]);
  /* Kho nội dung của các gói (tên minh hoạ, không phải đầu sách thật). */
  var CATALOG = [
    ['c1', 'video', 'Nhận diện email lừa đảo', '9 phút'], ['c2', 'video', 'Mật khẩu mạnh và xác thực hai lớp', '12 phút'],
    ['c3', 'ebook', 'Sổ tay an toàn dữ liệu cho nhân viên văn phòng', '64 trang'], ['c4', 'audio', 'Bảo mật khi làm việc từ xa', '18 phút'],
    ['c5', 'video', 'Lắng nghe chủ động với khách hàng', '14 phút'], ['c6', 'ebook', 'Giao tiếp rõ ràng nơi công sở', '120 trang'],
    ['c7', 'audio', 'Xử lý tình huống khách hàng khó', '25 phút'], ['c8', 'video', 'Viết email chuyên nghiệp', '11 phút'],
    ['c9', 'ebook', 'Quản lý thời gian cho người bận rộn', '96 trang'], ['c10', 'podcast', 'Câu chuyện dịch vụ: 5 bài học', '32 phút'],
    ['c11', 'video', 'Quy định phòng cháy chữa cháy tại văn phòng', '15 phút'], ['c12', 'audio', 'Tư duy phản biện trong công việc', '22 phút']
  ].map(function (x) {
    var BIG_PKG = { c5: 'bh', c7: 'bh', c10: 'bh', c9: 'ql', c12: 'ql' };
    return { id: x[0], type: x[1], title: x[2], len: x[3], pkg: big ? (BIG_PKG[x[0]] || 'vp') : 'tc' };
  });

  function initials(n) { var p = n.split(' '); return (p[p.length - 2][0] + p[p.length - 1][0]).toUpperCase(); }

  function deptStats(deptId) {
    var list = people.filter(function (p) { return !deptId || p.dept === deptId; });
    var a = 0, dn = 0, lt = 0, mins = 0, active = 0;
    list.forEach(function (p) { a += p.assigned; dn += p.done; lt += p.late; mins += p.minutes; if (p.minutes) active++; });
    return {
      people: list.length, assigned: a, done: dn, late: lt,
      completion: a ? Math.round(dn / a * 100) : 0,
      ontime: a ? Math.round((a - lt) / a * 100) : 0,
      minutes: mins, perHead: active ? Math.round(mins / active) : 0, active: active
    };
  }

  window.DEMO = {
    big: big, depts: DEPTS.map(function (d) { return { id: d[0], name: d[1], size: d[2] }; }),
    people: people, programs: PROGRAMS, initials: initials, deptStats: deptStats,
    packages: PACKAGES, seats: seats, managers: MANAGERS, programList: PROGRAMS_FULL, catalog: CATALOG,
    pkgName: function (id) { return (PACKAGES.filter(function (x) { return x.id === id; })[0] || {}).name; },
    TYPE: { video: 'Khoá video', ebook: 'Sách điện tử', audio: 'Sách nói', podcast: 'Podcast', quiz: 'Quiz', task: 'Bài tập' },
    person: function (pid) { return people.filter(function (p) { return p.id === pid; })[0] || people[MAIN]; },
    mainId: people[MAIN].id,
    /* Nhóm của Manager minh hoạ (Trần Quốc Bảo): phòng Chăm sóc khách hàng. */
    manager: { name: 'Trần Quốc Bảo', dept: 'cskh' },
    fmtMin: function (m) { var h = Math.floor(m / 60), mm = m % 60; return h ? h + ' giờ' + (mm ? ' ' + mm + ' phút' : '') : mm + ' phút'; },
    n: function (x) { return x.toLocaleString('vi-VN'); }
  };
})();
