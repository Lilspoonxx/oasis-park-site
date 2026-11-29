/* หน้าตา Neon Glass: แถบหัวเข้มขึ้นเมื่อเลื่อน
   (v2.0.1 สปูนสั่งเอาภาพเคลื่อนไหวออก: เอาพื้นหลัง Fuel Flow + การ์ดค่อยๆ โผล่ ออกแล้ว) */
(function () {
  var hd = document.querySelector('header.site');
  if (hd) { var on = function () { hd.classList.toggle('scrolled', window.scrollY > 24); }; on(); window.addEventListener('scroll', on, { passive: true }); }
})();
