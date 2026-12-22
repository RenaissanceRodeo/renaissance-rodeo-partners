(function () {
  // Personal versions: ?for=<key> opens with a note and highlights the suggested package.
  var P = {
    tether:     { name: 'Tether', pick: 'presenting', why: 'Tether made El Salvador its home. As presenting partner, yours is the name every guest sees, from the ticket to the arena gate, on the night the Plan ₿ crowd meets the country.' },
    bitfinex:   { name: 'Bitfinex', pick: 'boats', why: 'Bitfinex already brings its Securities Day to El Salvador during Plan ₿ week. The Sunset Boats put your name on the golden-hour boat rides every guest photographs.' },
    fulgur:     { name: 'Fulgur Ventures', pick: 'fire', why: 'You back the companies building in El Salvador. Own the Fire Ring, the moment everyone films, and use your VIP passes to host your portfolio founders for the evening.' },
    clubcocal:  { name: 'Club Cocal', pick: 'presenting', title: 'Thank you, Club Cocal.', why: 'You backed edition 1 as our main sponsor. Before anyone else, you get first choice of every package for edition 2, including presenting partner.' },
    bitdriver:  { name: 'BitDriver', pick: 'shuttles', title: 'Welcome back, BitDriver.', why: 'You said you were ready for 2027. Keep the Shuttles, now running direct from the Plan ₿ venue, with the last ride after the finale.' },
    bitcoinlife:{ name: 'Bitcoin Life', pick: 'heli', title: 'Welcome back, Bitcoin Life.', why: 'Your helicopter and boats were a highlight of edition 1. The Helicopter is yours first: for edition 2 it becomes a VIP upgrade with your name on every flight.' },
    pepsi:      { name: 'Pepsi El Salvador', pick: 'drinks', why: '3,000 people, Salvadoran families and the Plan ₿ Forum crowd, in the afternoon sun and into the night, and one drinks menu. Be the official soft drink and water of the rodeo.' },
    mitsubishi: { name: 'Mitsubishi El Salvador', pick: 'vehicle', why: 'Ranchers and families from the cattle trade, the people who drive pickups every day, and 3,000 people in the stands. Be the official vehicle: the L200 on show at the gate, and your brand across the rodeo.' },
    cassa:      { name: 'Grupo CASSA', pick: 'presenting', why: 'Sixty years of Salvadoran sugar and energy, from Izalco to Chaparrastique. As presenting partner, yours is the name on the day the country\'s ranching culture meets an international crowd.' },
    lasalud:    { name: 'La Salud', pick: 'supporting', why: 'A cattle ranchers\' cooperative, and the milk every Salvadoran family knows. Be the official dairy of the rodeo: your logo with the partners, and Leche Salud and Chocolatina for the families in the stands.' },
    lactolac:   { name: 'Lactolac', pick: 'vip', why: 'Your cheese on the grill. Own the VIP Grill and Bars, where speakers and investors spend the night, with Lactolac on every burger that comes off the fire.' },
    campestre:  { name: 'Grupo Campestre', pick: 'fireworks', why: 'From San Miguel to the whole country. Own the Fireworks, the moment that lights up the sky over the arena, and bring Pollo Campestre to the families in the stands.' },
    aliansa:    { name: 'ALIANSA', pick: 'battle', why: 'The ranchers who feed their cattle with Aliansa fill these stands. Own the Battle of the Night, the moment the crowd was loudest, in front of the cattle trade and international guests.' },
    fertica:    { name: 'Grupo FERTICA', pick: 'supporting', why: 'The farmers and ranchers you serve, in one arena, with international guests watching. Join as a supporting partner: your logo on the partner banner, a thank-you on stage, and VIP passes for your clients.' },
    agrosania:  { name: 'Agrosania', pick: 'local', why: 'A Salvadoran family agribusiness at a celebration of the countryside. Join as a local partner, or in kind with your pork for the grill or coffee for the VIP tent.' },
    excel:      { name: 'Excel (Toyota and Mitsubishi)', pick: 'vehicle', why: 'Hilux and L200 are the pickups the cattle trade drives. Be the official vehicle in front of 3,000 people, ranchers and the Plan ₿ Forum crowd: your trucks on show at the gate, and your brand across the rodeo.' },
    toyota:     { name: 'Toyota', pick: 'presenting', title: 'Toyota at the rodeo', why: 'The Hilux is the pickup the cattle trade drives. Put your name on the whole rodeo: Renaissance Rodeo, presented by Toyota, in front of 3,000 people on Lake Ilopango.',
      idea: {
        solo: true,
        shots: [['img/ideas/toyota-lake-v1.jpg', 'The rodeo at sunset on Lake Ilopango: the gate, the market, the arena and boats on the lake']],
        caption: 'A 3D idea of the rodeo on Lake Ilopango',
        top: 'Renaissance Rodeo, presented by Toyota', eyebrow: 'Our idea for you, Toyota', link: 'See the offer',
        points: [
          ['Your name on the rodeo', 'Renaissance Rodeo, presented by Toyota: on the tickets, the gate arch, the arena banner, the site and every post.'],
          ['Your Hilux where everyone walks in', 'Every guest passes the gate, where your trucks stand all day. One more stands by the corral, next to the bulls.'],
          ['Your name on the main prize', 'The bull riding champion wins the Toyota prize, handed over by your team in the arena. Your best customers watch from your own sponsor box in the stand.']
        ],
        pkg: { name: 'Presenting partner and official vehicle', price: '$30,000', extra: '30 VIP passes', gets: ['Renaissance Rodeo, presented by Toyota', 'The only car brand at the rodeo', 'Your Hilux on show at the gate and by the corral', 'Your name on the main bull riding prize', 'Your own sponsor box in the stand', 'Your logo from the tickets to the stage', 'A moment on the arena mic', 'First choice for edition 3'] },
        dates: [['This month', 'Tell us if you are in, so there is time to prepare'], ['8 January', 'Last day to confirm, and your logo in for print. Only one car brand can be the official vehicle.'], ['Mid-January', 'Where the trucks stand and the prize with your name']]
      } },
    itzel:      { name: 'ITzel', pick: 'supporting', title: 'The lake is your home. Let the rodeo start there.', why: 'Founders and investors from Plan ₿ Forum come to the rodeo, and ITzel accepts Bitcoin. Let them see the lake from your land first.',
      idea: {
        top: 'The rodeo starts at ITzel', eyebrow: 'Our idea for you, Lori', link: 'See the idea',
        shots: [['img/ideas/itzel-booths-v1.jpg', 'The ITzel and Pro Lago booths side by side in the market'], ['img/ideas/itzel-model-v1.jpg', 'The model of the homes and two chairs to sit and talk']],
        caption: '3D idea of your booth',
        points: [
          ['Lunch at ITzel', 'Before the rodeo, up to 200 of our VIP guests have lunch on your land across the lake. They see the trees, the peninsula and the homes with their own eyes, with you as their host.'],
          ['Across the lake by boat', 'After lunch, your boats carry them across Lake Ilopango to the rodeo, in daylight.'],
          ['Your ITzel booth in the market', 'A booth in the market with a model of the homes and two chairs, to sit down and talk with the people who stop by.'],
          ['Pro Lago beside you, as our guest', 'Right beside your booth, Pro Lago gets a booth from us as a gift. The rodeo lives on the lake, and we want to help look after it.'],
          ['Everything a partner gets', 'Your logo on the banner and the site, a thank-you on stage and on X, 10 VIP passes, photos and clips, a results report in February, and first call for edition 3.']
        ],
        pkg: { name: 'Lunch, boats and your booth', price: '$10,000', extra: 'Plus the lunch and the boats', gives: ['Lunch at ITzel for our VIP guests, up to 200', 'Your boats to bring them across the lake', '$10,000 towards the rodeo'], gets: ['Your ITzel booth in the market', 'Your logo on the banner and the site', 'A thank-you on stage and on X', '10 VIP passes for your team', 'Photos, clips and a results report in February'] },
        dates: [['By 30 December', 'Tell us if you like the idea, so there is time to prepare'], ['8 January', 'Your logo in for print'], ['Mid-January', 'The lunch guest list, the dock and the landing time']]
      } },
    grupoq:     { name: 'Grupo Q (Nissan)', pick: 'vehicle', title: 'Nissan at the rodeo', why: 'The Frontier is the pickup the ranchers in the stands drive. Put it in front of 3,000 people at a Salvadoran rodeo on Lake Ilopango, with your name on the prizes.',
      idea: {
        top: 'Ride in with Nissan', eyebrow: 'Our idea for you, Grupo Q', link: 'See the three options',
        points: [
          ['Your Frontier where everyone walks in', 'Every guest passes the gate. Your trucks stand there all day, and with the top option one more stands by the corral, next to the bulls.'],
          ['Your name on the prizes', 'The riders compete for prizes. Put your name on one, and your team hands it over in the arena, in front of the stands.'],
          ['Your own box in the stand', 'Bring your best customers as VIP guests and watch from your own sponsor box in the stand, with hats or bandanas with your logo.']
        ],
        pkgs: [
          { name: 'Official vehicle', price: '$15,000', extra: '10 VIP passes', gets: ['The only car brand at the rodeo', 'Frontier at the gate and the corral', 'Main bull riding prize in your name', 'Your own sponsor box in the stand', 'Hats or bandanas with your logo', 'Logo on the gate arch and banner', 'Top spot on our site, with a link', 'Only your logo opening and closing our video, or on our reels', 'Professional photos for your brand', 'Co-branded social countdown', 'Your name from the MC all night'] },
          { name: 'Prize partner', price: '$10,000', extra: '6 VIP passes', gets: ['Your Frontier on show at the gate', 'Your name on one contest prize, like the Battle of the Night', 'Your logo on the arena banner and the site', 'Several mentions from the MC'] },
          { name: 'Gate partner', price: '$5,000', extra: '4 VIP passes', gets: ['Your Frontier on show at the gate', 'Your logo on the partner banner and the site', 'A thank-you on stage'] }
        ],
        dates: [['This month', 'Tell us which option you like, so there is time to prepare'], ['8 January', 'Your logo in for print'], ['Mid-January', 'Where the trucks stand and which prize carries your name']]
      } },
    laconstancia:{ name: 'La Constancia (Pilsener)', pick: 'beer', why: 'Pilsener and cumbia, at a Salvadoran rodeo, with 3,000 people from 2 PM into the night. Be the official beer: the only one at every bar and in the VIP tent.' },
    bancoagricola:{ name: 'Banco Agrícola', pick: 'bank', why: 'The bank of Salvadoran farmers and ranchers, at the country\'s rodeo, in front of the Plan ₿ Forum\'s international crowd. Be the official bank: your brand on the tickets and the tills.' },
    cuscatlan:  { name: 'Banco Cuscatlán', pick: 'bank', why: '3,000 people from two worlds in one arena: Salvadoran families and the international Bitcoin crowd from Plan ₿ Forum. Be the official bank: your brand on the tickets and the tills.' },
    davivienda: { name: 'Banco Davivienda', pick: 'bank', why: '3,000 people from two worlds in one arena: Salvadoran families and the international Bitcoin crowd from Plan ₿ Forum. Be the official bank: your brand on the tickets and the tills.' },
    tigo:       { name: 'Tigo El Salvador', pick: 'telecom', why: '3,000 people filming the same night, and every clip goes out over a network. Be the official network: your signal and Wi-Fi at the arena, and your name on every stream.' },
    claro:      { name: 'Claro El Salvador', pick: 'telecom', why: '3,000 people filming the same night, and every clip goes out over a network. Be the official network: your signal and Wi-Fi at the arena, and your name on every stream.' },
    blink:      { name: 'Blink', pick: 'payments', why: 'The Plan ₿ Forum crowd and Salvadoran families paying in bitcoin at the same bars. Be the official bitcoin payments partner: every bar, grill and stall on your app.' },
    strike:     { name: 'Strike', pick: 'payments', why: 'The Plan ₿ Forum crowd and Salvadoran families paying in bitcoin at the same bars. Be the official bitcoin payments partner: every bar, grill and stall on your app.' },
    planbnetwork:{ name: 'Plan ₿ Network', pick: 'vip', why: 'You teach bitcoin to the world, and the rodeo is where El Salvador shows it lives on it. Own the VIP Grill and Bars, where Plan ₿ Forum speakers and investors spend the night, and host your community there with 10 VIP passes.' },
    galoy:      { name: 'Galoy', pick: 'payments', why: 'Galoy started on the Salvadoran coast with Bitcoin Beach. Bring Blink home: be the official bitcoin payments partner, with every bar, grill and stall on Blink in front of 3,000 people and the Plan ₿ Forum crowd.' },
    silentlink: { name: 'Silent.Link', pick: 'telecom', why: 'Thousands of Bitcoiners fly in for Plan ₿ Forum and need data the moment they land. Be the official network for the international crowd: a Silent.Link eSIM QR at the gate, paid in bitcoin, and your name on every stream and post from the arena.' },
    jan3: { name: 'JAN3', pick: 'fire', why: 'JAN3 is registered in El Salvador and AQUA puts Bitcoin and USDT in the same wallet, exactly our two crowds. Own the Fire Ring the night after Plan ₿ Forum, and host your users and partners with 10 VIP passes.' },
    wenia: { name: 'Wenia', pick: 'bank', why: 'Wenia is registered in El Salvador and part of the same group as Banco Agrícola. Be the official bank of the night where the Bitcoin world meets Salvadoran families, together with Banco Agrícola.' },
    okx: { name: 'OKX', pick: 'presenting', why: 'OKX is registered in El Salvador. Make it visible: Renaissance Rodeo, presented by OKX, the Sunday after Plan ₿ Forum, in front of 3,000 people from both worlds.' },
    whitebit: { name: 'WhiteBIT', pick: 'fire', why: 'WhiteBIT just registered in El Salvador. Arrive with a moment everyone films: the Fire Ring, the night after Plan ₿ Forum.' },
    nexbridge: { name: 'NexBridge', pick: 'supporting', why: 'NexBridge is registered in El Salvador and builds on the same rails as the Plan ₿ crowd. Your name on the partner banner and stage, in front of the investors from the forum.' },
    roxom: { name: 'Roxom', pick: 'supporting', why: 'Roxom is registered in El Salvador. Be seen at the Bitcoin event locals actually go to: partner banner, site and a thank-you on stage.' },
    ibex: { name: 'IBEX', pick: 'supporting', why: 'IBEX is registered in El Salvador. Your Lightning payments in front of 3,000 people: partner banner, stage, and payments at a stall.' },
    primexbt: { name: 'PrimeXBT', pick: 'vip', why: 'PrimeXBT is registered in El Salvador. Host the traders and investors from Plan ₿ Forum at the VIP Grill and Bars.' },
    hencorp: { name: 'Hencorp', pick: 'supporting', why: 'Hencorp is a Salvadoran financial group with a digital asset licence. Be the local name that bridges both crowds: partner banner, site and stage.' },
    modveon: { name: 'Modveon', pick: 'shuttles', why: 'You built the Sivar app for Salvadorans. Put it in their hands at the rodeo: the Shuttles from the forum to the arena, with Sivar payments at the stalls.' },
    atlantida: { name: 'Banco Atlántida El Salvador', pick: 'bank', why: 'A bank with a digital asset licence in El Salvador. Be the official bank of the night where the Bitcoin world meets Salvadoran families: your brand on the tickets and tills, in front of 3,000 people and the Plan ₿ Forum crowd.' },
    binance: { name: 'Binance El Salvador', pick: 'shuttles', why: 'The first fully licensed exchange in El Salvador. Carry thousands of people from Plan ₿ Forum to the arena and back: your name on every shuttle and announced live, a PR moment for the local licence.' },
    bitso: { name: 'Bitso', pick: 'fireworks', why: 'You and Tether back Salvadoran founders through The Push. Bring them to the Sunday after Plan ₿ Forum: own the Fireworks, with your El Salvador founders in the VIP area.' },
    aureo: { name: 'Aureo', pick: 'supporting', why: 'You just got your Bitcoin service provider licence in El Salvador. Announce it where both crowds are: your logo on the partner banner and a thank-you on stage, in front of the Plan ₿ Forum crowd and 3,000 people.' },
    b2binpay: { name: 'B2BinPay', pick: 'supporting', why: 'Two digital asset licences in El Salvador. Be seen as a local player: your logo on the partner banner and site, and a thank-you on stage in front of the Plan ₿ Forum crowd.' },
    conamype: { name: 'CONAMYPE', pick: 'kind', why: 'The rodeo is a market day for small businesses: 3,000 people buying food, drinks and crafts. Partner with us to bring your micro and small businesses to the stalls, credited as institutional partner.' },
    chivo:      { name: 'Chivo', pick: 'payments', why: 'You are relaunching Chivo for Salvadoran families. Launch it where 3,000 of them pay for everything: every bar, grill and stall on the new Chivo, in front of the Plan ₿ Forum crowd too.' },
    mempool:    { name: 'Mempool', pick: 'boats', why: 'You moved your headquarters to El Salvador and are hiring here. Own the Sunset Boats and let your Salvadoran team host the golden hour on the lake, the night after Plan ₿ Forum.' },
    ditobanx:   { name: 'DitoBanx', pick: 'payments', why: 'A Salvadoran bitcoin fintech with the first crypto Mastercard in the country. Be the official bitcoin payments partner, in front of local families and the investors from Plan ₿ Forum.' },
    athena:     { name: 'Athena Bitcoin', pick: 'supporting', why: 'Put an Athena ATM at the arena, cash in and bitcoin out where 3,000 people pay, and your name on the partner banner and stage.' },
    bitkit:     { name: 'Bitkit', pick: 'supporting', why: 'Bitkit launched at Plan ₿ Forum. Bring it to the Sunday after: your name on the partner banner, and a download-at-the-gate moment for the international crowd.' },
    authenticdoc: { name: 'AuthenticDoc', pick: 'supporting', logo: 'authenticdoc-white.png', why: 'Born in El Salvador, made for the world. So is this rodeo. Put AuthenticDoc on the partner banner, the site and the stage, in front of Salvadoran families and the Plan ₿ Forum crowd. And one idea to do together: the champion of the night gets a certificate signed with AuthenticDoc, and anyone can check it for themselves.' },
    fedi:       { name: 'Fedi', pick: 'supporting', why: 'Fedi is built for communities: people who already trust each other, looking after their bitcoin together. Come and meet one that does it with cattle. Salvadoran ranching families and the Plan ₿ Forum crowd, 3,000 people expected in one arena. Put Fedi on the partner banner, the site and the stage.' },
    relai:      { name: 'Relai', pick: 'supporting', why: 'You saw the first one. The next is planned four times bigger, with the Plan ₿ Forum crowd in the stands. You help Europeans save in bitcoin: come and meet people who save in cattle. Put Relai on the partner banner, the site and the stage, or take a named moment while they are open.' },
    synonym:    { name: 'Synonym', pick: 'supporting', why: 'You are building the Atomic Economy: people dealing directly with each other, without big banks or big tech in the middle. Come and see one with bulls in it. Salvadoran ranchers and producers sell straight to the crowd, paid in bitcoin, the day after Plan ₿ Forum. Put Synonym on the partner banner, the site and the stage.' },
    sazmining:  { name: 'Sazmining', pick: 'supporting', title: 'Thank you, Sazmining.', why: 'You backed the first rodeo. Edition 1 partners choose before anyone else, until 19 December: stay on as a Supporting partner, or take one of the named moments while they are open. This time the Plan ₿ Forum crowd is in the stands too.' },
    braiins:    { name: 'Braiins', pick: 'battle', why: 'A tug-of-war is proof of work. Put your name on the loudest moment of edition 1: "The Battle of the Night, proof of work by Braiins". The winning team goes home with Braiins Mini Miners, and you show them at the Bitcoin corner to the Plan ₿ Forum crowd and Salvadoran families.' },
    amityage:   { name: 'AmityAge', pick: 'supporting', why: 'You want to teach 100 million people about Bitcoin by 2030. Come and teach a rodeo. As a Supporting partner, you run the Bitcoin corner with your educators: "Your first bitcoin payment, with AmityAge", where Salvadoran families get help with a wallet and pay for something real, with the Plan ₿ Forum crowd around them.' },
    bitbrand:   { name: 'BitBrand', pick: 'supporting', title: 'The Branding Station', why: 'Hats, boots and belts, branded with Bitcoin by BitBrand. Live, at Lake Ilopango, the day after Plan ₿ Forum.',
      idea: {
        top: 'Leave your mark on the rodeo', eyebrow: 'Our idea for you, BitBrand', link: 'See the package',
        shots: [['img/ideas/bitbrand-stall-v1.jpg', 'A market stall with the BitBrand name on it'], ['img/ideas/bitbrand-hat-v1.jpg', 'A cowboy hat being branded at the counter']],
        caption: '3D idea of your stall',
        points: [
          ['Your own stall', 'In the market, next to the hats and boots and The Bitcoin Hardware Store. Buy a hat next door, get it branded at yours. You sell your products and keep your sales.'],
          ['Branding, live', 'People bring their own hats, boots and belts, and you brand them at the counter while everyone watches. Straw hats get a branded leather patch.']
        ],
        pkg: { name: 'The Branding Station', price: '$5,000', extra: '6 VIP passes', gets: ['The only branding stall at the rodeo', 'Your name announced live', 'Clips for your channels', 'Your logo on the banner and the site', 'A thank-you on stage and on X'] },
        dates: [['This month', 'Tell us if you like the idea, so there is time to prepare'], ['8 January', 'Your logo in for print'], ['Mid-January', 'Your irons and products on their way, with time for customs']]
      } },
    uglycash:   { name: 'Ugly Cash', pick: 'supporting', why: 'Your customers are the Salvadoran families in the stands. Be with them on the partner banner, the site and the stage.' },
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
    document.getElementById('for-title').textContent = p.title || ('Prepared for ' + p.name);
    document.getElementById('for-eyebrow').textContent = p.title ? 'Edition 2 renewal' : 'A proposal for ' + p.name;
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
