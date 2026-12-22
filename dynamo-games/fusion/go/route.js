'use strict';

// Keep share previews and devices we cannot identify on the two-store page.
function fusionStore(device) {
  const ua = device.userAgent || '';
  if (/Windows Phone|IEMobile|bot\b|crawler|spider|facebookexternalhit|preview/i.test(ua)) return null;
  const ipad = (device.platform === 'MacIntel' || /Macintosh/i.test(ua)) && device.maxTouchPoints > 1;
  if (/\bAndroid\b/i.test(ua) || device.userAgentData?.platform === 'Android') return 'android';
  if (/\b(iPhone|iPad|iPod)\b/i.test(ua) || ipad) return 'ios';
  return null;
}

const params = new URLSearchParams(location.search);
const requested = params.get('lang') || navigator.language || 'en';
const lang = requested.toLowerCase().split('-')[0];
const copy = {
  es: ['Descargar Fusion.io', 'Elige tu tienda para empezar a jugar.', 'Escanea el código con tu teléfono para abrir la tienda.', 'Volver a Fusion.io'],
  ar: ['تنزيل Fusion.io', 'اختر متجر جهازك لبدء اللعب.', 'امسح الرمز بكاميرا هاتفك لفتح المتجر.', 'العودة إلى Fusion.io']
};
if (lang === 'es' || lang === 'ar') {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  const [title, intro, scan, back] = copy[lang];
  document.title = title;
  document.querySelector('h1').textContent = title;
  document.querySelector('#intro').textContent = intro;
  document.querySelector('figcaption').textContent = scan;
  const home = document.querySelector('#home');
  home.textContent = back;
  home.href += '?lang=' + lang;
}

// Only recognize the homepage marker. Never forward arbitrary destinations or identifiers.
const campaign = params.get('from') === 'site' ? 'fusion_web' : 'fusion_share';
const ios = document.querySelector('[data-store="ios"]');
const android = document.querySelector('[data-store="android"]');
const apple = new URL(ios.href);
apple.searchParams.set('pt', '119391171');
apple.searchParams.set('ct', campaign);
apple.searchParams.set('mt', '8');
ios.href = apple.href;
const play = new URL(android.href);
const utm = new URLSearchParams({utm_source:'uxmankaxmi.github.io', utm_medium:'referral', utm_campaign:campaign});
for (const [key, value] of utm) play.searchParams.set(key, value);
play.searchParams.set('referrer', utm.toString());
android.href = play.href;
const store = fusionStore(navigator);
if (store) location.replace(store === 'ios' ? ios.href : android.href);
