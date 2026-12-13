(function () {
  var v = document.getElementById('reel');
  if (v && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); }
  var btn = document.getElementById('copy');
  if (btn) btn.addEventListener('click', function () {
    var text = document.getElementById('addr').textContent.trim();
    var done = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy email'; }, 1800); };
    var fallback = function () { var r = document.createRange(); r.selectNodeContents(document.getElementById('addr')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Selected, press copy'; };
    try { navigator.clipboard.writeText(text).then(done, fallback); } catch (e) { fallback(); }
  });
  var talk = document.getElementById('talk'), contact = document.getElementById('contact'), hero = document.querySelector('.hero');
  if (talk && contact && 'IntersectionObserver' in window) {
    // Hidden while the contact block is on screen, and on phones also while the top of the page is, so it never covers the headline
    var on = {};
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { on[e.target === contact ? 'contact' : 'hero'] = e.isIntersecting; });
      talk.classList.toggle('away', !!(on.contact || on.hero));
    }, { threshold: 0.15 });
    io.observe(contact);
    if (hero && window.matchMedia && matchMedia('(max-width: 640px)').matches) io.observe(hero);
  }
})();
