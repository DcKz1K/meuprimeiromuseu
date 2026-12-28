// Os destinos ficam nos links do index.html.
(() => {
  const popup = document.getElementById('oferta');
  const basic = document.querySelector('a[data-plan="basico"]');
  for (const link of document.querySelectorAll('a[href^="https://pay.vopax.com.br/c/"]')) {
    const url = new URL(link.href);
    for (const [key,value] of new URLSearchParams(location.search)) {
      if (/^(utm_[a-z0-9_]+|src|sck|fbclid|gclid|ttclid|msclkid)$/i.test(key)) url.searchParams.set(key,value);
    }
    link.href = url.href;
  }
  if (!basic || !popup || !popup.showModal) return;
  popup.querySelector('button').onclick = () => popup.close();
  popup.addEventListener('click', e => {
    if(e.target !== popup) return;
    const b=popup.getBoundingClientRect();
    if(e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) popup.close();
  });
  basic.addEventListener('click', e => {
    if(e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.defaultPrevented) return;
    popup.showModal();
    if(popup.open) e.preventDefault();
  });
})();
