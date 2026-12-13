const json = (body, status = 200) => Response.json(body, {
  status,
  headers: { 'Cache-Control': 'no-store' },
});

const validCount = (value, max) =>
  typeof value === 'string' && /^[1-9]\d?$/.test(value) && Number(value) <= max;
const displayCount = (value, max) => value === String(max) ? max + '+' : value;

const propertyTypes = { apartment:'Apartman', guesthouse:'Vendégház', pension:'Panzió', hotel:'Szálloda' };
const channels = { booking:'Booking.com', airbnb:'Airbnb', szallas:'Szallas.hu', direct:'Közvetlenül', several:'Több helyről' };
const allowed = new Set(['name','email','language','team','units','property','channel','website']);
const hasChoice = (choices,key) => typeof key === 'string' && Object.hasOwn(choices,key);
const unsafeText = /[\p{Cc}\p{Cs}\p{Zl}\p{Zp}\u202a-\u202e\u2066-\u2069]/u;
function validEmail(value) {
  if (value.length > 254) return false;
  const [local,domain,extra] = value.split('@');
  if (extra !== undefined || !local || !domain || local.length > 64 ||
      !/^[a-z0-9!#$%&'*+/=?^_{}|~\x60.-]+$/i.test(local) ||
      local.startsWith('.') || local.endsWith('.') || local.includes('..')) return false;
  const labels = domain.split('.');
  return labels.length >= 2 && labels.every(label =>
    /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}

const maxBytes = 8192;
// Bound local work per isolate. Cloudflare's edge rule limits bursts per IP.
let inFlight = 0;
export async function onRequestPost({ request, env }) {
  const url = new URL(request.url);
  // Only the canonical production route has the zone's rate limit.
  if (url.origin !== 'https://delvane.app' || url.pathname !== '/api/demo-request') return json({ ok: false }, 403);
  if (env.DEMO_PAUSED === '1') return json({ ok: false }, 503);
  if (inFlight >= 8) return json({ ok: false }, 429);
  inFlight++;
  try {
    return await deliver(request, env);
  } finally {
    inFlight--;
  }
}

async function deliver(request, env) {
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return json({ ok: false }, 403);
  const mediaType = request.headers.get('Content-Type')?.split(';')[0].trim();
  if (mediaType !== 'application/json') return json({ ok: false }, 415);
  if (Number(request.headers.get('Content-Length')) > maxBytes) return json({ ok: false }, 413);

  let form;
  try {
    // Content-Length is optional. Bound the bytes read before parsing.
    if (!request.body) return json({ ok: false }, 400);
    const bytes = new Uint8Array(maxBytes);
    let used = 0;
    const reader = request.body.getReader();
    let expired = false;
    const timeout = setTimeout(() => {
      expired = true;
      reader.cancel().catch(() => {});
    }, 4000);
    try {
      while (used <= maxBytes) {
        const { done, value } = await reader.read();
        if (expired) return json({ ok: false }, 408);
        if (done) break;
        if (!value.length) return json({ ok: false }, 400);
        if (used + value.length > maxBytes) {
          reader.cancel().catch(() => {});
          return json({ ok: false }, 413);
        }
        bytes.set(value, used);
        used += value.length;
      }
    } finally {
      clearTimeout(timeout);
      reader.releaseLock();
    }
    form = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(0, used)));
  } catch {
    return json({ ok: false }, 400);
  }

  if (!form || typeof form !== 'object' || Array.isArray(form) ||
      Object.keys(form).some(key => !allowed.has(key) || typeof form[key] !== 'string')) {
    return json({ ok: false }, 400);
  }
  if (form.website) return json({ ok: true });
  const name = (form.name || '').trim().normalize('NFC');
  const email = (form.email || '').trim();
  if (unsafeText.test(form.name) || unsafeText.test(form.email) ||
      name.length > 100 || !/\p{L}/u.test(name) || /[<>]/.test(name) ||
      !validEmail(email) || !validCount(form.units, 50) || !validCount(form.team, 20) ||
      !hasChoice(propertyTypes, form.property) || !hasChoice(channels, form.channel) ||
      !['hu', 'en'].includes(form.language)) {
    return json({ ok: false }, 400);
  }
  if (!env.RESEND_API_KEY || !env.DEMO_FROM) return json({ ok: false }, 503);

  // Derive the key from the exact outbound message, even after a reload or
  // a retry from an older client. Resend deduplicates matching keys for 24h.
  const body = JSON.stringify({
    from: env.DEMO_FROM,
    to: ['hello@delvane.app'],
    reply_to: email,
    subject: 'Delvane · Új bemutatókérés',
    text: [
      'Név: ' + name,
      'E-mail: ' + email,
      'Szállástípus: ' + propertyTypes[form.property],
      'Fő foglalási csatorna: ' + channels[form.channel],
      'Kiadott egységek: ' + displayCount(form.units, 50),
      'Csapatlétszám: ' + displayCount(form.team, 20),
      'Nyelv: ' + form.language.toUpperCase(),
      '',
      'Ha nem jön létre szerződés, az utolsó levélváltástól számított 90 nap elteltével töröld a teljes levelezést.',
    ].join('\n'),
  });
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(body));
  const key = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
  try {
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + env.RESEND_API_KEY,
        'Content-Type': 'application/json',
        'Idempotency-Key': 'delvane-demo/' + key,
      },
      signal: AbortSignal.timeout(10000),
      body,
    });
    return sent.ok ? json({ ok: true }) : json({ ok: false }, 502);
  } catch {
    return json({ ok: false }, 502);
  }
}
