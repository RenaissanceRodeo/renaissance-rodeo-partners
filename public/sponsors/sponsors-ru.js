(function () {
  // Personal versions: ?for=<key> opens with a note and highlights the suggested package.
  var P = {
    fulgur:     { name: 'Fulgur Ventures', pick: 'fire', why: 'Вы поддерживаете компании, которые строят в Сальвадоре. Станьте спонсором Огненного круга — момента, который снимают все 3 500 гостей, — и пригласите основателей из вашего портфеля: 10 VIP-пропусков на вечер после Plan ₿ Forum.' }
  };
  var lang = document.getElementById('lang');
  if (lang && location.search) lang.href += location.search;
  var key = (new URLSearchParams(location.search).get('for') || '').toLowerCase();
  var p = P[key];
  if (p) {
    document.getElementById('for').hidden = false;
    document.getElementById('for-title').textContent = p.title || ('Подготовлено для ' + p.name);
    document.getElementById('for-eyebrow').textContent = p.title ? 'Продление на второй выпуск' : 'Предложение для ' + p.name;
    document.getElementById('for-why').textContent = p.why;
    if (p.logo) {
      var im = new Image(); im.src = 'img/logos/' + p.logo; im.alt = p.name;
      var box = document.getElementById('for-logo'); box.appendChild(im); box.hidden = false;
    }
    document.getElementById('for-link').href = '#pkg-' + p.pick;
    var card = document.getElementById('pkg-' + p.pick);
    if (p.pick === 'presenting') document.getElementById('your-brand').textContent = p.name;
    if (card) {
      card.classList.add('picked');
      // the suggestion goes first in its row, so on a phone it is the first card you see
      var row = card.parentNode;
      if (row && /\b(tiers|moments)\b/.test(row.className)) row.insertBefore(card, row.firstElementChild);
    }
    document.title = 'Спонсорство Renaissance Rodeo · ' + p.name;
  }
  var v = document.getElementById('reel');
  if (v && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); }
  var btn = document.getElementById('copy');
  if (btn) btn.addEventListener('click', function () {
    var text = document.getElementById('addr').textContent.trim();
    var done = function () { btn.textContent = 'Скопировано'; setTimeout(function () { btn.textContent = 'Скопировать email'; }, 1800); };
    var fallback = function () { var r = document.createRange(); r.selectNodeContents(document.getElementById('addr')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Выделено, нажмите «копировать»'; };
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
