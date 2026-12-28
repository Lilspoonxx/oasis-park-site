/* หน้าสมัครสมาชิก VIP ออนไลน์ (v3 · 2 ธ.ค. 69)
   ข้อมูลส่งตรงเข้าระบบ OASIS JOIN บน Supabase (โค้ดหลังบ้านอยู่ repo ส่วนตัว oasis-park: Luna/oasis-app/supabase/functions/join)
   ENDPOINT ว่าง = โหมดพรีวิว ไม่ส่งข้อมูลจริง · register.html?test=1 = โหมดทดสอบ (GET ไม่บันทึก ไม่ส่งเลขบัตร/วันเกิดใน URL)
   ความเป็นส่วนตัว: ไม่เก็บข้อมูลใน localStorage/sessionStorage · ไม่ log ข้อมูลลง console · ล้างช่องเลขบัตร/วันเกิดหลังส่ง */
(function () {
  var ENDPOINT = 'https://xgsunslepachhdlhtovp.supabase.co/functions/v1/join';
  var DOC_VER = 'PN1.1/TC1.0';   // เวอร์ชันประกาศความเป็นส่วนตัว/ข้อกำหนด ที่ผู้สมัครยอมรับ (บันทึกพร้อมเวลาสมัคร) — แก้เอกสารเมื่อไรต้องเพิ่มเลข

  var form = document.getElementById('reg-form');
  if (!form) return;
  var $ = function (id) { return document.getElementById(id); };
  var btn = $('reg-submit'), status = $('reg-status');
  var TEST = /[?&]test=1/.test(location.search);
  var sending = false;   // กันกดส่งซ้ำระหว่างรอ

  function digits(s) { return (s || '').replace(/\D/g, ''); }
  function setErr(input, errId, msg) {
    $(errId).textContent = msg || '';
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  function isMobile(d) { return /^0[689]\d{8}$/.test(d); }
  /* เลขประจำตัวประชาชน: 13 หลัก + หลักตรวจสอบ (ผลรวมหลักที่ 1–12 คูณ 13..2 แล้ว (11 - mod 11) mod 10)
     ตรวจรูปแบบเท่านั้น ไม่ได้ยืนยันกับฐานข้อมูลภาครัฐ */
  function isThaiId(d) {
    if (!/^\d{13}$/.test(d)) return false;
    for (var i = 0, s = 0; i < 12; i++) s += +d[i] * (13 - i);
    return (11 - s % 11) % 10 === +d[12];
  }

  /* ---------- เลขประจำตัวประชาชน: ซ่อน/แสดง + จัดรูปแบบ ---------- */
  var idIn = $('f-id'), eye = $('f-id-eye');
  function fmtId(d) { return d.length === 13 ? d[0] + '-' + d.slice(1, 5) + '-' + d.slice(5, 10) + '-' + d.slice(10, 12) + '-' + d[12] : d; }
  eye.addEventListener('click', function () {
    var show = idIn.type === 'password';
    idIn.type = show ? 'text' : 'password';
    eye.textContent = show ? 'ซ่อน' : 'แสดง';
    eye.setAttribute('aria-pressed', show);
    eye.setAttribute('aria-label', show ? 'ซ่อนเลขประจำตัวประชาชน' : 'แสดงเลขประจำตัวประชาชน');
  });
  eye.setAttribute('aria-label', 'แสดงเลขประจำตัวประชาชน');
  idIn.addEventListener('blur', function () { idIn.value = fmtId(digits(idIn.value)); });

  /* ---------- เบอร์มือถือ: เว้นวรรคอัตโนมัติ 0XX XXX XXXX (ส่งเฉพาะตัวเลข) ---------- */
  function fmtPhone(d) { d = d.slice(0, 10); return d.length > 6 ? d.slice(0, 3) + ' ' + d.slice(3, 6) + ' ' + d.slice(6) : d.length > 3 ? d.slice(0, 3) + ' ' + d.slice(3) : d; }
  ['f-phone', 'f-ref'].forEach(function (id) {
    var el = $(id), prev = '';
    if (!el) return;
    el.addEventListener('input', function (e) {
      var v = el.value, pos = el.selectionStart == null ? v.length : el.selectionStart;
      var before = digits(v.slice(0, pos)).length, d = digits(v);
      // ลบช่องว่างด้วยปุ่ม Delete → ลบตัวเลขถัดไปแทน
      if (e.inputType === 'deleteContentForward' && d === digits(prev) && before < d.length) d = d.slice(0, before) + d.slice(before + 1);
      // เบอร์มือถือไทยขึ้นต้น 0 เสมอ → ขึ้นต้น 66 = รูปแบบ +66: พิมพ์/วางจนครบ 11 หลักแล้วแปลงเป็น 0XX
      if (/^66/.test(d)) {
        if (/^660[689]\d{8}$/.test(d)) { d = d.slice(2); before = d.length; }   // +66 (0)8x xxx xxxx
        else if (/^66[689]\d{8}$/.test(d)) { d = '0' + d.slice(2); before = d.length; }
        else { el.value = prev = '+' + d.slice(0, 12); return; }
      }
      // ลบช่องว่าง (Backspace) → ลบตัวเลขก่อนหน้าแทน ไม่ให้เคอร์เซอร์ค้าง
      if (e.inputType === 'deleteContentBackward' && d === digits(prev) && before > 0) { d = d.slice(0, before - 1) + d.slice(before); before--; }
      var out = fmtPhone(d); el.value = out; prev = out;
      var n = 0, c = 0;
      while (c < out.length && n < before) { if (/\d/.test(out[c])) n++; c++; }
      if (n > 0 && out[c] === ' ' && e.inputType !== 'deleteContentForward') c++;   // อยู่ท้ายกลุ่ม → วางเคอร์เซอร์หลังช่องว่าง (พิมพ์ต่อ/ลบต่อได้ตรงที่)
      if (document.activeElement === el) { try { el.setSelectionRange(c, c); } catch (err) {} }
    });
    el.addEventListener('focus', function () { prev = el.value; });
  });

  /* ---------- วัน/เดือน/ปีเกิด (พ.ศ.) ---------- */
  var MONTHS = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
  // วันที่อ้างอิง = วันนี้ตามเวลาไทย (Asia/Bangkok) ไม่ขึ้นกับเขตเวลาของเครื่อง · ตรงกับฝั่งสคริปต์
  function today() {
    try {
      var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('-');
      if (p.length === 3) return new Date(+p[0], +p[1] - 1, +p[2]);
    } catch (err) {}
    var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  }
  var dD = $('f-dob-d'), dM = $('f-dob-m'), dY = $('f-dob-y'), BE = today().getFullYear() + 543;
  function opt(sel, v, t) { var o = document.createElement('option'); o.value = v; o.textContent = t; sel.appendChild(o); }
  for (var i = 1; i <= 31; i++) opt(dD, i, i);
  MONTHS.forEach(function (m, k) { opt(dM, k + 1, m); });
  var MIN_AGE = 20;   // อายุขั้นต่ำ (ปีบริบูรณ์) ตามนโยบายบริษัท · ฝั่งสคริปต์ตรวจซ้ำ
  for (var y = BE - MIN_AGE; y >= BE - 100; y--) opt(dY, y, y);
  function dob() {   // {d,m,y พ.ศ.} ถ้าเป็นวันที่มีจริงและไม่ใช่อนาคต ไม่งั้น null
    var d = +dD.value, m = +dM.value, yy = +dY.value;
    if (!d || !m || !yy) return null;
    var dt = new Date(yy - 543, m - 1, d);
    if (dt.getDate() !== d || dt.getMonth() !== m - 1 || dt > today()) return null;
    return { d: d, m: m, y: yy, dt: dt };
  }
  function dobStr(o) { return (o.d < 10 ? '0' : '') + o.d + '/' + (o.m < 10 ? '0' : '') + o.m + '/' + o.y; }
  function age(dt) { var n = today(), a = n.getFullYear() - dt.getFullYear(); if (n.getMonth() < dt.getMonth() || (n.getMonth() === dt.getMonth() && n.getDate() < dt.getDate())) a--; return a; }
  // จำนวนวันตามเดือน/ปี (ซ่อนวันที่ไม่มีจริง เช่น 30–31 ก.พ.)
  function syncDays() {
    var m = +dM.value, yy = +dY.value, max = m ? new Date(yy ? yy - 543 : 2000, m, 0).getDate() : 31;
    for (var k = 1; k < dD.options.length; k++) dD.options[k].disabled = +dD.options[k].value > max;
    if (+dD.value > max) dD.value = '';
  }
  var sum = $('h-dob'), sumDefault = sum.textContent;
  function syncDob() {
    syncDays();
    var o = dob();
    sum.textContent = o ? o.d + ' ' + MONTHS[o.m - 1] + ' พ.ศ. ' + o.y + ' · อายุ ' + age(o.dt) + ' ปี' : sumDefault;
    sum.classList.toggle('ok', !!o);
    [dD, dM, dY].forEach(function (s) { s.classList.toggle('has', !!s.value); });
  }
  [dD, dM, dY].forEach(function (s) { s.addEventListener('change', syncDob); });

  /* ---------- ตรวจข้อมูล ---------- */
  function validate() {
    var ok = true, first = null;
    function check(input, errId, msg) {
      if (!setErr(input, errId, msg)) { ok = false; first = first || input; }
    }
    var fn = $('f-fname'), ln = $('f-lname'), phone = $('f-phone'), addr = $('f-addr'), ref = $('f-ref'), consent = $('f-consent');
    var p = digits(phone.value), r = digits(ref.value), id = digits(idIn.value);
    check(fn, 'e-fname', fn.value.trim().length < 2 ? 'กรุณากรอกชื่อ' : '');
    check(ln, 'e-lname', ln.value.trim().length < 2 ? 'กรุณากรอกนามสกุล' : '');
    var dobSel = !dD.value ? dD : !dM.value ? dM : !dY.value ? dY : dD;
    check(dobSel, 'e-dob', !dD.value || !dM.value || !dY.value ? 'กรุณาระบุวัน เดือน และปีเกิด' : !dob() ? 'วันเดือนปีเกิดไม่ถูกต้อง' :
                           age(dob().dt) < MIN_AGE ? 'ผู้สมัครต้องมีอายุ ' + MIN_AGE + ' ปีบริบูรณ์ขึ้นไป' : '');
    check(idIn, 'e-id', !id ? 'กรุณากรอกเลขประจำตัวประชาชน 13 หลัก' : !isThaiId(id) ? 'เลขประจำตัวประชาชนไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง' : '');
    check(phone, 'e-phone', !isMobile(p) ? 'กรุณากรอกหมายเลขโทรศัพท์มือถือ 10 หลัก' : '');
    check(addr, 'e-addr', addr.value.trim().length < 10 ? 'กรุณากรอกที่อยู่ตามบัตรประจำตัวประชาชนให้ครบถ้วน' : '');
    check(ref, 'e-ref', ref.value.trim() && !isMobile(r) ? 'หมายเลขโทรศัพท์ผู้แนะนำไม่ถูกต้อง (หากไม่มี กรุณาเว้นว่าง)' :
                        r && r === p ? 'หมายเลขผู้แนะนำต้องไม่ใช่หมายเลขของผู้สมัคร' : '');
    check(consent, 'e-consent', !consent.checked ? 'กรุณาอ่านและยอมรับเงื่อนไขก่อนยืนยันการสมัคร' : '');
    if (first) first.focus();
    return ok;
  }
  // ลบข้อความแจ้งเตือนทันทีที่แก้
  var MAP = { 'f-fname': 'e-fname', 'f-lname': 'e-lname', 'f-phone': 'e-phone', 'f-addr': 'e-addr', 'f-ref': 'e-ref', 'f-consent': 'e-consent', 'f-id': 'e-id', 'f-dob-d': 'e-dob', 'f-dob-m': 'e-dob', 'f-dob-y': 'e-dob' };
  function clearErr(e) { if (MAP[e.target.id]) setErr(e.target, MAP[e.target.id], ''); }
  form.addEventListener('input', clearErr);
  form.addEventListener('change', clearErr);

  function fullName() { return ($('f-fname').value.trim() + ' ' + $('f-lname').value.trim()).replace(/\s+/g, ' '); }
  function wipeSensitive() { idIn.value = ''; idIn.type = 'password'; eye.textContent = 'แสดง'; eye.setAttribute('aria-pressed', 'false'); eye.setAttribute('aria-label', 'แสดงเลขประจำตัวประชาชน'); dD.value = dM.value = dY.value = ''; syncDob(); }

  function done(phone) {
    form.reset();      // ล้างทุกช่องหลังส่ง (เหลือแค่เบอร์บนกล่องสำเร็จ ให้ผู้สมัครใช้แจ้งเจ้าหน้าที่)
    wipeSensitive();
    $('rd-phone').textContent = phone.slice(-4);   // แสดงแค่ 4 ตัวท้าย (ข้อมูลเต็มล้างออกจากหน้าจอแล้ว)
    form.hidden = true;
    var box = $('reg-done');
    box.hidden = false;
    box.focus();
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    box.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
  }

  // โหมดทดสอบ: GET ให้สคริปต์ตรวจเฉยๆ (ไม่บันทึก ไม่ส่งอีเมล) · ส่งเฉพาะผลตรวจ (1/0) ไม่มีชื่อ เบอร์ ที่อยู่ เลขบัตร หรือวันเกิดใน URL
  function runTest(phone) {
    var q = new URLSearchParams();
    q.append('test', '1');
    q.append('nameok', $('f-fname').value.trim() && $('f-lname').value.trim() ? '1' : '0');
    q.append('phoneok', isMobile(phone) ? '1' : '0');
    q.append('addrok', $('f-addr').value.trim().length >= 10 ? '1' : '0');
    q.append('idok', isThaiId(digits(idIn.value)) ? '1' : '0');
    q.append('dobok', dob() ? '1' : '0');
    q.append('ageok', dob() && age(dob().dt) >= MIN_AGE ? '1' : '0');
    q.append('accept', $('f-consent').checked ? '1' : '0');
    q.append('docver', DOC_VER);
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
        if (!j || !j.test) finish('bad', 'ระบบรับสมัครตอบไม่ตรงรูปแบบ (ไม่มีข้อมูลถูกบันทึก)');
        else if (j.ok) { wipeSensitive(); finish('', '✓ ทดสอบผ่าน (ล้างเลขบัตร/วันเกิดแล้ว): ระบบรับข้อมูลทำงานปกติ (ระบบ v' + j.version + ') · ไม่มีข้อมูลถูกบันทึก'); }
        else finish('bad', '✗ ระบบไม่รับข้อมูลชุดนี้: ' + (j.reason || 'ไม่ทราบสาเหตุ'));
      })
      .catch(function () { finish('bad', '✗ เชื่อมต่อระบบรับสมัครไม่ได้'); });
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
    body.append('name', fullName());
    body.append('phone', phone);
    body.append('address', $('f-addr').value.trim());
    body.append('referrer', digits($('f-ref').value));
    body.append('idcard', digits(idIn.value));
    body.append('dob', dobStr(dob()));      // วว/ดด/ปปปป (พ.ศ.)
    body.append('accept', '1');
    body.append('docver', DOC_VER);

    sending = true;
    btn.disabled = true;
    btn.textContent = 'กำลังส่งข้อมูล...';
    status.textContent = 'กำลังส่งข้อมูล กรุณารอสักครู่';
    // อ่านคำตอบจากระบบจริง ({ok:true}) ก่อนขึ้นว่าสำเร็จ (ส่งซ้ำได้ปลอดภัย: ระบบกันเบอร์/เลขบัตรที่มีคำขอค้างอยู่)
    var ctl = window.AbortController ? new AbortController() : null, tm = setTimeout(function () { if (ctl) ctl.abort(); }, 30000);   // เซิร์ฟเวอร์ไม่ตอบใน 30 วิ = ให้กดส่งใหม่ได้ ไม่ค้าง
    fetch(ENDPOINT, { method: 'POST', body: body, signal: ctl ? ctl.signal : undefined })
      .then(function (res) { return res.json(); })
      .then(function (r) {
        clearTimeout(tm);
        if (!r || r.ok !== true) throw new Error('not ok');
        status.textContent = '';
        done(phone);
      })
      .catch(function () {
        clearTimeout(tm);
        sending = false;
        btn.disabled = false;
        btn.textContent = 'ยืนยันการสมัครสมาชิก';
        status.className = 'f-status bad';
        status.textContent = 'ส่งข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้ง หรือติดต่อ 095-441-4142';
      });
  });
  btn.disabled = false;   // ปุ่มส่งใช้ได้เมื่อสคริปต์พร้อมเท่านั้น (สคริปต์โหลดไม่ได้ = ส่งไม่ได้ ข้อมูลไม่หลุดไปกับฟอร์ม HTML)
})();
