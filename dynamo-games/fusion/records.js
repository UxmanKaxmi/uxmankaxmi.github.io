// Only the two platform aggregates are public. No analytics SDK runs on this page.
(() => {
  const lang = document.documentElement.lang
  const copy = {
    en: {
      players: 'Estimated players', through: 'Through', live: 'Highest reported scores · Updated daily',
      error: 'Scores are temporarily unavailable. Please check back later.'
    },
    es: {
      nav: 'Récords', mode: 'Arcade', title: 'Récords mundiales',
      lead: '¿Cuántos aciertos seguidos puedes conseguir antes de fallar?',
      waiting: 'A la espera de la primera puntuación', iosOnly: 'La versión 6 solo usa Game Center',
      pending: 'Las puntuaciones de Arcade en Android cuentan para los récords mundiales.',
      world: 'Récord mundial', players: 'Jugadores estimados', through: 'Hasta el',
      note: 'Mostramos las mejores puntuaciones de Arcade y el número estimado de jugadores según los informes de juego. Solo cuentan las partidas con al menos un acierto. Las clasificaciones del juego son independientes.',
      live: 'Mejores puntuaciones recibidas · Actualización diaria', privacy: 'Cómo funciona',
      error: 'Las puntuaciones no están disponibles en este momento. Vuelve a intentarlo más tarde.'
    },
    ar: {
      nav: 'الأرقام القياسية', mode: 'أركيد', title: 'الأرقام القياسية العالمية',
      lead: 'كم إصابة متتالية يمكنك تحقيقها قبل أول إخفاق؟',
      waiting: 'بانتظار وصول أول نتيجة', iosOnly: 'الإصدار ٦ يستخدم Game Center فقط',
      pending: 'تُحتسب نتائج أركيد على أندرويد ضمن الأرقام القياسية العالمية.',
      world: 'الرقم العالمي', players: 'العدد التقديري للاعبين', through: 'حتى',
      note: 'نعرض أعلى نتائج أركيد والعدد التقديري للاعبين من تقارير اللعب. نحتسب فقط الجولات التي شهدت إصابة واحدة على الأقل. قوائم الصدارة داخل اللعبة مستقلة عن هذه الأرقام.',
      live: 'أعلى النتائج التي وصلتنا · تحديث يومي', privacy: 'كيف يعمل ذلك؟',
      error: 'النتائج غير متاحة مؤقتًا. يرجى المحاولة لاحقًا.'
    }
  }[lang]
  for (const node of document.querySelectorAll('[data-record]')) {
    const value = copy[node.dataset.record]
    if (value) node.textContent = value
  }
  const status = document.querySelector('.record-status')
  const number = new Intl.NumberFormat(lang)
  const day = new Intl.DateTimeFormat(lang, {dateStyle:'medium',timeZone:'UTC'})
  function render(data) {
    const records = ['android', 'ios'].map(key => [document.getElementById(key), data[key]])
      .filter(([, r]) => r !== null)
    for (const [, r] of records) {
      if (!Number.isSafeInteger(r.score) || r.score < 1 || r.score > 10000 ||
          !Number.isSafeInteger(r.players) || r.players < 1 ||
          !/^\d{4}-\d{2}-\d{2}$/.test(r.through) ||
          new Date(r.through).toISOString().slice(0,10) !== r.through) throw Error('Invalid record')
    }
    if (!records.length) return
    for (const [panel, r] of records) {
      const score = panel.querySelector('bdi')
      score.textContent = number.format(r.score)
      score.hidden = false
      const count = document.createElement('strong')
      count.textContent = number.format(r.players)
      panel.querySelector('p').replaceChildren(copy.players, count)
      const date = panel.querySelector('small')
      date.textContent = copy.through + ' ' + day.format(new Date(r.through))
      date.hidden = false
    }
    const world = document.querySelector('.world-value')
    world.querySelector('bdi').textContent = number.format(Math.max(...records.map(([,r]) => r.score)))
    document.querySelector('.prize .cup').style.display = 'none'
    world.hidden = false
    status.textContent = copy.live
  }
  fetch('records.json', {cache:'no-cache', credentials:'omit', redirect:'error'})
    .then(response => {
      if (!response.ok) throw Error('Records unavailable')
      return response.json()
    })
    .then(render)
    .catch(() => {
      document.querySelector('.scoreboard').hidden = true
      status.textContent = copy.error
    })
})()
