(() => {
  const ZALO = '0965572579';

  // Ảnh khoảnh khắc sân khấu: [tên file, nhóm, chú thích, rộng, cao]
  const PHOTOS = [
    ['mc27-dana-skills-1', 'dao-tao', 'Lễ thành hôn Minh Tâm – Trúc Ly · DaNa Skills', 800, 545],
    ['le-dinh-hon-2', 'cuoi', 'Lễ đính hôn Như Tuyết & Quang Duy', 800, 1074],
    ['hoi-trai-nguyen-hue', 'su-kien', 'Hội trại Truyền thống · THPT Nguyễn Huệ, 2025', 800, 667],
    ['tiec-bao-hy-dam-xanh', 'cuoi', 'Tiệc báo hỷ Văn Vẹn & Ngọc Huyền', 800, 1182],
    ['nha-giao-43-nam', 'su-kien', 'Kỷ niệm 43 năm Ngày Nhà giáo Việt Nam · THPT Nguyễn Huệ', 800, 1067],
    ['mc27-dana-skills-3', 'dao-tao', 'Lễ thành hôn Minh Tâm – Trúc Ly · DaNa Skills', 800, 538],
    ['trung-thu-ky-thanh', 'su-kien', '“Vui Tết Trung thu” 2026 · Thôn Kỳ Thạnh', 800, 609],
    ['tiec-cuoi-chan-dung', 'cuoi', 'Tiệc cưới', 800, 1200],
    ['tri-an-truong-thanh-12c', 'su-kien', 'Tổng kết – Tri ân – Trưởng thành lớp 12C · THPT Nguyễn Huệ', 800, 512],
    ['nha-giao-ao-dai-2', 'su-kien', 'Kỷ niệm 43 năm Ngày Nhà giáo Việt Nam · THPT Nguyễn Huệ', 800, 1067],
    ['mc27-dana-skills-4', 'dao-tao', 'Lễ thành hôn Minh Tâm – Trúc Ly · DaNa Skills', 800, 539],
    ['hoi-thi-can-bo-doan-2026', 'su-kien', 'Hội thi Cán bộ Đoàn giỏi và Tuyên truyền viên trẻ 2026', 800, 1075],
    ['le-dinh-hon-1', 'cuoi', 'Lễ đính hôn Như Tuyết & Quang Duy', 800, 1081],
    ['break-the-ice-2', 'su-kien', 'Sự kiện “Break The Ice” · CLB JC Chance, ĐH Duy Tân', 800, 550],
    ['trung-thu-ky-thanh-thieu-nhi', 'su-kien', '“Vui Tết Trung thu” 2026 · Thôn Kỳ Thạnh', 800, 600],
    ['san-khau-ngoai-troi', 'su-kien', 'Sân khấu ngoài trời', 720, 1151],
    ['mc27-dana-skills-2', 'dao-tao', 'Lễ thành hôn Minh Tâm – Trúc Ly · DaNa Skills', 800, 548],
    ['tiec-cuoi-san-khau', 'cuoi', 'Tiệc cưới', 800, 1067],
    ['ngay-hoi-dai-doan-ket-van-thach', 'su-kien', 'Ngày hội Đại đoàn kết toàn dân tộc · Vân Thạch, Núi Thành', 800, 610],
    ['nha-giao-pano', 'su-kien', 'Kỷ niệm 43 năm Ngày Nhà giáo Việt Nam · THPT Nguyễn Huệ', 800, 1079],
    ['hoi-trai-nguyen-hue-san-khau', 'su-kien', 'Hội trại Truyền thống · THPT Nguyễn Huệ, 2025', 800, 574],
    ['break-the-ice-1', 'su-kien', 'Sự kiện “Break The Ice” · CLB JC Chance, ĐH Duy Tân', 800, 542],
    ['trung-thu-ky-thanh-chan-dung', 'su-kien', '“Vui Tết Trung thu” 2026 · Thôn Kỳ Thạnh', 800, 1234],
    ['nha-giao-ao-dai-1', 'su-kien', 'Kỷ niệm 43 năm Ngày Nhà giáo Việt Nam · THPT Nguyễn Huệ', 800, 1070],
  ];

  // Nav
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('menu');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Gallery
  const grid = document.getElementById('gallery');
  grid.innerHTML = PHOTOS.map(([f, cat, cap, w, h], i) => `
    <button type="button" data-cat="${cat}" data-i="${i}" aria-label="Xem ảnh: ${cap}">
      <img src="/images/${f}-800.webp" width="${w}" height="${h}" alt="${cap}" loading="lazy" decoding="async">
      <span aria-hidden="true">${cap}</span>
    </button>`).join('');
  const items = [...grid.children];

  document.querySelectorAll('.filters button').forEach((btn, _, all) => {
    btn.addEventListener('click', () => {
      all.forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
      const f = btn.dataset.filter;
      items.forEach((it) => { it.hidden = f !== 'all' && it.dataset.cat !== f; });
    });
  });

  // Lightbox
  const lb = document.getElementById('lightbox');
  const lbImg = lb.querySelector('img');
  const lbCap = lb.querySelector('figcaption');
  let cur = 0;
  const visible = () => items.filter((it) => !it.hidden).map((it) => +it.dataset.i);
  const show = (i) => {
    cur = i;
    const [f, , cap] = PHOTOS[i];
    lbImg.src = `/images/${f}.webp`;
    lbImg.alt = cap;
    lbCap.textContent = cap;
  };
  const step = (d) => { const v = visible(); show(v[(v.indexOf(cur) + d + v.length) % v.length]); };
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    show(+b.dataset.i);
    if (typeof lb.showModal === 'function') lb.showModal(); else window.open(lbImg.src, '_blank');
  });
  lb.querySelector('.lightbox__close').addEventListener('click', () => lb.close());
  lb.querySelector('.lightbox__prev').addEventListener('click', () => step(-1));
  lb.querySelector('.lightbox__next').addEventListener('click', () => step(1));
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
  let tx = null;
  lb.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    tx = null;
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  // Booking form → soạn tin nhắn, sao chép, mở Zalo
  const form = document.getElementById('booking');
  const status = form.querySelector('.booking__status');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    let ok = true;
    ['name', 'phone'].forEach((k) => {
      const el = form.elements[k];
      const bad = !String(d[k] || '').trim() || (k === 'phone' && String(d[k]).replace(/\D/g, '').length < 9);
      el.setAttribute('aria-invalid', String(bad));
      if (bad) ok = false;
    });
    if (!ok) {
      status.textContent = 'Vui lòng nhập họ tên và số điện thoại hợp lệ.';
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    const date = d.date ? d.date.split('-').reverse().join('/') : 'chưa chốt';
    const msg = [
      'Chào Hân, mình muốn đặt lịch MC:',
      `- Họ tên: ${d.name.trim()}`,
      `- SĐT: ${d.phone.trim()}`,
      `- Chương trình: ${d.type}`,
      `- Ngày: ${date}`,
      d.place.trim() ? `- Địa điểm: ${d.place.trim()}` : '',
      d.note.trim() ? `- Ghi chú: ${d.note.trim()}` : '',
    ].filter(Boolean).join('\n');
    let copied = false;
    try { await navigator.clipboard.writeText(msg); copied = true; } catch (_) { /* clipboard bị chặn */ }
    status.textContent = copied
      ? 'Đã sao chép nội dung. Zalo đang mở – bạn dán vào khung chat và bấm gửi nhé.'
      : 'Zalo đang mở. Nếu chưa có nội dung, hãy nhắn Hân thông tin chương trình của bạn.';
    window.open(`https://zalo.me/${ZALO}`, '_blank', 'noopener');
  });
})();
