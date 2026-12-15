/* รูปหัวหน้าโปรโมชั่นกดเล่นได้ (ลูน่า d02 · 16 ธ.ค. 2569)
   จุดบนรูปตรงกับของในรูป และหน้าต่างที่เปิดใช้รูปที่ตรงกับเรื่องนั้นๆ (สปูนสั่ง 16 ธ.ค.)
   ใช้ modal กลาง window.OP (main.js) · ข้อความทั้งหมดมาจากโปรที่ยืนยันแล้ว (Luna/knowledge-base/fuel-quest-app.md) */
(function () {
  if (!window.OP) return;
  var IMG = 'assets/img/web/';
  var note = 'โปรโมชั่นอาจเปลี่ยนแปลงได้โดยไม่ต้องแจ้งล่วงหน้า';

  function li(t) { return '<li><span>' + t + '</span></li>'; }
  // ขั้นของแถม: รูปของแถมจริงของขั้นนั้น + ยอด + คำอธิบาย → แตะเปิดรายละเอียดเดิม p1–p4 (มีรูปเดียวกัน)
  function step(id, img, big, text) {
    return '<li><button type="button" data-hx-go="' + id + '"><img src="' + IMG + 'promo/' + img + '" alt="" loading="lazy">' +
      '<span><b>' + big + '</b>' + text + '</span><i aria-hidden="true">›</i></button></li>';
  }

  // กล่องของขวัญ → บันไดของแถม
  OP.items.hxGift = {
    tag: 'โปร 1–31 ธ.ค. 2569', title: 'ของแถมตามยอดเติม', big: 'ยิ่งเติมมาก ยิ่งได้มาก', lead: '',
    html: '<p class="mlead">แตะแต่ละขั้นเพื่อดูรายละเอียดและเงื่อนไข</p><ul class="hx-ladder">' +
      step('p1', 'freebie-water.webp', '1,000 บาท', 'ทุก 1,000 บาท รับน้ำดื่ม 1.5 ลิตร 1 ขวด') +
      step('p2', 'freebie-drinks.webp', '1,200 บาท', 'ดีเซลรับ M-150 · แก๊สโซฮอล์รับเบอร์รี่ เพิ่ม 1') +
      step('p3', 'freebie-water-x2.webp', '10,000 บาท', 'เลือกรับน้ำดื่มหรือ M-150 ตามจำนวนขวด') +
      step('p4', 'freebie-rice-coupon.webp', '100 ลิตร', 'รับคูปองอาหารฟรี 1 ใบต่อคน') +
      '</ul><div class="hx-acts"><a class="btn btn-primary" href="quest.html">FUEL QUEST ลองคำนวณของแถม</a></div>',
    note: note
  };

  // รูปเสื้อที่ลอยอยู่ในภาพ → เสื้อ
  OP.items.hxShirt = {
    tag: 'เฉพาะสมาชิก VIP', title: 'เสื้อ OASIS PARK', big: 'คอลเลกชันแรก', lead: '',
    img: IMG + 'shirt/shirt-front.jpg', alt: 'เสื้อ OASIS PARK ด้านหน้า สีดำ ลายไลม์นีออน',
    html: '<span class="hx-soldout">ตอนนี้หมดชั่วคราว · ล็อตใหม่เข้าภายในเดือนธันวาคม 2569</span>' +
      '<p class="mlead">ช่วงที่มีเสื้อแจก สมาชิก VIP เติมไฮดีเซล S หรือดีเซล B20 ตั้งแต่ 6,000 บาท เลือกรับเสื้อ 1 ตัวแทนของแถมปกติได้</p>' +
      '<ul>' + li('ร้านจะแจ้งวันเริ่มแจกล็อตใหม่ทาง LINE OA และหน้าเว็บนี้') + li('ระหว่างนี้ เติมน้ำมันยังรับของแถมตามยอดได้ถึง 31 ธ.ค. 2569') + '</ul>' +
      '<div class="hx-acts"><a class="btn btn-primary" href="#jersey" data-hx-jump>ดูเสื้อทุกมุม + เงื่อนไข</a><a class="btn btn-outline" href="register.html">สมัคร VIP ไว้ก่อน</a></div>',
    note: 'วันแจกล็อตใหม่ขึ้นกับการจัดส่งสินค้า ร้านจะยืนยันอีกครั้ง'
  };

  // บัตร VIP → สมาชิก VIP
  OP.items.hxVip = {
    tag: 'สมาชิก VIP', title: 'สมาชิก VIP OASIS PARK', big: 'สิทธิ์สำหรับสมาชิก', lead: '',
    img: IMG + 'vip/vip-hero.webp', alt: 'บัตรสมาชิก VIP OASIS PARK',
    html: '<ul>' + li('เติม 1 ลิตร ได้ 1 แต้ม แต้มไม่มีวันหมดอายุ') + li('ชวนเพื่อนสมัคร ได้แต้มทั้งคู่ คนละ 100 แต้ม') +
      li('มีสิทธิ์รับเสื้อ OASIS PARK (ตอนนี้หมดชั่วคราว ล็อตใหม่ภายใน ธ.ค. 2569)') + '</ul>' +
      '<div class="hx-acts"><a class="btn btn-primary" href="register.html">สมัคร VIP</a><a class="btn btn-outline" href="vip.html">ดูสิทธิ์ VIP ทั้งหมด</a></div>',
    note: note
  };

  // เหรียญ POINTS → แต้มสะสม
  OP.items.hxPoints = {
    tag: 'สมาชิก VIP', title: 'สะสมแต้มทุกลิตร', big: 'เติม 1 ลิตร ได้ 1 แต้ม', lead: '',
    img: IMG + 'vip/vip-points.webp', alt: 'เติมน้ำมันแล้วได้แต้มสะสม',
    html: '<ul>' + li('แต้มไม่มีวันหมดอายุ') + li('ชวนเพื่อนสมัคร ได้แต้มทั้งคู่ คนละ 100 แต้ม') + '</ul>' +
      '<div class="hx-acts"><a class="btn btn-primary" href="vip.html">ดูสิทธิ์ VIP ทั้งหมด</a><a class="btn btn-outline" href="register.html">สมัคร VIP</a></div>',
    note: note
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
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setTimeout(function () {
        j.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        j.classList.remove('hx-flash'); void j.offsetWidth; j.classList.add('hx-flash');
      }, reduce ? 0 : 260);
    }
  });
})();
