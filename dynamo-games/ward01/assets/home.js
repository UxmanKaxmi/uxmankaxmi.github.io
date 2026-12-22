'use strict';

const $ = selector => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const poster = $('.poster');
const dust = $('.dust');
for (let n = 0; n < 39; n++) {
  const dot = document.createElement('i');
  dot.style.cssText = 'left:' + (31 + Math.random()*66) + '%;top:' + (15 + Math.random()*80) +
    '%;--size:' + (1 + Math.random()*2) + 'px;--time:' + (4 + Math.random()*8) +
    's;--delay:' + (-Math.random()*12) + 's';
  dust.append(dot);
}
$('.hero').addEventListener('pointermove', event => {
  if (reduced.matches || event.pointerType !== 'mouse') return;
  const rect = poster.getBoundingClientRect();
  poster.style.setProperty('--x', (event.clientX - rect.left) + 'px');
  poster.style.setProperty('--y', (event.clientY - rect.top) + 'px');
});
$('.hero').addEventListener('pointerleave', () => {
  poster.style.removeProperty('--x');
  poster.style.removeProperty('--y');
});

const night = $('#night');
const sound = $('#sound');
const player = $('#player');
const screenBox = $('#screen');
let music = false;
function syncSound() {
  const allowed = music && !document.hidden && !player.open;
  if (allowed) {
    night.play().catch(error => {
      if (error.name !== 'AbortError') {
        music = false;
        syncSound();
      }
    });
  } else night.pause();
  sound.setAttribute('aria-pressed', String(music));
  sound.querySelector('span').textContent = music ? 'Sound on' : 'Sound off';
}
sound.hidden = false;
sound.addEventListener('click', () => { music = !music; syncSound(); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) screenBox.querySelector('video')?.pause();
  syncSound();
});
window.addEventListener('pagehide', () => { night.pause(); screenBox.querySelector('video')?.pause(); });

const feed = $('.feed');
const buttons = [...document.querySelectorAll('.channels button')];
let current = 0;
function selectRoom(index) {
  current = (index + buttons.length) % buttons.length;
  const item = buttons[current];
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b === item)));
  feed.querySelector('svg').setAttribute('viewBox', '0 ' + item.dataset.y + ' 1024 ' + item.dataset.h);
  $('.rec span').textContent = item.querySelector('span').textContent;
  $('.log h3').textContent = item.lastChild.textContent;
  $('.log p').textContent = '“' + item.dataset.note + '”';
  if (!reduced.matches) feed.querySelector('svg').animate(
    [{opacity:.34, transform:'translateY(3px)'},{opacity:1, transform:'none'}],{duration:210}
  );
}
$('.channels').hidden = $('.arrows').hidden = false;
buttons.forEach((button, n) => button.addEventListener('click', () => selectRoom(n)));
$('.arrows button:first-child').addEventListener('click', () => selectRoom(current-1));
$('.arrows button:last-child').addEventListener('click', () => selectRoom(current+1));
$('.channels').addEventListener('keydown', event => {
  if (!['ArrowRight','ArrowLeft'].includes(event.key)) return;
  event.preventDefault();
  selectRoom(buttons.indexOf(event.target) + (event.key === 'ArrowRight' ? 1 : -1));
  buttons[current].focus();
});
let touch;
feed.addEventListener('touchstart', e => { touch = e.touches.length === 1 ? e.touches[0] : null; },{passive:true});
feed.addEventListener('touchend', e => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.clientX;
  const dy = e.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(dx) > Math.max(36, Math.abs(dy)*1.5)) selectRoom(current + (dx < 0 ? 1 : -1));
  touch = null;
},{passive:true});

if (player.showModal) {
  const openMedia = media => {
    screenBox.replaceChildren(media);
    player.showModal();
    syncSound();
  };
  document.querySelectorAll('[data-trailer]').forEach(link => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const movie = document.createElement('video');
    movie.setAttribute('aria-label','Ward 01 gameplay trailer, 20 seconds, English captions');
    movie.playsInline = movie.controls = true;
    movie.src = link.href;
    openMedia(movie);
    movie.play().catch(() => {}); // Native controls stay available if autoplay is restricted.
  }));
  document.querySelectorAll('.shots img').forEach(image => {
    const button = document.createElement('button');
    button.className = 'shot';
    button.setAttribute('aria-label','Enlarge ' + image.alt);
    button.setAttribute('aria-haspopup','dialog');
    image.replaceWith(button);
    button.append(image);
    button.addEventListener('click', () => {
      const large = image.cloneNode();
      large.loading = 'eager';
      openMedia(large);
    });
  });
  $('.close').addEventListener('click', () => player.close());
  player.addEventListener('click', event => { if (event.target === player) player.close(); });
  player.addEventListener('close', () => {
    screenBox.querySelector('video')?.pause();
    screenBox.replaceChildren();
    syncSound();
  });
}
