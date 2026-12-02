(function () {
  // Personal versions: ?for=<key> opens with a note and highlights the suggested package.
  var P = {
    tether:     { name: 'Tether', pick: 'presenting', why: 'Tether made El Salvador its home. As presenting partner, yours is the name every guest sees, from the ticket to the arena gate, on the night the Plan ₿ crowd meets the country.' },
    bitfinex:   { name: 'Bitfinex', pick: 'boats', why: 'Bitfinex already brings its Securities Day to El Salvador during Plan ₿ week. The Sunset Boats put your name on the golden-hour boat rides every guest photographs.' },
    fulgur:     { name: 'Fulgur Ventures', pick: 'fire', why: 'You back the companies building in El Salvador. Own the Fire Ring, the moment everyone films, and use your VIP passes to host your portfolio founders for the evening.' },
    clubcocal:  { name: 'Club Cocal', pick: 'presenting', title: 'Thank you, Club Cocal.', why: 'You backed edition 1 as our main sponsor. Before anyone else, you get first choice of every package for edition 2, including presenting partner.' },
    bitdriver:  { name: 'BitDriver', pick: 'shuttles', title: 'Welcome back, BitDriver.', why: 'You said you were ready for 2027. Keep the Shuttles, now running direct from the Plan ₿ venue, with the last ride after the finale.' },
    bitcoinlife:{ name: 'Bitcoin Life', pick: 'heli', title: 'Welcome back, Bitcoin Life.', why: 'Your helicopter and boats were a highlight of edition 1. The Helicopter is yours first: for edition 2 it becomes a VIP upgrade with your name on every flight.' },
    pepsi:      { name: 'Pepsi El Salvador', pick: 'drinks', why: 'Hundreds of Salvadoran families and international guests, from noon into the night, one bar menu. Be the official drink of the rodeo.' },
    mitsubishi: { name: 'Mitsubishi El Salvador', pick: 'vehicle', why: 'Ranchers and families from the cattle trade, the people who drive pickups every day, in one arena. Put the L200 in the opening parade.' },
    cassa:      { name: 'Grupo CASSA', pick: 'presenting', why: 'Sixty years of Salvadoran sugar and energy, from Izalco to Chaparrastique. As presenting partner, yours is the name on the day the country\'s ranching culture meets an international crowd.' },
    lasalud:    { name: 'La Salud', pick: 'supporting', why: 'A cattle ranchers\' cooperative, and the milk every Salvadoran family knows. Be the official dairy of the rodeo: your logo with the partners, and Leche Salud and Chocolatina for the families in the stands.' },
    lactolac:   { name: 'Lactolac', pick: 'vip', why: 'Your cheese on the grill. Own the VIP Grill and Bars, where speakers and investors spend the night, with Lactolac on every burger that comes off the fire.' },
    campestre:  { name: 'Grupo Campestre', pick: 'fireworks', why: 'From San Miguel to the whole country. Own the Fireworks, the moment that lights up the sky over the arena, and bring Pollo Campestre to the families in the stands.' },
    aliansa:    { name: 'ALIANSA', pick: 'battle', why: 'The ranchers who feed their cattle with Aliansa fill these stands. Own the Battle of the Night, the moment the crowd was loudest, in front of the cattle trade and international guests.' },
    fertica:    { name: 'Grupo FERTICA', pick: 'supporting', why: 'The farmers and ranchers you serve, in one arena, with international guests watching. Join as a supporting partner: your logo on the partner banner, a thank-you on stage, and VIP passes for your clients.' },
    agrosania:  { name: 'Agrosania', pick: 'local', why: 'A Salvadoran family agribusiness at a celebration of the countryside. Join as a local partner, or in kind with your pork for the grill or coffee for the VIP tent.' }
  };
  var lang = document.getElementById('lang');
  if (lang && location.search) lang.href += location.search;
  var key = (new URLSearchParams(location.search).get('for') || '').toLowerCase();
  var p = P[key];
  if (p) {
    document.getElementById('for').hidden = false;
    document.getElementById('for-title').textContent = p.title || ('Prepared for ' + p.name);
    document.getElementById('for-eyebrow').textContent = p.title ? 'Edition 2 renewal' : 'A proposal for ' + p.name;
    document.getElementById('for-why').textContent = p.why;
    document.getElementById('for-link').href = '#pkg-' + p.pick;
    var card = document.getElementById('pkg-' + p.pick);
    if (card) card.classList.add('picked');
    document.title = 'Sponsor the Rodeo · ' + p.name;
  }
  var v = document.getElementById('reel');
  if (v && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); }
  var btn = document.getElementById('copy');
  if (btn) btn.addEventListener('click', function () {
    var text = document.getElementById('addr').textContent.trim();
    var done = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy email'; }, 1800); };
    var fallback = function () { var r = document.createRange(); r.selectNodeContents(document.getElementById('addr')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Selected, press copy'; };
    try { navigator.clipboard.writeText(text).then(done, fallback); } catch (e) { fallback(); }
  });
  var talk = document.getElementById('talk'), contact = document.getElementById('contact');
  if (talk && contact && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { talk.classList.toggle('away', es[0].isIntersecting); }, { threshold: 0.15 }).observe(contact);
  }
})();
