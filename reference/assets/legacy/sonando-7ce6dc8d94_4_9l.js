(function(w,d,CSS){var c=w.HebraSonandoConf;if(!c||w.HebraSonandoListo||!d.body||!w.fetch)return;w.HebraSonandoListo=1;
var SVG='http://www.w3.org/2000/svg',PLAY='M8 5v14l11-7z',X='M1 0 0 1l4 4-4 4 1 1 4-4 4 4 1-1-4-4 4-4-1-1-4 4z',
  SPOT='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1ed760"/><path fill="#121212" d="M17.4 10.7C14.5 9 9.8 8.8 7.1 9.6a.8.8 0 0 1-.5-1.6c3.1-.9 8.3-.8 11.6 1.2a.8.8 0 1 1-.8 1.5zm-.1 2.6a.7.7 0 0 1-1 .2c-2.4-1.5-6.1-1.9-8.9-1a.7.7 0 1 1-.4-1.4c3.2-1 7.3-.5 10.1 1.2.3.2.4.7.2 1zm-1.1 2.5a.6.6 0 0 1-.8.2c-2.1-1.3-4.8-1.6-7.9-.9a.6.6 0 1 1-.3-1.1c3.4-.8 6.4-.4 8.8 1 .3.2.4.5.2.8z"/></svg>';
function el(t,cl,p){var e=d.createElement(t);if(cl)e.className=cl;if(p)p.appendChild(e);return e;}
function ico(path,p){var s=d.createElementNS(SVG,'svg');s.setAttribute('viewBox',path===X?'0 0 10 10':'0 0 24 24');s.setAttribute('aria-hidden','true');var q=d.createElementNS(SVG,'path');q.setAttribute('d',path);s.appendChild(q);if(p)p.appendChild(s);return s;}
function eq(p){var e=el('span','hws-eq',p);el('i','',e);el('i','',e);el('i','',e);return e;}
function mmss(ms){var s=Math.max(0,Math.floor(ms/1000));return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
// «Everybody - Radio Edit» → «Everybody»: lo que Spotify agrega al nombre para distinguir versiones.
function limpio(n){var V='(\\d{4}\\s+)?(remaster(ed|izad[oa])?|versi[o\u00f3]n remasterizada|remastered version)(\\s+(\\d{4}|version|versi[o\u00f3]n))*|radio edit|single version|original mix|original version|versi[o\\u00f3]n original|edit|mono|stereo';
  return String(n||'').replace(new RegExp('\\s+-\\s+('+V+')$','i'),'').replace(new RegExp('\\s*[(\\[]('+V+')[)\\]]$','i'),'');}
function caja(){var h=el('div');h.style.setProperty('all','initial','important');return h;}
function sombra(h){var r=h.attachShadow?h.attachShadow({mode:'open'}):h;el('style','',r).textContent=CSS;return r;}
function visible(e){if(!e||!e.isConnected)return false;var s=w.getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden'||parseFloat(s.opacity)<.2)return false;var r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.bottom>0&&r.top<w.innerHeight;}

// ── El dato: se pregunta cuando hace falta (al terminar el tema, o cada 30–60 s), nunca con la pestaña escondida.
var D=null,base=0,t0=0,prox=0,V=null;
function prog(){return D&&D.sonando?Math.min(D.tema.duracion_ms||Infinity,base+(Date.now()-t0)):0;}
function programar(){clearTimeout(prox);if(d.hidden)return;var ms=60000;
  if(D&&D.sonando){var dur=D.tema.duracion_ms||0,rest=dur?dur-prog():30000;ms=Math.max(6000,Math.min(30000,rest+1500));}
  prox=setTimeout(pedir,ms);}
function pedir(){
  var u=c.url+(c.url.indexOf('?')<0?'?':'&')+(c.vista?'vista=1&_='+Date.now():'v='+Math.floor(Date.now()/15000));
  var h=c.nonce?{'X-WP-Nonce':c.nonce}:{};
  fetch(u,{credentials:c.vista?'same-origin':'omit',headers:h}).then(function(r){return r.ok?r.json():null;}).then(function(j){
    if(!j)return;var antes=D&&D.sonando?D.tema.id:null;D=j;D._at=Date.now();
    if(j.sonando)j.tema.nombre=limpio(j.tema.nombre);
    base=(j.progreso_ms||0)+Math.max(0,Math.min(20000,Date.now()-(j.ts||Date.now())));t0=Date.now();
    V.dato(!!j.sonando,antes);
  }).catch(function(){}).then(programar);}

// ── La muestra de 30 s (el mp3 del CDN de Spotify, sin cuenta: nunca le saca la música a la TV del salón).
var audio=null,fundido=0,oyendo=null,alSonar=null;
function oirMuestra(t,cb){parar();oyendo=t.id;alSonar=cb;audio=new Audio(t.muestra);audio.preload='auto';audio.volume=0;
  cb('on',0,0);
  audio.addEventListener('timeupdate',function(){if(audio)cb('va',audio.currentTime,audio.duration||30);});
  audio.addEventListener('ended',parar);audio.addEventListener('error',function(){if(audio){parar();cb('error');}});
  var pr=audio.play();if(pr&&pr.catch)pr.catch(function(){if(audio){parar();cb('error');}});
  var v=0;fundido=setInterval(function(){if(!audio){clearInterval(fundido);return;}v=Math.min(.85,v+.085);audio.volume=v;if(v>=.85)clearInterval(fundido);},40);}
function parar(){if(!oyendo)return;oyendo=null;clearInterval(fundido);
  if(audio){try{audio.pause();}catch(x){}audio.removeAttribute('src');audio=null;}
  var cb=alSonar;alSonar=null;if(cb)cb('off');}

// ── Dónde va. En el celular, dentro del menú si la app dijo cuál; si no, el disco (encabezado o burbuja).
var mB=!c.compu&&c.movil==='menu'&&c.menu_boton?d.querySelector(c.menu_boton):null,
    mF=mB&&c.menu_fila?d.querySelector(c.menu_fila):null;
V=(mB&&mF&&mF.parentNode)?enMenu(mB,mF):disco();
d.addEventListener('visibilitychange',function(){if(d.hidden){clearTimeout(prox);parar();}else{pedir();}});
pedir();

/* El menú del celular: el puntito en el botón y la fila adentro del menú. */
function enMenu(boton,fila){
  // El puntito, arriba a la derecha del botón del menú (no lo tapa ni recibe toques).
  var hp=caja();hp.id='hebra-ecom-sonando-punto';['position:absolute','top:2px','right:0','z-index:2','pointer-events:none','display:none'].forEach(function(p){p=p.split(':');hp.style.setProperty(p[0],p[1],'important');});
  if(w.getComputedStyle(boton).position==='static')boton.style.position='relative';
  boton.appendChild(hp);
  var P=el('span','hws hws-pto',sombra(hp));P.style.setProperty('--a',c.acento);P.style.setProperty('--f',c.fondo);eq(P);
  // La fila, antes de `menu_fila`, con la misma sangría que ese elemento y el color y la letra del menú.
  var hf=caja();hf.id='hebra-ecom-sonando-fila';var cf=w.getComputedStyle(fila),cm=w.getComputedStyle(fila.parentNode);
  var izq=(parseFloat(cf.marginLeft)||0)+(parseFloat(cf.paddingLeft)||0),der=(parseFloat(cf.marginRight)||0)+(parseFloat(cf.paddingRight)||0);
  hf.style.setProperty('display','none','important');hf.style.setProperty('flex','0 0 auto','important');
  hf.style.setProperty('margin','16px '+der+'px 0 '+izq+'px','important');
  fila.parentNode.insertBefore(hf,fila);
  var F=el('div','hws hws-fila',sombra(hf));
  F.style.setProperty('--a',c.acento);F.style.setProperty('--t',cm.color||'#fff');F.style.setProperty('--ff',cm.fontFamily||'inherit');
  var tapa=el('img','hws-tapa',F);tapa.alt='';tapa.decoding='async';
  var txt=el('div','hws-txt',F),lb=el('span','hws-lb',txt);eq(lb);el('span','',lb).textContent=c.titulo;
  var nom=el('span','hws-nom',txt),art=el('span','hws-art',txt);
  var oir=el('button','hws-play',F);oir.type='button';ico(PLAY,oir);eq(oir);
  var aSpot=el('a','hws-play hws-play--spot',F);aSpot.target='_blank';aSpot.rel='noopener noreferrer';aSpot.innerHTML=SPOT;aSpot.style.display='none';
  // La tapa recién cuando la fila se ve (el menú abierto). Al cerrar el menú, la muestra se para.
  var seVe=!w.IntersectionObserver;
  function tapaSiSeVe(){if(seVe&&D&&D.sonando&&D.tema.tapa&&tapa.getAttribute('src')!==D.tema.tapa)tapa.src=D.tema.tapa;}
  if(w.IntersectionObserver)new IntersectionObserver(function(es){seVe=es[es.length-1].isIntersecting;if(seVe)tapaSiSeVe();else parar();}).observe(hf);
  function estado(q,a,b){
    if(q==='on'){oir.classList.add('hws-on');oir.setAttribute('aria-pressed','true');}
    else if(q==='va'){oir.style.setProperty('--p',Math.min(100,a/b*100).toFixed(1)+'%');}
    else{oir.classList.remove('hws-on');oir.style.removeProperty('--p');oir.setAttribute('aria-pressed','false');}}
  oir.addEventListener('click',function(e){e.stopPropagation();if(!D||!D.sonando)return;if(oyendo){parar();return;}if(D.tema.muestra)oirMuestra(D.tema,estado);});
  return {dato:function(on,antes){
    var ver=on||c.vista;hp.style.setProperty('display',on?'block':'none','important');hf.style.setProperty('display',ver?'block':'none','important');
    F.classList.toggle('hws-silencio',!on);
    if(on){var t=D.tema,hay=!!(c.muestra&&t.muestra);nom.textContent=t.nombre;art.textContent=t.artistas;oir.style.display=hay?'':'none';
      aSpot.style.display=hay?'none':'';aSpot.href='https://open.spotify.com/track/'+t.id;aSpot.setAttribute('aria-label','Escuchar '+t.nombre+' en Spotify');
      oir.setAttribute('aria-label','Escuchar 30 segundos de '+t.nombre);if(antes&&antes!==t.id)parar();tapaSiSeVe();}
    else{parar();nom.textContent='Ahora no suena nada';art.textContent='Vista previa: cuando suene algo, aparece acá.';}}};
}

/* La compu (o el celular sin menú): el disco en el encabezado o arriba de la burbuja, con su tarjeta. */
function disco(){
  // En el encabezado sólo si el contenedor se ve: en el celular muchos temas lo esconden, y ahí va a la burbuja.
  var cont=c.lugar==='encabezado'&&c.encabezado?d.querySelector(c.encabezado):null,enHeader=!!(cont&&cont.getClientRects().length);
  var host=caja();host.id='hebra-ecom-sonando';
  if(enHeader){host.style.setProperty('display','inline-flex','important');host.style.setProperty('align-items','center','important');host.style.setProperty('margin','0 14px 0 0','important');cont.insertBefore(host,cont.firstChild);}
  else{d.body.appendChild(host);}
  var R=el('div','hws'+(enHeader?' hws-enheader':''),sombra(host));R.style.setProperty('--a',c.acento);R.style.setProperty('--f',c.fondo);
  if(enHeader){var col=w.getComputedStyle(cont).color;if(col)R.style.setProperty('--hc',col);}else{R.style.setProperty('--s',c.tam+'px');}
  // v1.68 · en el encabezado, la tarjeta cuelga del <body>: un header fijo con transform o zoom (el de Bucles, al
  // pegarse: zoom .8) se vuelve el marco de todo lo «fixed» de adentro. Copia las clases de R para verse igual.
  var host2=null,R2=R;
  if(enHeader){host2=caja();host2.id='hebra-ecom-sonando-tarjeta';d.body.appendChild(host2);R2=el('div','',sombra(host2));R2.style.cssText=R.style.cssText;
    var copiar=function(){R2.className=R.className;};copiar();
    if(w.MutationObserver)new MutationObserver(copiar).observe(R,{attributes:true,attributeFilter:['class']});}
  var orb=el('button','hws-orb',R);orb.type='button';orb.setAttribute('aria-expanded','false');orb.setAttribute('aria-haspopup','dialog');
  eq(el('span','hws-cara',orb));
  var card=el('div','hws-card',R2);card.setAttribute('role','dialog');card.id='hws-tarjeta';orb.setAttribute('aria-controls','hws-tarjeta');
  var cab=el('div','hws-cab',card);eq(cab);el('span','',cab).textContent=c.titulo;card.setAttribute('aria-label',c.titulo);
  var cerrar=el('button','hws-x',cab);cerrar.type='button';cerrar.setAttribute('aria-label','Cerrar la muestra');ico(X,cerrar);
  el('div','hws-vacio',card).textContent='Ahora no suena nada en el salón.';
  var tema=el('div','hws-tema',card),tapa=el('img','hws-tapa',tema);tapa.alt='';tapa.decoding='async';
  var txt=el('div','hws-txt',tema),nom=el('span','hws-nom',txt),art=el('span','hws-art',txt);
  var barraI=el('i','',el('div','hws-barra',card)),tiempos=el('div','hws-tiempos',card),tA=el('span','',tiempos),tB=el('span','',tiempos);
  var acc=el('div','hws-acc',card),oir=null,oirT=null;
  if(c.muestra){oir=el('button','hws-oir',acc);oir.type='button';ico(PLAY,oir);eq(oir);oirT=el('span','hws-oir-t',oir);oirT.textContent='Escuchar';}
  var spot=el('a','hws-spot',acc);spot.target='_blank';spot.rel='noopener noreferrer';spot.innerHTML=SPOT;var spotT=el('span','',spot);spotT.textContent='Spotify';
  var demo=c.vista?el('div','hws-demo',card):null,abierta=false,cierre=0;
  // v1.69 · la tapa se baja al abrir la tarjeta, no antes.
  function ponerTapa(){if(abierta&&D&&D.sonando&&D.tema.tapa){if(tapa.getAttribute('src')!==D.tema.tapa)tapa.src=D.tema.tapa;tapa.style.visibility='';}}
  function pintar(){
    var on=!!(D&&D.sonando);R.classList.toggle('hws-silencio',!on);
    if(on){var t=D.tema;nom.textContent=t.nombre;nom.title=t.nombre;art.textContent=t.artistas;art.title=t.artistas+(t.album?' · '+t.album:'');
      ponerTapa();spot.href='https://open.spotify.com/track/'+t.id;
      if(oir&&!oyendo)oir.style.display=t.muestra?'':'none';
      // v1.70 · sin muestra (Spotify no la da para todos los temas), el link a Spotify pasa a ser el botón.
      var cta=!(c.muestra&&t.muestra);spot.classList.toggle('hws-spot--cta',cta);spotT.textContent=cta?'Escuchar en Spotify':'Spotify';
      orb.setAttribute('aria-label',c.titulo+': '+t.nombre+(t.artistas?' de '+t.artistas:''));}
    else{orb.setAttribute('aria-label',c.titulo+': nada sonando');}
    if(demo){demo.textContent='Vista previa (sólo la ves vos). '+(on?'Así lo ve quien entra a la web.':'Cuando suene algo en la TV, acá aparece el tema.');}
    reloj();}
  function reloj(){if(!D||!D.sonando)return;var dur=D.tema.duracion_ms||0,p=prog(),f=dur?p/dur:0;
    barraI.style.width=(f*100).toFixed(2)+'%';tA.textContent=mmss(p);tB.textContent=dur?mmss(dur):'';}
  var ancla=null;
  function ubicar(){
    if(enHeader){var rh=orb.getBoundingClientRect(),cwh=card.offsetWidth||312;
      if(rh.bottom<=0||rh.width===0){cerrarYa();return;}
      card.style.left=Math.round(Math.max(8,Math.min(w.innerWidth-cwh-8,rh.left+rh.width/2-cwh/2)))+'px';card.style.top=Math.round(rh.bottom+12)+'px';return;}
    var s=c.tam,x,y,gap=14;
    if(c.ancla){if(!ancla||!ancla.isConnected)ancla=d.querySelector(c.ancla);}
    if(ancla){if(!visible(ancla)){orb.style.visibility='hidden';cerrarYa();return;}
      var r=ancla.getBoundingClientRect();x=r.left+r.width/2-s/2;y=r.top-gap-s;}
    else{x=c.lado==='izquierda'?25:w.innerWidth-25-s;y=w.innerHeight-35-s;}
    orb.style.visibility='';orb.style.left=Math.round(x)+'px';orb.style.top=Math.round(y)+'px';
    var der=x+s/2>w.innerWidth/2,cw=card.offsetWidth||312,ch=card.offsetHeight||170;
    card.classList.toggle('hws-izq',!der);
    var cx=der?x+s-cw:x,cy=y+s-ch;
    if(ancla){cx=der?x-cw-12:x+s+12;}else{cy=y-ch-12;}
    card.style.left=Math.round(Math.max(8,Math.min(w.innerWidth-cw-8,cx)))+'px';card.style.top=Math.round(Math.max(8,cy))+'px';}
  var pend=false;function pedirUbicar(){if(!pend){pend=true;w.requestAnimationFrame(function(){pend=false;ubicar();});}}
  function abrir(){clearTimeout(cierre);if(abierta)return;abierta=true;R.classList.add('hws-abierta');orb.setAttribute('aria-expanded','true');ponerTapa();ubicar();
    if(Date.now()-(D&&D._at||0)>8000)pedir();}
  function cerrarYa(){clearTimeout(cierre);if(!abierta)return;abierta=false;R.classList.remove('hws-abierta');orb.setAttribute('aria-expanded','false');parar();}
  function cerrarLuego(){clearTimeout(cierre);if(oyendo)return;cierre=setTimeout(cerrarYa,350);}
  [orb,card].forEach(function(e){e.addEventListener('mouseenter',abrir);e.addEventListener('mouseleave',cerrarLuego);});
  var toque=false;orb.addEventListener('pointerdown',function(e){toque=e.pointerType==='touch';});
  orb.addEventListener('click',function(){if(abierta&&toque&&!oyendo){cerrarYa();}else{abrir();}});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&abierta){cerrarYa();orb.focus();}});
  d.addEventListener('click',function(e){if(abierta&&e.target!==host&&e.target!==host2)cerrarYa();});
  function estado(q,a,b){if(!oir)return;
    // v1.71 · como en la 1.68: mientras suena, el botón queda a la vista con el avance adentro (la 1.69 le ponía
    // .hws-oyendo a la tarjeta, que escondía el botón y mostraba la X: Chris, 17:42 «nos comimos alguna actualización»).
    if(q==='on'){oir.classList.add('hws-on');oir.setAttribute('aria-pressed','true');oirT.textContent='0:00';}
    else if(q==='va'){oir.style.setProperty('--p',Math.min(100,a/b*100).toFixed(1)+'%');oirT.textContent=mmss(a*1000)+' / '+mmss(b*1000);}
    else{oir.classList.remove('hws-on');oir.style.removeProperty('--p');oirT.textContent='Escuchar';oir.setAttribute('aria-pressed','false');ubicar();
      if(q==='error'){oirT.textContent='No se pudo escuchar';oir.disabled=true;setTimeout(function(){oir.disabled=false;if(!oyendo)oirT.textContent='Escuchar';},2600);}}}
  // v1.70 · la X corta la muestra y cierra la tarjeta en el mismo toque (Chris, 01/12 17:35: «que me cierre el dropdown directo»).
  cerrar.addEventListener('click',function(e){e.stopPropagation();parar();cerrarYa();});
  if(oir)oir.addEventListener('click',function(e){e.stopPropagation();if(!D||!D.sonando)return;if(oyendo){parar();return;}if(D.tema.muestra)oirMuestra(D.tema,estado);});
  setInterval(function(){if(R.classList.contains('hws-ver')&&!d.hidden){reloj();ubicar();}},1000);
  w.addEventListener('resize',pedirUbicar,{passive:true});w.addEventListener('scroll',pedirUbicar,{passive:true});
  if(w.MutationObserver){var mo=new MutationObserver(pedirUbicar);mo.observe(d.body,{attributes:true,attributeFilter:['class','style']});mo.observe(d.documentElement,{attributes:true,attributeFilter:['class']});}
  return {dato:function(on,antes){
    if(on||c.vista){if(!R.classList.contains('hws-ver')){pintar();ubicar();w.requestAnimationFrame(function(){R.classList.add('hws-ver');});}else{pintar();}}
    else{R.classList.remove('hws-ver');cerrarYa();}
    if(antes&&on&&antes!==D.tema.id){if(oyendo)parar();else if(orb.animate)orb.animate([{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:500,easing:'ease-out'});}}};
}})(window,document,":host{all:initial}\n.hws,.hws *{box-sizing:border-box}\n.hws{--a:#ef2a7a;--f:#1c1e22;--s:48px;font-family:Montserrat,'Open Sans',Helvetica,Arial,sans-serif;font-size:14px;line-height:1.3;color:#fff;-webkit-font-smoothing:antialiased;letter-spacing:normal;text-transform:none;text-align:left}\n\/* \u2500\u2500 El bot\u00f3n \u2500\u2500 *\/\n.hws-orb{position:fixed;z-index:9998;width:var(--s);height:var(--s);padding:0;margin:0;border:0;border-radius:50%;background:var(--f);cursor:pointer;outline:none;\n  box-shadow:0 8px 24px rgba(0,0,0,.22),0 2px 6px rgba(0,0,0,.12);opacity:0;transform:scale(.4);pointer-events:none;\n  transition:opacity .35s ease,transform .45s cubic-bezier(.34,1.56,.64,1),box-shadow .25s ease;-webkit-tap-highlight-color:transparent}\n.hws.hws-ver .hws-orb{opacity:1;transform:none;pointer-events:auto}\n.hws.hws-ver .hws-orb:hover,.hws.hws-abierta .hws-orb{transform:scale(1.07);box-shadow:0 12px 32px rgba(0,0,0,.28),0 4px 10px rgba(0,0,0,.14)}\n.hws-orb:focus-visible{box-shadow:0 0 0 3px #fff,0 0 0 6px var(--a)}\n.hws-cara{position:absolute;inset:0;border-radius:50%;overflow:hidden;display:grid;place-items:center}\n\/* el \u00edcono de la app cuando suena m\u00fasica: tres barras que bailan en el acento (NavEq) *\/\n.hws-eq{display:flex;align-items:flex-end;justify-content:center;gap:11%;width:42%;height:40%}\n.hws-eq i{display:block;flex:1;max-width:6px;border-radius:2px;background:var(--a);height:40%;animation:hws-eq .9s ease-in-out infinite}\n.hws-eq i:nth-child(2){animation-delay:.2s}.hws-eq i:nth-child(3){animation-delay:.4s}\n.hws-silencio .hws-eq i{animation:none;height:30%;opacity:.5}\n.hws-tapa{display:block;object-fit:cover;max-width:none;border:0}\n\/* \u2500\u2500 La tarjeta \u2500\u2500 *\/\n.hws-card{position:fixed;z-index:9999;width:312px;padding:14px;border-radius:18px;background:var(--f);color:#fff;\n  box-shadow:0 24px 60px rgba(0,0,0,.28),0 6px 18px rgba(0,0,0,.16),inset 0 0 0 1px rgba(255,255,255,.06);\n  opacity:0;transform:translateY(6px) scale(.97);transform-origin:bottom right;pointer-events:none;visibility:hidden;\n  transition:opacity .2s ease,transform .25s cubic-bezier(.2,.8,.2,1),visibility 0s linear .25s}\n.hws-card.hws-izq{transform-origin:bottom left}\n.hws.hws-abierta .hws-card{opacity:1;transform:none;pointer-events:auto;visibility:visible;transition:opacity .2s ease,transform .25s cubic-bezier(.2,.8,.2,1),visibility 0s}\n.hws-cab{display:flex;align-items:center;gap:8px;margin:0 0 12px;font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.62)}\n.hws-cab .hws-eq{width:14px;height:12px;gap:2px;flex:none}\n.hws-cab .hws-eq i{max-width:3px}\n.hws-x{margin-left:auto;display:none;width:26px;height:26px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.08);color:#fff;cursor:pointer;place-items:center}\n.hws-x:hover{background:rgba(255,255,255,.16)}\n.hws-x svg{width:10px;height:10px;fill:currentColor}\n.hws.hws-oyendo .hws-x{display:grid}\n.hws-tema{display:flex;align-items:center;gap:12px;min-width:0}\n.hws-tema .hws-tapa{width:58px;height:58px;flex:none;border-radius:10px;box-shadow:0 6px 16px rgba(0,0,0,.35);background:#2a2d33}\n.hws-txt{min-width:0;flex:1}\n.hws-nom{display:block;font-size:15px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.hws-art{display:block;margin-top:3px;font-size:12.5px;color:rgba(255,255,255,.66);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.hws-barra{position:relative;height:3px;margin:14px 0 6px;border-radius:3px;background:rgba(255,255,255,.14);overflow:hidden}\n.hws-barra i{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:3px;background:var(--a);transition:width 1s linear}\n.hws-tiempos{display:flex;justify-content:space-between;font-size:10.5px;font-variant-numeric:tabular-nums;color:rgba(255,255,255,.5)}\n.hws-acc{display:flex;align-items:center;gap:8px;margin-top:12px}\n.hws-oir{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 15px 0 12px;border:0;border-radius:999px;background:var(--a);color:#fff;font:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:filter .15s ease,transform .15s ease}\n.hws-oir:hover{filter:brightness(1.08);transform:translateY(-1px)}\n.hws-oir svg{width:14px;height:14px;fill:currentColor}\n.hws-spot{display:inline-flex;align-items:center;gap:6px;margin-left:auto;padding:6px 4px;font-size:11.5px;font-weight:600;color:rgba(255,255,255,.7)!important;text-decoration:none!important}\n.hws-spot:hover{color:#fff!important}\n.hws-spot svg{width:18px;height:18px}\n.hws-spot.hws-spot--cta{margin-left:0;gap:8px;height:34px;padding:0 15px 0 8px;border-radius:999px;background:rgba(255,255,255,.1);color:#fff!important;font-size:13px}\n.hws-spot.hws-spot--cta:hover{background:rgba(255,255,255,.16)}\n.hws-spot.hws-spot--cta svg{width:20px;height:20px}\n.hws.hws-oyendo .hws-acc{display:none}\n.hws-vacio{display:none;font-size:13px;color:rgba(255,255,255,.75)}\n.hws-silencio .hws-vacio{display:block}\n.hws-silencio .hws-tema,.hws-silencio .hws-barra,.hws-silencio .hws-tiempos,.hws-silencio .hws-acc{display:none}\n.hws-demo{margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,.1);font-size:10.5px;color:rgba(255,255,255,.5)}\n@keyframes hws-eq{0%,100%{height:30%}50%{height:100%}}\n@keyframes hws-brillo{to{background-position:-200% 0}}\n\/* v1.66 \u00b7 \u00abEscuchar\u00bb suena en la misma tarjeta: el bot\u00f3n muestra cu\u00e1nto va de la muestra *\/\n.hws-oir:disabled{opacity:.7;cursor:default;transform:none}\n.hws-oir.hws-on{background:linear-gradient(90deg,rgba(255,255,255,.26) var(--p,0%),rgba(255,255,255,0) var(--p,0%)),var(--a);min-width:132px}\n.hws-oir .hws-eq{width:14px;height:12px;gap:2px;display:none}\n.hws-oir .hws-eq i{background:#fff;max-width:3px}\n.hws-oir.hws-on .hws-eq{display:flex}\n.hws-oir.hws-on svg{display:none}\n.hws-oir-t{font-variant-numeric:tabular-nums}\n\/* v1.66 \u00b7 en el encabezado: un bot\u00f3n chico del color del header, la tarjeta se abre hacia abajo *\/\n.hws-enheader{--s:38px}\n.hws-enheader .hws-orb{position:relative;left:auto!important;top:auto!important;display:inline-grid;vertical-align:middle;margin:0;background:transparent;box-shadow:inset 0 0 0 1.5px var(--hc,#fff);transform:none;opacity:1;pointer-events:auto}\n.hws-enheader .hws-eq i{background:var(--a)}\n.hws-enheader:not(.hws-ver) .hws-orb{display:none}\n.hws-enheader.hws-ver .hws-orb:hover,.hws-enheader.hws-abierta .hws-orb{transform:none;box-shadow:inset 0 0 0 1.5px var(--hc,#fff),0 0 0 4px rgba(255,255,255,.08)}\n.hws-enheader .hws-card{transform-origin:top center;transform:translateY(-6px) scale(.97)}\n\/* v1.69 \u00b7 en el celular, dentro del men\u00fa: el puntito del bot\u00f3n y la fila *\/\n.hws-pto{display:grid;place-items:center;width:16px;height:16px;border-radius:50%;background:var(--a);box-shadow:0 0 0 2px var(--f)}\n.hws-pto .hws-eq{width:9px;height:8px;gap:1px}\n.hws-pto .hws-eq i{background:#fff;max-width:2px}\n.hws-fila{display:flex;align-items:center;gap:12px;padding:10px;border-radius:16px;border:1px solid rgba(127,127,127,.3);border-color:color-mix(in srgb,var(--t) 16%,transparent);background:color-mix(in srgb,var(--t) 5%,transparent);color:var(--t);font-family:var(--ff)}\n.hws-fila .hws-tapa{width:46px;height:46px;flex:none;border-radius:8px;background:rgba(127,127,127,.2)}\n.hws-fila.hws-silencio .hws-tapa,.hws-fila.hws-silencio .hws-play{display:none}\n.hws-fila .hws-txt{min-width:0;flex:1;line-height:1.25}\n.hws-lb{display:flex;align-items:center;gap:6px;margin:0 0 3px;font-size:11px;color:rgba(127,127,127,1);color:color-mix(in srgb,var(--t) 60%,transparent);white-space:nowrap;overflow:hidden}\n.hws-lb span{overflow:hidden;text-overflow:ellipsis}\n.hws-lb .hws-eq{width:12px;height:10px;gap:2px;flex:none}\n.hws-lb .hws-eq i{max-width:3px}\n.hws-fila .hws-nom{color:var(--t);font-size:14px;font-weight:600}\n.hws-fila .hws-art{margin-top:1px;font-size:12px;color:color-mix(in srgb,var(--t) 62%,transparent)}\n.hws-play{flex:none;display:grid;place-items:center;width:40px;height:40px;padding:0;margin:0;border:0;border-radius:50%;background:var(--a);color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent}\n.hws-play svg{width:16px;height:16px;fill:#fff;margin-left:2px}\n.hws-play .hws-eq{display:none;width:16px;height:14px;gap:2px}\n.hws-play .hws-eq i{background:#fff;max-width:3px}\n.hws-play.hws-on{background:radial-gradient(closest-side,var(--a) 82%,transparent 84%),conic-gradient(#fff var(--p,0%),rgba(255,255,255,.3) 0)}\n.hws-play.hws-on svg{display:none}\n.hws-play.hws-on .hws-eq{display:flex}\n.hws-play:focus-visible{outline:2px solid var(--t);outline-offset:2px}\n.hws-play--spot{background:transparent;text-decoration:none}\n.hws-play--spot svg{width:40px;height:40px;margin:0}\n@media (prefers-reduced-motion:reduce){.hws-eq i{animation:none!important}.hws-eq i{height:60%}.hws-orb,.hws-card{transition:none}}");