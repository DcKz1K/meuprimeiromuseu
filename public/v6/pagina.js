'use strict';
const obras=[["A noite estrelada", "Vincent van Gogh"], ["Girassóis", "Vincent van Gogh"], ["O quarto em Arles", "Vincent van Gogh"], ["A grande onda de Kanagawa", "Katsushika Hokusai"], ["Fuji vermelho", "Katsushika Hokusai"], ["A ponte japonesa", "Claude Monet"], ["Impressão, nascer do sol", "Claude Monet"], ["Mulher com sombrinha", "Claude Monet"], ["Papoulas", "Claude Monet"], ["Mona Lisa", "Leonardo da Vinci"], ["Moça com brinco de pérola", "Johannes Vermeer"], ["O grito", "Edvard Munch"], ["A leiteira", "Johannes Vermeer"], ["Vista de Delft", "Johannes Vermeer"], ["Dama com arminho", "Leonardo da Vinci"], ["Cavalo azul I", "Franz Marc"], ["A vaca amarela", "Franz Marc"], ["As raposas", "Franz Marc"], ["A cigana adormecida", "Henri Rousseau"], ["Surpresa!", "Henri Rousseau"], ["Os jogadores de bola", "Henri Rousseau"], ["Gato e pássaro", "Paul Klee"], ["Castelo e sol", "Paul Klee"], ["Senecio", "Paul Klee"], ["Amendoeira em flor", "Vincent van Gogh"], ["Terraço do café à noite", "Vincent van Gogh"], ["Campo de trigo com corvos", "Vincent van Gogh"], ["A casa amarela", "Vincent van Gogh"], ["Íris", "Vincent van Gogh"], ["Barcos de pesca na praia", "Vincent van Gogh"], ["A sesta", "Vincent van Gogh"], ["O semeador", "Vincent van Gogh"], ["A igreja de Auvers", "Vincent van Gogh"], ["Autorretrato", "Vincent van Gogh"], ["O carteiro Joseph Roulin", "Vincent van Gogh"], ["A cadeira de Van Gogh", "Vincent van Gogh"], ["Montes de feno ao pôr do sol", "Claude Monet"], ["A pega", "Claude Monet"], ["A praia de Trouville", "Claude Monet"], ["A catedral de Rouen", "Claude Monet"], ["O Parlamento de Londres", "Claude Monet"], ["A estação Saint-Lazare", "Claude Monet"], ["Regata em Argenteuil", "Claude Monet"], ["Ninfeias", "Claude Monet"], ["O jardim do artista em Giverny", "Claude Monet"], ["O penhasco de Étretat", "Claude Monet"], ["A capa vermelha", "Claude Monet"], ["Papoulas perto de Vétheuil", "Claude Monet"], ["Caipira picando fumo", "Almeida Júnior"], ["Saudade", "Almeida Júnior"], ["O violeiro", "Almeida Júnior"], ["Independência ou morte!", "Pedro Américo"], ["Más notícias", "Rodolfo Amoedo"], ["Arrufos", "Belmiro de Almeida"], ["A boba", "Anita Malfatti"], ["O homem amarelo", "Anita Malfatti"], ["O farol", "Anita Malfatti"], ["Maternidade", "Eliseu Visconti"], ["Gioventù", "Eliseu Visconti"], ["O descanso do modelo", "Almeida Júnior"], ["A rendeira", "Johannes Vermeer"], ["O astrônomo", "Johannes Vermeer"], ["Mulher de azul lendo uma carta", "Johannes Vermeer"], ["A ronda noturna", "Rembrandt van Rijn"], ["Autorretrato com dois círculos", "Rembrandt van Rijn"], ["O cavaleiro sorridente", "Frans Hals"], ["As meninas", "Diego Velázquez"], ["Velha fritando ovos", "Diego Velázquez"], ["Retrato de Juan de Pareja", "Diego Velázquez"], ["Primavera", "Giuseppe Arcimboldo"], ["Outono", "Giuseppe Arcimboldo"], ["Inverno", "Giuseppe Arcimboldo"], ["Vento em Ejiri", "Katsushika Hokusai"], ["Kajikazawa, na província de Kai", "Katsushika Hokusai"], ["O moinho de Onden", "Katsushika Hokusai"], ["Chuva repentina na ponte Ohashi", "Utagawa Hiroshige"], ["O jardim de ameixeiras em Kameido", "Utagawa Hiroshige"], ["Fukagawa, Susaki e Jumantsubo", "Utagawa Hiroshige"], ["Grous na neve", "Ohara Koson"], ["Pássaro na cerejeira", "Ohara Koson"], ["Gato e borboleta", "Ohara Koson"], ["Dom-fafe e cerejeira", "Katsushika Hokusai"], ["Peônias e borboleta", "Katsushika Hokusai"], ["A carpa e a cascata", "Katsushika Hokusai"], ["O cesto de maçãs", "Paul Cézanne"], ["Natureza-morta com Cupido de gesso", "Paul Cézanne"], ["O monte Sainte-Victoire", "Paul Cézanne"], ["Os jogadores de cartas", "Paul Cézanne"], ["Meninas ao piano", "Pierre-Auguste Renoir"], ["O balanço", "Pierre-Auguste Renoir"], ["A aula de dança", "Edgar Degas"], ["Dançarinas azuis", "Edgar Degas"], ["A orquestra da Ópera", "Edgar Degas"], ["Menina em uma poltrona azul", "Mary Cassatt"], ["Crianças brincando na praia", "Mary Cassatt"], ["O passeio de barco", "Mary Cassatt"], ["Quadrados com círculos concêntricos", "Wassily Kandinsky"], ["Vários círculos", "Wassily Kandinsky"], ["Composição VIII", "Wassily Kandinsky"], ["Composição com vermelho, azul e amarelo", "Piet Mondrian"], ["A árvore vermelha", "Piet Mondrian"], ["Broadway Boogie Woogie", "Piet Mondrian"], ["O cisne nº 1", "Hilma af Klint"], ["Retábulo nº 1", "Hilma af Klint"], ["Os dez maiores, nº 7", "Hilma af Klint"], ["Cavalaria vermelha", "Kazimir Malevich"], ["Esportistas", "Kazimir Malevich"], ["Quadrado preto", "Kazimir Malevich"], ["O beijo", "Gustav Klimt"], ["A árvore da vida", "Gustav Klimt"], ["Retrato de Adele Bloch-Bauer I", "Gustav Klimt"], ["Um domingo na ilha de Grande Jatte", "Georges Seurat"], ["O circo", "Georges Seurat"], ["Banhistas em Asnières", "Georges Seurat"], ["Vento a favor", "Winslow Homer"], ["Brincadeira de roda", "Winslow Homer"], ["O aviso de nevoeiro", "Winslow Homer"], ["Caminhante sobre o mar de névoa", "Caspar David Friedrich"], ["Falésias de giz em Rügen", "Caspar David Friedrich"], ["Dois homens contemplando a lua", "Caspar David Friedrich"]];
const fuji={"nums":[[335.5,112.5,2,11.3],[100.5,39.5,4,11.3],[322.5,49.5,4,11.3],[227.5,121.5,4,11.3],[70.5,123.5,4,11.3],[284.5,255.5,1,11.3],[13.5,160.5,4,11.3],[28.5,333.5,3,11.3],[178.5,351.5,3,11.3],[330.5,359.5,3,11.3]],"pal":[["Vermelho","ed4237"],["Azul","245bbb"],["Verde","23834c"],["Creme","ffebbc"]]};
'use strict';
const $=s=>document.getElementById(s),dialog=$('pop'),content=$('content'),belt=$('belt');
function show(title,html,wide=false){
 dialog.classList.toggle('large',wide);$('popTitle').textContent=title;content.innerHTML=html;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;$('close').focus({preventScroll:true});
}
$('close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()});
const icon=n=>'<svg class="icon" aria-hidden="true"><use href="#'+n+'"/></svg>';
const pdf='<a class="try" href="A-Noite-Estrelada.pdf" download="A-Noite-Estrelada.pdf">'+icon('down')+'Baixar ficha grátis de Van Gogh</a>';
$('sheet').onclick=()=>show('A noite estrelada','<img src="img/atividade.webp" width="834" height="1179" alt="Ficha de pintura por números">'+pdf);
const rows=[
 [1,2,4,10,22,5,3,11,7],
 [23,12,6,16,13,9,49,24,17],
 [25,14,8,20,29,18,44,36,28]
];
const thumbs=window.museuImagens=Object.create(null);
const loads=new Map();
function loadPack(name){
 if(loads.has(name))return loads.get(name);
 const promise=new Promise((resolve,reject)=>{
   const s=document.createElement('script');
   s.src='v6/'+name+'.js';
   s.onload=()=>resolve();
   s.onerror=()=>{loads.delete(name);s.remove();reject(new Error(name))};
   document.head.append(s);
 });
 loads.set(name,promise);
 return promise;
}
function nearby(target,action,margin='320px'){
 if(!('IntersectionObserver' in window)){action();return}
 const observer=new IntersectionObserver(entries=>{
   if(entries.some(x=>x.isIntersecting)){observer.disconnect();action()}
 },{rootMargin:margin});
 observer.observe(target);
}
function loadRoll(){
 if(belt.dataset.loaded)return;
 loadPack('faixa').then(()=>{
   if(belt.dataset.loaded)return;
   belt.querySelectorAll('[data-art] img').forEach(img=>{img.src=thumbs[img.parentElement.dataset.art]});
   belt.dataset.loaded='true';
 }).catch(()=>{window.addEventListener('online',loadRoll,{once:true})});
}
function startBelt(){
 buildRows();
 nearby(belt,loadRoll,'48px');
 if('IntersectionObserver' in window){
   const ob=new IntersectionObserver(([x])=>belt.classList.toggle('outside',!x.isIntersecting));
   ob.observe(belt)
 }
 // Give the first screen network priority. Warm gallery on the first scroll towards it.
 const warm=()=>{if(scrollY>12){removeEventListener('scroll',warm);loadRoll()}};
 addEventListener('scroll',warm,{passive:true});
}
async function openGallery(){
 if(thumbs[1]&&thumbs[120])return catalog();
 show('As 120 obras do Premium','<p role="status">Carregando o acervo…</p>');
 const waiting=content.firstElementChild;
 try{
  await Promise.all([loadPack('faixa'),loadPack('colecao')]);
  loadRoll();
  if(dialog.open&&waiting.isConnected)catalog()
 }catch{
  if(dialog.open&&waiting.isConnected){
   content.innerHTML='<p>O acervo não carregou. Confira a conexão.</p><button class="cta" id="retry">Tentar novamente</button>';
   $('retry').onclick=openGallery
  }
 }
}

function thumb(i){return '<img width="210" height="210" decoding="async" '+(thumbs[i]?'src="'+thumbs[i]+'"':'')+' alt=""><b>'+obras[i-1][0]+'</b>'}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches;
function buildRows(){
 const tilt=[-2.4,1.6,-1,2.2,-1.8,1,-1.3,2,-1];
 belt.innerHTML=rows.map((ids,row)=>{
   const cards=ids.map((i,n)=>'<button type="button" class="tile" data-art="'+i+'" style="--rot:'+tilt[(n+row*2)%9]+'deg">'+thumb(i)+'</button>').join('');
   const copy='<div class="roll" aria-hidden="true">'+cards.replaceAll('<button ','<button tabindex="-1" ')+'</div>';
   return '<div class="lane"><div class="roll">'+cards+'</div>'+copy+copy+'</div>';
 }).join('');
}
startBelt();
function toggle(){
 belt.classList.toggle('still',paused);belt.classList.toggle('running',!paused);
 const t=paused?'Reproduzir galeria':'Pausar galeria';$('pause').title=t;$('pause').setAttribute('aria-label',t);
 $('pause').innerHTML=paused?'<svg class="icon"><path d="M6 4v16l13-8Z" fill="currentColor"/></svg>':'<svg class="icon"><path d="M8 5v14M16 5v14" stroke-width="3"/></svg>';
}
toggle();$('pause').onclick=()=>{paused=!paused;toggle()};
reduced.addEventListener('change',e=>{paused=e.matches;toggle()});
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function catalog(q='',scroll=0){
 show('As 120 obras do Premium','<input type="search" id="find" placeholder="Busque uma obra ou artista" aria-label="Buscar obra ou artista"><div class="catalog" id="grid"></div>',true);
 const search=$('find');search.value=q;search.oninput=()=>{$('grid').innerHTML=obras.map((o,j)=>norm(o.join(' ')).includes(norm(search.value.trim()))?'<button data-art="'+(j+1)+'">'+thumb(j+1)+'</button>':'').join('')||'<p>Nenhuma obra encontrada.</p>'};
 search.oninput();dialog.scrollTop=scroll;
}
$('all').onclick=openGallery;
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-art]');if(!btn)return;
 if(!thumbs[btn.dataset.art]){openGallery();return}
 let i=+btn.dataset.art,o=obras[i-1],q=$('find')?.value||'',pos=dialog.scrollTop;
 show(o[0],'<img width="380" height="380" src="'+thumbs[i]+'" alt="Releitura colorida de '+o[0]+'"><p>'+o[1]+' · '+(i<=30?'Básico e Premium':'Premium')+'</p><button class="cta" id="backlist">Ver as 120 obras</button><button class="link" id="test">Testar a pintura do Fuji</button>');
 $('backlist').onclick=()=>thumbs[120]?catalog(q,pos):openGallery();$('test').onclick=()=>{dialog.close();location.hash='pintar';$('pintar').scrollIntoView()};
});
function setupDemo(){
const c=$('art'),ctx=c.getContext('2d'),pixels=ctx.createImageData(760,760),painted=new Set(),m=new Image();
let picked=1,map;const colors=fuji.pal.map(x=>x[1].match(/../g).map(v=>parseInt(v,16)));
function render(){
 if(!map)return;
 const data=pixels.data;
 const ink=colors.map(([r,g,b])=>[r,g,b,255]);
 const palette=[[255,255,255,255],...fuji.nums.map((n,k)=>painted.has(k+1)?ink[n[2]-1]:[255,255,255,255])];
 palette[255]=[19,32,44,255];
 for(let y=0,i=0;y<380;y++){
  const offset=y*6080;
  for(let x=0,p=offset;x<380;x++,i+=4,p+=8){const rgb=palette[map[i]];data[p]=data[p+4]=rgb[0];data[p+1]=data[p+5]=rgb[1];data[p+2]=data[p+6]=rgb[2];data[p+3]=data[p+7]=255}
  data.copyWithin(offset+3040,offset,offset+3040);
 }
 ctx.putImageData(pixels,0,0);ctx.fillStyle='#354656';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 24px Arial';
 fuji.nums.forEach(([x,y,k],i)=>{if(!painted.has(i+1))ctx.fillText(k,x*2,y*2)});
 $('progress').textContent=painted.size+' de 10 espaços';
}
m.onload=()=>{ctx.drawImage(m,0,0,380,380);map=ctx.getImageData(0,0,380,380).data;render()};m.src='data:image/png;base64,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';
function choose(k){picked=k;Array.from($('palette').children).forEach((b,j)=>b.setAttribute('aria-pressed',String(j+1===k)));$('hint').textContent='Agora toque em um espaço com o número '+picked+'.'}
fuji.pal.forEach(([name,hex],i)=>{let b=document.createElement('button');b.innerHTML='<span style="background:#'+hex+';color:'+(i===3?'#173051':'white')+'">'+(i+1)+'</span>'+name;b.onclick=()=>choose(i+1);$('palette').appendChild(b)});choose(1);
function paint(n){
 if(!n||n===255||!fuji.nums[n-1]){$('hint').textContent='Toque um pouco mais para dentro do desenho.';return}
 if(painted.has(n)){$('hint').textContent='Este espaço já está pintado.';return}
 const k=fuji.nums[n-1][2];
 if(k!==picked){$('hint').textContent='Este espaço pede o lápis '+k+' ('+fuji.pal[k-1][0].toLowerCase()+').';return}
 painted.add(n);render();
 let remaining=fuji.nums.map((a,i)=>painted.has(i+1)?null:a[2]).filter(Boolean);
 if(!remaining.length){$('hint').textContent='Você terminou o Fuji! Que tal pintar Van Gogh no papel?';return}
 if(!remaining.includes(picked))choose(Math.min(...remaining));else $('hint').textContent='Muito bem! Procure outro número '+picked+'.';
}
c.onclick=e=>{if(!map)return;let r=c.getBoundingClientRect(),x=Math.floor(380*(e.clientX-r.left-c.clientLeft)/c.clientWidth),y=Math.floor(380*(e.clientY-r.top-c.clientTop)/c.clientHeight);paint(map[(x+y*380)*4])};
fuji.nums.forEach((a,i)=>{let b=document.createElement('button');b.textContent='Espaço '+(i+1)+', cor '+a[2];b.onclick=()=>paint(i+1);$('altpaint').appendChild(b)});
$('reset').onclick=()=>{painted.clear();choose(1);render()};
}
nearby($('pintar'),setupDemo,'540px');
function sticky(){const plan=$('planos').getBoundingClientRect();$('fixed').hidden=$('galeria').getBoundingClientRect().top>70||(plan.top<innerHeight&&plan.bottom>0)}
addEventListener('scroll',sticky,{passive:true});addEventListener('resize',sticky);sticky();




if(location.protocol==='file:'){
 const local=document.createElement('script');
 local.src='v6/pdf-local.js';document.head.append(local);
}else{
 document.addEventListener('click',async e=>{
  const a=e.target.closest('a[download="A-Noite-Estrelada.pdf"]');
  if(!a||a.href.startsWith('blob:')||e.defaultPrevented||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
  e.preventDefault();
  if(a.dataset.waiting)return;
  a.dataset.waiting='1';
  try{
   const res=await fetch(a.href);
   if(!res.ok)throw Error('PDF');
   const url=URL.createObjectURL(await res.blob());
   const link=document.createElement('a');
   link.href=url;link.download=a.download;document.body.append(link);link.click();link.remove();
   setTimeout(()=>URL.revokeObjectURL(url),60000);
  }catch{location.assign(a.href)}
  finally{delete a.dataset.waiting}
 });
}
