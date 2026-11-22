const json = (body, status = 200) => Response.json(body, {
  status,
  headers: { 'Cache-Control': 'no-store' },
});

const validCount = (value, max) =>
  typeof value === 'string' && /^[1-9]\d?$/.test(value) && Number(value) <= max;
const displayCount = (value, max) => value === String(max) ? max + '+' : value;

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return json({ ok: false }, 403);
  const mediaType = request.headers.get('Content-Type')?.split(';')[0].trim();
  if (mediaType !== 'application/json') return json({ ok: false }, 415);
  if (Number(request.headers.get('Content-Length')) > 8192) return json({ ok: false }, 413);

  let form;
  try {
    const input = await request.text();
    if (input.length > 8192) return json({ ok: false }, 413);
    form = JSON.parse(input);
  } catch {
    return json({ ok: false }, 400);
  }

  if (!form || typeof form !== 'object') return json({ ok: false }, 400);
  if (form.website) return json({ ok: true });
  const name = typeof form.name === 'string' ? form.name.trim() : '';
  const email = typeof form.email === 'string' ? form.email.trim() : '';
  const notes = typeof form.notes === 'string' ? form.notes.trim() : '';
  if (!name || name.length > 100 || email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
      notes.length > 1500 || !validCount(form.units, 50) || !validCount(form.team, 20) ||
      !['hu', 'en'].includes(form.language)) {
    return json({ ok: false }, 400);
  }
  if (!env.RESEND_API_KEY || !env.DEMO_FROM) return json({ ok: false }, 503);

  const id = request.headers.get('Idempotency-Key');
  const headers = {
    Authorization: 'Bearer ' + env.RESEND_API_KEY,
    'Content-Type': 'application/json',
  };
  if (id && /^[\da-f-]{36}$/i.test(id)) headers['Idempotency-Key'] = 'delvane-demo/' + id;
  try {
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers,
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        from: env.DEMO_FROM,
        to: ['hello@delvane.app'],
        reply_to: email,
        subject: 'Delvane · Új bemutatókérés',
        text: [
          'Név: ' + name,
          'E-mail: ' + email,
          'Kiadott egységek: ' + displayCount(form.units, 50),
          'Csapatlétszám: ' + displayCount(form.team, 20),
          'Nyelv: ' + form.language.toUpperCase(),
          notes ? '\nKérdés a bemutatóhoz:\n' + notes : '',
        ].join('\n'),
      }),
    });
    return sent.ok ? json({ ok: true }) : json({ ok: false }, 502);
  } catch {
    return json({ ok: false }, 502);
  }
}
