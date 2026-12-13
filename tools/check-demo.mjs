// Local only. No requests are sent to Cloudflare or Resend.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../functions/api/demo-request.js', import.meta.url));
const { onRequestPost } = await import('data:text/javascript;base64,' + source.toString('base64'));
const origin = 'https://delvane.app';
const data = { name:'Example', email:'test@example.org', units:'2', team:'1', language:'hu', property:'hotel', channel:'booking' };
const deliveries = new Set();
let message;
let calls = 0;
globalThis.fetch = async (target, options) => {
  calls++;
  assert.equal(target, 'https://api.resend.com/emails');
  assert(options.signal instanceof AbortSignal);
  const key = options.headers['Idempotency-Key'];
  assert.match(key, /^delvane-demo[/][a-f0-9]{64}$/);
  message = JSON.parse(options.body);
  deliveries.add(key);
  return {ok:true};
};
async function send(expected, {fields=data, body=JSON.stringify(fields), headers={}, url=origin+'/api/demo-request', env={}}={}) {
  const request = new Request(url, {method:'POST', headers:{'Content-Type':'application/json',...headers}, body, duplex:'half'});
  const response = await onRequestPost({request, env:{RESEND_API_KEY:'mock', DEMO_FROM:'no-reply@example.org', ...env}});
  assert.equal(response.status, expected);
  assert.equal(response.headers.get('Cache-Control'), 'no-store');
}
await send(503,{env:{DEMO_PAUSED:'1'}});
await send(503,{env:{DEMO_FROM:''}});
await send(403,{url:'https://preview.example.org/api/demo-request'});
await send(403,{url:origin+'/api/demo-request/'});
await send(403,{headers:{Origin:'https://example.org'}});
await send(413,{body:'ő'.repeat(4100)});
await send(415,{headers:{'Content-Type':'text/plain'}});
await send(400,{body:'{'});
await send(200,{fields:{...data,website:'trap'}});
for (const change of [
  {property:'other'}, {channel:'constructor'}, {channel:['airbnb']}, {property:'__proto__'},
  {units:'51'}, {team:'21'}, {units:'-1'}, {units:'1.2'}, {team:'0'}, {units:2},
  {name:'\r\nSplit'}, {name:'\u202e'}, {name:'<tag>'}, {email:'one@example.org,other@example.org'},
  {email:'one@bad..example'}, {email:'a@example.org\n'}, {email:'wrong'}, {email:'a..b@example.org'},
  {website:false}, {language:'de'}, {notes:'Unverified'}, {to:'other@example.org'}, {role:'admin'},
  {property:undefined}, {team:undefined}, {channel:undefined}
]) await send(400,{fields:{...data,...change}});
assert.equal(calls,0);
await send(200);
await send(200,{headers:{'Idempotency-Key':crypto.randomUUID()}});
assert.equal(calls,2);
assert.equal(deliveries.size,1);
assert.match(message.text,/90 nap/);
assert.match(message.text,/Booking\.com/);
assert.equal(message.to.length,1);
await send(200,{fields:{...data,name:'Ágnes O’Neil',email:'qa+demo@example.org',language:'en',property:'pension',channel:'direct'}});
assert.match(message.text,/Panzió/);
assert.equal(deliveries.size,2);
const stalled = Array.from({length:8},()=>send(408,{body:new ReadableStream()}));
await send(429);
await Promise.all(stalled);
let failures = 0;
globalThis.fetch = async () => {failures++; throw Error('offline')};
await send(502);
assert.equal(failures,1);
console.log('Passed: routing, pause, validation, duplicate keys, separate messages, concurrency, timeout, recovery, no retries.');
