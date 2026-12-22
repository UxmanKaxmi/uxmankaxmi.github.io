// Project the game's three inclined orbits, hiding the back arcs behind the rocky core.
(() => {
  const canvas = document.querySelector('.orbit canvas')
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const motion = document.querySelector('.motion')
  const quiet = matchMedia('(prefers-reduced-motion: reduce)')
  const pi = Math.PI
  const tau = pi * 2
  const tracks = [
    {angle: 1.33, scale: 420, minor: .31, start: 3.68, speed: .37},
    {angle: .52, scale: 470, minor: .34, start: .28, speed: .30},
    {angle: -.49, scale: 503, minor: .335, start: 2.68, speed: .41, gold: true}
  ]
  let seed = 716
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const dust = Array.from({length: 380}, () =>
    ({t: rand(), offset:(rand()+rand()+rand()-1.5), size:rand() ** 2 * 2.1 + .36}))

  function glow(x, y, r, color, axis = 1) {
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(1, axis)
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, r)
    gradient.addColorStop(0, color + 'ff')
    gradient.addColorStop(.14, color + '8c')
    gradient.addColorStop(.38, color + '32')
    gradient.addColorStop(.65, color + '0d')
    gradient.addColorStop(1, color + '00')
    ctx.fillStyle = gradient
    ctx.fillRect(-r, -r, r*2, r*2)
    ctx.restore()
  }

  function drawTrack(track, time) {
    const {angle, scale, minor, start, speed, gold} = track
    const phase = (start + time * speed) % tau
    const a = angle + .07 * Math.sin(time * .25 + start)
    const b = scale * (minor + .03 * Math.sin(time * .31 + angle))
    const edge = Math.asin(Math.sqrt((scale**2 - 244**2) / (scale**2 - b**2)))
    const x = scale * Math.cos(phase)
    const y = b * Math.sin(phase)
    const color = gold ? '#ff8729' : '#a8d9ff'
    const core = gold ? '#ffe7a0' : '#f6feff'
    ctx.save()
    ctx.rotate(a)
    ctx.globalCompositeOperation = 'lighter'
    ctx.beginPath()
    ctx.ellipse(0, 0, scale, b, 0, -edge, pi + edge)
    const brush = ctx.createLinearGradient(-scale, 0, scale, 0)
    brush.addColorStop(0, color+'c2')
    brush.addColorStop(.22, color+'44')
    brush.addColorStop(.63, color+'28')
    brush.addColorStop(1, color+'ba')
    ctx.strokeStyle = brush
    for (const [width, alpha] of [[14,.065],[6,.105],[1.7,.91]]) {
      ctx.lineWidth = width
      ctx.globalAlpha = alpha
      ctx.stroke()
    }

    // Each successive segment of trail fades into the dust behind the electron.
    for (let i=0; i<32; i++) {
      const end = (phase + tau - i * .054) % tau
      if (end > pi + edge && end < tau - edge) continue
      const p = 1 - i/32
      ctx.beginPath()
      ctx.ellipse(0, 0, scale, b, 0, end - .055, end)
      ctx.strokeStyle = color
      ctx.lineWidth = 20 * p
      ctx.globalAlpha = .16 * p * p
      ctx.stroke()
      ctx.lineWidth = 5 * p
      ctx.globalAlpha = .48 * p * p
      ctx.stroke()
      ctx.strokeStyle = core
      ctx.lineWidth = 2.1 * p
      ctx.globalAlpha = .95 * p
      ctx.stroke()
    }
    for (const mote of dust) {
      const t = phase - mote.t * 1.8
      const push = 1 + mote.offset * (.02 + .18*mote.t)
      const u = Math.cos(t) * scale * push
      const v = Math.sin(t) * b * push
      if (v < 0 && u*u + v*v < 244**2) continue
      ctx.globalAlpha = .8 * (1-mote.t)
      ctx.fillStyle = mote.size > 1.7 ? color : core
      ctx.fillRect(u, v, mote.size, mote.size)
    }
    const light = y < 0 ? Math.min(1, Math.max(0, (Math.hypot(x,y)-238)/25)) : 1
    if (light) {
      ctx.translate(x, y)
      ctx.rotate(-a)
      ctx.globalAlpha = light
      const r = (gold ? 14 : 10) * (1+.24*Math.sin(phase))
      glow(0,0,r*8,color)
      glow(0,0,r*12,color,.055)
      glow(0,0,r*2.3,core)
      ctx.fillStyle = '#fff'
      ctx.beginPath()
      ctx.arc(0,0,r*.82,0,tau)
      ctx.fill()
    }
    ctx.restore()
  }

  let time = 0
  let frame = 0
  let last = 0
  let visible = false
  let paused = quiet.matches
  function draw() {
    ctx.setTransform(canvas.width / 1000,0,0,canvas.width / 1000,canvas.width/2,canvas.width/2)
    ctx.clearRect(-500,-500,1000,1000)
    for (const track of tracks) drawTrack(track, time)
    ctx.globalCompositeOperation = 'lighter'
    ctx.globalAlpha = .6 + .18 * Math.cos(time)
    glow(-184, -193, 230, '#b7dbff', .019)
    glow(-184, -193, 92, '#cfebff')
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  }
  function loop(now) {
    if (!last || now - last > 1000/42) {
      if (last) time += Math.min(.08,(now-last)/1000)
      last = now
      draw()
    }
    frame = requestAnimationFrame(loop)
  }
  function sync() {
    cancelAnimationFrame(frame)
    last = 0
    if (!paused && visible && !document.hidden && !document.querySelector('dialog[open]')) {
      frame = requestAnimationFrame(loop)
    }
    if (motion) {
      const lang = document.documentElement.lang
      const names = {en:['Pause animation','Play animation'],es:['Pausar animación','Reproducir animación'],ar:['إيقاف الحركة مؤقتًا','تشغيل الحركة']}
      motion.setAttribute('aria-label',(names[lang] || names.en)[Number(paused)])
      motion.querySelector('path').setAttribute('d', paused ? 'M6 4 19 12 6 20Z' : 'M9 6v12M15 6v12')
    }
  }
  if (motion) {
    motion.hidden = false
    motion.onclick = () => { paused = !paused; sync() }
  } else {
    paused = true
  }
  quiet.addEventListener('change', () => { paused = quiet.matches || !motion; sync() })
  document.addEventListener('visibilitychange',sync)
  for (const d of document.querySelectorAll('dialog')) {
    new MutationObserver(sync).observe(d, {attributes:true, attributeFilter:['open']})
  }
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() }).observe(canvas)
  new ResizeObserver(() => {
    canvas.width = canvas.height = Math.min(1400,Math.round(canvas.clientWidth * devicePixelRatio))
    draw()
  }).observe(canvas)
})()
