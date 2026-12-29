(() => {
  const lang = document.documentElement.lang
  const copy = {
    en: {
      label: 'Orbit · In development', title: 'Daily rewards', link: 'Rewards',
      intro: 'Each day you beat the Daily challenge counts once. You can skip days without losing progress.',
      items: [
        ['Day 7','Golden Atom','Give your atom a golden glow.'],
        ['Day 14','Cosmic Trail','Leave a streak of color behind every shot.'],
        ['Day 30','Aurora','Light up the orbits on your home screen.']
      ],
      tip: 'Switch each reward on or off in the Shop without changing your atom.',
      captions: ['Orbit in action','Daily challenge','Daily rewards','Aurora on Home'],
      alt: ['A golden atom with a Cosmic Trail flies toward the gate in Orbit.', 'Six Daily wins and one more to unlock Golden Atom.', 'The Shop with all three Daily rewards turned on.', 'Aurora adds color to the rings around the planet on the home screen.'],
      arrows: ['Previous screenshot','Next screenshot']
    },
    es: {
      label: 'Orbit · En desarrollo', title: 'Premios diarios', link: 'Premios',
      intro: 'Cada día que superes el reto diario cuenta una vez. Si te saltas un día, no pierdes tu progreso.',
      items: [
        ['Día 7','Átomo dorado','Dale un brillo dorado a tu átomo.'],
        ['Día 14','Estela cósmica','Deja una estela de colores con cada disparo.'],
        ['Día 30','Aurora','Ilumina las órbitas de la pantalla de inicio.']
      ],
      tip: 'Activa o desactiva cada premio en la tienda sin cambiar de átomo.',
      captions: ['Orbit en acción','Reto diario','Premios diarios','Aurora en el inicio'],
      alt: ['Un átomo dorado deja una estela de colores al disparar en Orbit.', 'Tras seis victorias en el reto diario, falta una para conseguir el Átomo dorado.', 'Los tres premios diarios están activados en la tienda.', 'Aurora ilumina los anillos del planeta en la pantalla de inicio.'],
      arrows: ['Captura anterior','Captura siguiente']
    },
    ar: {
      label: 'Orbit · قيد التطوير', title: 'مكافآت يومية', link: 'المكافآت',
      intro: 'يُحسب لك يوم واحد في التقويم عند الفوز بالتحدي اليومي، ولا يشترط أن تكون أيام الفوز متتالية.',
      items: [
        ['اليوم 7','الذرة الذهبية','أضف بريقًا ذهبيًا إلى ذرّتك.'],
        ['اليوم 14','الأثر الكوني','اترك أثرًا ملوّنًا خلف كل طلقة.'],
        ['اليوم 30','الشفق','أضئ المدارات على الشاشة الرئيسية.']
      ],
      tip: 'يمكنك تفعيل كل مكافأة أو إيقافها في المتجر دون تغيير ذرّتك.',
      captions: ['اللعب في Orbit','التحدي اليومي','مكافآت يومية','الشفق في الرئيسية'],
      alt: ['ذرّة ذهبية تترك أثرًا ملوّنًا في طريقها نحو البوابة.', 'بعد ستة انتصارات في التحدي اليومي، بقي انتصار واحد لفتح الذرة الذهبية.', 'المكافآت اليومية الثلاث مفعّلة في المتجر.', 'الشفق يضيء حلقات الكوكب على الشاشة الرئيسية.'],
      arrows: ['الصورة السابقة','الصورة التالية']
    }
  }[lang]
  const section = document.getElementById('rewards')
  document.querySelectorAll('[data-reward]').forEach(node => node.textContent = copy[node.dataset.reward])
  for (const [day,name,description] of copy.items) {
    const li = document.createElement('li')
    li.innerHTML='<span class="reward-icon" aria-hidden="true"></span><div><strong></strong><span></span></div><b></b>'
    li.querySelector('b').textContent = day
    li.querySelector('strong').textContent = name
    li.querySelector('div span').textContent = description
    section.querySelector('ul').append(li)
  }
  const slides = ['shot','calendar','all','aurora'].map((name,i) => {
    const image = new Image(640,1136)
    image.alt = copy.alt[i]
    image.src = 'assets/' + lang + '-' + name + '.png'
    image.hidden = true
    document.getElementById('reward-screens').append(image)
    return image
  })
  let current = 0
  function show(index) {
    current = (index + slides.length) % slides.length
    slides.forEach((image,i) => image.hidden = i !== current)
    section.querySelector('figcaption span').textContent = copy.captions[current]
  }
  section.querySelectorAll('button').forEach((button,i) => {
    button.setAttribute('aria-label',copy.arrows[i])
    button.onclick = () => show(current + (i ? 1 : -1))
  })
  show(0)
  section.hidden = false
})()
