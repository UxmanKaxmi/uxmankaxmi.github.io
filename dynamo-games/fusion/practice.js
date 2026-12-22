// A local practice loop for the opening shot. No storage or connection to player accounts.
(() => {
  const dialog = document.querySelector('#practice')
  const launch = document.querySelector('#launch')
  const ctx = launch.querySelector('canvas').getContext('2d')
  if (!ctx || !dialog.showModal) return
  const quiet = matchMedia('(prefers-reduced-motion: reduce)')
  const words = {
    en: {
      names: ['Pearl','Eclipse','Trinity','Nova','Prism','Sol'],
      how: ['Your first atom. Ready from the start.', 'Make 100 fusions across your runs.', 'Land three perfect shots.', 'Try the red trail for one run in the game before you buy.', 'Land 25 perfect shots.', 'Clear the daily challenge on three different days.'],
      cue: 'Tap now', hit:'Nice shot!', perfect:'Perfect!', miss:'Missed! Try again', tip:'Fire before it crosses the center.'
    },
    es: {
      names: ['Perla','Eclipse','Trío','Nova','Prisma','Sol'],
      how: ['Tu primer átomo. Disponible desde el inicio.', 'Acumula 100 fusiones entre todas tus partidas.', 'Consigue tres tiros perfectos.', 'Prueba la estela roja durante una partida antes de comprar a Nova.', 'Consigue 25 tiros perfectos.', 'Supera el reto diario en tres días distintos.'],
      cue: 'Toca ahora', hit:'¡Bien hecho!', perfect:'¡Perfecto!', miss:'¡Inténtalo de nuevo!', tip:'Dispara antes de que cruce el centro.'
    },
    ar: {
      names: ['لؤلؤة','كسوف','ثلاثية','نوفا','منشور','شمس'],
      how: ['ذرتك الأولى. متاحة من البداية.', 'حقق ١٠٠ اندماج عبر جولاتك.', 'حقق ثلاث إصابات مثالية.', 'جرّب الأثر الأحمر لجولة واحدة في اللعبة قبل شراء نوفا.', 'حقق ٢٥ إصابة مثالية.', 'أكمل التحدي اليومي في ثلاثة أيام مختلفة.'],
      cue: 'اضغط الآن', hit:'إصابة رائعة!', perfect:'مثالي!', miss:'حاول مجددًا!', tip:'أطلق ذرتك قبل أن يعبر الهدف المنتصف.'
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

  // Opening route from game/paths.json. Use the game's 640-unit width and crop the empty sky.
  const route = [[480,456],[412.455,452.989],[317.855,452.043],[116.591,457.116]]
  const lengths = route.slice(1).map(([x,y],i)=>Math.hypot(x-route[i][0],y-route[i][1]))
  const length = lengths.reduce((a,b)=>a+b)
  const targetSpeed = 100, shotSpeed = 600, x = 318.193, y = 862.009, radius = 51.445
  function target(t) {
    let d = length - Math.abs(length - (t * targetSpeed) % (2*length))
    for(let i=0; i<lengths.length; i++) {
      if(d<=lengths[i]) return route[i].map((a,j)=>a+(route[i+1][j]-a)*d/lengths[i])
      d-=lengths[i]
    }
    return route.at(-1)
  }

  const signal = document.querySelector('#signal')
  let prev=0, time=0, fired=null, ready=0, impact=null, frame, streak=0, best=0
  function result(hit,perfect) {
    streak=hit ? streak+1 : 0
    best=Math.max(streak,best)
    document.querySelector('#streak').textContent=streak
    document.querySelector('#best').textContent=best
    signal.textContent=hit ? (perfect ? words.perfect : words.hit) : words.miss
    fired=null
    ready=time+.72
    impact=hit ? target(time) : null
  }
  function step(t) {
    const [u,v]=target(t)
    if(fired!==null) {
      const sy=y-(t-fired)*shotSpeed
      // Check the near point of the path for a center hit before scoring a glancing shot.
      if(sy <= v+radius+21 && sy >= v-radius-21) {
        let closest=Infinity
        for(let s=t;s<=t+.26;s+=1/240) {
          const [tx,ty]=target(s)
          closest=Math.min(closest,Math.hypot(x-tx,y-(s-fired)*shotSpeed-ty))
        }
        if(closest<=radius+21) result(true,closest<=radius*.25)
      }
      if(sy<254) result(false,false)
    } else if(t>=ready) {
      const next=target(t+(y-v)/shotSpeed)
      const message=Math.abs(next[0]-x)<26 ? words.cue : words.tip
      if(signal.textContent!==message) signal.textContent=message
    }
  }
  function paint() {
    ctx.setTransform(1,0,0,1,0,-218)
    ctx.clearRect(0,218,640,800)
    const [u,v]=target(time)
    const t=quiet.matches?0:time
    ring(ctx,x,1850,1330,917,0,'#a6d2ff85',2)
    if(time>=ready || !impact) {
      glow(ctx,u,v,110,'#9ec5fd')
      for(let i=0;i<3;i++){
        const angle=i*Math.PI/3+t*.47
        ring(ctx,u,v,90,32,angle,'#e9f4ffa0',1.7)
        const a=t*(2.7+i*.43)+i*2.51
        const dx=Math.cos(a)*90,dy=Math.sin(a)*32
        disc(ctx,u+Math.cos(angle)*dx-Math.sin(angle)*dy,v+Math.sin(angle)*dx+Math.cos(angle)*dy,5,'white')
      }
      ring(ctx,u,v,radius,radius,0,'#ecf5ff9c',1.8)
      disc(ctx,u,v,radius*.25,'#ffbf55')
      disc(ctx,u,v,7,'#fff6cf')
    } else {
      const f=(ready-time)/.72
      ctx.globalAlpha=f
      glow(ctx,...impact,110,'#ffba56')
      if(!quiet.matches) for(const r of [150,180,200]) ring(ctx,...impact,r*(1-f),r*(1-f),0,'#ffd092',2)
      ctx.globalAlpha=1
    }
    if(time<ready) return
    const sy=fired===null ? y : y-(time-fired)*shotSpeed
    if(fired===null) {
      ring(ctx,x,y,42,42,0,'#ffffff94',2)
      ctx.strokeStyle='#ffcf90'
      ctx.lineWidth=3
      ctx.beginPath()
      ctx.moveTo(x-10,y-54)
      ctx.lineTo(x,y-64)
      ctx.lineTo(x+10,y-54)
      ctx.stroke()
    } else {
      const end=Math.min(y,sy+166)
      const trail=ctx.createLinearGradient(0,sy,0,end)
      trail.addColorStop(0,colors[selected])
      trail.addColorStop(1,colors[selected]+'00')
      ctx.fillStyle=trail
      ctx.beginPath()
      ctx.moveTo(x-15,sy)
      ctx.lineTo(x,end)
      ctx.lineTo(x+15,sy)
      ctx.fill()
    }
    atom(ctx,selected,x,sy,21)
  }
  function tick(now) {
    const dt=prev ? Math.min((now-prev)/1000,.08) : 0
    prev=now
    time+=dt
    step(time)
    paint()
    frame=requestAnimationFrame(tick)
  }
  launch.onclick=()=>{
    if(fired!==null || time<ready) return
    fired=time
    signal.textContent=''
  }
  dialog.onclose=()=>cancelAnimationFrame(frame)
  document.querySelectorAll('[data-demo]').forEach(button=>{
    button.hidden=false
    button.onclick=()=>{
      time=ready=prev=streak=0
      fired=impact=null
      document.querySelector('#streak').textContent='0'
      dialog.showModal()
      launch.focus()
      tick(performance.now())
    }
  })
})()
