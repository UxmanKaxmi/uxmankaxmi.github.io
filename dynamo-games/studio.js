(() => {
  const slides=[...document.querySelectorAll('.slide')]
  const pager=[...document.querySelectorAll('.pager button')]
  const arrows=document.querySelectorAll('.arrows button')
  const menuList=[...document.querySelectorAll('.menu')]
  const feature=document.querySelector('.feature')
  let index=0
  function show(n){
    index=(n+slides.length)%slides.length
    slides.forEach((s,i)=>{s.hidden=i!==index})
    pager.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
    feature.dataset.slide=index
  }
  pager.forEach((b,i)=>b.onclick=()=>show(i))
  arrows.forEach((b,i)=>b.onclick=()=>show(index+(i?1:-1)))
  feature.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    show(index+(e.key==='ArrowLeft'?-1:1))
    pager[index].focus({preventScroll:true})
  })
  let start
  feature.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
  feature.addEventListener('touchend',e=>{
    if(!start)return
    const t=e.changedTouches[0], dx=t.clientX-start.clientX, dy=t.clientY-start.clientY
    if(Math.abs(dx)>64 && Math.abs(dx)>Math.abs(dy)*1.7)show(index+(dx<0?1:-1))
    start=null
  },{passive:true})
  feature.addEventListener('touchcancel',()=>{start=null})
  document.querySelector('.controls').hidden=false
  for(const type of ['click','focusin'])document.addEventListener(type,e=>{
    for(const menu of menuList)if(!menu.contains(e.target)||e.target.closest('a'))menu.open=false
  })
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape')for(const menu of menuList)if(menu.open){menu.open=false;menu.querySelector('summary').focus()}
  })
})()
