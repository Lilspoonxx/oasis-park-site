/* รูปหัวหน้าโปรโมชั่น + หน้าต่างรายละเอียด (ลูน่า d05 · 16 ธ.ค. 2569)
   สปูนสั่ง: กดแล้วเข้าใจง่ายว่าได้อะไร ทันสมัย ข้อมูลแต่ละหน้าต่างไม่ซ้ำกัน
   - ของแถม = ลองเลื่อนยอดเติม เห็นของที่ได้ทันที · เสื้อ = สถานะ
   - สมาชิก VIP = สมัครฟรี ได้อะไร สมัคร 2 ทาง · แต้มสะสม = เติมกี่ลิตรได้กี่แต้ม + ใช้แต้มยังไง
   ใช้ modal กลาง OP (custom) · ข้อเท็จจริงจาก Luna/knowledge-base/fuel-quest-app.md + vip.html */
(function () {
  if (!window.OP) return;
  var IMG = 'assets/img/web/';
  var LINE = 'https://line.me/R/ti/p/@087rhavv';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function n(x) { return x.toLocaleString('en-US'); }
  // หัวหน้าต่าง: ภาพของชิ้นที่กดมา (ช่องเดียวกับบนหน้า) + ป้าย + หัวข้อ + ประโยคเดียวที่บอกว่าได้อะไร
  function head(col, tag, title, big) {
    return '<div class="hxm-head"><span class="hxm-vis" style="--c:' + col + '" aria-hidden="true"></span>' +
      '<div><span class="tag-pill">' + tag + '</span><p class="hxm-title" aria-hidden="true">' + title + '</p><p class="hxm-big">' + big + '</p></div></div>';
  }
  function steps(list) {
    return '<ol class="hxm-steps">' + list.map(function (s, i) { return '<li><b>' + (i + 1) + '</b><span>' + s + '</span></li>'; }).join('') + '</ol>';
  }
  function foot(note) {
    return '<p class="hxm-note">' + note + ' · <a href="' + LINE + '" target="_blank" rel="noopener">สอบถามทาง LINE ›</a></p>';
  }

  /* ---------- 1) ของแถม: เลื่อนยอดเติม → เห็นของที่ได้ ---------- */
  OP.items.hxGift = {
    custom: true, title: 'เติมเท่าไหร่ ได้อะไร?',
    html: head(0, 'โปรโมชั่น 1 ธ.ค. 2569 – 3 ม.ค. 2570', 'เติมเท่าไหร่ ได้อะไร?', 'ทุก 1,000 บาท รับน้ำดื่ม 1.5 ลิตร 1 ขวด ครบ 1,200 บาทมีของแถมเพิ่ม (ยกเว้นจ่าย Fleet Card)') +
      '<div class="hxc">' +
      '<div class="hxc-tg"><div class="hxc-fuel" role="group" aria-label="ชนิดน้ำมัน"><button type="button" aria-pressed="true" data-f="d">ดีเซล</button><button type="button" aria-pressed="false" data-f="g">แก๊สโซฮอล์</button></div>' +
      '<div class="hxc-fuel hxc-pay" role="group" aria-label="วิธีจ่าย"><button type="button" aria-pressed="true" data-p="n">จ่ายทั่วไป</button><button type="button" aria-pressed="false" data-p="f">Fleet Card</button></div></div>' +
      '<label class="hxc-amt"><span>ลองยอดเติม</span><output>1,200</output><span>บาท</span></label>' +
      '<input class="hxc-range" type="range" min="500" max="15000" step="100" value="1200" aria-label="ยอดเติม (บาท)">' +
      '<div class="hxc-quick">' + [1000, 1200, 3000, 10000].map(function (v) { return '<button type="button" data-v="' + v + '">' + n(v) + '</button>'; }).join('') + '</div>' +
      '<div class="hxc-out" aria-live="polite"></div>' +
      '<p class="hxc-tip">ตัวอย่างบิลเดียว น้ำมันชนิดเดียว</p>' +
      '</div>' +
      '<div class="hxm-plus"><img src="' + IMG + 'promo/freebie-rice-coupon.webp" alt="" loading="lazy"><div><b>เติม 100 ลิตรขึ้นไป</b><span>รับคูปองอาหารคนละ 1 ใบ ใช้ที่ศูนย์อาหาร 07.00–15.00 น.</span></div></div>' +
      '<div class="hx-acts"><a class="btn btn-primary" href="quest.html">คำนวณของแถมหลายบิลใน FUEL QUEST</a><button type="button" class="btn btn-outline" data-hx-go="terms">อ่านเงื่อนไขโปรโมชั่น</button></div>' +
      foot('สงสัยเรื่องของแถม'),
    onOpen: function (d) {
      var fuel = 'd', pay = 'n', range = d.querySelector('.hxc-range'), out = d.querySelector('.hxc-out'), amt = d.querySelector('.hxc-amt output');
      function item(img, label, qty, unit) {
        return '<div class="hxc-item"><img src="' + IMG + 'promo/' + img + '" alt=""><b>' + qty + '</b><span>' + unit + '</span><small>' + label + '</small></div>';
      }
      function render() {
        var a = +range.value, k = Math.floor(a / 1000), h = '';
        amt.textContent = n(a);
        range.style.setProperty('--p', ((a - 500) / 145) + '%');
        if (a >= 10000) {
          h = item('freebie-water-x2.webp', 'เลือกน้ำดื่มหรือ M-150 คละกันได้ ไม่มีของแถม 1,200 บาทแยก', k, 'ขวด');
        } else {
          if (k > 0) h += item('freebie-water.webp', 'น้ำดื่ม 1.5 ลิตร', k, 'ขวด');
          if (a >= 1200 && pay !== 'f') h += item('freebie-drinks.webp', fuel === 'd' ? 'M-150' : 'เบอร์รี่', 1, fuel === 'd' ? 'ขวด' : 'กล่อง');
        }
        out.innerHTML = h ? '<span class="hxc-get">ของแถมตามยอดนี้</span><div class="hxc-items">' + h + '</div>' +
            (a >= 1200 && a < 10000 && pay === 'f' ? '<p class="hxc-next">จ่าย Fleet Card ไม่ได้ ' + (fuel === 'd' ? 'M-150' : 'เบอร์รี่') + ' ที่ยอด 1,200 บาท</p>' : '') +
            (a < 10000 && k >= 2 ? '<p class="hxc-swap">น้ำดื่ม 2 ขวด แลกเป็น M-150 ได้ 1 ขวด</p>' : '') +
            (a < 10000 ? '<p class="hxc-next">ตั้งแต่ 10,000 บาท ทุก 1,000 บาทเลือกน้ำดื่มหรือ M-150 ได้</p>' : '')
          : '<p class="hxc-next">ยอดนี้ยังไม่ถึงเกณฑ์ของแถม เติมครบ 1,000 บาท รับน้ำดื่ม 1.5 ลิตร 1 ขวด</p>';
      }
      range.addEventListener('input', render);
      d.querySelectorAll('.hxc-quick button').forEach(function (b) { b.addEventListener('click', function () { range.value = b.getAttribute('data-v'); render(); }); });
      d.querySelectorAll('.hxc-fuel button').forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.hasAttribute('data-f')) fuel = b.getAttribute('data-f'); else pay = b.getAttribute('data-p');
          b.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
          render();
        });
      });
      render();
    }
  };

  /* ---------- 2) เสื้อ: สถานะ + รับยังไง ---------- */
  OP.items.hxShirt = {
    custom: true, title: 'เสื้อ OASIS PARK',
    html: head(1, 'ประกาศจากร้าน', 'เสื้อ OASIS PARK', 'รุ่นแรกแจกครบแล้ว รุ่นใหม่พบกันต้นปี 2570') +
      '<div class="hxm-status"><b>หมดแล้ว</b><span>งดแจกเสื้อจนกว่ารุ่นใหม่จะมา</span></div>' +
      '<h4 class="hxm-h">NEXT COLLECTION 2027</h4>' +
      '<p>แบบเสื้อ วันแจก และเงื่อนไข จะประกาศอย่างเป็นทางการทาง LINE OA</p>' +
      '<h4 class="hxm-h">ภาพเสื้อรุ่นแรก (แจกครบแล้ว)</h4>' +
      '<div class="hxm-pics"><img src="' + IMG + 'shirt/shirt-front.jpg" alt="เสื้อลายแรก ด้านหน้า" style="filter:grayscale(.85) brightness(.75)" loading="lazy"><img src="' + IMG + 'shirt/shirt-back.jpg" alt="เสื้อลายแรก ด้านหลัง" style="filter:grayscale(.85) brightness(.75)" loading="lazy"></div>' +
      '<div class="hx-acts"><a class="btn btn-primary" href="#next-collection" data-hx-jump>ดูประกาศรุ่นใหม่</a><button type="button" class="btn btn-outline" data-hx-go="hxGift">ดูของแถมที่ยังมี</button></div>' +
      foot('สอบถามเรื่องเสื้อ')
  };

  /* ---------- 3) สมาชิก VIP: สมัครฟรี ได้อะไร ---------- */
  OP.items.hxVip = {
    custom: true, title: 'สมาชิก VIP OASIS PARK',
    html: head(2, 'สมาชิก VIP', 'สมาชิก VIP OASIS PARK', 'สมัครฟรี ไม่มีค่าธรรมเนียมรายปี ใช้สิทธิ์ใน LINE OA ไม่ต้องพกบัตร') +
      '<h4 class="hxm-h">เป็นสมาชิกแล้วได้อะไร</h4>' +
      '<div class="hxm-tiles">' +
      '<button type="button" data-hx-go="hxPoints"><b>1 ลิตร ได้ 1 แต้ม</b><span>สะสมแลกของรางวัล</span><i aria-hidden="true">›</i></button>' +
      '<div><b>ชวนเพื่อนรับแต้ม</b><span>คุณกับเพื่อนได้คนละ 100 แต้ม</span></div>' +
      '<button type="button" data-hx-go="hxShirt"><b>เสื้อ OASIS PARK</b><span>รุ่นแรกหมดแล้ว รุ่นใหม่ต้นปี 2570</span><i aria-hidden="true">›</i></button>' +
      '</div>' +
      '<h4 class="hxm-h">สมัครได้ 2 ทาง</h4>' +
      '<div class="hxm-ways"><div><b>ที่ปั๊ม</b><span>บอกพนักงานว่าต้องการสมัคร VIP ตอนมาเติมน้ำมัน</span></div><div><b>ออนไลน์</b><span>กดสมัคร VIP ออนไลน์ด้านล่างเพื่อเปิดใบสมัคร</span></div></div>' +
      '<div class="hx-acts"><a class="btn btn-primary" href="register.html">สมัคร VIP ออนไลน์</a><a class="btn btn-outline" href="vip.html">ดูสิทธิ์ทั้งหมด</a></div>' +
      foot('สอบถามเรื่องสมัครสมาชิก')
  };

  /* ---------- 4) แต้มสะสม: เติมกี่ลิตร ได้กี่แต้ม + ใช้แต้มยังไง ---------- */
  OP.items.hxPoints = {
    custom: true, title: 'เติมกี่ลิตร ได้กี่แต้ม?',
    html: head(3, 'สมาชิก VIP', 'เติมกี่ลิตร ได้กี่แต้ม?', 'เติม 1 ลิตร ได้ 1 แต้ม เก็บไว้แลกของรางวัลได้ แต้มไม่มีวันหมดอายุ') +
      (window.DoublePoints && DoublePoints.state() !== 'ended' ? '<a class="dp-ban" data-dp-live href="double-points.html"><span class="n">2 เท่า</span><span class="t"><b>1 ลิตร รับ 2 แต้ม</b><span><span class="nb">30 ธ.ค. 2569</span> <span class="nb">ถึง 3 ม.ค. 2570</span></span></span></a>' : '') +
      '<div class="hxr"></div>' +   /* ของรางวัลแลกแต้ม: promo-rewards.js เติมเนื้อหา */
      '<h4 class="hxm-h">เช็กแต้มและแลกของรางวัลใน LINE</h4>' +
      steps(['เปิด LINE OA ของ Oasis Park', 'ดูแต้มของคุณที่เมนู <b>«ข้อมูลบัตร»</b>', 'เข้าเมนู <b>«ของรางวัล»</b> แล้วเลือกของที่อยากแลก']) +
      '<div class="hx-acts"><a class="btn btn-primary" href="' + LINE + '" target="_blank" rel="noopener">เปิด LINE ของ Oasis Park</a><a class="btn btn-outline" href="register.html">ยังไม่เป็นสมาชิก? สมัครฟรี</a></div>' +
      foot('สอบถามเรื่องแต้ม')
  };

  // จิ้มนิ้วครั้งแรก = ขยายช่องนั้นก่อน (เหมือนเอาเมาส์ชี้) · จิ้มซ้ำช่องเดิม = เปิดรายละเอียด
  var strip = document.querySelector('.hx-strip'), lastType = '', lastT = 0;
  if (strip) {
    strip.addEventListener('pointerdown', function (e) { lastType = e.pointerType; lastT = Date.now(); });
    strip.addEventListener('click', function (e) {
      var col = e.target.closest('.hx-col');
      // v2.10.1 (เวก้าตรวจ): ดูชนิดของคลิกนี้เอง · คีย์บอร์ด/โปรแกรมอ่านจอ (pointerType ว่าง) เปิดทันที ไม่ต้องกด 2 ครั้ง
      var touch = e.pointerType !== undefined ? e.pointerType === 'touch' : (e.detail !== 0 && lastType === 'touch' && Date.now() - lastT < 800);   // detail 0 = คีย์บอร์ด (เบราว์เซอร์เก่าไม่มี pointerType)
      if (!col || !touch || col.classList.contains('on')) return;
      e.preventDefault(); e.stopPropagation();          // กันตัวเปิดหน้าต่างกลางใน main.js
      strip.querySelectorAll('.hx-col.on').forEach(function (c) { c.classList.remove('on'); });
      col.classList.add('on'); strip.classList.add('has-on');
    }, true);
    document.addEventListener('pointerdown', function (e) {    // จิ้มนอกภาพ = หุบกลับ
      if (!e.target.closest('.hx-strip')) { strip.querySelectorAll('.hx-col.on').forEach(function (c) { c.classList.remove('on'); }); strip.classList.remove('has-on'); }
    });
  }

  document.addEventListener('click', function (e) {
    var go = e.target.closest('[data-hx-go]');
    if (go) {                                                     // เปลี่ยนเนื้อหาในหน้าต่างเดิม
      OP.open(go.getAttribute('data-hx-go'));
      var dl = document.querySelector('dialog.op-modal'), cl = dl && dl.querySelector('.mclose');
      if (cl) cl.focus({ preventScroll: true });                    // ปุ่มเดิมถูกแทนที่ → ย้ายโฟกัสไว้ในหน้าต่าง
      if (dl) dl.scrollTop = 0;
      return;
    }
    var jump = e.target.closest('[data-hx-jump]');
    if (jump) {
      e.preventDefault();
      OP.close();
      var j = document.getElementById('next-collection') || document.getElementById('jersey');
      if (!j) return;
      setTimeout(function () {
        j.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        var fl = j.closest('.jersey') || j;                            // แสงวาบทั้งส่วนเสื้อ
        fl.classList.remove('hx-flash'); void fl.offsetWidth; fl.classList.add('hx-flash');
        var t = document.getElementById('jr-title') || j;          // โฟกัสตามไปที่ส่วนเสื้อ
        t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true });
      }, reduce ? 0 : 260);
    }
  });
})();
