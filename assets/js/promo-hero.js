/* รูปหัวหน้าโปรโมชั่นกดเล่นได้ (ลูน่า d01 · 16 ธ.ค. 2569)
   ใช้ modal กลาง window.OP (main.js) · ข้อความทั้งหมดมาจากโปรที่ยืนยันแล้ว (ดู Luna/knowledge-base/fuel-quest-app.md) */
(function () {
  if (!window.OP) return;
  var IMG = 'assets/img/web/';
  var note = 'โปรโมชั่นอาจเปลี่ยนแปลงได้โดยไม่ต้องแจ้งล่วงหน้า';

  function row(id, big, text) {
    return '<li><button type="button" data-hx-go="' + id + '"><b>' + big + '</b><span>' + text + '</span><i aria-hidden="true">›</i></button></li>';
  }

  OP.items.hxGift = {
    tag: 'โปร 1–31 ธ.ค. 2569', title: 'ของแถมตามยอดเติม', big: 'ยิ่งเติมมาก ยิ่งได้มาก',
    lead: '',
    html: '<p class="mlead">แตะแต่ละขั้นเพื่อดูรายละเอียดและเงื่อนไข</p><ul class="hx-ladder">' +
      row('p1', '1,000 บาท', 'ทุก 1,000 บาท รับน้ำดื่ม 1.5 ลิตร 1 ขวด') +
      row('p2', '1,200 บาท', 'ดีเซลรับ M-150 · แก๊สโซฮอล์รับเบอร์รี่ เพิ่ม 1') +
      row('p3', '10,000 บาท', 'เลือกรับน้ำดื่มหรือ M-150 ตามจำนวนขวด') +
      row('p4', '100 ลิตร', 'รับคูปองอาหารฟรี 1 ใบต่อคน') +
      '</ul><div class="hx-acts"><a class="btn btn-primary" href="quest.html">FUEL QUEST ลองคำนวณของแถม</a></div>',
    note: note
  };

  OP.items.hxShirt = {
    tag: 'เฉพาะสมาชิก VIP', title: 'เสื้อ OASIS PARK', big: 'คอลเลกชันแรก',
    img: IMG + 'shirt/shirt-front.jpg', alt: 'เสื้อ OASIS PARK ด้านหน้า สีดำ ลายไลม์นีออน',
    lead: '',
    html: '<span class="hx-soldout">ตอนนี้หมดชั่วคราว · ล็อตใหม่เข้าภายในเดือนธันวาคม 2569</span>' +
      '<p class="mlead">ช่วงที่มีเสื้อแจก สมาชิก VIP เติมไฮดีเซล S หรือดีเซล B20 ตั้งแต่ 6,000 บาท เลือกรับเสื้อ 1 ตัวแทนของแถมปกติได้</p>' +
      '<ul><li><span>ร้านจะแจ้งวันเริ่มแจกล็อตใหม่ทาง LINE OA และหน้าเว็บนี้</span></li><li><span>ระหว่างนี้ เติมน้ำมันยังรับของแถมตามยอดได้ถึง 31 ธ.ค. 2569</span></li></ul>' +
      '<div class="hx-acts"><a class="btn btn-primary" href="#jersey" data-hx-jump>ดูเสื้อทุกมุม + เงื่อนไข</a><a class="btn btn-outline" href="register.html">สมัคร VIP ไว้ก่อน</a></div>',
    note: 'วันแจกล็อตใหม่ขึ้นกับการจัดส่งสินค้า ร้านจะยืนยันอีกครั้ง'
  };

  OP.items.hxVip = {
    tag: 'สมาชิก VIP', title: 'สะสมแต้มทุกลิตร', big: 'เติม 1 ลิตร ได้ 1 แต้ม',
    lead: '',
    html: '<p class="mlead">สมัครสมาชิก VIP OASIS PARK แล้วเติมน้ำมันสะสมแต้มได้ทุกครั้ง</p>' +
      '<ul><li><span>แต้มไม่มีวันหมดอายุ</span></li><li><span>ชวนเพื่อนสมัคร ได้แต้มทั้งคู่ คนละ 100 แต้ม</span></li><li><span>สมาชิก VIP มีสิทธิ์รับเสื้อ OASIS PARK (ตอนนี้หมดชั่วคราว ล็อตใหม่ภายใน ธ.ค. 2569)</span></li></ul>' +
      '<div class="hx-acts"><a class="btn btn-primary" href="vip.html">ดูสิทธิ์ VIP ทั้งหมด</a><a class="btn btn-outline" href="register.html">สมัคร VIP</a></div>',
    note: note
  };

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
