(function () {
  // Personal versions: ?for=<key> opens with a note and highlights the suggested package.
  var P = {
    fulgur:     { name: 'Fulgur Ventures', pick: 'fire', why: 'Вы поддерживаете компании, которые строят в Сальвадоре. Станьте спонсором Огненного круга — момента, который снимают все 2 500 гостей, — и пригласите основателей из вашего портфеля: 10 VIP-пропусков на вечер после Plan ₿ Forum.' }
  };
  // A longer idea for one company: its own headline, pictures, points and dates. Only called for a version that has one.
  function showIdea(d) {
    var el = function (tag, text, cls) { var e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
    document.querySelector('.hero h1').textContent = d.top;
    var eye = document.getElementById('for-eyebrow'); eye.textContent = d.eyebrow; eye.style.cssText = 'display:block;font-family:var(--label);font-weight:700;color:var(--red)';
    document.getElementById('for-link').textContent = d.link;
    var box = document.getElementById('for'), sec = el('section', '', 'idea'), wrap = el('div', '', 'wrap');
    box.style.borderBottom = '0';
    var shots = el('div', '', 'idea-shots'), list = el('div', '', 'idea-list');
    // Pictures are optional
    (d.shots || []).forEach(function (s) { var f = el('figure'), im = new Image(); im.src = s[0]; im.alt = s[1]; f.appendChild(im); f.appendChild(el('figcaption', d.caption)); shots.appendChild(f); });
    d.points.forEach(function (t) { var i = el('div'); i.appendChild(el('h3', t[0])); i.appendChild(el('p', t[1])); list.appendChild(i); });
    var makeCard = function (k) {
      var card = el('article', '', 'idea-pkg'), cost = el('div', '', 'cost'), gets = el('ul', '', 'gets'), head = el('div');
      head.appendChild(el('h3', k.name)); cost.appendChild(el('span', k.price, 'price')); cost.appendChild(el('span', k.extra, 'extra')); head.appendChild(cost);
      // With "gives", the card shows two lists: what they give and what they get
      if (k.gives) {
        var both = el('div', '', 'swap');
        [['You give', k.gives], ['You get', k.gets]].forEach(function (s) { var side = el('div'), ul = el('ul', '', 'gets'); side.appendChild(el('h4', s[0])); s[1].forEach(function (t) { ul.appendChild(el('li', t)); }); side.appendChild(ul); both.appendChild(side); });
        card.appendChild(head); card.appendChild(both); return card;
      }
      k.gets.forEach(function (t) { gets.appendChild(el('li', t)); });
      card.appendChild(head); card.appendChild(gets); return card;
    };
    // One package (pkg), or a few side by side (pkgs); the link at the top goes to the first
    var card;
    if (d.pkgs) { card = el('div', '', 'idea-tiers'); d.pkgs.forEach(function (k) { card.appendChild(makeCard(k)); }); }
    else card = makeCard(d.pkg);
    card.id = 'idea-pkg';
    [d.shots ? shots : null, list, card].forEach(function (e) { if (e) wrap.appendChild(e); });
    // This package is the suggestion, so no card in the menu is marked
    var old = document.querySelector('.picked'); if (old) old.classList.remove('picked');
    document.getElementById('for-link').href = '#idea-pkg';
    sec.appendChild(wrap); box.parentNode.insertBefore(sec, box.nextSibling);
    // solo: this company sees only its own offer, so the menu of other packages is hidden
    if (d.solo) { var menu = document.getElementById('menu'); if (menu) menu.hidden = true; document.querySelectorAll('a[href="#menu"]').forEach(function (a) { a.href = '#idea-pkg'; }); }
    var ol = document.querySelector('.dates'); ol.textContent = '';
    d.dates.forEach(function (t) { var li = el('li'); li.appendChild(el('time', t[0])); li.appendChild(el('span', t[1])); ol.appendChild(li); });
  }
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
    if (p.idea) showIdea(p.idea);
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
