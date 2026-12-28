(() => {
  if (window.museuMetaAtivo) return;
  const debug = location.hash === '#verificar-meta';
  let browser = 'aguardando', server = 'aguardando', box;
  function status(){
    if(!debug) return;
    if(!box){
      box=document.createElement('aside');
      box.style.cssText='position:fixed;bottom:12px;left:12px;right:12px;margin:auto;max-width:480px;z-index:99999;background:#112f56;color:white;padding:18px;border-radius:14px;white-space:pre-line;font:16px/1.5 Arial';
      box.setAttribute('role','status');
      document.body.append(box);
      box.onclick=()=>box.remove();
    }
    box.textContent='Pixel 1898884154450582 • '+browser+'\nAPI • '+server+'\nToque para fechar';
  }
  if(location.protocol !== 'https:' || navigator.globalPrivacyControl === true){
    browser=server=location.protocol!=='https:'?'requer HTTPS':'bloqueado pela preferência de privacidade';
    status(); return;
  }
  status();
  window.museuMetaAtivo = true;
  const pixel = '1898884154450582';
  if (!window.fbq) {
    const f = window.fbq = function() {
      if (f.callMethod) f.callMethod.apply(f, arguments);
      else f.queue.push(arguments);
    };
    window._fbq = window._fbq || f;
    f.queue = []; f.push = f; f.loaded = true; f.version = '2.0';
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    script.onload=()=>{browser='biblioteca carregada';status()};
    script.onerror=()=>{browser='falha de carregamento ou bloqueio';status()};
    document.head.append(script);
  }
  const fbq = window.fbq;
  if(fbq.callMethod){browser='biblioteca carregada';status()}
  fbq('init', pixel);
  const id = crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c=>{const n=crypto.getRandomValues(new Uint8Array(1))[0]&15;return (c==='x'?n:(n&3)|8).toString(16)});
  fbq('trackSingle', pixel, 'PageView', {}, { eventID: id + '-pv' });
  fbq('trackSingle', pixel, 'ViewContent', {content_name:'Meu Primeiro Museu'}, {eventID:id+'-vc'});
  const click = new URLSearchParams(location.search).get('fbclid');
  fetch('/api/museu-meta', {
    method:'POST', keepalive:true, headers:{'Content-Type':'application/json'},
    body:JSON.stringify({id, click:click && click.length <= 500 ? click : null})
  }).then(r=>{
    server= r.status===204 && r.headers.get('X-Museu-Events')==='2' ? 'Meta aceitou PageView e ViewContent' :
      r.status===503 ? 'serviço indisponível. Confira META_ACCESS_TOKEN e o deploy' :
      r.status===502 ? 'sem confirmação da Meta. Confira o token, permissões e logs' :
      'sem confirmação (HTTP '+r.status+')';
    status();
  }).catch(()=>{server='falha de conexão ou bloqueio';status()});
})();
