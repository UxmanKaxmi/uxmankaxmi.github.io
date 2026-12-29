// Keep the landing page independent of the support page's translations.
(() => {
  const query = new URL(location.href)
  const requested = (query.searchParams.get('lang') || navigator.language || 'en').toLowerCase().split('-')[0]
  const lang = ['es', 'ar'].includes(requested) ? requested : 'en'
  const copy = {
    es: {
      how: 'Cómo jugar', atoms: 'Átomos', faq: 'Preguntas', help: 'Ayuda', download: 'Descargar',
      by: "Fusion.io · Avance de Orbit", tap: 'Un toque.', timing: 'El momento justo.',
      intro: "Toca cuando la chispa dorada llegue a la zona. Atrapa la primera en Azur y prueba a capturar dos a la vez en Brasa.",
      try: "Jugar a Orbit", watch: "Tráiler de Arcade", preview: "Modo Arcade en Android",
      orbit: 'Orbit · En desarrollo',
      spark: 'Atrapa tu primera chispa', sparkText: 'Toca la pantalla cuando la chispa dorada entre en la zona. Atrapa las tres chispas para superar el nivel 1.',
      double: 'Atrapa dos con un toque', doubleText: 'En los niveles con dos órbitas, espera a que brillen las dos zonas. Un solo toque atrapa ambas chispas.',
      planet: 'Desbloquea tu primer planeta', planetText: 'Supera los seis primeros niveles para desbloquear Azur. En el mapa, toca «Mostrar en Inicio» para verlo en la pantalla de inicio.',
      choose: 'Elige tu átomo', collection: 'La colección', questions: 'Preguntas frecuentes', support: 'Pedir ayuda',
      q1: "¿Cómo consigo un acierto perfecto en Orbit?", a1: "Toca cuando la chispa esté en el centro de la zona iluminada. Un acierto perfecto suma un punto extra al combo.",
      q2: '¿Qué cambia al elegir otro átomo?', a2: 'En Android, los seis átomos tienen la misma velocidad y zona de impacto. En Fusion 6 para iOS, empieza con el blanco, desbloquea el morado o compra el rojo.',
      q3: '¿La demo cuenta para mi puntuación?', a3: "La demo de Orbit incluye los niveles 1 y 7. No afecta a tus puntuaciones, vidas ni desbloqueos en el móvil.",
      again: '¿Otro disparo?', get: 'Descargar Fusion.io', privacy: 'Privacidad y eliminación de datos',
      language: 'Idioma', close: 'Cerrar',
      shots: ["Una chispa dorada en la zona iluminada bajo el planeta azul del nivel 1.", "Dos chispas alineadas en las zonas iluminadas de las dos órbitas en el nivel 7.", "El mapa de Azur con seis niveles superados y el botón Mostrar en Inicio."]
    },
    ar: {
      how: 'طريقة اللعب', atoms: 'الذرات', faq: 'الأسئلة', help: 'الدعم', download: 'تنزيل',
      by: "Fusion.io · معاينة Orbit", tap: 'لمسة واحدة.', timing: 'في الوقت المناسب.',
      intro: "اضغط عندما تصل الشرارة الذهبية إلى البوابة. التقط شرارتك الأولى حول أزور ثم جرّب التقاط شرارتين معًا.",
      try: "جرّب Orbit", watch: "فيديو الأركيد", preview: "اللعب في نمط الأركيد على أندرويد",
      orbit: 'Orbit · قيد التطوير',
      spark: 'التقط شرارتك الأولى', sparkText: 'اضغط في أي مكان عندما تدخل الشرارة الذهبية البوابة. التقط الشرارات الثلاث لإكمال المستوى الأول.',
      double: 'التقط شرارتين بضغطة واحدة', doubleText: 'في المستويات ذات المدارين، انتظر حتى تضيء البوابتان معًا. اضغط مرة واحدة لالتقاط الشرارتين.',
      planet: 'افتح كوكبك الأول', planetText: 'أكمل المستويات الستة الأولى لفتح كوكب أزور. اضغط على «اعرضه في الرئيسية» في الخريطة ليظهر على الشاشة الرئيسية.',
      choose: 'اختر ذرتك', collection: 'مجموعة الذرات', questions: 'أسئلة شائعة', support: 'اطلب المساعدة',
      q1: "كيف أحقق إصابة مثالية في Orbit؟", a1: "اضغط عندما تتوسط الشرارة البوابة المضيئة. تضيف الإصابة المثالية نقطة إضافية إلى سلسلتك.",
      q2: 'هل يؤثر اختيار الذرة على اللعب؟', a2: 'على أندرويد، تتساوى الذرات الست في السرعة ومساحة الإصابة. في الإصدار ٦ على آيفون وآيباد، ابدأ بالذرة البيضاء وافتح البنفسجية أو اشترِ الحمراء.',
      q3: 'هل تُضاف نقاط التجربة إلى رصيدي؟', a3: "تشمل تجربة Orbit المستويين الأول والسابع. لا تتغير نتائجك أو محاولاتك أو مكافآتك في لعبة الهاتف.",
      again: 'محاولة أخرى؟', get: 'تنزيل Fusion.io', privacy: 'الخصوصية وحذف البيانات',
      language: 'اللغة', close: 'إغلاق',
      shots: ["شرارة ذهبية داخل البوابة المضيئة أسفل الكوكب الأزرق في المستوى الأول.", "شرارتان في البوابتين المضيئتين على المدارين في المستوى السابع.", "خريطة أزور بعد إكمال المستويات الستة مع زر «اعرضه في الرئيسية»."]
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
      el.src = 'assets/' + lang + '-' + el.dataset.shot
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
