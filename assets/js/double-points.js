/* โปรแต้ม VIP 2 เท่า (ลูน่า 29 ธ.ค. 2569) — วันเริ่ม/จบ และตัวคูณ อยู่ที่ไฟล์นี้ที่เดียว ทุกหน้าใช้ร่วมกัน
   [data-dp-live]   = ป้ายโปร ซ่อนเองเมื่อจบโปร
   [data-dp-status] = ข้อความสถานะ (ก่อนเริ่ม / กำลังใช้ / จบแล้ว)
   [data-dp-count]  = ตัวนับถอยหลัง วัน/ชั่วโมง/นาที/วินาที (30 ธ.ค. 2569) เติมตัวเลขเอง ซ่อนเองเมื่อจบโปร */
(function () {
  var START = Date.parse('2026-12-30T00:00:00+07:00');
  var END = Date.parse('2027-01-04T00:00:00+07:00');   // เที่ยงคืนหลังวันที่ 3 ม.ค. (เวลาไทย)
  var DAY = 864e5;
  var test = /^(127\.0\.0\.1|localhost)$/.test(location.hostname) && /[?&]dpnow=([^&]+)/.exec(location.search);   // ทดสอบวันที่ได้เฉพาะในเครื่อง
  var T0 = Date.now();
  function now() { return test ? Date.parse(decodeURIComponent(test[1])) + (Date.now() - T0) : Date.now(); }
  function state(t) { t = t === undefined ? now() : t; return t < START ? 'before' : t < END ? 'on' : 'ended'; }
  function mult(t) { return state(t) === 'on' ? 2 : 1; }
  window.DoublePoints = { state: state, mult: mult };

  function paint() {
    var s = state(), t = now();
    document.documentElement.setAttribute('data-dp', s);
    document.querySelectorAll('[data-dp-live]').forEach(function (el) { el.hidden = s === 'ended'; });
    var text = s === 'before' ? 'เริ่ม 30 ธ.ค. นี้' : s === 'ended' ? 'โปรโมชั่นนี้จบแล้ว' : END - t <= DAY ? 'วันนี้วันสุดท้าย ถึงเวลา 23.59 น.' : 'ใช้ได้แล้ววันนี้ ถึง 3 ม.ค. 2570 เวลา 23.59 น.';
    document.querySelectorAll('[data-dp-status]').forEach(function (el) { el.textContent = text; });
    document.querySelectorAll('[data-dp-day]').forEach(function (el) {
      var d = Date.parse(el.getAttribute('data-dp-day') + 'T00:00:00+07:00'), today = t >= d && t < d + DAY;
      el.classList.toggle('is-today', today);
      el.classList.toggle('is-past', t >= d + DAY);
      if (today) el.setAttribute('aria-current', 'date'); else el.removeAttribute('aria-current');
    });
  }

  /* ---------- ตัวนับถอยหลัง ---------- */
  var UNITS = [['d', 'วัน'], ['h', 'ชั่วโมง'], ['m', 'นาที'], ['s', 'วินาที']];
  var boxes = [], shown = '', lastState = '', lastMin = -1, timer = 0;
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function buildCount() {
    document.querySelectorAll('[data-dp-count]').forEach(function (el) {
      el.innerHTML = '<span class="dp-cd-h" data-l></span><span class="dp-sr" data-sr></span><span class="dp-cd-row" aria-hidden="true">' +
        UNITS.map(function (u) { return '<span class="dp-u"><span class="dp-dd"><span class="dp-g"></span><span class="dp-g"></span></span><small>' + u[1] + '</small></span>'; }).join('') +
        '</span><span class="dp-bar" aria-hidden="true"><span></span></span>';
      boxes.push({ el: el, label: el.querySelector('[data-l]'), sr: el.querySelector('[data-sr]'), digits: el.querySelectorAll('.dp-g'), bar: el.querySelector('.dp-bar > span') });
    });
  }

  // เปลี่ยนเฉพาะหลักที่เลขเปลี่ยน: เลขเก่าเลื่อนขึ้น เลขใหม่เลื่อนตาม
  function setDigit(g, ch, animate) {
    var old = g.lastElementChild ? g.lastElementChild.textContent : '';
    g.textContent = '';
    if (animate) { var o = document.createElement('span'); o.className = 'out'; o.textContent = old; g.appendChild(o); }
    var n = document.createElement('span'); n.textContent = ch; if (animate) n.className = 'in';
    g.appendChild(n);
  }

  function tick() {
    var t = now(), s = state(t), min = Math.floor(t / 60000);
    if (s !== lastState || min !== lastMin) { lastState = s; lastMin = min; paint(); drawText(t, s); }
    if (s === 'ended') return;
    var left = Math.max(0, Math.ceil(((s === 'before' ? START : END) - t) / 1000));
    var str = pad(Math.floor(left / 86400)) + pad(Math.floor(left % 86400 / 3600)) + pad(Math.floor(left % 3600 / 60)) + pad(left % 60);
    boxes.forEach(function (b) {
      for (var i = 0; i < 8; i++) if (str[i] !== shown[i]) setDigit(b.digits[i], str[i], !!shown);
      b.bar.style.transform = 'scaleX(' + (s === 'before' ? 1 : (END - t) / (END - START)).toFixed(4) + ')';
    });
    shown = str;
  }

  function drawText(t, s) {
    var last = s === 'on' && END - t <= DAY;
    document.documentElement.toggleAttribute('data-dp-last', last);
    var left = Math.max(0, (s === 'before' ? START : END) - t);
    var head = s === 'before' ? 'แต้ม 2 เท่า เริ่มในอีก' : last ? 'วันสุดท้าย แต้ม 2 เท่าหมดคืนนี้' : 'แต้ม 2 เท่า หมดเวลาในอีก';
    var d = Math.floor(left / DAY), h = Math.floor(left % DAY / 36e5), m = Math.floor(left % 36e5 / 6e4);
    boxes.forEach(function (b) {
      b.el.hidden = s === 'ended';
      b.label.textContent = head;
      b.sr.textContent = ' ' + (d ? d + ' วัน ' : '') + h + ' ชั่วโมง ' + m + ' นาที ';
    });
  }

  // เดินให้ตรงขอบวินาที และหยุดเมื่อสลับแอป/แท็บ
  function run() {
    clearTimeout(timer);
    if (document.hidden) return;
    tick();
    if (boxes.length && lastState !== 'ended') timer = setTimeout(run, 1000 - now() % 1000 + 5);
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

  function init() { buildCount(); paint(); calc(); run(); setInterval(paint, 60000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  document.addEventListener('visibilitychange', function () { if (!document.hidden) paint(); run(); });
})();
