const dialog = document.querySelector('dialog');
const screenBox = document.getElementById('screen');
for (const button of document.querySelectorAll('[data-shot],[data-video]')) {
  button.addEventListener('click', event => {
    let media;
    if (button.hasAttribute('data-video')) {
      if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      media = document.createElement('video');
      media.src = button.href;
      media.playsInline = media.controls = media.loop = true;
      media.setAttribute('aria-label','A ladybug riding the currents in Moonlight Garden');
    } else {
      media = button.querySelector('img').cloneNode();
      media.loading = 'eager';
    }
    screenBox.replaceChildren(media);
    dialog.showModal();
    if (media.tagName === 'VIDEO') media.play().catch(() => {});
  });
}
dialog.querySelector('.close').onclick = () => dialog.close();
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => screenBox.replaceChildren());

const switcher = document.querySelector('.switcher');
if (switcher) {
  const screens = switcher.querySelectorAll('button');
  for (const button of screens) {
    button.addEventListener('click', () => {
      for (const option of screens) {
        const active = option === button;
        option.setAttribute('aria-pressed', String(active));
        document.getElementById(option.getAttribute('aria-controls')).hidden = !active;
      }
    });
  }
  switcher.hidden = false;
}
