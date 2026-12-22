(function () {
  // Personal versions: ?for=<key> opens with a note and highlights the suggested package.
  var P = {
    tether:     { name: 'Tether', pick: 'presenting', why: 'Tether eligió El Salvador como su casa. Como patrocinador presentador, su marca es la que cada asistente ve, desde la entrada hasta el portón de la arena, la noche en que el público del Plan ₿ conoce el país.' },
    bitfinex:   { name: 'Bitfinex', pick: 'boats', why: 'Bitfinex ya trae su Securities Day a El Salvador durante la semana del Plan ₿. Las Lanchas del Atardecer ponen su marca en los paseos por el lago que todos fotografían.' },
    fulgur:     { name: 'Fulgur Ventures', pick: 'fire', why: 'Ustedes apoyan a las empresas que construyen en El Salvador. Quédense con el Anillo de Fuego, el momento que todos graban, y usen sus pases VIP para invitar a los fundadores de su portafolio.' },
    clubcocal:  { name: 'Club Cocal', pick: 'presenting', title: 'Gracias, Club Cocal.', why: 'Ustedes apoyaron la primera edición como patrocinador principal. Antes que nadie, pueden escoger cualquier paquete de la segunda, incluido el de patrocinador presentador.' },
    bitdriver:  { name: 'BitDriver', pick: 'shuttles', title: 'Bienvenidos de vuelta, BitDriver.', why: 'Dijeron que estaban listos para 2027. Quédense con los Shuttles, ahora directos desde el Plan ₿ y con el último viaje después del cierre.' },
    bitcoinlife:{ name: 'Bitcoin Life', pick: 'heli', title: 'Bienvenidos de vuelta, Bitcoin Life.', why: 'Su helicóptero y sus lanchas fueron de lo mejor de la primera edición. El Helicóptero es suyo primero: en la segunda edición será una mejora VIP con su marca en cada vuelo.' },
    pepsi:      { name: 'Pepsi El Salvador', pick: 'drinks', why: '3,000 personas, familias salvadoreñas y el público del Plan ₿ Forum, bajo el sol de la tarde y hasta la noche, con un solo menú de bebidas. Sea el refresco y el agua oficiales del rodeo.' },
    mitsubishi: { name: 'Mitsubishi El Salvador', pick: 'vehicle', why: 'Ganaderos y familias del mundo ganadero, la gente que maneja pickup todos los días, y 3,000 personas en las graderías. Sea el vehículo oficial: la L200 en exhibición en la entrada y su marca en todo el rodeo.' },
    cassa:      { name: 'Grupo CASSA', pick: 'presenting', why: 'Sesenta años de azúcar y energía salvadoreña, de Izalco a Chaparrastique. Como patrocinador presentador, su marca es la del día en que la cultura ganadera del país se encuentra con un público internacional.' },
    lasalud:    { name: 'La Salud', pick: 'supporting', why: 'Una cooperativa ganadera y la leche que conoce cada familia salvadoreña. Sea el lácteo oficial del rodeo: su logo con los patrocinadores, y Leche Salud y Chocolatina para las familias en las graderías.' },
    lactolac:   { name: 'Lactolac', pick: 'vip', why: 'Su queso en la parrilla. Quédense con la Parrilla VIP y los Bares, donde conferencistas e inversionistas pasan la noche, con Lactolac en cada hamburguesa que sale del fuego.' },
    campestre:  { name: 'Grupo Campestre', pick: 'fireworks', why: 'De San Miguel para todo el país. Quédense con los Fuegos Artificiales, el momento que ilumina el cielo sobre la arena, y lleven Pollo Campestre a las familias en las graderías.' },
    aliansa:    { name: 'ALIANSA', pick: 'battle', why: 'Los ganaderos que alimentan su ganado con Aliansa llenan estas graderías. Quédense con la Batalla de la Noche, el momento en que el público gritó más fuerte, frente al gremio ganadero y los visitantes internacionales.' },
    fertica:    { name: 'Grupo FERTICA', pick: 'supporting', why: 'Los agricultores y ganaderos que ustedes atienden, en una sola arena y con visitantes internacionales. Súmense como patrocinador de apoyo: su logo en el banner, un agradecimiento en tarima y pases VIP para sus clientes.' },
    agrosania:  { name: 'Agrosania', pick: 'local', why: 'Una empresa agroindustrial familiar salvadoreña en una fiesta del campo. Súmense como patrocinador local, o en especie con su cerdo para la parrilla o su café para la carpa VIP.' },
    excel:      { name: 'Excel (Toyota and Mitsubishi)', pick: 'vehicle', why: 'La Hilux y la L200 son las pickups que maneja el mundo ganadero. Sea el vehículo oficial frente a 3,000 personas, ganaderos y el público del Plan ₿ Forum: sus pickups en exhibición en la entrada y su marca en todo el rodeo.' },
    toyota:     { name: 'Toyota', pick: 'presenting', title: 'Toyota en el rodeo', why: 'La Hilux es la pickup que maneja el mundo ganadero. Pongan su nombre en todo el rodeo: Renaissance Rodeo, presentado por Toyota, frente a 3,000 personas en el Lago de Ilopango.',
      idea: {
        solo: true,
        shots: [['img/ideas/toyota-lake-v1.jpg', 'El rodeo al atardecer en el Lago de Ilopango: la entrada, el mercado, la arena y lanchas en el lago']],
        caption: 'Idea en 3D del rodeo en el Lago de Ilopango',
        top: 'Renaissance Rodeo, presentado por Toyota', eyebrow: 'Nuestra idea para ustedes, Toyota', link: 'Ver la oferta',
        points: [
          ['Su nombre en el rodeo', 'Renaissance Rodeo, presentado por Toyota: en las entradas, el arco de entrada, el banner de la arena, el sitio y cada publicación.'],
          ['Su Hilux donde todos entran', 'Cada visitante pasa por la entrada, donde sus pickups están todo el día. Otra más está junto al corral, al lado de los toros.'],
          ['Su nombre en el premio principal', 'El campeón de monta de toros gana el premio Toyota, y su equipo lo entrega en la arena. Sus mejores clientes ven el rodeo desde su propio palco de patrocinador en las gradas.']
        ],
        pkg: { name: 'Patrocinador presentador y vehículo oficial', price: '$30,000', extra: '30 pases VIP', gets: ['Renaissance Rodeo, presentado por Toyota', 'La única marca de vehículos del rodeo', 'Su Hilux en exhibición en la entrada y junto al corral', 'Su nombre en el premio principal de monta de toros', 'Su propio palco de patrocinador en las gradas', 'Su logo desde las entradas hasta el escenario', 'Un momento en el micrófono de la arena', 'Primera opción para la edición 3'] },
        dates: [['Este mes', 'Dígannos si están dentro, para que haya tiempo de prepararlo'], ['8 de enero', 'Último día para confirmar, y su logo listo para imprenta. Solo una marca de vehículos puede ser el vehículo oficial.'], ['Mediados de enero', 'Dónde van las pickups y el premio con su nombre']]
      } },
    itzel:      { name: 'ITzel', pick: 'supporting', title: 'El lago es su casa. Que el rodeo empiece ahí.', why: 'Fundadores e inversionistas del Plan ₿ Forum vienen al rodeo, e ITzel acepta Bitcoin. Que vean el lago primero desde su tierra.',
      idea: {
        top: 'El rodeo empieza en ITzel', eyebrow: 'Nuestra idea para usted, Lori', link: 'Ver la idea',
        shots: [['img/ideas/itzel-booths-v1.jpg', 'Los stands de ITzel y Pro Lago lado a lado en el mercado'], ['img/ideas/itzel-model-v1.jpg', 'La maqueta de las casas y dos sillas para conversar']],
        caption: 'Idea en 3D de su stand',
        points: [
          ['Almuerzo en ITzel', 'Antes del rodeo, hasta 200 de nuestros invitados VIP almuerzan en su tierra al otro lado del lago. Ven los árboles, la península y las casas con sus propios ojos, con usted como anfitriona.'],
          ['Cruzar el lago en lancha', 'Después del almuerzo, sus lanchas los llevan por el Lago de Ilopango hasta el rodeo, con luz de día.'],
          ['Su stand de ITzel en el mercado', 'Un stand en el mercado con una maqueta de las casas y dos sillas, para sentarse a conversar con quienes se acerquen.'],
          ['Pro Lago a su lado, como invitado', 'Justo al lado de su stand, Pro Lago recibe un stand de nuestra parte, como regalo. El rodeo vive en el lago, y queremos ayudar a cuidarlo.'],
          ['Todo lo que recibe un aliado', 'Su logo en el banner y el sitio, un agradecimiento en el escenario y en X, 10 pases VIP, fotos y clips, un informe de resultados en febrero y primera opción para la edición 3.']
        ],
        pkg: { name: 'Almuerzo, lanchas y su stand', price: '$10,000', extra: 'Más el almuerzo y las lanchas', gives: ['Almuerzo en ITzel para nuestros invitados VIP, hasta 200', 'Sus lanchas para llevarlos al otro lado del lago', '$10,000 para el rodeo'], gets: ['Su stand de ITzel en el mercado', 'Su logo en el banner y el sitio', 'Un agradecimiento en el escenario y en X', '10 pases VIP para su equipo', 'Fotos, clips y un informe de resultados en febrero'] },
        dates: [['Antes del 30 de diciembre', 'Díganos si le gusta la idea, para que haya tiempo de prepararlo'], ['8 de enero', 'Su logo listo para imprenta'], ['Mediados de enero', 'La lista de invitados del almuerzo, el muelle y la hora de llegada']]
      } },
    grupoq:     { name: 'Grupo Q (Nissan)', pick: 'vehicle', title: 'Nissan en el rodeo', why: 'La Frontier es la pickup que manejan los ganaderos de las gradas. Pónganla frente a 3,000 personas en un rodeo salvadoreño en el Lago de Ilopango, con su nombre en los premios.',
      idea: {
        top: 'Lleguen al rodeo con Nissan', eyebrow: 'Nuestra idea para ustedes, Grupo Q', link: 'Ver las tres opciones',
        points: [
          ['Su Frontier donde todos entran', 'Cada visitante pasa por la entrada. Sus pickups están ahí todo el día, y con la opción mayor otra más junto al corral, al lado de los toros.'],
          ['Su nombre en los premios', 'Los jinetes compiten por premios. Pongan su nombre en uno, y su equipo lo entrega en la arena, frente a las gradas.'],
          ['Su propio palco en las gradas', 'Traigan a sus mejores clientes como invitados VIP y vean el rodeo desde su propio palco de patrocinador en las gradas, con sombreros o pañuelos con su logo.']
        ],
        pkgs: [
          { name: 'Vehículo oficial', price: '$15,000', extra: '10 pases VIP', gets: ['La única marca de vehículos del rodeo', 'Su Frontier en la entrada y el corral', 'Premio principal con su nombre', 'Su propio palco de patrocinador en las gradas', 'Sombreros o pañuelos con su logo', 'Logo en el arco y el banner', 'Lugar destacado en el sitio, con enlace', 'Solo su logo al abrir y cerrar nuestro video, o en nuestros reels', 'Fotos profesionales para su marca', 'Cuenta regresiva conjunta en redes', 'Su nombre en boca del animador toda la noche'] },
          { name: 'Aliado de premios', price: '$10,000', extra: '6 pases VIP', gets: ['Su Frontier en exhibición en la entrada', 'Su nombre en el premio de un concurso, como la Batalla de la Noche', 'Su logo en el banner de la arena y el sitio', 'Varias menciones del animador'] },
          { name: 'Aliado de entrada', price: '$5,000', extra: '4 pases VIP', gets: ['Su Frontier en exhibición en la entrada', 'Su logo en el banner de aliados y el sitio', 'Un agradecimiento en el escenario'] }
        ],
        dates: [['Este mes', 'Dígannos qué opción les gusta, para que haya tiempo de prepararlo'], ['8 de enero', 'Su logo listo para imprenta'], ['Mediados de enero', 'Dónde van las pickups y qué premio lleva su nombre']]
      } },
    laconstancia:{ name: 'La Constancia (Pilsener)', pick: 'beer', why: 'Pilsener y cumbia, en un rodeo salvadoreño, con 3,000 personas desde las 2 de la tarde hasta la noche. Sea la cerveza oficial: la única en cada bar y en la carpa VIP.' },
    bancoagricola:{ name: 'Banco Agrícola', pick: 'bank', why: 'El banco de los agricultores y ganaderos salvadoreños, en el rodeo del país, frente al público internacional del Plan ₿ Forum. Sea el banco oficial: su marca en las entradas y en las cajas.' },
    cuscatlan:  { name: 'Banco Cuscatlán', pick: 'bank', why: '3,000 personas de dos mundos en una arena: familias salvadoreñas y el público bitcoiner internacional del Plan ₿ Forum. Sea el banco oficial: su marca en las entradas y en las cajas.' },
    davivienda: { name: 'Banco Davivienda', pick: 'bank', why: '3,000 personas de dos mundos en una arena: familias salvadoreñas y el público bitcoiner internacional del Plan ₿ Forum. Sea el banco oficial: su marca en las entradas y en las cajas.' },
    tigo:       { name: 'Tigo El Salvador', pick: 'telecom', why: '3,000 personas grabando la misma noche, y cada video sale por una red. Sea la red oficial: su señal y wifi en la arena, y su nombre en cada transmisión.' },
    claro:      { name: 'Claro El Salvador', pick: 'telecom', why: '3,000 personas grabando la misma noche, y cada video sale por una red. Sea la red oficial: su señal y wifi en la arena, y su nombre en cada transmisión.' },
    blink:      { name: 'Blink', pick: 'payments', why: 'El público del Plan ₿ Forum y las familias salvadoreñas pagando en bitcoin en los mismos bares. Sea el socio oficial de pagos en bitcoin: cada bar, parrilla y puesto con su app.' },
    strike:     { name: 'Strike', pick: 'payments', why: 'El público del Plan ₿ Forum y las familias salvadoreñas pagando en bitcoin en los mismos bares. Sea el socio oficial de pagos en bitcoin: cada bar, parrilla y puesto con su app.' },
    planbnetwork:{ name: 'Plan ₿ Network', pick: 'vip', why: 'Ustedes enseñan bitcoin al mundo, y el rodeo es donde El Salvador muestra que vive con él. Quédense con la Parrilla VIP y los Bares, donde los conferencistas e inversionistas del Plan ₿ Forum pasan la noche, y reciban ahí a su comunidad con 10 pases VIP.' },
    galoy:      { name: 'Galoy', pick: 'payments', why: 'Galoy nació en la costa salvadoreña con Bitcoin Beach. Traigan Blink a casa: sean el socio oficial de pagos en bitcoin, con cada bar, parrilla y puesto en Blink frente a 3,000 personas y el público del Plan ₿ Forum.' },
    silentlink: { name: 'Silent.Link', pick: 'telecom', why: 'Miles de bitcoiners llegan para Plan ₿ Forum y necesitan datos desde que aterrizan. Sean la red oficial del público internacional: un QR de eSIM Silent.Link en la entrada, pagado en bitcoin, y su nombre en cada transmisión y publicación desde la arena.' },
    jan3: { name: 'JAN3', pick: 'fire', why: 'JAN3 está registrada en El Salvador y AQUA une bitcoin y USDT en una sola billetera, justo nuestros dos públicos. Patrocinen el Anillo de Fuego la noche después de Plan ₿ Forum, con 10 pases VIP para sus usuarios y aliados.' },
    wenia: { name: 'Wenia', pick: 'bank', why: 'Wenia está registrada en El Salvador y es parte del mismo grupo que Banco Agrícola. Sean el banco oficial de la noche donde el mundo bitcoin se encuentra con las familias salvadoreñas, junto con Banco Agrícola.' },
    okx: { name: 'OKX', pick: 'presenting', why: 'OKX está registrada en El Salvador. Háganlo visible: Renaissance Rodeo, presentado por OKX, el domingo después de Plan ₿ Forum, frente a 3,000 personas de ambos mundos.' },
    whitebit: { name: 'WhiteBIT', pick: 'fire', why: 'WhiteBIT acaba de registrarse en El Salvador. Lleguen con un momento que todos graban: el Anillo de Fuego, la noche después de Plan ₿ Forum.' },
    nexbridge: { name: 'NexBridge', pick: 'supporting', why: 'NexBridge está registrada en El Salvador y construye sobre los mismos rieles que el público de Plan ₿. Su nombre en el banner de aliados y el escenario, frente a los inversionistas del foro.' },
    roxom: { name: 'Roxom', pick: 'supporting', why: 'Roxom está registrada en El Salvador. Estén en el evento bitcoin al que sí van los locales: banner de aliados, sitio y agradecimiento en el escenario.' },
    ibex: { name: 'IBEX', pick: 'supporting', why: 'IBEX está registrada en El Salvador. Sus pagos Lightning frente a 3,000 personas: banner de aliados, escenario y cobros en un puesto.' },
    primexbt: { name: 'PrimeXBT', pick: 'vip', why: 'PrimeXBT está registrada en El Salvador. Reciban a los traders e inversionistas de Plan ₿ Forum en la Parrilla y los Bares VIP.' },
    hencorp: { name: 'Hencorp', pick: 'supporting', why: 'Hencorp es un grupo financiero salvadoreño con licencia de activos digitales. Sean el nombre local que une a los dos públicos: banner de aliados, sitio y escenario.' },
    modveon: { name: 'Modveon', pick: 'shuttles', why: 'Ustedes construyeron la app Sivar para los salvadoreños. Pónganla en sus manos en el rodeo: los Shuttles del foro a la arena, con pagos Sivar en los puestos.' },
    atlantida: { name: 'Banco Atlántida El Salvador', pick: 'bank', why: 'Un banco con licencia de activos digitales en El Salvador. Sean el banco oficial de la noche donde el mundo bitcoin se encuentra con las familias salvadoreñas: su marca en boletos y cajas, frente a 3,000 personas y el público de Plan ₿ Forum.' },
    binance: { name: 'Binance El Salvador', pick: 'shuttles', why: 'El primer exchange con licencia completa en El Salvador. Lleven a miles de personas de Plan ₿ Forum a la arena y de regreso: su nombre en cada shuttle y anunciado en vivo, un momento de relaciones públicas para su licencia local.' },
    bitso: { name: 'Bitso', pick: 'fireworks', why: 'Ustedes y Tether apoyan a emprendedores salvadoreños con The Push. Tráiganlos al domingo después de Plan ₿ Forum: patrocinen los Fuegos Artificiales, con sus emprendedores salvadoreños en el área VIP.' },
    aureo: { name: 'Aureo', pick: 'supporting', why: 'Acaban de obtener su licencia de proveedor de servicios bitcoin en El Salvador. Anúncienlo donde están los dos públicos: su logo en el banner de aliados y un agradecimiento en el escenario, frente al público de Plan ₿ Forum y 3,000 personas.' },
    b2binpay: { name: 'B2BinPay', pick: 'supporting', why: 'Dos licencias de activos digitales en El Salvador. Sean vistos como actor local: su logo en el banner de aliados y el sitio, y un agradecimiento en el escenario frente al público de Plan ₿ Forum.' },
    conamype: { name: 'CONAMYPE', pick: 'kind', why: 'El rodeo es un día de mercado para las micro y pequeñas empresas: 3,000 personas comprando comida, bebidas y artesanías. Únanse para traer a sus MYPE a los puestos, con crédito como aliado institucional.' },
    chivo:      { name: 'Chivo', pick: 'payments', why: 'Están relanzando Chivo para las familias salvadoreñas. Lancénlo donde 3,000 de ellas pagan todo: cada bar, parrilla y puesto con el nuevo Chivo, también frente al público de Plan ₿ Forum.' },
    mempool:    { name: 'Mempool', pick: 'boats', why: 'Trasladaron su sede a El Salvador y están contratando aquí. Patrocinen las Lanchas del Atardecer y que su equipo salvadoreño reciba la hora dorada en el lago, la noche después de Plan ₿ Forum.' },
    ditobanx:   { name: 'DitoBanx', pick: 'payments', why: 'Una fintech bitcoin salvadoreña con la primera tarjeta Mastercard cripto del país. Sean el socio oficial de pagos en bitcoin, frente a las familias locales y los inversionistas de Plan ₿ Forum.' },
    athena:     { name: 'Athena Bitcoin', pick: 'supporting', why: 'Pongan un cajero Athena en la arena, efectivo a bitcoin donde pagan 3,000 personas, y su nombre en el banner de aliados y en el escenario.' },
    bitkit:     { name: 'Bitkit', pick: 'supporting', why: 'Bitkit se lanzó en Plan ₿ Forum. Tráiganlo al domingo siguiente: su nombre en el banner de aliados y un momento para descargarlo en la entrada.' },
    authenticdoc: { name: 'AuthenticDoc', pick: 'supporting', logo: 'authenticdoc-white.png', why: 'Nacido en El Salvador. Hecho para el mundo. Igual que este rodeo. Pongan a AuthenticDoc en el banner de patrocinadores, el sitio y la tarima, frente a familias salvadoreñas y el público de Plan ₿ Forum. Y una idea para hacer juntos: el campeón de la noche recibe un certificado firmado con AuthenticDoc, y cualquiera puede comprobarlo.' },
    fedi:       { name: 'Fedi', pick: 'supporting', why: 'Fedi está hecha para comunidades: personas que ya confían entre sí y cuidan juntas su bitcoin. Vengan a conocer una que lo hace con ganado. Familias ganaderas salvadoreñas y el público de Plan ₿ Forum, 3,000 personas esperadas en una misma arena. Pongan a Fedi en el banner de aliados, el sitio y el escenario.' },
    relai:      { name: 'Relai', pick: 'supporting', why: 'Ustedes vieron la primera. La próxima está planeada cuatro veces más grande, con el público de Plan ₿ Forum en las gradas. Ustedes ayudan a los europeos a ahorrar en bitcoin: vengan a conocer a quienes ahorran en ganado. Pongan a Relai en el banner de aliados, el sitio y el escenario, o quédense con un momento mientras estén libres.' },
    synonym:    { name: 'Synonym', pick: 'supporting', why: 'Ustedes construyen la Economía Atómica: personas que tratan directamente entre sí, sin grandes bancos ni grandes tecnológicas en medio. Vengan a ver una con toros. Ganaderos y productores salvadoreños venden directo al público y cobran en bitcoin, el día después de Plan ₿ Forum. Pongan a Synonym en el banner de aliados, el sitio y el escenario.' },
    sazmining:  { name: 'Sazmining', pick: 'supporting', title: 'Gracias, Sazmining.', why: 'Ustedes apoyaron el primer rodeo. Los aliados de la primera edición escogen antes que nadie, hasta el 19 de diciembre: sigan como Aliado, o quédense con uno de los momentos mientras estén libres. Esta vez el público de Plan ₿ Forum también está en las gradas.' },
    braiins:    { name: 'Braiins', pick: 'battle', why: 'Un jalón de cuerda es prueba de trabajo. Pongan su nombre en el momento más ruidoso de la primera edición: «La Batalla de la Noche, prueba de trabajo por Braiins». El equipo ganador se lleva Braiins Mini Miners, y ustedes los muestran en el rincón Bitcoin al público de Plan ₿ Forum y a las familias salvadoreñas.' },
    amityage:   { name: 'AmityAge', pick: 'supporting', why: 'Ustedes quieren enseñar Bitcoin a 100 millones de personas para 2030. Vengan a enseñar en un rodeo. Como Aliado, llevan el rincón Bitcoin con sus educadores: «Tu primer pago en bitcoin, con AmityAge», donde las familias salvadoreñas reciben ayuda con su billetera y pagan algo de verdad, junto al público de Plan ₿ Forum.' },
    bitbrand:   { name: 'BitBrand', pick: 'supporting', title: 'La estación de marcado', why: 'Sombreros, botas y cinchos, marcados con Bitcoin por BitBrand. En vivo, en el Lago de Ilopango, el día después de Plan ₿ Forum.',
      idea: {
        top: 'Dejen su marca en el rodeo', eyebrow: 'Nuestra idea para ustedes, BitBrand', link: 'Ver el paquete',
        shots: [['img/ideas/bitbrand-stall-v1.jpg', 'Un puesto del mercado con el nombre de BitBrand'], ['img/ideas/bitbrand-hat-v1.jpg', 'Un sombrero vaquero marcado en el mostrador']],
        caption: 'Idea en 3D de su puesto',
        points: [
          ['Su propio puesto', 'En el mercado, junto a los sombreros y botas y a The Bitcoin Hardware Store. La gente compra un sombrero al lado y lo lleva a marcar al de ustedes. Ustedes venden sus productos y se quedan con sus ventas.'],
          ['Marcado en vivo', 'La gente trae sus sombreros, botas y cinchos, y ustedes los marcan en el mostrador, a la vista de todos. Los sombreros de paja llevan un parche de cuero marcado.']
        ],
        pkg: { name: 'La estación de marcado', price: '$5,000', extra: '6 pases VIP', gets: ['El único puesto de marcado del rodeo', 'Su nombre anunciado en vivo', 'Clips para sus canales', 'Su logo en el banner y en el sitio web', 'Agradecimiento en tarima y en X'] },
        dates: [['Este mes', 'Dígannos si les gusta la idea, para que haya tiempo de prepararlo'], ['8 de enero', 'Su logo listo para imprenta'], ['Mediados de enero', 'Sus hierros y productos en camino, con tiempo para la aduana']]
      } },
    uglycash:   { name: 'Ugly Cash', pick: 'supporting', why: 'Sus clientes son las familias salvadoreñas en las gradas. Estén con ellas en el banner de aliados, el sitio y el escenario.' },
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
        [['Usted da', k.gives], ['Usted recibe', k.gets]].forEach(function (s) { var side = el('div'), ul = el('ul', '', 'gets'); side.appendChild(el('h4', s[0])); s[1].forEach(function (t) { ul.appendChild(el('li', t)); }); side.appendChild(ul); both.appendChild(side); });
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
    document.getElementById('for-title').textContent = p.title || ('Preparado para ' + p.name);
    document.getElementById('for-eyebrow').textContent = p.title ? 'Renovación · Segunda edición' : 'Una propuesta para ' + p.name;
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
