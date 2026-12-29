// Web preview of the two boards in the guide. See games/fusion/game/orbit_run.gd.
// Angles are measured from the bottom gate. Both lanes share the same clock.
class OrbitRun {
  static levels = {
    1: {speed:1.08, layout:'o..o..o..', width:.32, start:-.84},
    7: {speed:1.18, layout:'*.o.i.*.', width:.26, start:-.42}
  }
  static travel = .16
  constructor(level) {
    const board = OrbitRun.levels[level]
    this.level = level
    this.angle = board.start
    this.speed = board.speed
    this.width = board.width
    this.sparks = []
    for (const [index,mark] of [...board.layout].entries()) {
      const at = index * 2 * Math.PI / board.layout.length
      if ('o*'.includes(mark)) this.sparks.push({at,lane:0})
      if ('i*'.includes(mark)) this.sparks.push({at,lane:1})
    }
    this.goal = this.sparks.length
    this.hearts = 3
    this.hits = this.combo = this.peak = this.perfects = 0
    this.phase = 'ready'
    this.guide = level === 1
    this.lastPass = -Infinity
    this.elapsed = this.feedback = 0
    this.caught = []
  }
  distance(spark) {
    const d = this.angle - spark.at
    return Math.atan2(Math.sin(d),Math.cos(d))
  }
  inside(spark) { return Math.abs(this.distance(spark)) <= this.width }
  fire() {
    if (this.phase !== 'ready') return false
    const targets = this.sparks.filter(s=>this.inside(s))
    if (this.guide && !targets.length) return false
    this.guide = false
    this.caught = targets
    this.centered = targets.some(s=>Math.abs(this.distance(s)) <= .4*this.width)
    const nearest = this.sparks.map(s=>this.distance(s)).sort((a,b)=>Math.abs(a)-Math.abs(b))[0]
    this.outcome = targets.length===2 ? (this.centered?'perfectDouble':'double') :
      targets.length===1 ? (this.centered?'perfect':'hit') : (nearest<0?'early':'late')
    this.phase = 'pulse'
    this.elapsed = this.feedback = 0
    return true
  }
  resolve() {
    const count = this.caught.length
    this.hearts -= Number(count===0)
    this.hits += count
    this.combo = count ? this.combo + count + Number(this.centered) : 0
    this.peak = Math.max(this.peak, this.combo)
    if(this.centered) this.perfects += count
    this.sparks = this.sparks.filter(s=>!this.caught.includes(s))
    this.feedback = .66
    this.phase = !this.hearts ? 'lost' : this.hits === this.goal ? 'won' : 'ready'
    if(count && this.phase==='ready' && this.sparks.every(s=>s.at===this.sparks[0].at)){
      this.lastPass = -((this.sparks[0].at+this.width-this.angle+2*Math.PI)%(2*Math.PI))/this.speed
    }
  }
  update(dt) {
    this.feedback = Math.max(0,this.feedback-dt)
    if(this.phase==='pulse'){
      this.elapsed += dt
      if(this.elapsed >= OrbitRun.travel) this.resolve()
    } else if(this.phase==='ready'){
      this.lastPass += dt
      if(this.guide) this.angle = Math.min(0,this.angle+this.speed*dt)
      else if(this.lastPass<0) this.angle = (this.angle+this.speed*dt)%(2*Math.PI)
      else {
        // Shorten the final empty arc but keep the approach and gate speed.
        const period = 1.86+.70+2*this.width/this.speed
        this.lastPass %= period
        const x=Math.min(1,this.lastPass/1.86)
        this.angle=(this.sparks[0].at+this.width+this.speed*this.lastPass+
          (2*Math.PI-period*this.speed)*x*x*(3-2*x))%(2*Math.PI)
      }
    }
  }
}
