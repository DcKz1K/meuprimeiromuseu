const {isIP} = require('node:net');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control','no-store');
  const finish = n => res.status(n).end();
  const h = req.headers;
  if (req.method !== 'POST') return finish(405);
  if (!h.host || h.origin !== 'https://' + h.host || (h['sec-fetch-site'] && h['sec-fetch-site'] !== 'same-origin')) return finish(403);
  if (!/^application\/json\b/i.test(h['content-type'] || '') || +h['content-length'] > 1600) return finish(400);
  const {id, click} = req.body || {};
  if (!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(String(id)) || typeof id !== 'string') return finish(400);
  const token = process.env.META_ACCESS_TOKEN?.trim();
  if (!token) return finish(503);
  const user_data = {client_user_agent: (h['user-agent'] || '').slice(0, 500)};
  const ip = (h['x-vercel-forwarded-for'] || h['x-forwarded-for'] || '').split(',')[0].trim();
  if (isIP(ip)) user_data.client_ip_address = ip;
  for (const key of ['fbp','fbc']) {
    const v = req.cookies?.['_'+key];
    if (v && /^fb\.\d\.\d{10,14}\.[\w.-]{1,500}$/.test(v)) user_data[key] = v;
  }
  const now = Date.now();
  if (typeof click === 'string' && /^[\w.-]{1,500}$/.test(click) && !user_data.fbc?.endsWith('.'+click))
    user_data.fbc = 'fb.1.'+now+'.'+click;
  const base = {action_source:'website', event_source_url:h.origin+'/', event_time:Math.floor(now/1000), user_data};
  const data = [
    {...base,event_name:'PageView',event_id:id+'-pv'},
    {...base,event_name:'ViewContent',event_id:id+'-vc',custom_data:{content_name:'Meu Primeiro Museu'}}
  ];
  const payload = {data};
  if (process.env.META_TEST_EVENT_CODE) payload.test_event_code = process.env.META_TEST_EVENT_CODE;
  try {
    const r = await fetch('https://graph.facebook.com/v25.0/1898884154450582/events',{
      method:'POST', headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
      body:JSON.stringify(payload),signal:AbortSignal.timeout(5500),redirect:'error'
    });
    const ok = r.ok && (await r.json()).events_received === 2;
    if (!ok) console.error('Meta não confirmou os dois eventos. HTTP', r.status);
    if (ok) res.setHeader('X-Museu-Events','2');
    return finish(ok ? 204 : 502);
  } catch { return finish(502); }
};
