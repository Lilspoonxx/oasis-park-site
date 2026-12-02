/* ชั้นข้อมูลราคาน้ำมัน (แหล่งเดียวของทั้งหน้า) — UI ห้าม fetch เอง ให้เรียกผ่าน window.FuelPrices

   แหล่งข้อมูล เรียงจากใหม่ไปเก่า:
     1) data/prices.json   ดึงสดผ่านเครือข่าย (ได้เมื่อโฮสต์บนเซิร์ฟเวอร์)
     2) window.FUEL_PRICES_BUNDLE (data/prices.js)  สำเนาที่สคริปต์สร้างให้ ใช้ได้แม้เปิดไฟล์ตรง
     3) แคชในเบราว์เซอร์ (localStorage) จากครั้งที่โหลดสำเร็จล่าสุด
     4) FALLBACK ด้านล่าง  ชุดที่ตรวจสอบแล้ว (ประกาศมีผล 11 พ.ย. 2569) หน้าจะไม่มีวันว่าง

   ผลลัพธ์ที่ UI ได้รับ (normalized):
     { updated, effective:{date,time}, source:'network'|'bundle'|'cache'|'fallback',
       fuels: FuelPrice[] }
     FuelPrice = { id, name, category:'gasohol'|'diesel', price, previousPrice,
                   effectiveDate, previousEffectiveDate, history:[{date,price}] }                   */
