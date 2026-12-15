/* รูปหัวหน้าโปรโมชั่น + หน้าต่างรายละเอียด (ลูน่า d05 · 16 ธ.ค. 2569)
   สปูนสั่ง: กดแล้วเข้าใจง่ายว่าได้อะไร ทันสมัย ข้อมูลแต่ละหน้าต่างไม่ซ้ำกัน
   - ของแถม = ลองเลื่อนยอดเติม เห็นของที่ได้ทันที · เสื้อ = รับยังไง 3 ขั้น + สถานะ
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
    custom: true, title: 'ของแถมตามยอดเติม',
    html: head(0, 'โปร 1–31 ธ.ค. 2569', 'เติมเท่าไหร่ ได้อะไร?', 'ลองเลื่อนยอดเติม ดูของแถมที่ได้') +
      '<div class="hxc">' +
      '<div class="hxc-fuel" role="radiogroup" aria-label="ชนิดน้ำมัน"><button type="button" role="radio" aria-checked="true" data-f="d">ดีเซล</button><button type="button" role="radio" aria-checked="false" data-f="g">แก๊สโซฮอล์</button></div>' +
      '<label class="hxc-amt"><span>ยอดเติม</span><output>1,200</output><span>บาท</span></label>' +
      '<input class="hxc-range" type="range" min="500" max="15000" step="100" value="1200" aria-label="ยอดเติม (บาท)">' +
      '<div class="hxc-quick">' + [1000, 1200, 3000, 10000].map(function (v) { return '<button type="button" data-v="' + v + '">' + n(v) + '</button>'; }).join('') + '</div>' +
      '<div class="hxc-out" aria-live="polite"></div>' +
      '<p class="hxc-tip">ตัวอย่างบิลเดียว น้ำมันชนิดเดียว · จ่าย Fleet Card ไม่ได้ของครบ 1,200 บาท</p>' +
      '</div>' +
      '<div class="hxm-plus"><img src="' + IMG + 'promo/freebie-rice-coupon.webp" alt="" loading="lazy"><div><b>เติม 100 ลิตรขึ้นไป</b><span>รับคูปองอาหารฟรี 1 ใบต่อคน · ศูนย์อาหารเปิด 07.00–15.00 น.</span></div></div>' +
      '<div class="hx-acts"><a class="btn btn-primary" href="quest.html">คำนวณยอดจริง FUEL QUEST</a><button type="button" class="btn btn-outline" data-hx-go="terms">เงื่อนไขทั้งหมด</button></div>' +
      foot('โปรโมชั่นอาจเปลี่ยนแปลงได้โดยไม่ต้องแจ้งล่วงหน้า'),
    onOpen: function (d) {
      var fuel = 'd', range = d.querySelector('.hxc-range'), out = d.querySelector('.hxc-out'), amt = d.querySelector('.hxc-amt output');
      function item(img, label, qty, unit) {
        return '<div class="hxc-item"><img src="' + IMG + 'promo/' + img + '" alt=""><b>' + qty + '</b><span>' + unit + '</span><small>' + label + '</small></div>';
      }
      function render() {
        var a = +range.value, k = Math.floor(a / 1000), h = '';
        amt.textContent = n(a);
        range.style.setProperty('--p', ((a - 500) / 145) + '%');
        if (a >= 10000) {
          h = item('freebie-water-x2.webp', 'น้ำดื่ม หรือ M-150 แบ่งได้ตามใจ', k, 'ขวด');
        } else {
          if (k > 0) h += item('freebie-water.webp', 'น้ำดื่ม 1.5 ลิตร', k, 'ขวด');
          if (a >= 1200) h += item('freebie-drinks.webp', fuel === 'd' ? 'M-150' : 'เบอร์รี่', 1, fuel === 'd' ? 'ขวด' : 'กล่อง');
        }
        out.innerHTML = h ? '<span class="hxc-get">ได้รับ</span><div class="hxc-items">' + h + '</div>' +
            (a < 10000 && k >= 2 ? '<p class="hxc-swap">น้ำดื่ม 2 ขวด แลกเป็น M-150 ได้ 1 ขวด</p>' : '') +
            (a < 10000 ? '<p class="hxc-next">เติมถึง 10,000 บาท เลือกรับน้ำหรือ M-150 ได้ทุก 1,000 บาท</p>' : '')
          : '<p class="hxc-next">เติมครบ 1,000 บาท เริ่มรับน้ำดื่ม 1 ขวด</p>';
      }
      range.addEventListener('input', render);
      d.querySelectorAll('.hxc-quick button').forEach(function (b) { b.addEventListener('click', function () { range.value = b.getAttribute('data-v'); render(); }); });
      d.querySelectorAll('.hxc-fuel button').forEach(function (b) {
        b.addEventListener('click', function () {
          fuel = b.getAttribute('data-f');
          d.querySelectorAll('.hxc-fuel button').forEach(function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
          render();
        });
      });
      render();
    }
  };

  /* ---------- 2) เสื้อ: สถานะ + รับยังไง ---------- */
  OP.items.hxShirt = {
    custom: true, title: 'เสื้อ OASIS PARK',
    html: head(1, 'เฉพาะสมาชิก VIP', 'เสื้อ OASIS PARK', 'คอลเลกชันแรก แขนยาว สีดำ ลายไลม์นีออน') +
      '<div class="hxm-status"><b>หมดชั่วคราว</b><span>ล็อตใหม่เข้าภายในเดือนธันวาคม 2569 · ร้านจะแจ้งวันแจกทาง LINE OA</span></div>' +
      '<div class="hxm-pics"><img src="' + IMG + 'shirt/shirt-front.jpg" alt="เสื้อด้านหน้า" loading="lazy"><img src="' + IMG + 'shirt/shirt-back.jpg" alt="เสื้อด้านหลัง" loading="lazy"></div>' +
      '<h4 class="hxm-h">รับเสื้อยังไง (ช่วงที่มีเสื้อแจก)</h4>' +
      steps(['เป็น<b>สมาชิก VIP</b> (สมัครฟรี)', 'เติม<b>ไฮดีเซล S หรือดีเซล B20 ตั้งแต่ 6,000 บาท</b>', 'เลือกรับ<b>เสื้อ 1 ตัว</b> แทนของแถมของ 6,000 บาทแรก ยอดที่เหลือรับของแถมตามปกติ']) +
      '<div class="hx-acts"><a class="btn btn-primary" href="register.html">สมัคร VIP ไว้ก่อน</a><a class="btn btn-outline" href="#jersey" data-hx-jump>ดูเสื้อทุกมุม</a></div>' +
      foot('วันแจกล็อตใหม่ขึ้นกับการจัดส่งสินค้า ร้านจะยืนยันอีกครั้ง')
  };

  /* ---------- 3) สมาชิก VIP: สมัครฟรี ได้อะไร ---------- */
  OP.items.hxVip = {
    custom: true, title: 'สมาชิก VIP OASIS PARK',
    html: head(2, 'สมาชิก VIP', 'สมาชิก VIP OASIS PARK', 'สมัครฟรี ไม่ต้องพกบัตร สิทธิ์อยู่ใน LINE OA') +
      '<h4 class="hxm-h">เป็นสมาชิกแล้วได้อะไร</h4>' +
      '<div class="hxm-tiles">' +
      '<button type="button" data-hx-go="hxPoints"><b>1 ลิตร = 1 แต้ม</b><span>สะสมแลกของรางวัล</span><i aria-hidden="true">›</i></button>' +
      '<div><b>ชวนเพื่อน +100</b><span>ได้แต้มทั้งคู่ คนละ 100 แต้ม</span></div>' +
      '<button type="button" data-hx-go="hxShirt"><b>สิทธิ์รับเสื้อ</b><span>เสื้อ OASIS PARK เฉพาะ VIP</span><i aria-hidden="true">›</i></button>' +
      '</div>' +
      '<h4 class="hxm-h">สมัครได้ 2 ทาง</h4>' +
      '<div class="hxm-ways"><div><b>ที่ปั๊ม</b><span>แจ้งพนักงานตอนมาเติมน้ำมัน</span></div><div><b>ออนไลน์</b><span>กรอกฟอร์มสั้นๆ ในมือถือ</span></div></div>' +
      '<div class="hx-acts"><a class="btn btn-primary" href="register.html">สมัคร VIP ออนไลน์</a><a class="btn btn-outline" href="vip.html">ดูสิทธิ์ทั้งหมด</a></div>' +
      foot('ไม่มีค่าสมัคร ไม่มีค่าธรรมเนียมรายปี')
  };

  /* ---------- 4) แต้มสะสม: เติมกี่ลิตร ได้กี่แต้ม + ใช้แต้มยังไง ---------- */
  OP.items.hxPoints = {
    custom: true, title: 'แต้มสะสม VIP',
    html: head(3, 'สมาชิก VIP', 'สะสมแต้มทุกลิตร', 'เติม 1 ลิตร ได้ 1 แต้ม ไม่มีวันหมดอายุ') +
      '<div class="hxc hxp"><label class="hxc-amt"><span>เติม</span><output>40</output><span>ลิตร</span></label>' +
      '<input class="hxc-range" type="range" min="10" max="200" step="5" value="40" aria-label="จำนวนลิตรที่เติม">' +
      '<p class="hxp-out" aria-live="polite">ได้ <b>40</b> แต้ม</p></div>' +
      '<h4 class="hxm-h">ใช้แต้มยังไง</h4>' +
      steps(['เติมน้ำมันที่ Oasis Park ทุกลิตรเป็นแต้ม', 'เช็กแต้มที่เมนู <b>«ข้อมูลบัตร»</b> ใน LINE OA', 'แลกรางวัลที่เมนู <b>«ของรางวัล»</b> ใน LINE OA']) +
      '<div class="hx-acts"><a class="btn btn-primary" href="' + LINE + '" target="_blank" rel="noopener">เปิด LINE OA ดูรางวัล</a><a class="btn btn-outline" href="register.html">ยังไม่เป็นสมาชิก? สมัครฟรี</a></div>' +
      foot('รายการรางวัลและแต้มที่ใช้ ยึดตามข้อมูลใน LINE OA'),
    onOpen: function (d) {
      var r = d.querySelector('.hxc-range'), o = d.querySelector('.hxc-amt output'), p = d.querySelector('.hxp-out b');
      function render() { o.textContent = r.value; p.textContent = r.value; r.style.setProperty('--p', ((r.value - 10) / 1.9) + '%'); }
      r.addEventListener('input', render); render();
    }
  };

  // จิ้มนิ้วครั้งแรก = ขยายช่องนั้นก่อน (เหมือนเอาเมาส์ชี้) · จิ้มซ้ำช่องเดิม = เปิดรายละเอียด
  var strip = document.querySelector('.hx-strip'), lastType = '';
  if (strip) {
    strip.addEventListener('pointerdown', function (e) { lastType = e.pointerType; });
    strip.addEventListener('click', function (e) {
      var col = e.target.closest('.hx-col');
      if (!col || lastType !== 'touch' || col.classList.contains('on')) return;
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
    if (go) { OP.open(go.getAttribute('data-hx-go')); return; }   // เปลี่ยนเนื้อหาในหน้าต่างเดิม
    var jump = e.target.closest('[data-hx-jump]');
    if (jump) {
      e.preventDefault();
      OP.close();
      var j = document.getElementById('jersey');
      if (!j) return;
      setTimeout(function () {
        j.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        j.classList.remove('hx-flash'); void j.offsetWidth; j.classList.add('hx-flash');
      }, reduce ? 0 : 260);
    }
  });
})();
