// Presente de saída | Meu Primeiro Museu
;(()=>{
  const key='museu-presente-v1:'+ (location.pathname.replace(/\/+$/,'') || '/');
  try { if(sessionStorage.getItem(key))return } catch {}
  if(typeof HTMLDialogElement==='undefined'||!HTMLDialogElement.prototype.showModal)return;
  let visto=false,comprando=false,volta=false,oculto=false,anterior=location.hash;
  const movimento=matchMedia('(prefers-reduced-motion: reduce)');
  const toque=matchMedia('(pointer: coarse)');
  const estilo=`
    html:has(#presente[open]){overflow:hidden}
    body:has(#presente[open]) #belt .lane{animation-play-state:paused}
    #presente{--ouro:#ffce50;color:#fff9eb;background:radial-gradient(ellipse at 50% 54%,#205b9d 0%,#143d78 49%,#0d2852 94%);text-align:center;border:1px solid #f8d6898a;max-width:94vw;width:460px;max-height:92dvh;padding:clamp(20px,4vh,31px) clamp(16px,5vw,33px) 25px;border-radius:26px;box-shadow:0 24px 80px #0016396b}
    #presente::backdrop{background:#081b39bd;backdrop-filter:blur(5px)}
    #presente [hidden]{display:none!important}
    #presente .sair{position:absolute;right:9px;top:9px;width:40px;height:40px;display:grid;place-items:center;border:1px solid #fff4;border-radius:50%;color:white;background:#fff1;z-index:3}
    #presente .sair:hover{background:#fff3}
    #presente .tag{display:inline-block;font-weight:bold;text-transform:uppercase;font-size:.78rem;letter-spacing:.075em;color:#ffe19a;line-height:1.4}
    #presente h2{font:700 clamp(1.85rem,7vw,2.42rem)/1.04 var(--ser);letter-spacing:-.042em;margin:14px 0 11px;color:#fffaf0;outline:0}
    #presente h2 em{color:var(--ouro);display:block}
    #presente p{color:#f1f6ff;font-size:1rem;margin:0 auto;max-width:330px;line-height:1.42;text-wrap:balance}
    #presente .abrir{display:block;width:100%;color:var(--ouro);font-weight:700;touch-action:manipulation;user-select:none}
    #presente .palco{position:relative;display:grid;place-items:center;isolation:isolate;height:clamp(165px,30svh,246px);font-size:clamp(12px,min(4.3vw,2.3svh),18px)}
    #presente .palco:before{content:'';position:absolute;inset:-4% -1%;background:repeating-conic-gradient(#ffe19c42 0 5deg,transparent 7deg 15deg);mask-image:radial-gradient(closest-side,black,transparent);z-index:-1}
    #presente .palco b{position:absolute;color:#ffe09b;text-shadow:0 0 12px #ffc345;font-size:1.5em;animation:mpmStar 1.25s alternate infinite}
    #presente .palco b:nth-of-type(1){left:12%;top:24%}
    #presente .palco b:nth-of-type(2){right:12%;top:30%;animation-delay:-.9s}
    #presente .palco b:nth-of-type(3){left:20%;bottom:15%;animation-delay:-.6s}
    #presente .palco b:nth-of-type(4){right:17%;bottom:17%}
    #presente .caixa{position:relative;width:8.25em;height:6.2em;margin-top:2.6em;border-radius:.55em;background:radial-gradient(#fff8c95e 10%,transparent 15%) 0 0/.75em .75em,linear-gradient(120deg,#ff9567,#f25b35 52%,#be3417);box-shadow:inset 0 -6px 13px #8d16094a,0 14px 22px #0d193a87,0 0 48px #ffd16e54;animation:mpmFloat 2.35s ease-in-out infinite}
    #presente .tampa{position:absolute;inset:-.91em -.55em auto;height:1.85em;box-shadow:0 5px 7px #96140678,inset 0 3px 6px #ffbaa1;border-radius:.45em;background:linear-gradient(#ff8551,#e84a25);z-index:1;transition:transform .35s,opacity .35s}
    #presente .caixa:after,#presente .tampa:after,#presente .tampa i{position:absolute;content:'';inset:0 40%;background:linear-gradient(90deg,#e6970e,#ffde66 22%,#fff6bb 50%,#ffce45 75%,#dc7a06);box-shadow:0 0 5px #892c0977}
    #presente .tampa i{z-index:1;top:-1em;height:1.2em;border-radius:40%}
    #presente .tampa b{display:none}
    #presente .tampa:before,#presente .tampa i:before{content:'';position:absolute;width:3.55em;height:1.72em;border-radius:60% 80% 15% 75%;background:linear-gradient(160deg,#fffbd2,#ffe058 44%,#be5804 57%,#ffcd36);transform:rotate(25deg);bottom:118%;right:49%}
    #presente .tampa i:before{bottom:44%;left:50%;transform:scaleX(-1) rotate(25deg);z-index:-1}
    #presente.aberto .tampa{transform:translateY(-3.2em) rotate(-20deg);opacity:0}
    #presente.aberto .caixa{box-shadow:0 -40px 80px #ffe490}
    #presente .pontos{display:flex;gap:10px;justify-content:center;margin:2px 0 9px}
    #presente .pontos i{display:block;border:1px solid #ffdf91aa;border-radius:50%;height:11px;width:11px;background:#ffffff20}
    #presente .pontos .aceso{background:var(--ouro);box-shadow:0 0 12px #ffc647}
    #presente .premio{animation:mpmShow .35s ease-out}
    #presente .premio img{width:auto;height:clamp(92px,21svh,176px);margin:14px auto;object-fit:contain}
    #presente .valor{display:flex;align-items:baseline;justify-content:center;gap:13px;margin:12px 0 16px;line-height:1.15}
    #presente s{color:#d9e3f0;font-size:1.14rem}
    #presente .valor strong{color:var(--ouro);font-size:clamp(2.1rem,8vw,2.7rem);letter-spacing:-.05em}
    #presente .cta{width:100%;margin:0 auto 18px;padding:13px 9px;font-size:1rem;min-height:52px}
    #presente .nota{font-size:.86rem}
    @keyframes mpmShow{from{opacity:0;transform:translateY(14px)}}
    @keyframes mpmStar{to{transform:scale(.5);opacity:.4}}
    @keyframes mpmFloat{50%{transform:translateY(-5px) rotate(-2deg)}}
    @media(max-height:620px){#presente{padding-block:16px}#presente h2{font-size:1.6rem;margin:10px 0}#presente .premio img{height:86px;margin:8px auto}#presente p{font-size:.92rem}}
    @media(max-width:355px){#presente .tag{font-size:.69rem}#presente .cta{font-size:.9rem}}
    @media(prefers-reduced-motion:reduce){#presente *{animation:none!important;transition:none!important}}
  `;
  function exibir(){
    if(visto||comprando||document.hidden||document.fullscreenElement||document.querySelector('dialog[open]'))return;
    if(document.activeElement?.matches('input,textarea,select,[contenteditable="true"]'))return;
    const css=document.createElement('style');
    css.textContent=estilo;document.head.append(css);
    const d=document.createElement('dialog');d.id='presente';
    d.setAttribute('aria-labelledby','titulo-presente');
    d.innerHTML=`
      <button class="sair" type="button" aria-label="Fechar presente"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button>
      <section class="convite">
        <span class="tag">✦ &nbsp; Antes de você ir &nbsp; ✦</span>
        <h2 id="titulo-presente" tabindex="-1">Ei, espera! <em>Abra seu presente.</em></h2>
        <p>Tem um desconto para levar o <strong>Meu Primeiro Museu Premium</strong> aqui dentro.</p>
        <button class="abrir" type="button" aria-label="Abrir o presente" aria-describedby="passo-presente">
          <span class="palco" aria-hidden="true"><span class="caixa"><span class="tampa"><i></i></span></span><b>✦</b><b>✦</b><b>✦</b><b>✦</b></span>
          <span class="pontos" aria-hidden="true"><i></i><i></i><i></i></span>
          <span id="passo-presente" aria-live="polite">Toque 3 vezes no presente</span>
        </button>
      </section>
      <section class="premio" hidden>
        <span class="tag">✦ &nbsp; Presente liberado &nbsp; ✦</span>
        <h2 id="resultado-presente" tabindex="-1">Meu Primeiro Museu <em>Premium</em></h2>
        <img src="v6/vincent-524.webp" width="524" height="493" decoding="async" alt="Van Gogh com A noite estrelada">
        <p>120 obras para imprimir, pintura digital, histórias, quiz e todos os bônus.</p>
        <div class="valor"><s>R$ 27,00</s><strong>R$ 19,90</strong></div>
        <a class="cta sun resgatar" href="https://pay.vopax.com.br/c/5e2c38af-8fd1-46d1-8c15-93e2d386d4fb">Quero o Premium por R$ 19,90</a>
        <p class="nota">Pagamento único · 7 dias de garantia</p>
      </section>`;
    document.body.append(d);d.showModal();visto=true;
    try{sessionStorage.setItem(key,'1')}catch{}
    const el=s=>d.querySelector(s);
    el('#titulo-presente').focus({preventScroll:true});
    el('.sair').onclick=()=>d.close();
    d.addEventListener('click',e=>{
      if(e.target!==d)return;
      const r=d.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
    });
    let n=0;
    el('.abrir').onclick=()=>{
      if(n>=3)return;
      d.querySelectorAll('.pontos i')[n++].classList.add('aceso');
      if(n<3){
        el('#passo-presente').textContent=n===1?'Mais 2 toques':'Só mais 1 toque!';
        if(!movimento.matches)el('.caixa').animate?.({transform:['rotate(0)','rotate(-12deg) scale(1.1)','rotate(9deg)','rotate(0)']},290);
        return;
      }
      d.classList.add('aberto');
      setTimeout(()=>{
        if(!d.open)return;
        el('.convite').hidden=true;el('.premio').hidden=false;d.setAttribute('aria-labelledby','resultado-presente');
        el('#resultado-presente').focus({preventScroll:true});d.scrollTop=0;
      },movimento.matches?0:370);
    };
    el('.resgatar').href = document.querySelector('#oferta [data-plan="especial"]')?.href || el('.resgatar').href;
    d.addEventListener('close',()=>{d.remove();css.remove()},{once:true});
  }
  const sair=e=>{if(!e.relatedTarget&&e.clientY<=5&&e.buttons===0&&!toque.matches)exibir()};
  document.documentElement.addEventListener('mouseleave',sair);
  document.addEventListener('mouseout',sair);
  let touch=toque.matches,topo=scrollY,ultimo=scrollY,pico=scrollY,inicio=0,ate=0;
  addEventListener('touchstart',()=>{touch=true;ate=0},{passive:true});
  addEventListener('scroll',()=>{
    if(!touch||visto||comprando)return;
    const y=Math.max(0,scrollY),agora=performance.now();
    if(y>=ultimo||agora<ate){pico=y;inicio=agora}
    else if(agora-inicio>550){pico=ultimo;inicio=agora}
    topo=Math.max(topo,y);
    if(agora>=ate&&y<ultimo&&topo>innerHeight*.45&&(y<=70||pico-y>Math.max(290,innerHeight*.4)))exibir();
    ultimo=y
  },{passive:true});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)oculto=touch&&(volta||topo>innerHeight*.3)&&!document.querySelector('dialog[open]');
    else if(oculto){oculto=false;exibir()}
  });
  // Usar a própria navegação das seções. Uma única etapa no celular após um toque no fundo.
  document.addEventListener('click',e=>{
    const alvo=e.target;
    if(alvo.closest('[data-plan="premium"],[data-plan="especial"],#basic,.resgatar')){comprando=true;return}
    if(alvo.closest('a[href^="#"],#test'))ate=performance.now()+1500;
    if(visto||comprando||!e.isTrusted||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    const a=alvo.closest('a[href^="#"]');
    if(a&&history.state?.museuPresente===key){e.preventDefault();location.replace(a.href);return}
    if(!touch||volta||location.hash||alvo.closest('a,button,dialog,video,input,textarea,select,summary,label,canvas'))return;
    try{
      if(history.state?.museuPresente!==key)history.pushState({...history.state,museuPresente:key},'',location.href);
      volta=true;
    }catch{}
  },true);
  addEventListener('popstate',()=>{
    if(!location.hash&&(anterior||volta)&&history.state?.museuPresente!==key)exibir();
    anterior=location.hash
  });
  addEventListener('hashchange',()=>{anterior=location.hash});
})();

