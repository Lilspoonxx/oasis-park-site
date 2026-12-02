/* หน้าสมัครสมาชิก VIP ออนไลน์
   ข้อมูลส่งตรงเข้า Google Sheet บัญชีร้าน ผ่าน Apps Script เว็บแอป (โค้ดฝั่งชีต: briefs/vip-register/apps-script.gs)
   ENDPOINT ว่าง = โหมดพรีวิว ไม่ส่งข้อมูลจริง */
(function () {
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbyeX9i2vdTb6L-UiBSGpZHD6NGnn21pyOJgQzY_D5RMtQbCBSWcuXc8QS95ycqwXDeuCA/exec';       // เช่น https://script.google.com/macros/s/XXXX/exec

  var form = document.getElementById('reg-form');
  if (!form) return;
  var $ = function (id) { return document.getElementById(id); };
  var btn = $('reg-submit'), status = $('reg-status');
  var sending = false;   // กันกดส่งซ้ำระหว่างรอ

  // โหมดทดสอบ (register.html?test=1) สำหรับทีมตรวจฟอร์ม
  // ใช้ GET ซึ่งสคริปต์ฝั่งชีตไม่เคยบันทึกข้อมูล → ไม่ว่าสคริปต์เวอร์ชันไหน ข้อมูลทดสอบไม่มีทางเข้าชีตจริง
  var TEST = /(?:\?|&)test=1(?:&|$)/.test(location.search);
  if (TEST) {
    var tb = document.createElement('p');
    tb.className = 'f-status';
    tb.setAttribute('role', 'note');
    tb.textContent = '🧪 โหมดทดสอบ: ตรวจว่าระบบรับข้อมูลทำงานไหม ข้อมูลจะไม่ถูกบันทึกลงชีต';
    form.insertBefore(tb, form.firstChild);
  }

  // PDPA (เบราว์เซอร์เก่าที่ไม่มี showModal → เปิด/ปิดด้วย attribute open แทน)
  var pdpa = $('pdpa');
  $('pdpa-open').addEventListener('click', function () { if (pdpa.showModal) pdpa.showModal(); else pdpa.setAttribute('open', ''); });
  pdpa.querySelector('form').addEventListener('submit', function (e) {
    if (!pdpa.close) { e.preventDefault(); pdpa.removeAttribute('open'); $('pdpa-open').focus(); }
  });
  pdpa.addEventListener('click', function (e) { if (e.target === pdpa && pdpa.close) pdpa.close(); });

  function digits(s) { return (s || '').replace(/\D/g, ''); }
  function setErr(input, errId, msg) {
    $(errId).textContent = msg || '';
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  function isMobile(d) { return /^0[689]\d{8}$/.test(d); }
  /* เลขบัตรประชาชนไทย: 13 หลัก + หลักสุดท้ายตรงสูตร (ผลรวมหลักที่ 1–12 x 13..2 แล้ว (11 - mod 11) mod 10) */
  function isThaiId(d) {
    if (!/^\d{13}$/.test(d)) return false;
    for (var i = 0, s = 0; i < 12; i++) s += +d[i] * (13 - i);
    return (11 - s % 11) % 10 === +d[12];
  }
  // เลขบัตรบังคับ (สปูน 2 ธ.ค.: ระบบ VIP ของปั๊มต้องใช้) · ยินยอมแยกเฉพาะเลขบัตร
  var idIn = $('f-id');
  /* วันเกิด: เลือกวัน/เดือน/ปี พ.ศ. (ลูกค้าไทยคุ้นกับ พ.ศ.) */
  var MONTHS = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
  var dD = $('f-dob-d'), dM = $('f-dob-m'), dY = $('f-dob-y'), BE = new Date().getFullYear() + 543;
  function opt(sel, v, t) { var o = document.createElement('option'); o.value = v; o.textContent = t; sel.appendChild(o); }
  for (var i = 1; i <= 31; i++) opt(dD, i, i);
  MONTHS.forEach(function (m, k) { opt(dM, k + 1, m); });
  for (var y = BE; y >= BE - 100; y--) opt(dY, y, y);
  function dob() {   // คืน {d,m,y(พ.ศ.)} ถ้าเป็นวันที่จริงและไม่ใช่อนาคต ไม่งั้น null
    var d = +dD.value, m = +dM.value, yy = +dY.value;
    if (!d || !m || !yy) return null;
    var dt = new Date(yy - 543, m - 1, d);
    if (dt.getDate() !== d || dt.getMonth() !== m - 1 || dt > new Date()) return null;
    return { d: d, m: m, y: yy };
  }
  function dobStr(o) { return (o.d < 10 ? '0' : '') + o.d + '/' + (o.m < 10 ? '0' : '') + o.m + '/' + o.y; }
  idIn.addEventListener('blur', function () {   // จัดรูปแบบ 1-2345-67890-12-3 อ่านง่าย ตรวจง่าย
    var d = digits(idIn.value);
    if (d.length === 13) idIn.value = d[0] + '-' + d.slice(1, 5) + '-' + d.slice(5, 10) + '-' + d.slice(10, 12) + '-' + d[12];
  });

  function validate() {
    var ok = true, first = null;
    function check(input, errId, msg) {
      if (!setErr(input, errId, msg)) { ok = false; first = first || input; }
    }
    var name = $('f-name'), phone = $('f-phone'), addr = $('f-addr'), ref = $('f-ref'), consent = $('f-consent'), idc = $('f-idconsent');
    var p = digits(phone.value), r = digits(ref.value), id = digits(idIn.value);

    check(name, 'e-name', name.value.trim().length < 3 ? 'กรุณากรอกชื่อและนามสกุล' : '');
    check(phone, 'e-phone', !isMobile(p) ? 'กรุณากรอกเบอร์มือถือ 10 หลัก เช่น 0812345678' : '');
    check(addr, 'e-addr', addr.value.trim().length < 10 ? 'กรุณากรอกที่อยู่ให้ครบ' : '');
    check(ref, 'e-ref', ref.value.trim() && !isMobile(r) ? 'เบอร์ผู้ชวนไม่ถูกต้อง (ถ้าไม่มีให้เว้นว่าง)' :
                        r && r === p ? 'เบอร์ผู้ชวนต้องไม่ใช่เบอร์ของคุณเอง' : '');
    var dobSel = !dD.value ? dD : !dM.value ? dM : !dY.value ? dY : dD;
    check(dobSel, 'e-dob', !dD.value || !dM.value || !dY.value ? 'กรุณาเลือกวัน เดือน และปีเกิด' : !dob() ? 'วันเกิดไม่ถูกต้อง กรุณาตรวจอีกครั้ง' : '');
    check(idIn, 'e-id', !id ? 'กรุณากรอกเลขบัตรประชาชน 13 หลัก' : !isThaiId(id) ? 'เลขบัตรประชาชนไม่ถูกต้อง กรุณาตรวจอีกครั้ง' : '');
    check(consent, 'e-consent', !consent.checked ? 'กรุณาติ๊กยินยอมก่อนส่งข้อมูล' : '');
    check(idc, 'e-idconsent', !idc.checked ? 'กรุณาติ๊กยินยอมเรื่องเลขบัตรประชาชน' : '');
    if (first) first.focus();
    return ok;
  }

  // ลบ error ทันทีที่แก้
  form.addEventListener('input', function (e) {
    var map = { 'f-name': 'e-name', 'f-phone': 'e-phone', 'f-addr': 'e-addr', 'f-ref': 'e-ref', 'f-consent': 'e-consent', 'f-id': 'e-id', 'f-idconsent': 'e-idconsent', 'f-dob-d': 'e-dob', 'f-dob-m': 'e-dob', 'f-dob-y': 'e-dob' };
    if (map[e.target.id]) setErr(e.target, map[e.target.id], '');
  });

  function done(phone) {
    idIn.value = ''; dD.value = dM.value = dY.value = '';   // ไม่ค้างเลขบัตร/วันเกิดในหน้าเว็บหลังส่ง
    $('rd-phone').textContent = phone.replace(/^(\d{3})(\d{3})(\d{4})$/, '$1-$2-$3');
    form.hidden = true;
    var box = $('reg-done');
    box.hidden = false;
    box.focus();
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    box.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
  }

  // ทดสอบ: ส่งแบบ GET ให้สคริปต์ตรวจข้อมูลเฉยๆ แล้วอ่านผลกลับมา (ไม่บันทึก ไม่ส่งอีเมล)
  function runTest(phone) {
    var q = new URLSearchParams();
    q.append('test', '1');
    q.append('name', $('f-name').value.trim());
    q.append('phone', phone);
    q.append('address', $('f-addr').value.trim());
    q.append('referrer', digits($('f-ref').value));
    q.append('idok', isThaiId(digits(idIn.value)) && $('f-idconsent').checked ? '1' : '0');   // ทดสอบ: ไม่ส่งเลขบัตร/วันเกิดใน URL ส่งแค่ผลตรวจ
    q.append('dobok', dob() ? '1' : '0');
    sending = true;
    btn.disabled = true;
    status.className = 'f-status';
    status.textContent = 'กำลังทดสอบการเชื่อมต่อ...';
    function finish(cls, msg) {
      sending = false;
      btn.disabled = false;
      status.className = 'f-status' + (cls ? ' ' + cls : '');
      status.textContent = msg;
    }
    fetch(ENDPOINT + '?' + q.toString())
      .then(function (r) { return r.text(); })
      .then(function (t) {
        var j = null;
        try { j = JSON.parse(t); } catch (err) { j = null; }
        if (!j || !j.test) {
          finish('bad', 'สคริปต์ฝั่งชีตยังเป็นเวอร์ชันเก่า ยังไม่รองรับโหมดทดสอบ (เชื่อมต่อได้ และไม่มีข้อมูลถูกบันทึก)');
        } else if (j.ok) {
          finish('', '✓ ทดสอบผ่าน: ระบบรับข้อมูลทำงานปกติ (สคริปต์ v' + j.version + ') · ไม่มีข้อมูลถูกบันทึก');
        } else {
          finish('bad', '✗ สคริปต์ไม่รับข้อมูลชุดนี้: ' + (j.reason || 'ไม่ทราบสาเหตุ'));
        }
      })
      .catch(function () { finish('bad', '✗ เชื่อมต่อสคริปต์ฝั่งชีตไม่ได้'); });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (sending) return;
    status.className = 'f-status';
    status.textContent = '';
    if (!validate()) return;

    var phone = digits($('f-phone').value);
    if (form.website.value) { done(phone); return; }   // บอท: ทำเหมือนสำเร็จแต่ไม่ส่ง

    if (!ENDPOINT) {
      status.textContent = 'โหมดพรีวิว: ยังไม่ได้เชื่อมที่เก็บข้อมูล ข้อมูลนี้ไม่ได้ถูกส่ง';
      done(phone);
      return;
    }

    if (TEST) { runTest(phone); return; }

    var body = new URLSearchParams();
    body.append('name', $('f-name').value.trim());
    body.append('phone', phone);
    body.append('address', $('f-addr').value.trim());
    body.append('referrer', digits($('f-ref').value));
    body.append('idcard', digits(idIn.value));
    body.append('idconsent', $('f-idconsent').checked ? '1' : '0');
    body.append('dob', dobStr(dob()));   // วว/ดด/ปปปป (พ.ศ.)

    sending = true;
    btn.disabled = true;
    btn.textContent = 'กำลังส่ง...';
    status.textContent = 'กำลังส่งข้อมูล กรุณารอสักครู่';
    // อ่านคำตอบจากชีตจริง ({ok:true}) ก่อนขึ้นว่าสำเร็จ — ถ้าชีต/สคริปต์มีปัญหา ลูกค้าจะเห็นให้ลองใหม่แทนการขึ้นสำเร็จหลอก
    // (ส่งซ้ำได้ปลอดภัย: ฝั่ง Apps Script กันเบอร์เดิมบันทึกซ้ำใน 10 นาที)
    fetch(ENDPOINT, { method: 'POST', body: body })
      .then(function (res) { return res.json(); })
      .then(function (r) {
        if (!r || r.ok !== true) throw new Error('not ok');
        status.textContent = '';
        done(phone);
      })
      .catch(function () {
        sending = false;
        btn.disabled = false;
        btn.textContent = 'ยืนยันการสมัคร';
        status.className = 'f-status bad';
        status.textContent = 'ส่งไม่สำเร็จ กรุณาลองอีกครั้ง หรือโทร 095-441-4142';
      });
  });
})();
