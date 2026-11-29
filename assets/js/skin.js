/* หน้าตาใหม่ Neon Glass: แถบหัวเข้มขึ้นเมื่อเลื่อน + แผงค่อยๆ โผล่ (เนื้อหาเห็นปกติก่อนเสมอ) */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hd = document.querySelector('header.site');
  if (hd) { var on = function () { hd.classList.toggle('scrolled', window.scrollY > 24); }; on(); window.addEventListener('scroll', on, { passive: true }); }

  if (reduce || !('IntersectionObserver' in window)) return;
  var els = document.querySelectorAll('.jr-feat, .vr-card, #services .section-head, .svc > *');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  Array.prototype.forEach.call(els, function (el, i) {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('rv');
    if (el.parentNode.classList.contains('svc')) el.style.transitionDelay = (i % 2) * 80 + 'ms';
    io.observe(el);
  });
  document.documentElement.classList.add('rv-on');
  setTimeout(function () { Array.prototype.forEach.call(document.querySelectorAll('.rv'), function (el) { el.classList.add('in'); }); }, 8000);
})();
