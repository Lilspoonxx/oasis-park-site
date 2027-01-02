(function () {
  var promoNote = 'โปรโมชั่นอาจเปลี่ยนแปลงได้โดยไม่ต้องแจ้งล่วงหน้า';
  var askNote = 'สอบถามเวลาทำการของร้านได้ที่ 095-441-4142';
  var IMG = 'assets/img/web/';

  // ข้อมูลหน้าต่างรายละเอียด (กดการ์ดแล้วเด้งขึ้นมา)
  var items = {
    p1: { tag: 'โปร 1 ธ.ค. 2569 – 3 ม.ค. 2570', title: 'เติมทุก 1,000 บาท', big: 'น้ำดื่ม 1.5 ลิตร 1 ขวด', lead: 'เติมน้ำมันทุกชนิด ทุกยอด 1,000 บาท รับน้ำดื่ม 1.5 ลิตร 1 ขวด', points: ['เติม 3,000 บาท รับน้ำดื่ม 3 ขวด', 'น้ำดื่ม 2 ขวด เปลี่ยนเป็น M-150 ได้ 1 ขวด'], note: promoNote, img: IMG + 'promo/freebie-water.webp', alt: 'ขวดน้ำดื่ม 1.5 ลิตร' },
    p2: { tag: 'โปร 1 ธ.ค. 2569 – 3 ม.ค. 2570', title: 'ของแถมเพิ่มตามชนิดน้ำมัน', big: 'ครบ 1,200 บาท', lead: 'เติมครบ 1,200 บาท รับของแถมเพิ่มจากน้ำดื่ม ตามกลุ่มน้ำมันที่เติม', points: ['กลุ่มดีเซล รับ M-150 1 ขวด', 'กลุ่มแก๊สโซฮอล์ รับเบอร์รี่ 1 กล่อง', 'เช่น ดีเซล 1,500 บาท รับน้ำดื่ม 1 ขวด และ M-150 1 ขวด', 'ใช้กับยอดต่ำกว่า 10,000 บาท (ครบ 10,000 บาท เลือกรับน้ำดื่มหรือ M-150 ตามจำนวนขวดแทน)', 'ยกเว้นชำระด้วย Fleet Card'], note: promoNote + ' ภาพประกอบเพื่อสื่อความหมาย', img: IMG + 'promo/freebie-drinks.webp', alt: 'ภาพประกอบเครื่องดื่มของแถม' },
    p3: { tag: 'โปร 1 ธ.ค. 2569 – 3 ม.ค. 2570', title: 'เติมครบ 10,000 บาท', big: 'เลือกน้ำดื่มหรือ M-150', lead: 'ยอดเติมครบ 10,000 บาทขึ้นไป เลือกรับน้ำดื่มหรือ M-150 ได้ตามจำนวนขวด', points: ['เติม 10,000 บาท เลือกรับได้ 10 ขวด', 'ยอดต่ำกว่า 10,000 บาท ของแถมทุก 1,000 บาท รับเป็นน้ำดื่ม'], note: promoNote, img: IMG + 'promo/freebie-water-x2.webp', alt: 'น้ำดื่มสำหรับยอดเติมครบ 10,000 บาท' },
    p4: { tag: 'โปร 1 ธ.ค. 2569 – 3 ม.ค. 2570', title: 'รับคูปองอาหารฟรี', big: '100 ลิตรขึ้นไป', lead: 'เติมตั้งแต่ 100 ลิตร รับคูปองอาหารฟรี ใช้ที่ศูนย์อาหาร', points: ['1 ใบต่อคน', 'ร้านอาหารเปิด 07.00–15.00 น.'], note: promoNote, img: IMG + 'promo/freebie-rice-coupon.webp', alt: 'รถใหญ่พร้อมคูปองอาหาร' },
    terms: { tag: 'เงื่อนไข', title: 'เงื่อนไขทั้งหมด', big: 'โปรของแถม', lead: 'อ่านเงื่อนไขก่อนรับของแถม', points: ['โปรของแถม 1 ธันวาคม 2569 – 3 มกราคม 2570', 'เติมน้ำมันทุกชนิด ทุก 1,000 บาท รับน้ำดื่ม 1.5 ลิตร 1 ขวด', 'กลุ่มดีเซล เติมครบ 1,200 บาท รับ M-150 เพิ่ม 1 ขวด · กลุ่มแก๊สโซฮอล์ รับเบอร์รี่เพิ่ม 1 กล่อง (ยอดต่ำกว่า 10,000 บาท · ยกเว้น Fleet Card)', 'เติมครบ 10,000 บาท เลือกรับน้ำดื่มหรือ M-150 ได้ตามจำนวนขวด', 'เติมตั้งแต่ 100 ลิตร รับคูปองอาหารฟรี 1 ใบต่อคน', 'น้ำดื่ม 2 ขวด เปลี่ยนเป็น M-150 ได้ 1 ขวด'], note: promoNote + ' ติดตามล่าสุดทาง LINE OA' },
    s1: { tag: 'ร้านค้า', title: 'ร้านสะดวกซื้อ Mini Big C', big: 'Mini Big C', lead: 'แวะซื้อของใช้และของกินระหว่างทางได้ในปั๊ม', points: ['อยู่ภายในปั๊ม Oasis Park'], note: askNote + ' · ภาพประกอบ', img: IMG + 'services/shop-scene.jpg', alt: 'ร้านสะดวกซื้อหน้าปั๊ม พร้อมตะกร้าสินค้า' },
    gallery: { tag: 'บรรยากาศ', title: 'บรรยากาศใน Oasis Park', lead: 'ภาพรวมปั๊ม หัวจ่าย หัวชาร์จ EV ร้านกาแฟ ศูนย์อาหาร ร้านสะดวกซื้อ ห้องน้ำ ลานจอดรถ และบัตรสมาชิก', points: [], note: 'ภาพประกอบบรรยากาศ อาจแตกต่างจากหน้างานจริง', img: IMG + 'gallery/oasis-collage.jpg', alt: 'ภาพรวมบรรยากาศ Oasis Park' },
    s2: { tag: 'คาเฟ่', title: 'ร้านกาแฟ Inthanin', big: 'อินทนิล', lead: 'เครื่องดื่มหลากหลาย พร้อมของว่างอร่อย', points: ['เมนูแนะนำ: กาแฟเข้มข้น ชาเขียวหอมละมุน ชาไทยเข้มข้น ชาใสสดชื่น', 'ของว่าง เช่น ขนมจีบ แซนด์วิช'], note: askNote + ' · ภาพประกอบ', img: IMG + 'services/cafe-scene.jpg', alt: 'ร้านกาแฟยามเย็น พร้อมกาแฟเย็นและลาเต้' },
    s3: { tag: 'อาหาร', title: 'ศูนย์อาหาร', big: 'อาหารหลากหลายเมนู', lead: 'อาหารจานเดียวรสชาติดี พร้อมให้บริการผู้เดินทางและครอบครัว', points: ['เมนูแนะนำ: ก๋วยเตี๋ยวต้มยำ ต้มเลือดหมู ข้าวกะเพราหมู/ไก่/เนื้อ ข้าวขาหมู ข้าวมันไก่', 'โปร 1 ธ.ค. 2569 – 3 ม.ค. 2570: เติมตั้งแต่ 100 ลิตร รับคูปองอาหารฟรี 1 ใบต่อคน'], note: askNote + ' · ภาพประกอบ', img: IMG + 'services/food-scene.jpg', alt: 'ศูนย์อาหารยามเย็นข้างลานเติมน้ำมัน' },
    s4: { tag: 'EV', title: 'ชาร์จรถ EV', big: 'สูงสุด 360 kW', lead: 'ชาร์จเร็วทันใจที่ Oasis Park ด้วยหัวชาร์จ SPARK EV Charging', points: ['ชาร์จพร้อมกันได้ 6 หัว', 'กำลังไฟสูงสุด 360 kW', 'ชำระเงินได้หลายช่องทาง', 'ลงทะเบียนและดูรายละเอียด EV ได้ที่ปั๊ม'], note: 'สอบถามสถานะหัวชาร์จและสิทธิประโยชน์ได้ที่ 095-441-4142 · ภาพประกอบ', img: IMG + 'services/ev-scene.jpg', alt: 'หัวชาร์จ EV ใต้หลังคาไฟเขียวไลม์ ข้างห้องน้ำ' }
  };

  var dialog, lastFocus;

  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; }

  var reduceMo = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var closeTimer;
  function closeDialog() {           // ปิดแบบ fade/scale สั้นๆ แล้วค่อยปิดจริง
    if (!dialog || !dialog.open) return;
    if (reduceMo || dialog.classList.contains('closing')) { if (reduceMo) dialog.close(); return; }
    dialog.classList.add('closing');
    closeTimer = setTimeout(function () { dialog.classList.remove('closing'); dialog.close(); }, 230);
  }

  function build() {
    dialog = document.createElement('dialog');
    dialog.className = 'op-modal';
    dialog.setAttribute('aria-labelledby', 'op-modal-title');
    dialog.addEventListener('click', function (e) { if (e.target === dialog) closeDialog(); });
    dialog.addEventListener('cancel', function (e) { e.preventDefault(); closeDialog(); });   // กด Escape
    dialog.addEventListener('close', function () { document.body.classList.remove('modal-open'); if (lastFocus && lastFocus.focus) lastFocus.focus(); });
    document.body.appendChild(dialog);
  }

  function open(id, trigger) {
    var m = typeof id === 'string' ? items[id] : id;
    if (!m) return;
    if (!dialog) build();
    if (!dialog.open) lastFocus = trigger || document.activeElement;      // เปลี่ยนเนื้อหา modal ที่เปิดอยู่: คงจุดโฟกัสเดิมไว้
    if (lastFocus && lastFocus.classList) { lastFocus.classList.remove('popped'); void lastFocus.offsetWidth; lastFocus.classList.add('popped'); }
    var pts = (m.points || []).map(function (p) { return '<li><span>' + esc(p) + '</span></li>'; }).join('');
    dialog.innerHTML = m.custom ? ('<div class="mbody"><button type="button" class="mclose" aria-label="ปิดหน้าต่าง">✕</button><h3 id="op-modal-title" class="sr-only">' + esc(m.title) + '</h3>' + (m.html || '') + '</div>') :
      '<div class="mbody">' +
      '<button type="button" class="mclose" aria-label="ปิดหน้าต่าง">✕</button>' +
      (m.img ? '<img class="mimg" src="' + esc(m.img) + '" alt="' + esc(m.alt || '') + '">' : '') +
      '<span class="tag-pill">' + esc(m.tag) + '</span>' +
      '<h3 id="op-modal-title">' + esc(m.title) + '</h3>' +
      (m.big ? '<div class="mbig">' + esc(m.big) + '</div>' : '') +
      (m.html ? '<div class="mx">' + m.html + '</div>' : '') +
      '<p class="mlead">' + esc(m.lead) + '</p>' +
      (pts ? '<ul>' + pts + '</ul>' : '') +
      '<p class="mnote">' + esc(m.note) + '</p>' +
      '<div class="macts">' +
      '<a class="btn btn-primary" href="https://line.me/R/ti/p/@087rhavv" target="_blank" rel="noopener">สอบถามทาง LINE</a>' +
      '<a class="btn btn-outline" href="tel:0954414142">โทร 095-441-4142</a>' +
      '</div></div>';
    dialog.classList.toggle('fuel', !!m.fuel);
    dialog.classList.toggle('custom', !!m.custom);
    dialog.classList.toggle('wide', !!m.wide);
    clearTimeout(closeTimer);                  // เปิดใหม่ระหว่างกำลังปิด: ยกเลิกตัวจับเวลาปิดเดิม
    dialog.classList.remove('closing');
    dialog.querySelector('.mclose').addEventListener('click', closeDialog);
    document.body.classList.add('modal-open');
    if (!dialog.open) { if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', ''); }
    if (m.onOpen) m.onOpen(dialog);
  }

  window.OP = { items: items, open: open, close: closeDialog };

  document.addEventListener('DOMContentLoaded', function () {
    // เมนูมือถือ
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('nav.primary');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var o = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', o ? 'true' : 'false');
      });
    }

    // กดการ์ดแล้วเปิดหน้าต่างรายละเอียด
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-modal]');
      if (t) { e.preventDefault(); open(t.getAttribute('data-modal'), t); }
    });

    // แสงตามเมาส์บนการ์ด
    document.addEventListener('mousemove', function (e) {
      var c = e.target.closest && e.target.closest('.glass');
      if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });


    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ripple แสงไลม์ตรงจุดที่กด
    document.addEventListener('pointerdown', function (e) {
      if (reduce) return;
      var t = e.target.closest && e.target.closest('.glass, .btn, nav.primary a');
      if (!t) return;
      var r = t.getBoundingClientRect();
      var s = document.createElement('span');
      s.className = 'rip';
      s.style.left = (e.clientX - r.left) + 'px';
      s.style.top = (e.clientY - r.top) + 'px';
      t.appendChild(s);
      setTimeout(function () { s.remove(); }, 800);
    });

    // เปลี่ยนหน้าแบบแถบเขียว-ไลม์กวาด + ตราโลโก้เด้ง
    var pt = document.querySelector('.pt');
    // กันค้าง: เมื่อแอนิเมชันเปิดหน้าจบ (หรือเกิน 2 วินาที) ให้เอาแถบออกจากหน้า
    if (pt) { var donePt = function () { if (!pt.classList.contains('leaving')) pt.style.display = 'none'; }; pt.addEventListener('animationend', function (e) { if (e.animationName === 'ptEnter') donePt(); }); setTimeout(donePt, 2000); }
    document.addEventListener('click', function (e) {
      if (reduce || !pt || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      var u = new URL(a.href, location.href);
      if (u.origin !== location.origin || u.pathname === location.pathname || !/(\.html|\/)$/.test(u.pathname)) return;
      e.preventDefault();
      pt.style.display = ''; pt.classList.add('leaving');
      setTimeout(function () { location.href = a.href; }, 460);
    });
    window.addEventListener('pageshow', function (ev) { if (ev.persisted && pt) { pt.classList.remove('leaving'); pt.style.display = 'none'; } });

    // พารัลแลกซ์ของภาพเบลอด้านหลัง
    var bgs = document.querySelectorAll('.hero-bg');
    var touch = window.matchMedia && matchMedia('(hover: none)').matches;   // มือถือ: ไม่ขยับภาพเบลอตามการเลื่อน (ทำให้จอดำแทรก v2.2.1)
    if (bgs.length && !reduce && !touch) {
      var tick = false;
      window.addEventListener('scroll', function () {
        if (tick) return; tick = true;
        requestAnimationFrame(function () {
          bgs.forEach(function (b) { b.style.setProperty('--sy', Math.min(window.scrollY, 700)); });
          tick = false;
        });
      }, { passive: true });
    }

    // ภาพคมเอียงตามเมาส์ (เฉพาะจอที่มีเมาส์)
    if (!reduce && window.matchMedia('(hover: hover)').matches) {
      document.querySelectorAll('.shot').forEach(function (s) {
        var t = s.querySelector('.tilt'); if (!t) return;
        s.addEventListener('mousemove', function (e) {
          var r = s.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
          t.style.setProperty('--ry', (x * 7).toFixed(2) + 'deg');
          t.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg');
        });
        s.addEventListener('mouseleave', function () { t.style.setProperty('--rx', '0deg'); t.style.setProperty('--ry', '0deg'); });
      });
    }

    // ซ่อนโปรที่หมดเขตแล้ว (data-until)
    document.querySelectorAll('[data-until]').forEach(function (el) {
      if (Date.now() > Date.parse(el.getAttribute('data-until'))) el.hidden = true;
    });
  });
})();

/* เปิดเว็บในแอป LINE (เช่น กดจากเมนู LINE OA) = เป็นเพื่อนกับร้านอยู่แล้วเป็นส่วนใหญ่
   → เปลี่ยนปุ่ม "แอด LINE OA" เป็น "แชทกับเรา" (ลิงก์เดิม: แอดแล้วกดเข้าแชทได้ ยังไม่แอดก็แอดได้)
   เปิดจากที่อื่น (Chrome/Safari/Facebook/Google Maps) ปุ่มยังเป็น "แอด LINE OA" เหมือนเดิม */
(function () {
  var inLine = /\bLine\//i.test(navigator.userAgent || '') || /[?&]from=line\b/i.test(location.search);
  if (!inLine) return;
  document.documentElement.classList.add('in-line');
  function swap() {
    document.querySelectorAll('a[href*="line.me"]').forEach(function (a) {
      if (a.textContent.trim() === 'แอด LINE OA') a.textContent = 'แชทกับเรา';
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', swap); else swap();
})();
