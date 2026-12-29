/* โปรแต้ม VIP 2 เท่า (ลูน่า 29 ธ.ค. 2569) — วันเริ่ม/จบ และตัวคูณ อยู่ที่ไฟล์นี้ที่เดียว ทุกหน้าใช้ร่วมกัน
   [data-dp-live]   = ป้ายโปร ซ่อนเองเมื่อจบโปร
   [data-dp-status] = ข้อความสถานะ (ก่อนเริ่ม / กำลังใช้ / จบแล้ว) */
(function () {
  var START = Date.parse('2026-12-30T00:00:00+07:00');
  var END = Date.parse('2027-01-04T00:00:00+07:00');   // เที่ยงคืนหลังวันที่ 3 ม.ค. (เวลาไทย)
  var DAY = 864e5;
  var test = /^(127\.0\.0\.1|localhost)$/.test(location.hostname) && /[?&]dpnow=([^&]+)/.exec(location.search);   // ทดสอบวันที่ได้เฉพาะในเครื่อง
  function now() { return test ? Date.parse(decodeURIComponent(test[1])) : Date.now(); }
  function state(t) { t = t === undefined ? now() : t; return t < START ? 'before' : t < END ? 'on' : 'ended'; }
  function mult(t) { return state(t) === 'on' ? 2 : 1; }
  window.DoublePoints = { state: state, mult: mult };

  function paint() {
    var s = state(), t = now();
    document.documentElement.setAttribute('data-dp', s);
    document.querySelectorAll('[data-dp-live]').forEach(function (el) { el.hidden = s === 'ended'; });
    var left = Math.ceil((END - t) / DAY);
    var text = s === 'before' ? 'เริ่ม 30 ธ.ค. นี้' : s === 'ended' ? 'โปรโมชั่นนี้จบแล้ว' : left === 1 ? 'วันนี้วันสุดท้าย' : 'ใช้ได้แล้ววันนี้ เหลืออีก ' + left + ' วัน';
    document.querySelectorAll('[data-dp-status]').forEach(function (el) { el.textContent = text; });
    document.querySelectorAll('[data-dp-day]').forEach(function (el) {
      var d = Date.parse(el.getAttribute('data-dp-day') + 'T00:00:00+07:00'), today = t >= d && t < d + DAY;
      el.classList.toggle('is-today', today);
      el.classList.toggle('is-past', t >= d + DAY);
      if (today) el.setAttribute('aria-current', 'date'); else el.removeAttribute('aria-current');
    });
  }

  function calc() {
    var r = document.getElementById('dpRange');
    if (!r) return;
    var lit = document.getElementById('dpLit'), a = document.getElementById('dpNormal'), b = document.getElementById('dpDouble');
    var quick = document.querySelectorAll('[data-dp-lit]');
    function draw() {
      var v = +r.value;
      lit.textContent = v; a.textContent = v; b.textContent = v * 2;
      r.style.setProperty('--p', ((v - r.min) / (r.max - r.min) * 100) + '%');
      r.setAttribute('aria-valuetext', v + ' ลิตร ได้ ' + v * 2 + ' แต้ม');
      quick.forEach(function (q) { q.setAttribute('aria-pressed', +q.getAttribute('data-dp-lit') === v ? 'true' : 'false'); });
    }
    r.addEventListener('input', draw);
    quick.forEach(function (q) { q.addEventListener('click', function () { r.value = q.getAttribute('data-dp-lit'); draw(); }); });
    draw();
  }

  function init() { paint(); calc(); setInterval(paint, 60000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  document.addEventListener('visibilitychange', function () { if (!document.hidden) paint(); });
})();
