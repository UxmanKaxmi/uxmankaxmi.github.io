(() => {
  const dialog = document.querySelector('#cinema')
  const video = dialog.querySelector('video')
  const lang = document.documentElement.lang
  const watch = document.querySelector('[data-movie]')
  // The download page gets its locale from the device routing script.
  if (document.querySelector('#home') && lang !== 'en') {
    const labels = lang === 'ar'
      ? ['شاهد العرض', 'إغلاق', 'نظرة على التحديث القادم']
      : ['Ver tráiler', 'Cerrar', 'Avance de la próxima actualización']
    watch.querySelector('span').textContent = labels[0]
    dialog.setAttribute('aria-label',labels[0])
    dialog.querySelector('.close').setAttribute('aria-label',labels[1])
    dialog.querySelector('p').textContent = labels[2]
  }
  watch.href = watch.href.replace('gameplay-en.mp4', 'gameplay-' + lang + '.mp4')
  video.setAttribute('aria-label',dialog.getAttribute('aria-label'))
  watch.onclick = event => {
    if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    dialog.showModal()
    video.src = watch.href
    video.play().catch(() => {}) // Leave native controls available if autoplay is blocked.
  }
  dialog.onclose = () => {
    video.pause()
    video.removeAttribute('src')
    video.load()
  }
  for (const d of document.querySelectorAll('dialog')) {
    d.addEventListener('click', event => {
      const r = d.getBoundingClientRect()
      if (event.target === d && (event.clientX < r.left || event.clientX > r.right ||
          event.clientY < r.top || event.clientY > r.bottom)) d.close()
    })
  }
})()
