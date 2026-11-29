/* หน้าตาใหม่ Neon Glass: แถบหัวเข้มขึ้นเมื่อเลื่อน + แผงค่อยๆ โผล่ (เนื้อหาเห็นปกติก่อนเสมอ) */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hd = document.querySelector('header.site');
  if (hd) { var on = function () { hd.classList.toggle('scrolled', window.scrollY > 24); }; on(); window.addEventListener('scroll', on, { passive: true }); }

  if (reduce || !('IntersectionObserver' in window)) return;
  var els = document.querySelectorAll('.jr-feat, .vr-card, #services .section-head, .svc > *');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  Array.prototype.forEach.call(els, function (el, i) {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('rv');
    if (el.parentNode.classList.contains('svc')) el.style.transitionDelay = (i % 2) * 80 + 'ms';
    io.observe(el);
  });
  document.documentElement.classList.add('rv-on');
  setTimeout(function () { Array.prototype.forEach.call(document.querySelectorAll('.rv'), function (el) { el.classList.add('in'); }); }, 8000);
})();

/* ================= พื้นหลังเคลื่อนไหวตามการเลื่อน "Fuel Flow" (สปูนขอ 30 พ.ย. 69) =================
   rAF ลูปเดียว: ค่าเลื่อนแบบนุ่ม (มีแรงเฉื่อย) → ตัวแปร CSS + วาดละอองแสง
   หยุดเมื่อแท็บถูกซ่อน · ไม่สร้างเลยถ้าเครื่องเปิดลดภาพเคลื่อนไหว (เหลือพื้นหลังนิ่ง .nl-amb) */
(function () {
  if (!document.body.classList.contains('nl')) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var PATHS = [
    'M-60 260 C 240 180, 420 420, 640 360 S 1040 160, 1280 240',
    'M-60 640 C 200 760, 520 520, 760 640 S 1100 820, 1280 700',
    'M-60 1020 C 300 920, 560 1140, 860 1040 S 1160 900, 1280 980',
    'M180 -40 C 260 300, 80 640, 260 980 S 420 1300, 380 1460'
  ];
  var bg = document.createElement('div');
  bg.className = 'nl-bg'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML =
    '<div class="bg-aura a1"></div><div class="bg-aura a2"></div><div class="bg-aura a3"></div>' +
    '<div class="bg-floor"></div>' +
    '<svg class="bg-trails" viewBox="0 0 1200 1400" preserveAspectRatio="none"><defs><linearGradient id="bgFlow" x1="0" x2="1">' +
    '<stop offset="0" stop-color="#B7F000" stop-opacity="0"/><stop offset=".6" stop-color="#E9FF6A"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs>' +
    PATHS.map(function (d, i) { return '<g class="t' + (i + 1) + '"><path class="base" d="' + d + '"/><path class="flow" d="' + d + '"/></g>'; }).join('') +
    '</svg><canvas class="bg-dust"></canvas>';
  var amb = document.querySelector('.nl-amb');
  if (amb) amb.insertAdjacentElement('afterend', bg); else document.body.insertBefore(bg, document.body.firstChild);
  document.documentElement.classList.add('bg-live');

  // ละอองแสง (หยดน้ำมัน/โบเก้)
  var cv = bg.querySelector('canvas'), g = cv.getContext('2d');
  var N = innerWidth < 700 ? 22 : 42, W = 0, H = 0, dots = [];
  function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
  size(); addEventListener('resize', size, { passive: true });
  for (var i = 0; i < N; i++) dots.push({ x: Math.random(), y: Math.random(), z: 0.25 + Math.random() * 0.75, r: 0.6 + Math.random() * 1.8, s: 0.2 + Math.random() * 0.6, lime: Math.random() < 0.75 });

  var target = scrollY, y = scrollY, lastY = scrollY, v = 0, last = 0, running = !document.hidden;
  addEventListener('scroll', function () { target = scrollY; }, { passive: true });
  document.addEventListener('visibilitychange', function () { var was = running; running = !document.hidden; if (running && !was) requestAnimationFrame(loop); });

  function loop(t) {
    if (!running) return;
    requestAnimationFrame(loop);
    if (t - last < 30) return;                         // ~30 เฟรม/วิ พอสำหรับพื้นหลัง ประหยัดแบตมือถือ
    var dt = Math.min(64, t - last) / 16.7; last = t;
    y += (target - y) * Math.min(1, 0.12 * dt);        // ไหลนุ่มมีแรงเฉื่อย
    var dy = y - lastY; lastY = y;
    v += (Math.min(1, Math.abs(dy) / 40) - v) * 0.15;  // ความเร็วเลื่อน 0..1
    var max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    bg.style.setProperty('--y', y.toFixed(1));
    bg.style.setProperty('--p', Math.min(1, y / max).toFixed(4));
    bg.style.setProperty('--v', v.toFixed(3));
    g.clearRect(0, 0, W, H);
    for (var k = 0; k < dots.length; k++) {
      var d = dots[k];
      d.y -= (d.s * 0.0009 + dy * d.z * 0.0011) * dt;
      if (d.y < -0.05) { d.y = 1.05; d.x = Math.random(); } else if (d.y > 1.05) { d.y = -0.05; d.x = Math.random(); }
      var px = d.x * W, py = d.y * H, a = 0.25 + d.z * 0.55, len = Math.min(60, Math.abs(dy) * d.z * 2.2);
      g.fillStyle = g.strokeStyle = d.lime ? 'rgba(214,255,90,' + a + ')' : 'rgba(120,255,190,' + (a * 0.8) + ')';
      g.shadowColor = 'rgba(183,240,0,.9)'; g.shadowBlur = 8 * d.z;
      if (len > 2) { g.lineWidth = d.r * 1.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(px, py); g.lineTo(px, py + (dy > 0 ? len : -len)); g.stroke(); }   // เลื่อนเร็ว = ยืดเป็นเส้นแสง
      else { g.beginPath(); g.arc(px, py, d.r * (0.8 + d.z), 0, 6.283); g.fill(); }
    }
  }
  if (running) requestAnimationFrame(loop);
})();
