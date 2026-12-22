// Keep the landing page independent of the support page's translations.
(() => {
  const query = new URL(location.href)
  const requested = (query.searchParams.get('lang') || navigator.language || 'en').toLowerCase().split('-')[0]
  const lang = ['es', 'ar'].includes(requested) ? requested : 'en'
  const copy = {
    es: {
      how: 'Cómo jugar', atoms: 'Átomos', faq: 'Preguntas', help: 'Ayuda', download: 'Descargar',
      by: 'Un juego de Dynamo Games', tap: 'Un toque.', timing: 'El momento justo.',
      intro: 'Observa el átomo. Dispara justo antes de que cruce tu trayectoria. ¿Cuánto durará tu racha?',
      try: 'Probar un tiro', watch: 'Ver tráiler', preview: 'Avance de la próxima actualización',
      fire: 'Calcula el momento', fireText: 'Toca para disparar hacia arriba. Adelántate un poco para que tu tiro alcance al átomo en movimiento.',
      daily: 'Acierta cinco veces seguidas', dailyText: 'El reto diario te propone un recorrido nuevo cada día. Si fallas, vuelve a intentarlo gratis tantas veces como quieras.',
      unlock: 'Desbloquea nuevos átomos', unlockText: 'Da en el centro dorado para lograr un tiro perfecto. Con tres tiros perfectos consigues a Trío y con 25, a Prisma.',
      choose: 'Elige tu átomo', collection: 'La colección', questions: 'Preguntas frecuentes', support: 'Pedir ayuda',
      q1: '¿Cómo consigo un tiro perfecto?', a1: 'Apunta al centro dorado del átomo en movimiento. Las partículas que lo rodean no cuentan. Practica aquí para calcular cuánto tarda en llegar el tiro.',
      q2: '¿Qué cambia al elegir otro átomo?', a2: 'Los seis átomos tienen la misma velocidad y zona de impacto. Elige el que tenga tu estela favorita.',
      q3: '¿La demo cuenta para mi puntuación?', a3: 'La demo es para practicar. Las puntuaciones y los desbloqueos se consiguen en el juego para móviles. El tráiler muestra la próxima actualización, así que tu versión puede verse diferente.',
      again: '¿Otro disparo?', get: 'Descargar Fusion.io', privacy: 'Privacidad y eliminación de datos',
      best: 'Récord', streak: 'Racha', shoot: 'Toca para disparar', language: 'Idioma', close: 'Cerrar',
      shots: ['Lanzamiento de un átomo','Reto diario','Prisma en la colección de átomos']
    },
    ar: {
      how: 'طريقة اللعب', atoms: 'الذرات', faq: 'الأسئلة', help: 'الدعم', download: 'تنزيل',
      by: 'لعبة من Dynamo Games', tap: 'لمسة واحدة.', timing: 'في الوقت المناسب.',
      intro: 'راقب الذرة. أطلق ذرتك قبل أن يعبر الهدف مسارك بلحظة. كم إصابة متتالية يمكنك تحقيقها؟',
      try: 'جرّب تسديدة', watch: 'شاهد العرض', preview: 'نظرة على التحديث القادم',
      fire: 'اختر لحظة الإطلاق', fireText: 'اضغط في أي مكان لتطلق ذرتك إلى الأعلى. أطلقها مبكرًا قليلًا لتصيب الهدف المتحرك.',
      daily: 'حقق خمس إصابات متتالية', dailyText: 'ينتظرك مسار جديد في التحدي اليومي كل يوم. أخطأت الهدف؟ أعد المحاولة مجانًا كما تشاء.',
      unlock: 'افتح ذرات جديدة', unlockText: 'أصب المركز الذهبي لتحقق إصابة مثالية. افتح ذرة ثلاثية بثلاث إصابات مثالية وذرة منشور بـ٢٥ إصابة مثالية.',
      choose: 'اختر ذرتك', collection: 'المجموعة', questions: 'أسئلة شائعة', support: 'اطلب المساعدة',
      q1: 'كيف أحقق إصابة مثالية؟', a1: 'صوّب نحو المركز الذهبي للذرة المتحركة. الجسيمات المضيئة حولها لا تُحسب. جرّب بضع تسديدات هنا لتعرف كم تستغرق ذرتك للوصول إلى الهدف.',
      q2: 'هل يؤثر اختيار الذرة على اللعب؟', a2: 'السرعة ومساحة الإصابة متساويتان لجميع الذرات الست. اختر الذرة التي يعجبك أثرها.',
      q3: 'هل تُضاف نقاط التجربة إلى رصيدي؟', a3: 'هذه التجربة للتدريب فقط. يمكنك تسجيل النقاط وفتح الذرات في لعبة الهاتف. يعرض الفيديو التحديث القادم، لذلك قد تبدو نسختك مختلفة.',
      again: 'محاولة أخرى؟', get: 'تنزيل Fusion.io', privacy: 'الخصوصية وحذف البيانات',
      best: 'الأفضل', streak: 'السلسلة', shoot: 'اضغط للإطلاق', language: 'اللغة', close: 'إغلاق',
      shots: ['إطلاق الذرة','التحدي اليومي','ذرة منشور في المجموعة']
    }
  }[lang]
  const $ = selector => document.querySelector(selector)
  const selector = $('select')
  selector.value = lang
  selector.onchange = () => {
    query.searchParams.set('lang', selector.value)
    location.assign(query)
  }
  if (copy) {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = 'Fusion.io • ' + copy.tap + ' ' + copy.timing
    selector.setAttribute('aria-label',copy.language)
    $('#lang-code').textContent = lang.toUpperCase()
    document.querySelectorAll('[data-t]').forEach(el => el.textContent = copy[el.dataset.t])
    document.querySelectorAll('.close').forEach(el => el.setAttribute('aria-label',copy.close))
    document.querySelectorAll('[data-shot]').forEach((el, i) => {
      el.src = 'assets/' + lang + '-' + el.dataset.shot + '.jpg'
      el.alt = copy.shots[i]
    })
    $('.explore').setAttribute('aria-label',copy.how)
    $('#cinema').setAttribute('aria-label',copy.watch)
    $('#practice').setAttribute('aria-label',copy.try)
  }
  document.querySelectorAll('[data-local]').forEach(el => {
    const link = new URL(el.href)
    link.searchParams.set('lang',lang)
    el.href = link.href
  })

  const screens = document.querySelectorAll('[data-shot]')
  const choices = document.querySelectorAll('#steps button')
  choices.forEach((button,i) => button.onclick = () => {
    choices.forEach((option, j) => {
      option.setAttribute('aria-pressed', i === j)
      screens[j].hidden = j !== i
    })
    if (matchMedia('(max-width:760px)').matches) $('#screens').scrollIntoView({block:'nearest'})
  })
})()
