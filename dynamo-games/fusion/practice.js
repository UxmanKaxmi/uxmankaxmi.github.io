// Orbit browser preview. No storage or connection to player accounts.
(() => {
  const dialog = document.querySelector('#practice')
  const launch = document.querySelector('#launch')
  const ctx = launch.querySelector('canvas').getContext('2d')
  if (!ctx || !dialog.showModal) return
  const quiet = matchMedia('(prefers-reduced-motion: reduce)')
  const words = {
    en: {
      names: ['Pearl','Eclipse','Trinity','Nova','Prism','Sol'],
      how: ['Your first atom. Ready from the start.', 'Make 100 fusions across your runs.', 'Land three perfect shots.', 'Try the red trail for one run in the game before you buy.', 'Land 25 perfect shots.', 'In Orbit, reach a 5× combo. You can also win the Daily challenge on three different days.'],
    },
    es: {
      names: ['Perla','Eclipse','Trío','Nova','Prisma','Sol'],
      how: ['Tu primer átomo. Disponible desde el inicio.', 'Acumula 100 fusiones entre todas tus partidas.', 'Consigue tres tiros perfectos.', 'Prueba la estela roja durante una partida antes de comprar a Nova.', 'Consigue 25 tiros perfectos.', 'Logra un combo de 5× en Orbit o supera el reto diario en tres días distintos.'],
    },
    ar: {
      names: ['لؤلؤة','كسوف','ثلاثية','نوفا','منشور','شمس'],
      how: ['ذرتك الأولى. متاحة من البداية.', 'حقق ١٠٠ اندماج عبر جولاتك.', 'حقق ثلاث إصابات مثالية.', 'جرّب الأثر الأحمر لجولة واحدة في اللعبة قبل شراء نوفا.', 'حقق ٢٥ إصابة مثالية.', 'حقق سلسلة 5× في Orbit أو أكمل التحدي اليومي في ثلاثة أيام مختلفة.'],
    }
  }[document.documentElement.lang]
  const colors = ['#cfddff','#d9e4ff','#e3e7fc','#ff5743','#7ddcff','#ffaa42']
  const tau = Math.PI * 2
  function disc(c,x,y,r,fill) {
    c.fillStyle=fill
    c.beginPath()
    c.arc(x,y,r,0,tau)
    c.fill()
  }
  function ring(c,x,y,w,h,angle,color,weight) {
    c.beginPath()
    c.ellipse(x,y,w,h,angle,0,tau)
    c.strokeStyle=color
    c.lineWidth=weight
    c.stroke()
  }
  function glow(c,x,y,r,tint) {
    const g = c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,tint+'dd')
    g.addColorStop(.35,tint+'60')
    g.addColorStop(1,tint+'00')
    disc(c,x,y,r,g)
  }
  function atom(c,id,x,y,r) {
    c.save()
    c.translate(x,y)
    c.scale(r,r)
    glow(c,0,0,2.5,colors[id])
    const paint = c.createRadialGradient(-.4,-.48,.04,0,0,1)
    paint.addColorStop(0,'white')
    paint.addColorStop(.6,colors[id])
    paint.addColorStop(1,['#939ebb','white','white','#d22510','#739bff','#ff7811'][id])
    if(id===4) {
      for(let i=0;i<9;i++) {
        c.rotate(tau/9)
        c.beginPath()
        c.moveTo(0,0)
        c.lineTo(1,0)
        c.lineTo(Math.cos(tau/9),Math.sin(tau/9))
        c.fillStyle=['#85ddff','#a2a9ff','#d2ebff'][i%3]
        c.fill()
      }
      glow(c,0,0,.9,'#ffffff')
      ring(c,0,0,1.6,.42,.46,'#b5edff99',.028)
    } else disc(c,0,0,1,paint)
    if(id===1) {
      disc(c,0,0,.85,'#04060b')
      glow(c,-.65,-.67,.61,'#ffffff')
    }
    if(id===2) for(let i=0;i<3;i++) {
      disc(c,0,-.49,.21,'#090c15')
      c.rotate(tau/3)
    }
    if(id===3) ring(c,0,0,1.42,.405,-.48,'#ffcfb8',.06)
    if(id===5) for(let i=0;i<24;i++) {
      c.fillStyle='#ffd071'
      c.fillRect(-.016,1.08,.032,i%2?.16:.31)
      c.rotate(tau/24)
    }
    if(id===4 || id===5) {
      c.fillStyle='#ffffffda'
      c.beginPath()
      for(let i=0;i<8;i++) {
        const len=i%2?.13:.68
        c.lineTo(len*Math.cos(i*tau/8),len*Math.sin(i*tau/8))
      }
      c.fill()
    }
    c.restore()
  }

  let selected = 0
  const rack = document.querySelector('.rack')
  function select(id) {
    selected = id
    Array.from(rack.children).forEach((button,i) => button.setAttribute('aria-pressed',id===i))
    document.querySelector('.spec h3').textContent=words.names[id]
    document.querySelector('.spec p').textContent=words.how[id]
    document.querySelector('#atoms').style.setProperty('--tint',colors[id]+'1f')
  }
  words.names.forEach((name,id) => {
    const button = document.createElement('button')
    const sprite = document.createElement('canvas')
    sprite.setAttribute('aria-hidden','true')
    sprite.width=sprite.height=320
    atom(sprite.getContext('2d'),id,160,160,61)
    button.append(sprite,name)
    button.onclick=()=>select(id)
    rack.append(button)
  })
  select(0)
  document.querySelector('#atoms').hidden=false

  const ui = {
    en: {
      level:'Level', pause:'Pause', resume:'Resume', replay:'Play again', retry:'Try again',
      first:'Tap when the gate glows', two:'Catch two sparks with one tap', one:'Catch the remaining sparks', now:'Tap now',
      perfect:'Perfect!', hit:'Hit!', double:'Double!', perfectDouble:'Perfect double!', early:'Too early', late:'Too late',
      paused:'Paused', won:'Level clear!', lost:'Out of hearts', hearts:'Hearts', sparks:'Sparks', combo:'Best combo', perfects:'Perfect hits',
      demo:'Orbit demo', choose:'Choose a demo level', next:'Play Level 7', again:'Back to Level 1', help:'Tap the board or press Space', waiting:'Wait for the spark'
    },
    es: {
      level:'Nivel',pause:'Pausa',resume:'Continuar',replay:'Jugar de nuevo',retry:'Reintentar',
      first:'Toca cuando brille la zona',two:'Atrapa dos chispas con un toque',one:'Atrapa las chispas que faltan',now:'Toca ahora',
      perfect:'¡Perfecto!',hit:'¡Acierto!',double:'¡Doble!',perfectDouble:'¡Doble perfecto!',early:'Muy pronto',late:'Muy tarde',
      paused:'En pausa',won:'¡Nivel superado!',lost:'Sin corazones',hearts:'Corazones',sparks:'Chispas',combo:'Mejor combo',perfects:'Aciertos perfectos',
      demo:'Demo de Orbit',choose:'Elige un nivel',next:'Jugar al nivel 7',again:'Volver al nivel 1',help:'Toca la pantalla o pulsa Espacio',waiting:'Espera la chispa'
    },
    ar: {
      level:'المستوى',pause:'إيقاف مؤقت',resume:'متابعة',replay:'العب مجددًا',retry:'حاول مجددًا',
      first:'اضغط عندما تضيء البوابة',two:'التقط شرارتين بضغطة واحدة',one:'التقط الشرارات المتبقية',now:'اضغط الآن',
      perfect:'إصابة مثالية!',hit:'أصبت!',double:'إصابة مزدوجة!',perfectDouble:'إصابة مزدوجة مثالية!',early:'مبكرًا',late:'متأخرًا',
      paused:'توقف مؤقت',won:'اكتمل المستوى!',lost:'نفدت القلوب',hearts:'القلوب',sparks:'الشرارات',combo:'أفضل سلسلة',perfects:'إصابات مثالية',
      demo:'تجربة Orbit',choose:'اختر مستوى',next:'العب المستوى 7',again:'العودة إلى المستوى 1',help:'اضغط على اللوحة أو مفتاح المسافة',waiting:'انتظر الشرارة'
    }
  }[document.documentElement.lang]
  const $ = sel => dialog.querySelector(sel)
  const levels = [...dialog.querySelectorAll('[data-level]')]
  const sky=new Image()
  sky.src='assets/orbit-sky.png'
  const planets=[]
  // The actual planet faces are isolated inside the empty ring in the two game frames.
  for (const [i,img] of [...document.querySelectorAll('#screens img')].slice(0,2).entries()) {
    planets[i]=img
    img.loading='eager'
  }
  let run,paused=false,raf=0,last=0,bursts=[]
  const paint=(node,str)=>{if(node.textContent!==str)node.textContent=str}
  const levelName=n=>ui.level+' '+n
  $('.stages').setAttribute('aria-label',ui.choose)
  launch.setAttribute('aria-label',ui.help)
  for (const option of levels) {
    const n=Number(option.dataset.level)
    option.textContent=levelName(n)
    option.onclick=()=>{if(run.level!==n)start(n);else if(!paused && !$('#decision').hidden)start(n);else if(!paused)launch.focus()}
  }
  function point(s){
    const theta=run.distance(s)*(s.lane?-1:1),r=s.lane?170:245
    return [320-Math.sin(theta)*r,404+Math.cos(theta)*r]
  }
  function star(x,y,r,angle,lit) {
    ctx.save()
    ctx.translate(x,y)
    ctx.rotate(angle)
    const g=ctx.createRadialGradient(0,0,0,0,0,r)
    g.addColorStop(0,'#fffcec');g.addColorStop(.42,'#ffc143');g.addColorStop(1,'#ff890a')
    ctx.fillStyle=g;ctx.strokeStyle='#fff9df';ctx.lineWidth=2.7
    ctx.shadowColor='#ffc142';ctx.shadowBlur=lit?30:14
    ctx.beginPath()
    for(let j=0;j<8;j++){
      const radius=j%2?r*.39:r
      ctx.lineTo(Math.cos(j*Math.PI/4)*radius,Math.sin(j*Math.PI/4)*radius)
    }
    ctx.closePath();ctx.fill();ctx.stroke()
    ctx.restore()
  }
  function lane(index,tint) {
    const radius=index?170:245
    const lit=run.sparks.some(s=>s.lane===index && run.inside(s))
    ring(ctx,320,404,radius,radius,0,tint+'22',10)
    ring(ctx,320,404,radius,radius,0,tint+'b0',2)
    ctx.save()
    ctx.translate(320,404)
    for(let j=0;j<48;j++){
      ctx.rotate(tau/48);ctx.fillStyle=tint+'88';ctx.fillRect(-1,radius-4,2,8)
    }
    const edge=lit?'#ffda78':tint
    const a=Math.PI/2-run.width,b=Math.PI/2+run.width
    ctx.beginPath();ctx.arc(0,0,radius+23,a,b);ctx.arc(0,0,radius-23,b,a,true);ctx.closePath()
    ctx.fillStyle=edge+(lit?'55':'32');ctx.strokeStyle=edge;ctx.lineWidth=3
    ctx.shadowColor=edge;ctx.shadowBlur=lit?18:3;ctx.fill();ctx.stroke()
    ctx.fillStyle='#ffffffcc';ctx.fillRect(-1.4,radius-20,2.8,40)
    ctx.restore()
  }
  const backdrop=document.createElement('canvas')
  backdrop.width=960;backdrop.height=1440
  function compose(){
    if(!run)return
    const c=backdrop.getContext('2d'), blue=run.level===1
    const base=blue?'#081d30':'#260e17',tint=blue?'#64e8ff':'#ff8e51'
    c.setTransform(1.5,0,0,1.5,0,0)
    c.fillStyle=base;c.fillRect(0,0,640,960)
    if(sky.naturalWidth){
      c.globalCompositeOperation='screen';c.globalAlpha=.5;c.drawImage(sky,0,-185,640,1200)
      c.globalCompositeOperation='source-over';c.globalAlpha=1
    }
    const face=planets[blue?0:1],size=blue?162:121
    glow(c,320,404,size*1.24,tint)
    c.save()
    c.beginPath();c.arc(320,404,size,0,tau);c.clip()
    if(face.naturalWidth){
      const scale=face.naturalWidth/640
      c.drawImage(face,(320-size)*scale,(464-size)*scale,size*2*scale,size*2*scale,320-size,404-size,size*2,size*2)
    } else disc(c,320,404,size*.73,tint)
    c.restore()
  }
  for (const img of [...planets,sky]) img.addEventListener('load',compose)
  function render() {
    const tint=run.level===1?'#72e5ff':'#ffab67'
    ctx.setTransform(1.5,0,0,1.5,0,0)
    ctx.drawImage(backdrop,0,0,640,960)
    lane(0,tint)
    if(run.level===7)lane(1,tint)
    const active=run.sparks.some(s=>run.inside(s))
    for(const s of run.sparks){
      const [x,y]=point(s)
      const lit=run.inside(s)
      glow(ctx,x,y,lit?57:37,'#ffaf36')
      star(x,y,lit?26:23,0,lit)
    }
    const pulse=run.phase==='pulse'
    glow(ctx,320,824,76,active?'#ffc966':tint)
    disc(ctx,320,824,51,'#081321')
    ring(ctx,320,824,50,50,0,active?'#ffcd69':tint,2.8)
    if(!pulse){
      atom(ctx,selected,320,824,24)
    } else {
      const t=run.elapsed/OrbitRun.travel
      const targets=run.caught.length?run.caught.map(point):[[320,649]]
      for(const [tx,ty] of targets){
        const x=320+(tx-320)*t, y=824+(ty-824)*t
        const g=ctx.createLinearGradient(x,y,320,824)
        g.addColorStop(0,'#fff');g.addColorStop(1,colors[selected]+'00')
        ctx.beginPath();ctx.moveTo(x-9,y);ctx.lineTo(x+9,y);ctx.lineTo(320,824);ctx.fillStyle=g;ctx.fill()
        atom(ctx,selected,x,y,22)
      }
    }
    if(!quiet.matches && run.feedback>0){
      const t=1-run.feedback/.66
      ctx.save();ctx.globalAlpha=(1-t)**2
      for(const [x,y] of bursts){
        ring(ctx,x,y,20+t*85,20+t*85,0,'#ffe391',3.5)
        for(let i=0;i<14;i++){
          const r=(45+(i%3)*25)*Math.sqrt(t)
          disc(ctx,x+r*Math.sin(i*tau/14),y+r*Math.cos(i*tau/14)+t*t*46,3.5,'#ffdd70')
        }
      }
      ctx.restore()
    }
    const cue=active&&!pulse ? ui.now : run.guide ? ui.waiting : ''
    paint($('#cue'),cue)
    const hint=run.level===1?ui.first:run.sparks.some(s=>run.sparks.some(o=>o!==s&&o.at===s.at))?ui.two:ui.one
    paint($('#mission'),hint)
    if(run.feedback<=0 || pulse)$('#hit-text').hidden=true
    const gate=active&&!pulse
    if(launch.dataset.gate!==String(gate)){
      launch.dataset.gate=String(gate)
      if(gate) paint($('#play-status'),ui.now)
    }
  }
  function updateHud(){
    paint($('#progress'),run.hits+' / '+run.goal)
    $('.hearts').setAttribute('aria-label',ui.hearts+' '+run.hearts)
    $('.hearts').querySelectorAll('i').forEach((i,n)=>i.classList.toggle('empty',n>=run.hearts))
    const count=ui.sparks+' '+run.hits+' / '+run.goal+' · '+ui.hearts+' '+run.hearts
    launch.setAttribute('aria-label',ui.help+' · '+count)
    const message=$('#hit-text')
    message.replaceChildren()
    if(run.feedback>0){
      if(run.combo){
        const b=document.createElement('b');b.textContent=run.combo+'×';message.append(b)
      }
      const wording=ui[run.outcome]
      message.append(document.createTextNode(wording))
      paint($('#play-status'),wording+' · '+count)
      message.hidden=false
    }else{
      paint($('#play-status'),levelName(run.level)+' · '+count)
      message.hidden=true
    }
  }
  function panel(mode){
    cancelAnimationFrame(raf)
    const pause=mode==='paused',won=mode==='won'
    paused=pause
    launch.inert=true
    $('#decision').hidden=false
    $('#hold').disabled=!pause
    $('#hold').setAttribute('aria-label',pause?ui.resume:ui.pause)
    $('#hold path').setAttribute('d',pause?'M7 5 18 12 7 19Z':'M8 5v14M16 5v14')
    paint($('#result-caption'),ui.demo+' · '+levelName(run.level))
    paint($('#result-title'),ui[mode])
    $('#stars').hidden=!won
    if(won){
      const n=1+Number(run.hearts===3)+Number(run.perfects>=Math.max(2,Math.ceil(run.goal/3)))
      paint($('#stars'),'★'.repeat(n)+'☆'.repeat(3-n))
    }
    const stats=[[ui.sparks,run.hits+' / '+run.goal],[ui.combo,run.peak+'×'],[ui.perfects,run.perfects]]
    $('#result-stats').replaceChildren(...stats.map(([label,value])=>{
      const item=document.createElement('span')
      item.textContent=label+'\u00a0\u2066'+value+'\u2069'
      return item
    }))
    paint($('#proceed'),pause?ui.resume:won?(run.level===1?ui.next:ui.again):ui.retry)
    paint($('#retry'),pause?ui.retry:ui.replay)
    $('#retry').hidden=mode==='lost'
    $('#proceed').onclick=()=>pause?resume():start(won?(run.level===1?7:1):run.level)
    $('#retry').onclick=()=>start(run.level)
    paint($('#play-status'),ui[mode]+' · '+stats.map(pair=>pair.join(' ')).join(' · '))
    $('#proceed').focus({preventScroll:true})
  }
  function tick(now){
    if(!dialog.open||paused)return
    const dt=last?Math.min(.08,(now-last)/1000):0
    last=now
    const phase=run.phase
    run.update(dt)
    if(phase==='pulse' && run.phase!=='pulse'){
      bursts=run.caught.map(point)
      updateHud()
    }
    render()
    if(run.phase==='won'||run.phase==='lost'){panel(run.phase);return}
    raf=requestAnimationFrame(tick)
  }
  function resume(){
    cancelAnimationFrame(raf)
    paused=false;last=0
    launch.inert=false
    $('#decision').hidden=true
    $('#hold').disabled=false
    $('#hold').setAttribute('aria-label',ui.pause)
    $('#hold path').setAttribute('d','M8 5v14M16 5v14')
    launch.focus({preventScroll:true})
    render()
    raf=requestAnimationFrame(tick)
  }
  function start(level){
    run=new OrbitRun(level)
    dialog.dataset.world=level
    levels.forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.level)===level))
    compose()
    updateHud()
    resume()
  }
  function shoot(){
    if(!paused && dialog.open && run.fire())render()
  }
  launch.addEventListener('pointerdown',event=>{
    if(event.button===0 && event.isPrimary){event.preventDefault();launch.focus({preventScroll:true});shoot()}
  })
  launch.addEventListener('click',event=>{if(event.detail===0)shoot()})
  launch.addEventListener('keydown',event=>{
    if(event.code==='Space'||event.key==='Enter'){
      event.preventDefault()
      if(!event.repeat)shoot()
    }
  })
  $('#hold').onclick=()=>paused?resume():panel('paused')
  dialog.addEventListener('keydown',event=>{
    if(!event.repeat && event.code==='KeyP' && !$('#hold').disabled)$('#hold').click()
  })
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden&&dialog.open&&!paused&&!$('#hold').disabled)panel('paused')
  })
  dialog.addEventListener('close',()=>{cancelAnimationFrame(raf);last=0})
  function open(){
    if(!dialog.open)dialog.showModal()
    start(1)
  }
  document.querySelectorAll('[data-demo]').forEach(button=>{
    button.hidden=false
    button.onclick=open
  })
  if(new URLSearchParams(location.search).get('demo')==='orbit') open()
})()
