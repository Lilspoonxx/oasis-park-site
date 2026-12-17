/* ของรางวัลแลกแต้ม VIP ในหน้าต่าง "แต้มสะสม" (ลูน่า d09 · 16 ธ.ค. 2569)
   สปูนสั่ง: เอาของรางวัลแลกแต้มมาใส่ · รูปเวก้าวาด (ทาง ก.)
   ลูกค้าแตะของที่อยากได้ → บอกว่าต้องเติมอีกประมาณกี่ลิตร (1 ลิตร ได้ 1 แต้ม) · ใส่แต้มที่มีอยู่ได้
   ข้อมูล: ภาพแคปเมนู «ของรางวัล» LINE OA ที่สปูนส่ง 16 ธ.ค. (Luna/inbox/ของรางวัล-แลกแต้ม-VIP/rewards.json)
   ของเปลี่ยน → แก้ REWARDS ที่เดียว · คำพูด (TXT) เป็นของเวก้า
   18 ธ.ค.: ใช้ได้ 2 ที่ — ป๊อปอัป hxPoints หน้าโปรฯ + กล่อง <div class="hxr" data-rewards> หน้า vip.html (หัวข้อใช้ของ section แทน) */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IMG = 'assets/img/web/rewards/';
  var IMG_READY = true;                  // รูปเวก้า vega-rewards d02 (ImageGen) ตัดด้วย tools/crop_reward_sheets.py
  // [ชื่อ, แต้ม] เรียงตามเมนู LINE OA (มาก→น้อย) · ไฟล์รูป r01..r25 ตามลำดับนี้
  var REWARDS = [
    ['ทองคำ 1 บาท', 300000], ['ทองคำ 2 สลึง', 150000], ['จักรยานไฟฟ้า', 85000], ['สมาร์ทวอทช์', 75000], ['ทองคำ 1 สลึง', 75000],
    ['เครื่องซักผ้า 15 กก.', 60000], ['ตู้เย็น 2 ประตู 6.4 คิว', 51000], ['โทรศัพท์ Galaxy A16', 46000], ['ทองคำ 0.5 สลึง', 45000], ['สมาร์ททีวี 40 นิ้ว', 35000],
    ['เครื่องดูดฝุ่น', 33500], ['ไมโครเวฟ 23 ลิตร', 27500], ['เครื่องฟอกอากาศ', 23500], ['หม้อทอดไร้น้ำมัน 5.5 ลิตร', 21500], ['ลำโพงบลูทูธ JBL', 14000],
    ['กล้องหน้ารถ', 11000], ['หูฟังบลูทูธ', 9000], ['ที่นอนปิกนิก 3 ฟุต', 7000], ['แก้วน้ำเก็บความเย็น', 6500], ['พัดลมตั้งโต๊ะ 8 นิ้ว', 5500],
    ['หม้อสุกี้', 5000], ['หม้อหุงข้าว 1.8 ลิตร', 4500], ['ร่มพกพา', 1500], ['คาร์โปร', 1300], ['น้ำหอมปรับอากาศ', 1200]
  ].map(function (r, i) { return { name: r[0], pts: r[1], img: 'r' + (i < 9 ? '0' : '') + (i + 1) + '.webp' }; })
   .reverse();                            // แสดงจากแต้มน้อย → มาก (ของที่ถึงง่ายมาก่อน)

  var TXT = {                             // ← คำพูดเวก้า (vega-rewards d01)
    head: 'เล็งของรางวัลชิ้นไหนดี?',
    sub: 'ปัดดูของรางวัล แล้วแตะชิ้นที่อยากแลก',
    tabs: ['ทั้งหมด', 'ไม่ถึง 10,000', '10,000–50,000', 'มากกว่า 50,000'],
    have: 'ตอนนี้มีแต้ม',
    need: 'เติมอีกประมาณ',
    same: 'เทียบกับการเติมประมาณ',   // ยังไม่ได้ใส่แต้มที่มี (คำเวก้า)
    unit: 'ลิตร',
    ready: 'แต้มถึงสำหรับชิ้นนี้แล้ว',
    friend: 'ชวนเพื่อนได้คนละ 100 แต้ม',
    note: 'รายการและแต้มที่ใช้แลกให้ยึดตามเมนู «ของรางวัล» ใน LINE OA'
  };
  var RANGES = [[0, Infinity], [0, 9999], [10000, 50000], [50001, Infinity]];

  function n(x) { return Math.round(x).toLocaleString('en-US'); }
  function pic(r) {
    return IMG_READY ? '<img src="' + IMG + r.img + '" alt="" loading="lazy" decoding="async">' : '<i class="hxr-ph" aria-hidden="true"></i>';
  }

  function mount(box, noHead) {
    var sel = 0, have = 0, filt = 0;
    box.innerHTML =
      (noHead ? '' : '<h4 class="hxm-h">' + TXT.head + '</h4>') + '<p class="hxr-sub">' + TXT.sub + '</p>' +
      '<div class="hxr-tabs" role="group" aria-label="ช่วงแต้ม">' + TXT.tabs.map(function (t, i) { return '<button type="button" data-f="' + i + '" aria-pressed="' + (i === 0) + '">' + t + '</button>'; }).join('') + '</div>' +
      '<div class="hxr-row" role="group" aria-label="ของรางวัล">' + REWARDS.map(function (r, i) {
        return '<button type="button" class="hxr-card" data-i="' + i + '" aria-pressed="false">' + pic(r) +
          '<span class="hxr-name">' + r.name + '</span><span class="hxr-pts">' + n(r.pts) + ' แต้ม</span></button>';
      }).join('') + '</div>' +
      '<div class="hxr-pick">' +
        '<div class="hxr-top"><div class="hxr-vis"></div><div><b class="hxr-pname"></b><span class="hxr-ppts"></span></div></div>' +
        '<label class="hxr-have"><span>' + TXT.have + '</span><input type="number" inputmode="numeric" min="0" step="1" placeholder="0" aria-label="' + TXT.have + '"><span>แต้ม</span></label>' +
        '<div class="hxr-bar" aria-hidden="true"><i></i></div>' +
        '<p class="hxr-res"></p>' +
        '<p class="hxr-friend">' + TXT.friend + '</p>' +
      '</div>' +
      '<p class="hxr-note">' + TXT.note + '</p><p class="sr-only" aria-live="polite"></p>';

    var row = box.querySelector('.hxr-row'), cards = [].slice.call(row.children);
    var vis = box.querySelector('.hxr-vis'), pname = box.querySelector('.hxr-pname'), ppts = box.querySelector('.hxr-ppts');
    var bar = box.querySelector('.hxr-bar i'), res = box.querySelector('.hxr-res'), inp = box.querySelector('.hxr-have input');
    var shown = 0, raf = 0, live = box.querySelector('.sr-only[aria-live]');

    function count(to) {                  // ตัวเลขลิตรวิ่งไปค่าใหม่
      cancelAnimationFrame(raf);
      var from = shown, t0 = performance.now(), dur = reduce ? 0 : 450;
      (function tick(t) {
        var k = dur ? Math.min(1, (t - t0) / dur) : 1, e = 1 - Math.pow(1 - k, 3);
        shown = from + (to - from) * e;
        var b = res.querySelector('b'); if (b) b.textContent = n(shown);
        if (k < 1) raf = requestAnimationFrame(tick);
      })(t0);
    }
    function render(pop) {
      var r = REWARDS[sel], left = Math.max(0, r.pts - have), pct = Math.min(100, have / r.pts * 100);
      cards.forEach(function (c, i) { c.setAttribute('aria-pressed', i === sel ? 'true' : 'false'); c.classList.toggle('ok', have >= REWARDS[i].pts); });
      vis.innerHTML = pic(r); pname.textContent = r.name; ppts.textContent = 'ใช้ ' + n(r.pts) + ' แต้ม';
      bar.style.width = pct + '%';
      live.textContent = r.name + ' ใช้ ' + n(r.pts) + ' แต้ม · ' + (left === 0 ? TXT.ready : (have > 0 ? TXT.need : TXT.same) + ' ' + n(left) + ' ' + TXT.unit);   // ประกาศค่าสุดท้ายครั้งเดียว
      if (left === 0) { res.className = 'hxr-res done'; res.textContent = TXT.ready; cancelAnimationFrame(raf); shown = 0; }
      else {
        var lead = have > 0 ? TXT.need : TXT.same;
        if (!res.querySelector('b') || res.getAttribute('data-l') !== lead) { res.className = 'hxr-res'; res.setAttribute('data-l', lead); res.innerHTML = lead + ' <b>' + n(shown) + '</b> ' + TXT.unit; }
        count(left);
      }
      if (pop && !reduce) { var p = box.querySelector('.hxr-pick'); p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop'); }
    }
    row.addEventListener('click', function (e) {
      var c = e.target.closest('.hxr-card'); if (!c) return;
      sel = +c.getAttribute('data-i'); render(true);
      c.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest', inline: 'center' });
    });
    box.querySelector('.hxr-tabs').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      filt = +b.getAttribute('data-f');
      box.querySelectorAll('.hxr-tabs button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var first = -1;
      cards.forEach(function (c, i) { var on = REWARDS[i].pts >= RANGES[filt][0] && REWARDS[i].pts <= RANGES[filt][1]; c.hidden = !on; if (on && first < 0) first = i; });
      row.scrollLeft = 0;
      if (cards[sel].hidden && first >= 0) { sel = first; render(true); }
    });
    inp.addEventListener('input', function () { have = Math.max(0, Math.min(10000000, Math.floor(+inp.value || 0))); render(false); });
    render(false);
  }

  if (window.OP && OP.items && OP.items.hxPoints) {
    OP.items.hxPoints.onOpen = function (d) { var box = d.querySelector('.hxr'); if (box) mount(box, false); };
  }
  /* ---- แบบแบ่งกลุ่ม (Tier) หน้า vip.html · d2 18 ธ.ค. ----
     สปูน: "ภาพเล็กใหญ่ไม่เท่ากัน ขัดๆ · ช่องใส่แต้มให้สวย · balance · ประหยัดที่บนมือถือ"
     → การ์ดขนาดเดียวกันทุกกลุ่ม · กลุ่มละ 6 ชิ้น (LV.4 = ชิ้นเด่น 1 + 6) · ดูทีละกลุ่มด้วยแท็บ
     กลุ่ม = ช่วงแต้มของ "ของรางวัล" ไม่ใช่ระดับสมาชิก (สมาชิก VIP มีระดับเดียว) */
  var TIERS = [
    { lv: 1, code: 'STARTER', th: 'แลกได้ไว',          min: 0 },
    { lv: 2, code: 'PRO',     th: 'ของใช้คุ้มๆ',        min: 6000 },
    { lv: 3, code: 'ELITE',   th: 'ชิ้นใหญ่ขึ้น',        min: 22000 },
    { lv: 4, code: 'LEGEND',  th: 'ของรางวัลที่ใช้แต้มสูง', min: 50000 }
  ];
  function mountTiers(box) {
    var have = 0, sel = -1, tab = 0, shown = 0, raf = 0, sayT = 0;
    TIERS.forEach(function (t, k) {
      var nx = TIERS[k + 1];
      t.items = []; REWARDS.forEach(function (r, i) { if (r.pts >= t.min && (!nx || r.pts < nx.min)) t.items.push(i); });
      t.from = REWARDS[t.items[0]].pts; t.to = REWARDS[t.items[t.items.length - 1]].pts;
    });
    var END = REWARDS[REWARDS.length - 1].pts;
    function stars(k) { return '<span class="hxt-stars" aria-hidden="true">' + new Array(k + 1).join('★') + '</span>'; }
    function card(i, big) {
      var r = REWARDS[i];
      return '<button type="button" class="hxr-card' + (big ? ' hxt-big' : '') + '" data-i="' + i + '" aria-pressed="false">' + pic(r) +
        '<span class="hxt-cap"><span class="hxr-name">' + r.name + '</span><span class="hxr-pts">' + n(r.pts) + ' แต้ม</span>' +
        (big ? '<span class="hxt-crown">ใช้แต้มสูงสุด</span>' : '') + '</span></button>';
    }
    box.innerHTML =
      '<div class="hxt-meter">' +
        '<label class="hxt-field"><span class="hxt-coin" aria-hidden="true">P</span>' +
          '<span class="hxt-lab">แต้มของฉัน</span>' +
          '<input type="number" inputmode="numeric" min="0" step="1" placeholder="0" aria-label="' + TXT.have + ' (แต้ม)">' +
          '<span class="hxt-unit">แต้ม</span></label>' +
        '<p class="hxt-now"></p>' +
        '<p class="hxt-tlab" aria-hidden="true">กลุ่มของรางวัลตามแต้มที่ใช้แลก</p>' +
        '<div class="hxt-track" aria-hidden="true"><i></i></div>' +
        '<div class="hxt-tabs" role="group" aria-label="กลุ่มของรางวัลตามแต้ม">' + TIERS.map(function (t, k) {
          return '<button type="button" class="lv' + t.lv + '" data-t="' + k + '" aria-pressed="' + (k === 0) + '">' +
            '<b>LV.' + t.lv + '</b><span class="hxt-rg" aria-hidden="true">' + n(t.from) + '</span><span class="hxt-cnt"></span></button>';
        }).join('') + '</div>' +
      '</div>' +
      '<div class="hxt-panel">' +
        '<div class="hxt-h"></div>' +
        '<div class="hxt-grid"></div>' +
        '<div class="hxr-pick" hidden>' +
          '<div class="hxr-top"><div class="hxr-vis"></div><div><b class="hxr-pname"></b><span class="hxr-ppts"></span></div></div>' +
          '<div class="hxr-bar" aria-hidden="true"><i></i></div><p class="hxr-res"></p>' +
        '</div>' +
      '</div>' +
      '<p class="hxr-note">' + TXT.friend + ' · ' + TXT.note + '</p><p class="sr-only" aria-live="polite"></p>';

    var inp = box.querySelector('.hxt-field input'), now = box.querySelector('.hxt-now'), fill = box.querySelector('.hxt-track i');
    var tabs = [].slice.call(box.querySelectorAll('.hxt-tabs button')), head = box.querySelector('.hxt-h'), grid = box.querySelector('.hxt-grid');
    var panel = box.querySelector('.hxt-panel'), pick = box.querySelector('.hxr-pick'), vis = pick.querySelector('.hxr-vis');
    var pname = pick.querySelector('.hxr-pname'), ppts = pick.querySelector('.hxr-ppts'), bar = pick.querySelector('.hxr-bar i'), res = pick.querySelector('.hxr-res');
    var live = box.querySelector('.sr-only[aria-live]');

    function showTab(k) {
      tab = k; var t = TIERS[k], list = t.items.slice();
      tabs.forEach(function (b, j) { b.setAttribute('aria-pressed', j === k ? 'true' : 'false'); });
      panel.className = 'hxt-panel lv' + t.lv;
      head.innerHTML = '<span class="hxt-badge">LV.' + t.lv + '</span><b>' + t.code + '</b>' + stars(t.lv) +
        '<small>' + t.th + ' · ' + n(t.from) + '–' + n(t.to) + ' แต้ม</small>';
      var big = -1;
      if (t.lv === 4) big = list.pop();                  // ชิ้นแพงสุดเป็นการ์ดเด่นเต็มแถว · ที่เหลือ 6 ชิ้น
      grid.innerHTML = (big >= 0 ? card(big, true) : '') + list.map(function (i) { return card(i, false); }).join('');
      pick.hidden = t.items.indexOf(sel) < 0;
      paint();
      clearTimeout(sayT); live.textContent = '';             // สลับกลุ่ม → ล้างประกาศค้าง (ปุ่มแท็บประกาศชื่อกลุ่มเอง)
    }
    function paint() {
      [].forEach.call(grid.children, function (c) {
        var i = +c.getAttribute('data-i');
        c.classList.toggle('ok', have >= REWARDS[i].pts);
        c.setAttribute('aria-pressed', i === sel ? 'true' : 'false');
      });
    }
    function count(to) {
      cancelAnimationFrame(raf);
      var from = shown, t0 = performance.now(), dur = reduce ? 0 : 450;
      (function tick(t) {
        var k = dur ? Math.min(1, (t - t0) / dur) : 1, e = 1 - Math.pow(1 - k, 3);
        shown = from + (to - from) * e;
        var b = res.querySelector('b'); if (b) b.textContent = n(shown);
        if (k < 1) raf = requestAnimationFrame(tick);
      })(t0);
    }
    function ladderPct() {                         // 4 ช่องเท่ากัน ตรงกับแท็บ · เพิ่มตามแต้มเสมอ
      var e = [0, TIERS[1].from, TIERS[2].from, TIERS[3].from, END];
      if (have <= 0) return 0;
      for (var k = 0; k < 4; k++) if (have < e[k + 1]) return (k + (have - e[k]) / (e[k + 1] - e[k])) * 25;
      return 100;
    }
    function update(first) {
      var got = 0, next = -1;
      REWARDS.forEach(function (r, i) { if (have >= r.pts) got++; else if (next < 0) next = i; });
      fill.style.width = ladderPct() + '%';
      tabs.forEach(function (b, k) {
        var t = TIERS[k], c = 0; t.items.forEach(function (i) { if (have >= REWARDS[i].pts) c++; });
        b.classList.toggle('on', c > 0);
        b.querySelector('.hxt-cnt').textContent = have > 0 ? (c === t.items.length ? '✓ ครบ' : c + '/' + t.items.length) : t.items.length + ' ชิ้น';
        b.setAttribute('aria-label', 'กลุ่ม LV.' + t.lv + ' ' + t.code + ' ของรางวัลใช้ ' + n(t.from) + '–' + n(t.to) + ' แต้ม · ' + t.items.length + ' ชิ้น' + (have > 0 ? ' · แต้มถึงเกณฑ์ ' + c + ' ชิ้น' : ''));
      });
      now.innerHTML = have <= 0
        ? 'ใส่แต้มของคุณ ดูว่าแลกอะไรได้บ้าง · เติม 1 ลิตร ได้ 1 แต้ม'
        : next < 0 ? 'แต้มของคุณถึงเกณฑ์ของรางวัลทุกชิ้นแล้ว'
        : 'แต้มถึงเกณฑ์สำหรับ <b>' + got + '</b> จาก ' + REWARDS.length + ' ชิ้น · ชิ้นถัดไป ' +
          REWARDS.filter(function (r) { return r.pts === REWARDS[next].pts; }).map(function (r) { return r.name; }).join(' / ') +   // แต้มเท่ากันแสดงทุกชิ้น
          ' เติมอีกประมาณ <b>' + n(REWARDS[next].pts - have) + '</b> ลิตร';
      paint();
      if (sel >= 0) renderPick(false);
      if (!first) say(true);
    }
    function pickMsg() {
      var r = REWARDS[sel], left = Math.max(0, r.pts - have);
      return r.name + ' ใช้ ' + n(r.pts) + ' แต้ม · ' + (left === 0 ? TXT.ready : (have > 0 ? TXT.need : TXT.same) + ' ' + n(left) + ' ' + TXT.unit);
    }
    function say(fromInput) {                     // ประกาศโปรแกรมอ่านหน้าจอ: สรุป + ผลชิ้นที่เลือก เป็นข้อความเดียว
      clearTimeout(sayT);
      sayT = setTimeout(function () { live.textContent = now.textContent + (sel >= 0 && !pick.hidden ? ' · ' + pickMsg() : ''); }, fromInput ? 700 : 0);   // ประกาศผลเฉพาะเมื่อช่องผลแสดงอยู่
    }
    function renderPick(pop) {
      var r = REWARDS[sel], left = Math.max(0, r.pts - have);
      vis.innerHTML = pic(r); pname.textContent = r.name; ppts.textContent = 'ใช้ ' + n(r.pts) + ' แต้ม';
      bar.style.width = Math.min(100, have / r.pts * 100) + '%';
      if (left === 0) { res.className = 'hxr-res done'; res.textContent = TXT.ready; cancelAnimationFrame(raf); shown = 0; }
      else {
        var lead = have > 0 ? TXT.need : TXT.same;
        if (!res.querySelector('b') || res.getAttribute('data-l') !== lead) { res.className = 'hxr-res'; res.setAttribute('data-l', lead); res.innerHTML = lead + ' <b>' + n(shown) + '</b> ' + TXT.unit; }
        count(left);
      }
      if (pop) { say(false); if (!reduce) { pick.classList.remove('pop'); void pick.offsetWidth; pick.classList.add('pop'); } }
    }
    box.querySelector('.hxt-tabs').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (b) showTab(+b.getAttribute('data-t'));
    });
    grid.addEventListener('click', function (e) {
      var c = e.target.closest('.hxr-card'); if (!c) return;
      sel = +c.getAttribute('data-i'); pick.hidden = false; paint(); renderPick(true);
      var rc = pick.getBoundingClientRect();
      if (rc.bottom > innerHeight - 70) pick.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
    });
    inp.addEventListener('input', function () { have = Math.max(0, Math.min(10000000, Math.floor(+inp.value || 0))); update(); });
    showTab(0); update(true);
  }

  [].forEach.call(document.querySelectorAll('.hxr[data-rewards]'), function (box) {
    if (box.getAttribute('data-rewards') === 'tiers') mountTiers(box); else mount(box, true);
  });
})();
