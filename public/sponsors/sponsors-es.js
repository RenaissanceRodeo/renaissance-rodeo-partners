(function () {
  // Personal versions: ?for=<key> opens with a note and highlights the suggested package.
  var P = {
    tether:     { name: 'Tether', pick: 'presenting', why: 'Tether eligió El Salvador como su casa. Como patrocinador presentador, su marca es la que cada asistente ve, desde la entrada hasta el portón de la arena, la noche en que el público del Plan ₿ conoce el país.' },
    bitfinex:   { name: 'Bitfinex', pick: 'boats', why: 'Bitfinex ya trae su Securities Day a El Salvador durante la semana del Plan ₿. Las Lanchas del Atardecer ponen su marca en los paseos por el lago que todos fotografían.' },
    fulgur:     { name: 'Fulgur Ventures', pick: 'fire', why: 'Ustedes apoyan a las empresas que construyen en El Salvador. Quédense con el Anillo de Fuego, el momento que todos graban, y usen sus pases VIP para invitar a los fundadores de su portafolio.' },
    clubcocal:  { name: 'Club Cocal', pick: 'presenting', title: 'Gracias, Club Cocal.', why: 'Ustedes apoyaron la primera edición como patrocinador principal. Antes que nadie, pueden escoger cualquier paquete de la segunda, incluido el de patrocinador presentador.' },
    bitdriver:  { name: 'BitDriver', pick: 'shuttles', title: 'Bienvenidos de vuelta, BitDriver.', why: 'Dijeron que estaban listos para 2027. Quédense con los Shuttles, ahora directos desde el Plan ₿ y con el último viaje después del cierre.' },
    bitcoinlife:{ name: 'Bitcoin Life', pick: 'heli', title: 'Bienvenidos de vuelta, Bitcoin Life.', why: 'Su helicóptero y sus lanchas fueron de lo mejor de la primera edición. El Helicóptero es suyo primero: en la segunda edición será una mejora VIP con su marca en cada vuelo.' },
    pepsi:      { name: 'Pepsi El Salvador', pick: 'drinks', why: 'Cientos de familias salvadoreñas y visitantes de todo el mundo, desde el mediodía hasta la noche, con un solo menú de bebidas. Sea la bebida oficial del rodeo.' },
    mitsubishi: { name: 'Mitsubishi El Salvador', pick: 'vehicle', why: 'Ganaderos y familias del mundo ganadero, la gente que maneja pickup todos los días, en una sola arena. Ponga la L200 en el desfile de apertura.' },
    cassa:      { name: 'Grupo CASSA', pick: 'presenting', why: 'Sesenta años de azúcar y energía salvadoreña, de Izalco a Chaparrastique. Como patrocinador presentador, su marca es la del día en que la cultura ganadera del país se encuentra con un público internacional.' },
    lasalud:    { name: 'La Salud', pick: 'supporting', why: 'Una cooperativa ganadera y la leche que conoce cada familia salvadoreña. Sea el lácteo oficial del rodeo: su logo con los patrocinadores, y Leche Salud y Chocolatina para las familias en las graderías.' },
    lactolac:   { name: 'Lactolac', pick: 'vip', why: 'Su queso en la parrilla. Quédense con la Parrilla VIP y los Bares, donde conferencistas e inversionistas pasan la noche, con Lactolac en cada hamburguesa que sale del fuego.' },
    campestre:  { name: 'Grupo Campestre', pick: 'fireworks', why: 'De San Miguel para todo el país. Quédense con los Fuegos Artificiales, el momento que ilumina el cielo sobre la arena, y lleven Pollo Campestre a las familias en las graderías.' },
    aliansa:    { name: 'ALIANSA', pick: 'battle', why: 'Los ganaderos que alimentan su ganado con Aliansa llenan estas graderías. Quédense con la Batalla de la Noche, el momento en que el público gritó más fuerte, frente al gremio ganadero y los visitantes internacionales.' },
    fertica:    { name: 'Grupo FERTICA', pick: 'supporting', why: 'Los agricultores y ganaderos que ustedes atienden, en una sola arena y con visitantes internacionales. Súmense como patrocinador de apoyo: su logo en el banner, un agradecimiento en tarima y pases VIP para sus clientes.' },
    agrosania:  { name: 'Agrosania', pick: 'local', why: 'Una empresa agroindustrial familiar salvadoreña en una fiesta del campo. Súmense como patrocinador local, o en especie con su cerdo para la parrilla o su café para la carpa VIP.' }
  };
  var lang = document.getElementById('lang');
  if (lang && location.search) lang.href += location.search;
  var key = (new URLSearchParams(location.search).get('for') || '').toLowerCase();
  var p = P[key];
  if (p) {
    document.getElementById('for').hidden = false;
    document.getElementById('for-title').textContent = p.title || ('Preparado para ' + p.name);
    document.getElementById('for-eyebrow').textContent = p.title ? 'Renovación · Segunda edición' : 'Una propuesta para ' + p.name;
    document.getElementById('for-why').textContent = p.why;
    document.getElementById('for-link').href = '#pkg-' + p.pick;
    var card = document.getElementById('pkg-' + p.pick);
    if (card) card.classList.add('picked');
    document.title = 'Patrocine el Rodeo · ' + p.name;
  }
  var v = document.getElementById('reel');
  if (v && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); }
  var btn = document.getElementById('copy');
  if (btn) btn.addEventListener('click', function () {
    var text = document.getElementById('addr').textContent.trim();
    var done = function () { btn.textContent = 'Copiado'; setTimeout(function () { btn.textContent = 'Copiar correo'; }, 1800); };
    var fallback = function () { var r = document.createRange(); r.selectNodeContents(document.getElementById('addr')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Seleccionado, presione copiar'; };
    try { navigator.clipboard.writeText(text).then(done, fallback); } catch (e) { fallback(); }
  });
  var talk = document.getElementById('talk'), contact = document.getElementById('contact');
  if (talk && contact && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { talk.classList.toggle('away', es[0].isIntersecting); }, { threshold: 0.15 }).observe(contact);
  }
})();
