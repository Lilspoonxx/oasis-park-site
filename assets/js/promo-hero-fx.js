/* เอฟเฟกต์หัวหน้าโปรโมชั่น + หน้าต่างรายละเอียด (ลูน่า d07 · 16 ธ.ค. 2569)
   แยกจาก promo-hero.js (คำพูดของเวก้า) · ไม่แก้ข้อความ ไม่แก้ตรรกะคำนวณ แค่เติมลูกเล่น
   - หัว: ไล่เข้าฉาก · แสงวาบ · ไฟวิ่งไล่ทีละชิ้นวนตลอด (พักตอนแตะ/พ้นจอ) · คอม: แสงสะท้อนตามเมาส์ (เลิกเอียง/ขยาย 18 ธ.ค.)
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
      // ชั้นแสงเรืองของไฟวน (เตรียมไว้ทุกช่อง แค่เปลี่ยน opacity → เบาเครื่อง · สปูนขอ "เรืองแสง" 18 ธ.ค.)
      cols.forEach(function (c) { var g = document.createElement('span'); g.className = 'hx-glow'; g.setAttribute('aria-hidden', 'true'); c.appendChild(g); });
      strip.classList.add('fx-wait');
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        strip.classList.remove('fx-wait'); strip.classList.add('fx-in');
        setTimeout(function () { strip.classList.add('fx-intro-done'); }, 2400);   // สำรอง (นับจากตอนเริ่มเล่นจริง · เวก้า r4)
      }); });

      // ไฟวิ่งไล่ทีละชิ้น วนตลอด (สปูนสั่ง 18 ธ.ค. · เดิมวน 2 รอบแล้วหยุด)
      // ประหยัดเครื่อง: พักเมื่อมีคนชี้/แตะ/โฟกัสอยู่ · พักเมื่อเลื่อนพ้นจอหรือสลับแอป · แสงวาบทั้งแถบซ้ำทุก 2 รอบ (เครื่องแรมน้อยไม่ทำ)
      // พัก 3 เหตุแยกกัน (เวก้า 18 ธ.ค.): เมาส์ชี้อยู่ · โฟกัสคีย์บอร์ดอยู่ในแถบ · มีช่องถูกแตะเลือก (.on) — นิ้วแตะ/ปัดผ่านเฉยๆ ไม่ทำให้พัก
      // ไม่มี IntersectionObserver (เครื่องเก่ามาก) → ไม่วนไฟ (seen=false) กันวิ่งตอนพ้นจอ
      var step = 0, timer = null, seen = false,   // รอ IntersectionObserver ยืนยันว่าอยู่ในจอก่อนค่อยวน
          mouseIn = false, focusIn = false, picked = false;
      var lite = (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
      if (lite) strip.classList.add('fx-lite');           // เครื่องสเปกต่ำ: ไม่มีแสงวาบเลย (CSS)
      // แสงเปิดหน้าเล่นครั้งเดียว: จบแล้วติด fx-intro-done ปิดไว้ถาวร (ไม่งั้นถอด fx-sweep แล้วกฎ fx-in เล่นซ้ำ · เวก้า r3)
      function introDone() { strip.classList.add('fx-intro-done'); }
      strip.addEventListener('animationend', function (e) {
        if (e.animationName === 'hxSweep') introDone();
        if (e.animationName === 'hxSweepLoop') strip.classList.remove('fx-sweep');
      });
      var fcq = window.matchMedia && window.matchMedia('(forced-colors: active)');
      function noSweep() { return lite || !!(fcq && fcq.matches); }   // โหมดสีบังคับซ่อนแสงวาบ → ไม่ใส่คลาสค้าง
      function clearCue() { cols.forEach(function (c) { c.classList.remove('cue'); }); strip.classList.remove('fx-sweep'); }
      function tick() {
        var k = step % cols.length;
        cols.forEach(function (c, i) { c.classList.toggle('cue', i === k); });
        if (!noSweep() && strip.classList.contains('fx-intro-done') && k === 0 && step > 0 && step % (cols.length * 2) === 0) strip.classList.add('fx-sweep');   // ถอดคลาสตอนจบ → ใส่ใหม่ได้ ไม่ต้องบังคับคำนวณหน้า
        step++;
      }
      function sync() {
        var run = !!window.MutationObserver && seen && !mouseIn && !focusIn && !picked && !document.hidden && !rmNow;   // ไม่มี MO = ไม่วน (ทุกทางเข้า · เวก้า r5)
        if (run && !timer) { tick(); timer = setInterval(tick, 900); }
        else if (!run && timer) { clearInterval(timer); timer = null; clearCue(); }
      }
      setTimeout(sync, 1500);
      strip.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { mouseIn = true; sync(); } });
      strip.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { mouseIn = false; sync(); } });
      // พักเฉพาะโฟกัสจากคีย์บอร์ด (:focus-visible) · แตะด้วยนิ้วปุ่มได้โฟกัสด้วยแต่ไม่นับ (ไม่งั้นไฟค้าง · เวก้า รอบ 2)
      function kbd(el) { try { return el.matches(':focus-visible'); } catch (x) { return false; } }
      strip.addEventListener('focusin', function (e) { focusIn = kbd(e.target); sync(); });
      strip.addEventListener('keyup', function () { if (strip.contains(document.activeElement)) { focusIn = kbd(document.activeElement); sync(); } });   // กดปุ่มใดก็ได้บนปุ่มเดิม → ประเมินใหม่
      strip.addEventListener('pointerdown', function () { if (focusIn) { focusIn = false; sync(); } });
      strip.addEventListener('focusout', function (e) { focusIn = strip.contains(e.relatedTarget) && kbd(e.relatedTarget); sync(); });
      if (window.MutationObserver) new MutationObserver(function () {                  // สนใจแค่ "มีช่องถูกเลือกไหม" · จังหวะสลับ .cue แค่เทียบค่าแล้วออก
        var p = !!strip.querySelector('.hx-col.on'); if (p !== picked) { picked = p; sync(); }
      }).observe(strip, { subtree: true, attributes: true, attributeFilter: ['class'] });
      if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { seen = en[0].isIntersecting; sync(); }).observe(strip);
      document.addEventListener('visibilitychange', sync);
      if (fcq) { var onFc = function () { strip.classList.remove('fx-sweep'); }; if (fcq.addEventListener) fcq.addEventListener('change', onFc); else if (fcq.addListener) fcq.addListener(onFc); }
      // เปิด "ลดการเคลื่อนไหว" ระหว่างเปิดหน้า → หยุดไฟทันที (เวก้า 18 ธ.ค.)
      var rmq = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)'), rmNow = !!(rmq && rmq.matches);
      if (rmq) { var onRm = function () { rmNow = rmq.matches; sync(); }; if (rmq.addEventListener) rmq.addEventListener('change', onRm); else if (rmq.addListener) rmq.addListener(onRm); }

      // คอม: จุดแสงตามเมาส์ (เลิกเอียง 18 ธ.ค.)
      cols.forEach(function (c) {
        c.addEventListener('pointermove', function (e) {
          if (e.pointerType !== 'mouse') return;
          var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          c.style.setProperty('--mx', (x * 100).toFixed(0) + '%');
          c.style.setProperty('--my', (y * 100).toFixed(0) + '%');
        });
        c.addEventListener('pointerleave', function () { ['--mx', '--my'].forEach(function (p) { c.style.removeProperty(p); }); });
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
  if (!window.MutationObserver) return;               // เบราว์เซอร์เก่ามาก: ข้ามเอฟเฟกต์หน้าต่าง (หน้าต่างยังเปิด/ปิดผ่าน OP ตามปกติ · เวก้า r5)
  var existing = document.querySelector('dialog.op-modal');
  if (existing) watch(existing);
  else new MutationObserver(function (m, ob) {
    var d = document.querySelector('dialog.op-modal');
    if (d) { ob.disconnect(); watch(d); }
  }).observe(document.body, { childList: true });
})();