(function () {
  var DATA_URL = 'data/prices.json';
  var CACHE_KEY = 'oasis-fuel-prices-v2';

  /* ---------- ชุดสำรองที่ตรวจสอบแล้ว (ใช้เมื่อไม่มีข้อมูลอื่นเลย) ---------- */
  var EFF = '2026-11-18', PREV = '2026-11-11';   // ราคาป้ายหน้าปั๊มเขาย้อย (สปูนแจ้ง 18 พ.ย. 69)
  function fb(id, name, category, price, previousPrice) {
    var h = previousPrice !== price ? [{ date: PREV, price: previousPrice }, { date: EFF, price: price }] : [{ date: EFF, price: price }];
    return { id: id, name: name, category: category, price: price, previousPrice: previousPrice, effectiveDate: EFF, previousEffectiveDate: PREV, history: h };
  }
  var FALLBACK = {
    updated: null,
    effective: { date: EFF, time: '05:00' },
    fuels: [
      fb('gasohol95', 'Gasohol 95 S EVO', 'gasohol', 38.97, 39.47),
      fb('gasohol91', 'Gasohol 91 S EVO', 'gasohol', 38.60, 39.10),
      fb('e20', 'Gasohol E20 S EVO', 'gasohol', 30.93, 31.43),
      fb('premium98', 'Hi Premium 98 Plus', 'gasohol', 48.55, 48.55),
      fb('b20', 'Diesel B20', 'diesel', 33.63, 33.63),
      fb('dieselS', 'Hi Diesel S', 'diesel', 40.12, 40.92),
      fb('premiumDiesel', 'Hi Premium Diesel Plus', 'diesel', 49.18, 49.18)
    ]
  };

  /* ---------- แสดงขึ้น/ลงแค่ 3 วันหลังราคามีผล (วันมีผล + อีก 2 วัน · สปูนสั่ง 25 พ.ย. 69, เดิม 7 วัน) ----------
     หลังจากนั้น quiet = true → UI แสดงแค่ราคา ไม่บอกขึ้น/ลง/คงเดิม จนกว่าจะมีการปรับครั้งใหม่ */
  var TREND_DAYS = 3;
  function daysSince(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
    if (!m) return Infinity;
    var today = new Date(Date.now() + 7 * 36e5);   // วันที่ตามเวลาไทย
    return Math.floor((Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()) - Date.UTC(+m[1], m[2] - 1, +m[3])) / 864e5);
  }

  /* ---------- ทำให้ข้อมูลจากทุกแหล่งมีรูปแบบเดียวกัน ---------- */
  function normalize(raw, source) {
    if (!raw || !Array.isArray(raw.fuels) || !raw.fuels.length) return null;
    var eff = raw.effective || {};
    var fuels = raw.fuels.map(function (f) {
      if (f && f.id === 'e85') return null;   // ไม่ได้ขายที่ปั๊มเขาย้อย (กันข้อมูลเก่าใน cache)
      var price = Number(f.price);
      if (!isFinite(price)) return null;
      var prevP = f.previousPrice !== undefined && f.previousPrice !== null ? Number(f.previousPrice) : price;
      if (!isFinite(prevP)) prevP = price;
      var effDate = f.effectiveDate || eff.date || null;
      return {
        id: String(f.id), name: f.name, category: f.category === 'diesel' ? 'diesel' : 'gasohol',
        price: price, previousPrice: prevP,
        quiet: prevP === price || daysSince(effDate) >= TREND_DAYS,
        effectiveDate: effDate,
        previousEffectiveDate: f.previousEffectiveDate || null,
        tomorrowPrice: isFinite(Number(f.tomorrowPrice)) && f.tomorrowPrice !== null && f.tomorrowPrice !== undefined ? Number(f.tomorrowPrice) : null,
        history: Array.isArray(f.history) ? f.history.filter(function (h) { return h && isFinite(h.price); }) : []
      };
    }).filter(Boolean);
    if (!fuels.length) return null;
    var up = raw.upcoming && /^\d{4}-\d{2}-\d{2}$/.test(raw.upcoming.date || '') ? { date: raw.upcoming.date, time: raw.upcoming.time || '05:00' } : null;
    return { updated: raw.updated || null, checked: raw.checked || raw.updated || null, local: !!raw.local, remark: raw.remark || null, effective: { date: eff.date || null, time: eff.time || null }, upcoming: up, source: source, fuels: fuels };
  }

  /* ---------- ราคาใหม่ถึงเวลามีผล → สลับเองในเครื่อง (2 ธ.ค. 69) ----------
     GitHub ข้ามรอบอัปเดตราคาบ่อย ราคาที่ประกาศแล้ว (tomorrowPrice + upcoming) จึงสลับเองเมื่อถึงเวลามีผลตามเวลาไทย
     รอบอัปเดตถัดไปของระบบจะเขียนทับด้วยราคาจริงจากบางจากอยู่แล้ว */
  function reached(up) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(up.date), t = /^(\d{1,2})[:.](\d{2})/.exec(up.time || '05:00') || [0, 5, 0];
    if (!m) return false;
    return Date.now() >= Date.UTC(+m[1], m[2] - 1, +m[3], +t[1] - 7, +t[2]);   // เวลาไทย = UTC+7
  }
  function live(d) {
    if (!d) return d;
    if (!d.upcoming || !reached(d.upcoming)) {   // ส่งสำเนาเสมอ กันหน้าเว็บแก้ข้อมูลกลางโดยตรง
      var c = {}; for (var k in d) c[k] = d[k];
      c.fuels = d.fuels.map(function (f) { var o = {}; for (var j in f) o[j] = f[j]; return o; });
      return c;
    }
    var up = d.upcoming;
    return { updated: d.updated, checked: d.checked, local: d.local, remark: d.remark, effective: { date: up.date, time: up.time }, upcoming: null, source: d.source, switched: true,
      fuels: d.fuels.map(function (f) {
        if (f.tomorrowPrice === null || !isFinite(f.tomorrowPrice) || f.tomorrowPrice === f.price) return f;
        return { id: f.id, name: f.name, category: f.category, price: f.tomorrowPrice, previousPrice: f.price, quiet: false,
          effectiveDate: up.date, previousEffectiveDate: f.effectiveDate, tomorrowPrice: null,
          history: f.history.concat([{ date: up.date, price: f.tomorrowPrice }]) };
      }) };
  }

  function readCache() {
    try { return normalize(JSON.parse(localStorage.getItem(CACHE_KEY)), 'cache'); } catch (e) { return null; }
  }
  function writeCache(raw) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(raw)); } catch (e) { /* ไม่มีแคชก็ไม่เป็นไร */ }
  }
  function newer(a, b) {            // เลือกชุดที่ใหม่กว่า (เทียบ updated แล้วค่อยเทียบวันที่มีผล)
    if (!a) return b; if (!b) return a;
    var ka = (a.checked || a.updated || '0') + '|' + (a.effective.date || ''), kb = (b.checked || b.updated || '0') + '|' + (b.effective.date || '');
    return ka >= kb ? a : b;
  }

  var latest = normalize(FALLBACK, 'fallback');
  latest = newer(readCache(), latest) || latest;
  latest = newer(normalize(window.FUEL_PRICES_BUNDLE, 'bundle'), latest) || latest;
  var lastRaw = null;

  /* ---------- ดึงข้อมูลสด (ไม่ล้มทั้งหน้า: ล้มเหลวก็ใช้ชุดที่มีอยู่) ---------- */
  function sig(d) { return d.updated + '|' + d.checked + '|' +d.fuels.map(function (f) { return f.id + ':' + f.price + ':' + f.previousPrice; }).join(','); }

  function refresh() {
    if (location.protocol === 'file:' || typeof fetch !== 'function') {     // เปิดไฟล์ตรง: fetch ไม่ได้ ใช้ชุด bundle/แคช/สำรองที่มี
      return Promise.resolve({ data: live(latest), changed: false, failed: false, offline: true });
    }
    return fetch(DATA_URL + '?t=' + Date.now(), { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (raw) {
        var d = normalize(raw, 'network');
        if (!d) throw new Error('bad data');
        var changed = sig(d) !== sig(latest);
        latest = d; lastRaw = raw; writeCache(raw);
        return { data: live(d), changed: changed, failed: false };
      })
      .catch(function () {
        return { data: live(latest), changed: false, failed: true };             // ใช้ข้อมูลล่าสุดที่มี ไม่ทำให้หน้าว่าง
      });
  }

  window.FuelPrices = {
    current: function () { return live(latest); },
    refresh: refresh,
    fallback: function () { return normalize(FALLBACK, 'fallback'); }
  };
})();
