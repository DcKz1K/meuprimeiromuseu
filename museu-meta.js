(() => {
  if (window.museuMetaAtivo || location.protocol !== 'https:' || navigator.globalPrivacyControl === true) return;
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
    document.head.append(script);
  }
  const fbq = window.fbq;
  fbq('init', pixel);
  const id = crypto.randomUUID();
  fbq('trackSingle', pixel, 'PageView', {}, { eventID: id + '-pv' });
  fbq('trackSingle', pixel, 'ViewContent', {content_name:'Meu Primeiro Museu'}, {eventID:id+'-vc'});
  const click = new URLSearchParams(location.search).get('fbclid');
  fetch('/api/museu-meta', {
    method:'POST', keepalive:true, headers:{'Content-Type':'application/json'},
    body:JSON.stringify({id, click:click && click.length <= 500 ? click : null})
  }).catch(()=>{});
})();
