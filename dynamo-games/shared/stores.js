'use strict';

// Device hints choose one of the page's published store links, never a query parameter.
function storeFor(device) {
  const ua = device.userAgent || '';
  if (/Windows Phone|IEMobile|bot\b|crawler|spider|facebookexternalhit|preview|unfurl/i.test(ua)) return null;
  if (/\bAndroid\b/i.test(ua) || device.userAgentData?.platform === 'Android') return 'android';
  const ipad = (device.platform === 'MacIntel' || /Macintosh/i.test(ua)) && device.maxTouchPoints > 1;
  if (/\b(iPhone|iPad|iPod)\b/i.test(ua) || ipad) return 'ios';
  return null;
}

if (document.body.classList.contains('download')) {
  const store = storeFor(navigator);
  const link = store && document.querySelector('a[data-store="' + store + '"]');
  if (link) {
    location.replace(link.href);
  } else if (store && document.querySelector('[data-pending="' + store + '"]')) {
    const lead = document.querySelector('.lead');
    const platform = store === 'ios' ? 'iPhone and iPad' : 'Android';
    lead.textContent = 'Coming soon to ' + platform + '. Save this link and check back for the store page.';
    lead.classList.add('pending');
  }
}

const copy = document.querySelector('[data-copy]');
if (copy && navigator.clipboard?.writeText) {
  copy.hidden = false;
  const label = copy.querySelector('span');
  const initial = label.textContent;
  let reset;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      clearTimeout(reset);
      label.textContent = 'Link copied';
      reset = setTimeout(() => { label.textContent = initial; }, 2500);
    } catch {
      copy.hidden = true;
      document.querySelector('.manual').hidden = false;
    }
  });
}
