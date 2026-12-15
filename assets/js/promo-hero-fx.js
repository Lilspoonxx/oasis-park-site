/* เอฟเฟกต์หัวหน้าโปรโมชั่น + หน้าต่างรายละเอียด (ลูน่า d07 · 16 ธ.ค. 2569)
   แยกจาก promo-hero.js (คำพูดของเวก้า) · ไม่แก้ข้อความ ไม่แก้ตรรกะคำนวณ แค่เติมลูกเล่น
   - หัว: ไล่เข้าฉาก · แสงวาบ · ไฟวิ่งเรียกแตะ (หยุดเมื่อมีคนแตะ) · คอม: เอียงตามเมาส์
   - หน้าต่าง: ฉากหลังเบลอตามชิ้น · ขีดเกณฑ์ยอดเติม · การ์ดของแถมเด้ง · ตัวเลขเด้ง
   - มือถือ: หน้าต่างเป็นแผ่นเลื่อนขึ้น ปัดลงที่แถบด้านบนเพื่อปิด */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function restart(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

  /* ---------- หัวหน้า ---------- */
  var strip = document.querySelector('.hx-strip');
  if (strip) {
    var cols = [].slice.call(strip.querySelectorAll('.hx-col'));
    if (!reduce) {
      var sh = document.createElement('span'); sh.className = 'hx-shine'; sh.setAttribute('aria-hidden', 'true');
      strip.appendChild(sh);
      strip.classList.add('fx-wait');
      requestAnimationFrame(function () { requestAnimationFrame(function () { strip.classList.remove('fx-wait'); strip.classList.add('fx-in'); }); });

      // ไฟวิ่งเรียกให้แตะ 2 รอบ แล้วหยุด · หยุดทันทีเมื่อมีคนชี้/แตะ/กด Tab เข้ามา
      var step = 0, timer = null;
      function stopCue() { clearInterval(timer); timer = null; cols.forEach(function (c) { c.classList.remove('cue'); }); }
      setTimeout(function () {
        if (strip.dataset.touched) return;
        timer = setInterval(function () {
          cols.forEach(function (c, i) { c.classList.toggle('cue', i === step % cols.length); });
          if (++step > cols.length * 2) stopCue();
        }, 850);
      }, 1500);
      ['pointerenter', 'pointerdown', 'focusin'].forEach(function (ev) {
        strip.addEventListener(ev, function () { strip.dataset.touched = '1'; stopCue(); });
      });

      // คอม: เอียงตามเมาส์ + จุดแสงตามเมาส์
      cols.forEach(function (c) {
        c.addEventListener('pointermove', function (e) {
          if (e.pointerType !== 'mouse') return;
          var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          c.style.setProperty('--ry', ((x - .5) * 16).toFixed(1) + 'deg');
          c.style.setProperty('--rx', ((.5 - y) * 12).toFixed(1) + 'deg');
          c.style.setProperty('--mx', (x * 100).toFixed(0) + '%');
          c.style.setProperty('--my', (y * 100).toFixed(0) + '%');
        });
        c.addEventListener('pointerleave', function () { ['--rx', '--ry', '--mx', '--my'].forEach(function (p) { c.style.removeProperty(p); }); });
      });
    }
  }

  /* ---------- หน้าต่างรายละเอียด ---------- */
  var TICKS = [1000, 10000];                         // เกณฑ์ที่ของแถมเปลี่ยน (ตามกติกา)
  function setupDialog(d) {
    var vis = d.querySelector('.hxm-head .hxm-vis');
    d.classList.toggle('hxm-on', !!vis);
    if (!vis) return;
    d.style.setProperty('--c', vis.style.getPropertyValue('--c'));
    var body = d.querySelector('.mbody');
    if (body && !body.querySelector('.hxm-grab')) {
      var g = document.createElement('div'); g.className = 'hxm-grab'; g.setAttribute('aria-hidden', 'true');
      body.insertBefore(g, body.firstChild);
      dragToClose(d, g);
    }
    if (reduce) return;

    // ของแถม: ขีดเกณฑ์ใต้แถบ + การ์ดเด้ง
    var range = d.querySelector('.hxc:not(.hxp) .hxc-range'), out = d.querySelector('.hxc-out');
    if (range && out) {
      var min = +range.min, max = +range.max, tk = document.createElement('div');
      tk.className = 'hxc-ticks'; tk.setAttribute('aria-hidden', 'true');
      tk.innerHTML = TICKS.map(function (v) { return '<span data-v="' + v + '" style="left:' + ((v - min) / (max - min) * 100) + '%">' + v.toLocaleString('en-US') + '</span>'; }).join('');
      range.parentNode.insertBefore(tk, range.nextSibling);
      var prev = {};
      function snap() {
        var now = {};
        out.querySelectorAll('.hxc-item').forEach(function (it) {
          var img = it.querySelector('img'), sm = it.querySelector('small');
          var key = (img ? img.getAttribute('src') : '') + '|' + (sm ? sm.textContent : '');
          var q = it.querySelector('b').textContent; now[key] = q;
          if (!(key in prev)) it.classList.add('enter');
          else if (prev[key] !== q) restart(it.querySelector('b'), 'bump');
        });
        prev = now;
        var v = +range.value;
        tk.querySelectorAll('span').forEach(function (s) { s.classList.toggle('hit', v >= +s.getAttribute('data-v')); });
      }
      snap();
      new MutationObserver(snap).observe(out, { childList: true });
    }
    // แต้ม: ตัวเลขเด้ง
    var pb = d.querySelector('.hxp-out b');
    if (pb) new MutationObserver(function () { restart(pb, 'bump'); }).observe(pb, { childList: true, characterData: true, subtree: true });
  }

  // มือถือ: ปัดแถบบนลงเพื่อปิด (เกิน 110px ปิด · ไม่ถึงเด้งกลับ)
  function dragToClose(d, grab) {
    var y0 = null, dy = 0;
    grab.addEventListener('pointerdown', function (e) {
      if (d.scrollTop > 0) return;
      y0 = e.clientY; dy = 0; grab.setPointerCapture(e.pointerId);
      d.classList.remove('snap'); d.classList.add('dragging');
    });
    grab.addEventListener('pointermove', function (e) {
      if (y0 === null) return;
      dy = Math.max(0, e.clientY - y0);
      d.style.transform = 'translateY(' + dy + 'px)';
    });
    function end() {
      if (y0 === null) return;
      y0 = null; d.classList.remove('dragging');
      if (dy > 110 && window.OP) { OP.close(); }
      else { d.classList.add('snap'); d.style.transform = ''; }
    }
    grab.addEventListener('pointerup', end);
    grab.addEventListener('pointercancel', function () {     // ระบบยกเลิกท่าปัด = เด้งกลับ ไม่ปิด (เวก้าตรวจ v2.10)
      if (y0 === null) return;
      y0 = null; d.classList.remove('dragging'); d.classList.add('snap'); d.style.transform = '';
    });
    d.addEventListener('close', function () { d.style.transform = ''; d.classList.remove('snap', 'dragging'); });
  }

  // หน้าต่างกลาง (main.js) สร้างครั้งแรกตอนเปิด แล้วเปลี่ยนเนื้อหาทุกครั้งที่เปิดใหม่ → ดูการเปลี่ยนแล้วเติมเอฟเฟกต์
  function watch(d) {
    if (d.__hxfx) return; d.__hxfx = 1;
    new MutationObserver(function () { if (!d.querySelector('.hxm-grab') || !d.classList.contains('hxm-on')) setupDialog(d); }).observe(d, { childList: true });
    setupDialog(d);
  }
  var existing = document.querySelector('dialog.op-modal');
  if (existing) watch(existing);
  else new MutationObserver(function (m, ob) {
    var d = document.querySelector('dialog.op-modal');
    if (d) { ob.disconnect(); watch(d); }
  }).observe(document.body, { childList: true });
})();
