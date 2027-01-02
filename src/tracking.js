import { buttons } from '../workers/mottameister-services-api/src/home-events.js';

export function originFor(search, referrer, agent) {
  const params = new URLSearchParams(search);
  const tag = params.get('utm_source')?.toLowerCase().trim();
  const known = {
    ig: 'Instagram',
    instagram: 'Instagram',
    tiktok: 'TikTok',
    youtube: 'YouTube',
    google: 'Google',
    facebook: 'Facebook',
    discord: 'Discord',
    twitch: 'Twitch',
    twitter: 'X',
    x: 'X',
  };
  if (Object.hasOwn(known, tag)) return known[tag];
  let host = '';
  try {
    host = new URL(referrer).hostname.toLowerCase();
  } catch {}
  if (/(^|\.)instagram\.com$/.test(host) || /\bInstagram\b/i.test(agent) || params.has('igsh'))
    return 'Instagram';
  if (/(^|\.)mottameister\.xyz$/.test(host)) return 'Interno';
  for (const [domain, label] of Object.entries({
    'tiktok.com': 'TikTok',
    'youtube.com': 'YouTube',
    'youtu.be': 'YouTube',
    'google.com': 'Google',
    'google.com.br': 'Google',
    'facebook.com': 'Facebook',
    'discord.com': 'Discord',
    'twitch.tv': 'Twitch',
    't.co': 'X',
    'x.com': 'X',
    'twitter.com': 'X',
  })) {
    if (host === domain || host.endsWith('.' + domain)) return label;
  }
  return host || tag ? 'Outros' : 'Direto / desconhecido';
}

function randomId() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (x) => x.toString(16).padStart(2, '0')).join(
    '',
  );
}
function browserId() {
  const key = 'motta-metrics-v1';
  const fresh = randomId();
  try {
    const [saved, created] = (localStorage.getItem(key) || '').split('.');
    if (/^[0-9a-f]{32}$/.test(saved) && Date.now() - Number(created) < 90 * 86400000) return saved;
    localStorage.setItem(key, fresh + '.' + Date.now());
  } catch {}
  return fresh;
}

export function startTracking() {
  if (
    !['www.mottameister.xyz', 'mottameister.xyz'].includes(location.hostname) ||
    navigator.globalPrivacyControl ||
    navigator.doNotTrack === '1'
  )
    return;
  if (document.prerendering) {
    document.addEventListener('prerenderingchange', startTracking, { once: true });
    return;
  }
  const ua = navigator.userAgent;
  const base = {
    page: randomId(),
    visitor: browserId(),
    source: originFor(location.search, document.referrer, ua),
    device:
      /iPad|Tablet|Android(?!.*Mobile)/i.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
        ? 'Tablet'
        : /Mobi|iPhone|Android/i.test(ua)
          ? 'Celular'
          : 'Computador',
  };
  function send(action) {
    const body = JSON.stringify({ ...base, action, id: randomId() });
    const endpoint = '/api/analytics/home';
    try {
      if (navigator.sendBeacon?.(endpoint, new Blob([body], { type: 'application/json' }))) return;
    } catch {}
    fetch(endpoint, {
      method: 'POST',
      body,
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
    }).catch(() => {});
  }
  send('view');
  function click(event) {
    if (!event.isTrusted || (event.type === 'auxclick' && event.button !== 1)) return;
    const action = event.target.closest?.('[data-track]')?.dataset.track;
    if (buttons.includes(action)) send(action);
  }
  document.addEventListener('click', click, true);
  document.addEventListener('auxclick', click, true);
}
