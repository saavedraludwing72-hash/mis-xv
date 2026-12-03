{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tx=v=>esc(v).replace(/\n/g,'<br>');
const https=u=>/^https:\/\//i.test(String(u||'').trim())?String(u).trim():'';
const PAGE=document.body.dataset.page||'inv',LOCAL={};
const REL=/^(fotos|musica)\/[\w.-]+$/;
const img=u=>{u=String(u||'');if(LOCAL[u])return LOCAL[u];if(REL.test(u))return u+'?v='+(S.savedAt||0);return(u.startsWith('data:image/')||https(u))?u:''};
const media=u=>{u=String(u||'');if(LOCAL[u])return LOCAL[u];if(REL.test(u))return u+'?v='+(S.savedAt||0);return https(u)};

const PALS={esmeralda:['Esmeralda y oro','#1d3d30','#fbf8f1','#1d2b24','#9c7a35','#e2c47e'],noche:['Noche y plata','#16181d','#f6f6f4','#1b1d22','#6f7682','#ccd2dc'],zafiro:['Zafiro y plata','#152a4a','#f7f8fb','#18213a','#3d5f94','#c9d3e3'],champan:['Champán y negro','#221d1a','#faf6ef','#261f1b','#a38450','#e4cc9a'],marfil:['Marfil y oro','#5a4a33','#fffdf8','#2e2619','#a8853d','#f1dfb4']};
const FONTS=['Pinyon Script','Great Vibes','Parisienne'];
const D={savedAt:0,ev:{name:'Nombre de la quinceañera',phrase:'El día más soñado por fin llegó',date:'2027-01-30',time:'19:00',wa:'3102905064',cover:''},
 theme:{pal:'esmeralda',font:'Pinyon Script'},music:{src:'',title:''},
 sec:{reserva:{on:true,title:'Reservado para'},
 musica:{on:true,title:'Dale play',text:'La canción de mi noche',link:''},
 cuenta:{on:true,title:'Faltan'},
 bienvenida:{on:true,title:'Bienvenidos',text:'Hay noches que se esperan toda la vida. Esta es la mía, y no estaría completa sin ti. Acompáñame a celebrar el comienzo de una nueva etapa.'},
 padres:{on:true,title:'Con la bendición de mis padres',names:'Nombre del papá & Nombre de la mamá',text:'Tienen el honor de invitarte',photo:''},
 eventos:{on:true,title:'Dónde y cuándo',items:[{name:'Ceremonia religiosa',date:'2027-01-30',time:'16:00',place:'Nombre de la iglesia',addr:'',map:''},{name:'Recepción',date:'2027-01-30',time:'19:00',place:'Finca El Plan',addr:'',map:''}]},
 galeria:{on:true,title:'Momentos',text:'',photos:[]},
 cierre:{on:true,text:'Tu presencia hará de esta noche un recuerdo que guardaré para siempre.'},
 vestimenta:{on:true,title:'Código de vestimenta',text:'Formal o elegante.'},
 itinerario:{on:true,title:'Itinerario',text:'Así será la noche:',items:[{time:'19:00',what:'Llegada de invitados'},{time:'19:45',what:'Entrada de la quinceañera'},{time:'20:15',what:'Vals'},{time:'21:00',what:'Cena'},{time:'22:00',what:'Brindis y torta'},{time:'22:30',what:'¡A bailar!'}]},
 cancion:{on:true,title:'¿Qué canción no puede faltar?',text:'Ayúdame a armar la lista de la fiesta.',link:''},
 tips:{on:true,title:'Tips y notas',text:'Llega con tiempo para disfrutar la entrada.\nLa noche en el campo es fresca: lleva un abrigo.\nComparte tus fotos en el álbum de la fiesta.'},
 regalos:{on:true,title:'Lluvia de sobres',text:'Tu presencia es mi mejor regalo. Si deseas tener un detalle conmigo, habrá un buzón para sobres en la recepción.'},
 deseos:{on:true,title:'Buenos deseos',text:'Déjame un mensaje que pueda leer siempre.',link:''},
 album:{on:true,title:'Álbum de la fiesta',text:'Sube aquí las fotos que tomes esa noche.',link:''},
 confirmar:{on:true,title:'Confirma tu asistencia',text:'Por favor confírmanos antes de la fecha límite.',deadline:'2027-01-15',link:''},
 final:{on:true,text:'¡Te esperamos!'}},guests:[]};

function merge(d,s){if(Array.isArray(d))return Array.isArray(s)?s:d;if(d&&typeof d==='object'){const o={};for(const k in d)o[k]=merge(d[k],s&&s[k]);if(s&&typeof s==='object')for(const k in s)if(!(k in o))o[k]=s[k];return o}return s===undefined||s===null?d:s}
let S=merge(D,{}),dirty=false,status='',fromPanel=false,tab='inv';
try{tab=localStorage.getItem('xv-tab')||'inv'}catch(e){}

/* ---------- base64 y enlaces ---------- */
const b64=bytes=>{let s='';for(let i=0;i<bytes.length;i+=0x8000)s+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));return btoa(s)};
const utf8b64=str=>b64(new TextEncoder().encode(str));
const fromb64=s=>new TextDecoder().decode(Uint8Array.from(atob(String(s).replace(/\s/g,'')),c=>c.charCodeAt(0)));
const b64url=str=>utf8b64(str).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unb64url=s=>{s=String(s).replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return fromb64(s)};
const siteBase=()=>location.origin+location.pathname.replace(/panel(\.html)?$/,'').replace(/index\.html$/,'');
function guestFromURL(){const P=new URLSearchParams(location.search),k=P.get('g');if(k){const g=(S.guests||[]).find(x=>x.id==='i'+k);if(g)return{name:g.name,n:g.n,id:'u'}}const q=P.get('i');if(!q)return null;try{const o=JSON.parse(unb64url(q));const n=Math.min(50,Math.max(1,parseInt(o.c)||1));return o.n?{name:String(o.n).slice(0,120),n,id:'u'}:null}catch(e){return null}}

/* ---------- GitHub ---------- */
const DET=(()=>{const h=location.hostname;if(!h.endsWith('.github.io'))return{};const owner=h.split('.')[0];const seg=location.pathname.split('/').filter(Boolean)[0];return{owner,repo:seg&&!/\.html$/.test(seg)?seg:h}})();
function cfg(){let c={};try{c=JSON.parse(localStorage.getItem('xv-gh')||'{}')}catch(e){}return{owner:c.owner||DET.owner||'',repo:c.repo||DET.repo||'',branch:c.branch||'main',token:c.token||''}}
const ready=()=>{const c=cfg();return!!(c.owner&&c.repo&&c.token)};
async function gh(path,opt={}){const c=cfg();const r=await fetch(`https://api.github.com/repos/${encodeURIComponent(c.owner)}/${encodeURIComponent(c.repo)}/contents/${path}`+(opt.method?'':'?ref='+encodeURIComponent(c.branch)+'&t='+Date.now()),{...opt,cache:'no-store',headers:{Authorization:'Bearer '+c.token,Accept:'application/vnd.github+json',...(opt.body?{'Content-Type':'application/json'}:{})}});
 if(r.status===404&&!opt.method)return null;if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error(r.status===401?'el token no es válido':r.status===403?'el token no tiene permiso de escritura en este repositorio':(j.message||'error '+r.status))}return r.json()}
async function putFile(path,content,msg){if(!ready())throw new Error('primero conecta GitHub en la pestaña Publicar');const c=cfg();const cur=await gh(path);return gh(path,{method:'PUT',body:JSON.stringify({message:msg,content,branch:c.branch,...(cur&&cur.sha?{sha:cur.sha}:{})})})}

/* ---------- fechas ---------- */
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const pd=s=>{const[y,m,d]=String(s||'').split('-').map(Number);return y?{y,m,d}:null};
const pt=s=>{const[h,m]=String(s||'').split(':').map(Number);return isNaN(h)?null:{h,m:m||0}};
function fdate(s,wd=true){const d=pd(s);if(!d)return'';const x=new Date(Date.UTC(d.y,d.m-1,d.d));return wd?x.toLocaleDateString('es-CO',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}):d.d+' de '+MES[d.m-1]}
function ftime(s){const t=pt(s);if(!t)return'';return(t.h%12||12)+':'+String(t.m).padStart(2,'0')+(t.h<12?' a. m.':' p. m.')}
function target(){const d=pd(S.ev.date),t=pt(S.ev.time)||{h:0,m:0};return d?Date.UTC(d.y,d.m-1,d.d,t.h+5,t.m):0}
const p2=n=>String(n).padStart(2,'0');
function cal(e){const d=pd(e.date),t=pt(e.time)||{h:19,m:0};if(!d)return'';const s=new Date(Date.UTC(d.y,d.m-1,d.d,t.h,t.m)),f=x=>x.getUTCFullYear()+p2(x.getUTCMonth()+1)+p2(x.getUTCDate())+'T'+p2(x.getUTCHours())+p2(x.getUTCMinutes())+'00',en=new Date(s.getTime()+4*36e5);
 return'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(e.name+' · XV de '+S.ev.name)+'&dates='+f(s)+'/'+f(en)+'&ctz=America/Bogota&location='+encodeURIComponent(e.place+(e.addr?', '+e.addr:''))}
const mapU=e=>https(e.map)||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(e.place+(e.addr?', '+e.addr:''));
const waNum=()=>{const d=String(S.ev.wa||'').replace(/\D/g,'');return d.length===10?'57'+d:d};
const wa=t=>waNum()?'https://wa.me/'+waNum()+'?text='+encodeURIComponent(t):'';
/* Enlace corto: ?g=<id> busca al invitado en datos.json. Si el id no es del panel, usa el enlace largo ?i= */
const glink=g=>/^i[a-z0-9]+$/.test(g.id)?siteBase()+'?g='+g.id.slice(1):siteBase()+'?i='+b64url(JSON.stringify({n:g.name,c:g.n}));

/* ---------- invitación ---------- */
const ORN='<svg class="orn" viewBox="0 0 120 14" aria-hidden="true"><path d="M0 7H48M72 7H120" stroke="currentColor" stroke-width=".8"/><path d="M60 1L66 7L60 13L54 7Z" fill="none" stroke="currentColor"/><circle cx="60" cy="7" r="1.6" fill="currentColor"/></svg>';
const PLAY='<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',PAUSE='<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
const DK=new Set(['musica','cuenta','galeria','regalos','confirmar']);
function vars(){const p=PALS[S.theme.pal]||PALS.esmeralda;return`--deep:${p[1]};--paper:${p[2]};--ink:${p[3]};--acc:${p[4]};--acc2:${p[5]};--nf:'${FONTS.includes(S.theme.font)?S.theme.font:FONTS[0]}'`}
function sparkles(){let s='';for(let i=0;i<24;i++)s+=`<i style="left:${(Math.random()*100).toFixed(1)}%;--s:${(2+Math.random()*4).toFixed(1)}px;--t:${(7+Math.random()*8).toFixed(1)}s;--dl:${(-Math.random()*14).toFixed(1)}s;--x:${(Math.random()*90-45).toFixed(0)}px"></i>`;return`<div class="sp" aria-hidden="true">${s}</div>`}
const RV='h2,.orn,.play,.gname,.seal,.cd,.ppic,.pnames,.ev,.gal button,.itn li,.tips li,.quote,.final,.sec p,.row2';
let io=null;
function animate(root,instant){const iv=root.querySelector('.iv');if(!iv)return;
 for(const sc of iv.querySelectorAll('.sec')){let i=0;for(const el of sc.querySelectorAll(RV)){if(el.classList.contains('rv')||(el.parentElement&&el.parentElement.closest('.rv')))continue;el.classList.add('rv');el.style.setProperty('--d',Math.min(i++,8)*90+'ms');if(instant)el.classList.add('vis')}}
 if(instant){iv.classList.add('go');return}
 if(!io)io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target);if(e.target.classList.contains('final'))setTimeout(()=>confetti(e.target.closest('.sec')),300)}},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
 for(const el of iv.querySelectorAll('.rv:not(.vis)'))io.observe(el)}
const go=root=>requestAnimationFrame(()=>requestAnimationFrame(()=>{const iv=root.querySelector('.iv');if(iv)iv.classList.add('go')}));
function confetti(sec){if(!sec||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.className='cf';c.setAttribute('aria-hidden','true');sec.appendChild(c);
 const W=c.width=sec.clientWidth,H=c.height=sec.clientHeight+240,x=c.getContext('2d'),cs=getComputedStyle(sec.closest('.iv')),cols=[cs.getPropertyValue('--acc').trim(),cs.getPropertyValue('--acc2').trim(),'#ffffff'];
 const P=Array.from({length:120},()=>({x:W/2+(Math.random()-.5)*80,y:H*.6,vx:(Math.random()-.5)*10,vy:-Math.random()*12-5,r:Math.random()*6.3,vr:(Math.random()-.5)*.3,w:5+Math.random()*6,h:3+Math.random()*4,c:cols[Math.random()*3|0]}));let t=0;
 (function f(){x.clearRect(0,0,W,H);for(const p of P){p.vy+=.26;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.globalAlpha=Math.max(0,1-t/190);x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()}if(++t<190)requestAnimationFrame(f);else c.remove()})()}
function sec(k,body,title=true){const s=S.sec[k];if(!s||!s.on)return'';return`<section class="sec${DK.has(k)?' dk':''}" id="s-${k}"><div class="in">${title&&s.title?`<h2>${esc(s.title)}</h2>${ORN}`:''}${body}</div></section>`}
function invHTML(g){
 const e=S.ev,s=S.sec,n=g?g.n:0,cov=img(e.cover),msrc=media(S.music.src),ph=(s.galeria.photos||[]).map(img).filter(Boolean);
 const conf=g?`Hola, soy ${g.name}. Confirmo mi asistencia a los XV años de ${e.name} (${n} ${n===1?'persona':'personas'}).`:`Hola, confirmo mi asistencia a los XV años de ${e.name}.`;
 let h=`<div class="iv" style="${vars()}"><div class="ivg"><header class="hero">${cov?`<img src="${esc(cov)}" alt="Foto de ${esc(e.name)}">`:`<div class="mono"><div>XV</div></div>`}
 ${sparkles()}<div class="hcap"><p>${esc(e.phrase)}</p><h1 class="hname">${esc(e.name)}</h1><div class="hxv">Mis XV años</div></div></header><div class="body">`;
 if(g)h+=sec('reserva',`<p class="gname">${esc(g.name)}</p><div class="seal"><b>${n}</b><span>${n===1?'cupo':'cupos'}<br>en tu honor</span></div>`);
 if(msrc||https(s.musica.link))h+=sec('musica',`${msrc?`<button class="play" data-play aria-label="Reproducir la canción">${PLAY}</button>`:''}<p>${tx(s.musica.text)}</p>${S.music.title?`<p><em>${esc(S.music.title)}</em></p>`:''}${!msrc?`<div class="row2"><a class="bt" href="${esc(https(s.musica.link))}" target="_blank" rel="noopener">Escuchar canción</a></div>`:''}`);
 if(target())h+=sec('cuenta',`<div class="cd" data-cd><div><b data-u="d">0</b><span>días</span></div><div><b data-u="h">0</b><span>horas</span></div><div><b data-u="m">0</b><span>min</span></div><div><b data-u="s">0</b><span>seg</span></div></div>`);
 h+=sec('bienvenida',`<p class="lede">${tx(s.bienvenida.text)}</p>`);
 h+=sec('padres',`${img(s.padres.photo)?`<img class="ppic" src="${esc(img(s.padres.photo))}" alt="Padres de ${esc(e.name)}">`:''}<p class="pnames">${tx(s.padres.names)}</p><p>${tx(s.padres.text)}</p>`);
 h+=sec('eventos',`<div class="evs">${(s.eventos.items||[]).map(v=>`<div class="ev"><h3>${esc(v.name)}</h3><p class="when">${esc(fdate(v.date))}</p><p>${esc(ftime(v.time))}</p><p><strong>${esc(v.place)}</strong>${v.addr?'<br>'+esc(v.addr):''}</p><div class="row2"><a class="bt" href="${esc(mapU(v))}" target="_blank" rel="noopener">Cómo llegar</a>${cal(v)?`<a class="bt o" href="${esc(cal(v))}" target="_blank" rel="noopener">Agendar</a>`:''}</div></div>`).join('')}</div>`);
 if(ph.length)h+=sec('galeria',`${s.galeria.text?`<p>${tx(s.galeria.text)}</p>`:''}<div class="gal">${ph.map((u,i)=>`<button data-lb="${i}" aria-label="Ver foto ${i+1}"><img src="${esc(u)}" alt=""></button>`).join('')}</div>`);
 h+=sec('cierre',`<p class="quote">${tx(s.cierre.text)}</p>`,false);
 h+=sec('vestimenta',`<p class="lede">${tx(s.vestimenta.text)}</p>`);
 h+=sec('itinerario',`<p>${tx(s.itinerario.text)}</p><ul class="itn">${(s.itinerario.items||[]).map(v=>`<li><b>${esc(ftime(v.time))}</b><span>${esc(v.what)}</span></li>`).join('')}</ul>`);
 const cl=https(s.cancion.link)||wa('Hola, sugiero esta canción para la fiesta de '+e.name+': ');
 h+=sec('cancion',`<p>${tx(s.cancion.text)}</p>${cl?`<div class="row2"><a class="bt" href="${esc(cl)}" target="_blank" rel="noopener">Sugerir canción</a></div>`:''}`);
 h+=sec('tips',`<ul class="tips">${String(s.tips.text||'').split('\n').filter(x=>x.trim()).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`);
 h+=sec('regalos',`<p class="lede">${tx(s.regalos.text)}</p>`);
 const dl=https(s.deseos.link)||wa('Mis buenos deseos para '+e.name+': ');
 h+=sec('deseos',`<p>${tx(s.deseos.text)}</p>${dl?`<div class="row2"><a class="bt" href="${esc(dl)}" target="_blank" rel="noopener">Enviar buenos deseos</a></div>`:''}`);
 if(https(s.album.link))h+=sec('album',`<p>${tx(s.album.text)}</p><div class="row2"><a class="bt" href="${esc(https(s.album.link))}" target="_blank" rel="noopener">Subir fotos</a></div>`);
 const cw=wa(conf),cf=https(s.confirmar.link);
 h+=sec('confirmar',`<p>${tx(s.confirmar.text)}</p>${s.confirmar.deadline?`<p class="lede">Antes del ${esc(fdate(s.confirmar.deadline,false))}</p>`:''}<div class="row2">${cw?`<a class="bt" href="${esc(cw)}" target="_blank" rel="noopener">Confirmar por WhatsApp</a>`:''}${cf?`<a class="bt o" href="${esc(cf)}" target="_blank" rel="noopener">Formulario</a>`:''}</div>`);
 if(s.final.on)h+=`<section class="sec"><div class="in"><p class="final">${esc(s.final.text)}</p></div></section>`;
 h+=`<div class="foot">Con cariño, ${esc(e.name)}</div></div></div>${msrc?`<button class="mbtn" data-play aria-label="Música">${PLAY}</button>`:''}</div>`;
 return h}

let au=null;
function audio(){const u=media(S.music.src);if(!u)return null;if(!au||au.dataset.u!==u){if(au)au.pause();au=new Audio(u);au.loop=true;au.dataset.u=u;au.onplay=au.onpause=syncPlay}return au}
function syncPlay(){const on=au&&!au.paused;for(const b of document.querySelectorAll('[data-play]')){b.innerHTML=on?PAUSE:PLAY;b.classList.toggle('on',!!on)}}
function tick(){const t=target();for(const c of document.querySelectorAll('[data-cd]')){let d=Math.max(0,t-Date.now())/1e3;const v={d:Math.floor(d/86400),h:Math.floor(d%86400/3600),m:Math.floor(d%3600/60),s:Math.floor(d%60)};for(const b of c.querySelectorAll('[data-u]')){const n=String(v[b.dataset.u]);if(b.textContent!==n){b.textContent=n;b.classList.remove('fl');void b.offsetWidth;b.classList.add('fl')}}}}
setInterval(tick,1000);
function lightbox(i,root){const ph=(S.sec.galeria.photos||[]).map(img).filter(Boolean);if(!ph.length)return;const el=document.createElement('div');el.className='lb';el.setAttribute('role','dialog');el.setAttribute('aria-label','Foto');
 const show=()=>{el.innerHTML=`<img src="${esc(ph[i])}" alt="Foto ${i+1} de ${ph.length}"><button class="x" aria-label="Cerrar">×</button><button class="pv" aria-label="Anterior">‹</button><button class="nx" aria-label="Siguiente">›</button>`};
 const go=d=>{i=(i+d+ph.length)%ph.length;show()};const close=()=>{el.remove();document.removeEventListener('keydown',k)};
 const k=e=>{if(e.key==='Escape')close();if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};
 el.onclick=e=>{if(e.target.closest('.pv'))go(-1);else if(e.target.closest('.nx'))go(1);else if(e.target.closest('.x')||e.target===el)close()};
 show();(root||document.body).appendChild(el);document.addEventListener('keydown',k);el.querySelector('.x').focus()}
document.addEventListener('click',e=>{const p=e.target.closest('[data-play]');if(p){const a=audio();if(a){a.paused?a.play().catch(()=>{}):a.pause()}return}
 const l=e.target.closest('[data-lb]');if(l){lightbox(+l.dataset.lb)}});

function guestView(g){
 $('#app').innerHTML=(fromPanel?'<button class="b back" id="bk">Volver al panel</button>':'')+`<div class="cq">${invHTML(g)}</div>`+(g&&!fromPanel?`<div class="env" style="${vars()}" role="button" tabindex="0" aria-label="Abrir invitación"><div class="h et"></div><div class="h eb"></div><div class="c"><div class="s">XV</div><p>Querido(a)</p><h1>${esc(g.name)}</h1><span class="bt" style="background:var(--acc2);border-color:var(--acc2);color:var(--deep)">Abrir invitación</span></div></div>`:'');
 tick();document.title='Mis XV años · '+S.ev.name;animate(document,false);if(!(g&&!fromPanel))go(document);
 const bk=$('#bk');if(bk)bk.onclick=()=>{fromPanel=false;if(au)au.pause();panel();scrollTo(0,0)};
 const env=$('.env');if(env){document.body.style.overflow='hidden';const open=()=>{if(env.classList.contains('open'))return;env.classList.add('open');setTimeout(()=>go(document),450);document.body.style.overflow='';const a=audio();if(a)a.play().catch(()=>{});setTimeout(()=>env.remove(),1400)};env.onclick=open;env.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}};env.focus()}
}

/* ---------- panel ---------- */
const SECS=[['reserva','Reservado para (nombre y cupos)',[['title','Título']]],
 ['musica','Música',[['title','Título'],['text','Texto','area'],['link','Enlace a la canción si no subes el audio (YouTube o Spotify)']]],
 ['cuenta','Cuenta regresiva',[['title','Título']]],
 ['bienvenida','Mensaje de bienvenida',[['title','Título'],['text','Mensaje','area']]],
 ['padres','Padres',[['title','Título'],['names','Nombres','area'],['text','Frase']]],
 ['eventos','Ceremonia y recepción',[['title','Título']],'ev'],
 ['galeria','Galería de fotos',[['title','Título'],['text','Texto (opcional)']]],
 ['cierre','Frase de cierre',[['text','Frase','area']]],
 ['vestimenta','Código de vestimenta',[['title','Título'],['text','Texto','area']]],
 ['itinerario','Itinerario',[['title','Título'],['text','Texto']],'it'],
 ['cancion','Sugerir canción',[['title','Título'],['text','Texto','area'],['link','Enlace a formulario (opcional; si no, llega por WhatsApp)']]],
 ['tips','Tips y notas',[['title','Título'],['text','Una nota por línea','area']]],
 ['regalos','Sugerencia de regalo',[['title','Título'],['text','Texto','area']]],
 ['deseos','Buenos deseos',[['title','Título'],['text','Texto','area'],['link','Enlace a formulario (opcional; si no, llega por WhatsApp)']]],
 ['album','Álbum de la fiesta',[['title','Título'],['text','Texto','area'],['link','Enlace al álbum (Google Fotos). Sin enlace no se muestra']]],
 ['confirmar','Confirmar asistencia',[['title','Título'],['text','Texto','area'],['deadline','Fecha límite','date'],['link','Formulario (opcional)']]],
 ['final','Despedida',[['text','Texto']]]];
const getP=p=>p.split('.').reduce((o,k)=>o==null?o:o[k],S);
function setP(p,v){const k=p.split('.');let o=S;for(let i=0;i<k.length-1;i++)o=o[k[i]];o[k[k.length-1]]=v}
function fld(p,l,t){const v=getP(p);const a=`data-p="${esc(p)}" aria-label="${esc(l)}"`;
 return`<label${t==='area'||t==='w'?' class="w"':''}>${esc(l)}${t==='area'?`<textarea ${a}>${esc(v)}</textarea>`:`<input ${a} type="${t==='date'||t==='time'?t:'text'}" value="${esc(v)}">`}</label>`}
const swc=(p,on,l)=>`<span class="sw" title="Mostrar u ocultar"><input type="checkbox" data-p="${esc(p)}" aria-label="${esc(l)}" ${on?'checked':''}><i></i></span>`;
function tabTexts(){
 const e='ev.';let h=`<div class="box"><h2>Portada</h2><p class="h">Lo primero que ven. La fecha y la hora mueven la cuenta regresiva.</p><div class="g2">${fld(e+'name','Nombre de la quinceañera')}${fld(e+'phrase','Frase de portada')}${fld(e+'date','Fecha de la fiesta','date')}${fld(e+'time','Hora','time')}${fld(e+'wa','WhatsApp que recibe confirmaciones')}</div></div>`;
 for(const[k,l,fs,list]of SECS){const s=S.sec[k];h+=`<details class="box"${openSec===k?' open':''} data-k="${k}"><summary>${swc('sec.'+k+'.on',s.on,'Mostrar '+l)}<span class="${s.on?'':'off'}">${esc(l)}</span></summary><div class="fs">`+fs.map(f=>fld('sec.'+k+'.'+f[0],f[1],f[2])).join('');
  if(list==='ev')h+=(s.items||[]).map((v,i)=>`<div class="li"><div class="g2">${fld(`sec.eventos.items.${i}.name`,'Nombre del evento')}${fld(`sec.eventos.items.${i}.place`,'Lugar')}${fld(`sec.eventos.items.${i}.date`,'Fecha','date')}${fld(`sec.eventos.items.${i}.time`,'Hora','time')}${fld(`sec.eventos.items.${i}.addr`,'Dirección')}${fld(`sec.eventos.items.${i}.map`,'Enlace de Google Maps (opcional)')}</div><div class="ra"><button class="b s del" data-act="rm" data-l="sec.eventos.items" data-i="${i}">Quitar evento</button></div></div>`).join('')+`<button class="b s" data-act="addev">Agregar evento</button>`;
  if(list==='it')h+=(s.items||[]).map((v,i)=>`<div class="li"><div class="g2">${fld(`sec.itinerario.items.${i}.time`,'Hora','time')}${fld(`sec.itinerario.items.${i}.what`,'Actividad')}</div><div class="ra"><button class="b s" data-act="up" data-i="${i}">Subir</button><button class="b s del" data-act="rm" data-l="sec.itinerario.items" data-i="${i}">Quitar</button></div></div>`).join('')+`<button class="b s" data-act="addit">Agregar actividad</button>`;
  h+='</div></details>'}
 return h+`<p class="note">Los textos que trae son de ejemplo: cámbialos a tu gusto. Ninguno menciona colores.</p>`}
function one(p,l){const u=img(getP(p));return`<div class="box"><h2>${esc(l)}</h2><div class="one" style="margin-top:10px">${u?`<img src="${esc(u)}" alt="">`:`<div class="ph">Sin foto</div>`}<div class="ra" style="justify-content:flex-start"><span class="b p up">${u?'Cambiar foto':'Subir foto'}<input type="file" accept="image/*" data-one="${esc(p)}" aria-label="${esc(l)}"></span>${u?`<button class="b del" data-act="clr" data-l="${esc(p)}">Quitar</button>`:''}</div></div></div>`}
function tabFotos(){const ph=S.sec.galeria.photos||[];const ms=media(S.music.src);
 return one('ev.cover','Foto de portada')+`<div class="box"><h2>Galería</h2><p class="h">Puedes elegir varias a la vez. La primera sale grande.</p><span class="b p up">Agregar fotos<input type="file" accept="image/*" multiple data-many aria-label="Agregar fotos a la galería"></span>
 ${ph.length?`<div class="th" style="margin-top:14px">${ph.map((u,i)=>`<figure><img src="${esc(img(u))}" alt="Foto ${i+1}"><div class="ra"><button data-act="mv" data-i="${i}" data-d="-1" aria-label="Mover antes">‹</button><button data-act="rm" data-l="sec.galeria.photos" data-i="${i}" aria-label="Eliminar foto">×</button><button data-act="mv" data-i="${i}" data-d="1" aria-label="Mover después">›</button></div></figure>`).join('')}</div>`:'<p class="empty">Aún no hay fotos en la galería.</p>'}</div>`
 +one('sec.padres.photo','Foto de los padres (opcional)')
 +`<div class="box"><h2>Música</h2><p class="h">Sube la canción (mp3, máximo 20 MB). Suena cuando el invitado abre el sobre.</p><div class="ra" style="justify-content:flex-start"><span class="b p up">${ms?'Cambiar canción':'Subir canción'}<input type="file" accept="audio/*" data-audio aria-label="Subir canción"></span>${ms?`<button class="b" data-play>Escuchar</button><button class="b del" data-act="clr" data-l="music.src">Quitar</button>`:''}</div><label style="margin-top:12px">Nombre de la canción (opcional)<input data-p="music.title" value="${esc(S.music.title)}"></label></div>`}
function tabEstilo(){return`<div class="box"><h2>Colores</h2><p class="h">Se aplican a toda la invitación.</p><div class="pals">${Object.entries(PALS).map(([k,p])=>`<label class="pal"><input type="radio" name="pal" data-p="theme.pal" value="${k}" ${S.theme.pal===k?'checked':''}><span class="sws">${p.slice(1).map(c=>`<i style="background:${c}"></i>`).join('')}</span><span>${p[0]}</span></label>`).join('')}</div></div>
 <div class="box"><h2>Letra del nombre</h2><div class="pals" style="margin-top:10px">${FONTS.map(f=>`<label class="pal"><input type="radio" name="fnt" data-p="theme.font" value="${f}" ${S.theme.font===f?'checked':''}><span class="fnt" style="font-family:'${f}',cursive">${esc(String(S.ev.name).split(' ')[0])}</span></label>`).join('')}</div></div>`}
function tabPub(){const c=cfg();return`<div class="box"><h2>Conexión con GitHub</h2><p class="h">El panel guarda textos, fotos e invitados directo en tu repositorio. Se configura una sola vez en este navegador; el token no sale de aquí.</p>
 <div class="g2"><label>Usuario de GitHub<input data-g="owner" value="${esc(c.owner)}" autocomplete="off"></label><label>Repositorio<input data-g="repo" value="${esc(c.repo)}" autocomplete="off"></label><label>Rama<input data-g="branch" value="${esc(c.branch)}"></label><label>Token<input data-g="token" type="password" value="${esc(c.token)}" autocomplete="off" placeholder="github_pat_…"></label></div>
 <div class="ra" style="justify-content:flex-start;margin-top:12px"><button class="b p" data-act="ghsave">Guardar y probar conexión</button><button class="b" data-act="ghout">Olvidar token</button></div>
 <p class="note">Para crear el token: GitHub › Settings › Developer settings › Personal access tokens › Fine-grained tokens › Generate new token. En "Repository access" elige solo este repositorio y en permisos pon <b>Contents: Read and write</b>.</p></div>
 <div class="box"><h2>Copia de seguridad</h2><p class="h">Descarga todos los textos e invitados en un archivo.</p><button class="b" data-act="dl">Descargar datos.json</button></div>`}
function tabInv(){const tot=S.guests.reduce((a,g)=>a+g.n,0);
 return`<div class="box"><h2>Agregar invitado</h2><form class="add" id="af" style="margin-top:10px"><label class="nm">Nombre en la invitación<input id="gn" autocomplete="off" placeholder="Ej.: Familia Gómez Rojas" required></label>
 <label>Cupos<div class="step"><button type="button" id="mn" aria-label="Quitar un cupo">−</button><input id="gc" type="number" min="1" max="20" value="2" inputmode="numeric"><button type="button" id="pl" aria-label="Sumar un cupo">+</button></div></label><button class="b p" type="submit">Agregar invitado</button></form></div>
 <div class="box"><h2>Lista de invitados</h2><p class="h">${S.guests.length} invitaciones, ${tot} cupos en total</p>${S.guests.length>5?'<label>Buscar<input id="q" placeholder="Escribe un nombre"></label>':''}<div id="ls"></div>
 <p class="note">Cada enlace lleva el nombre y los cupos del invitado. Los invitados nuevos se guardan en GitHub junto con lo demás.</p></div>`}
function drawList(q){const k=(q||'').trim().toLowerCase(),L=S.guests.filter(g=>!k||g.name.toLowerCase().includes(k));const ls=$('#ls');if(!ls)return;
 ls.innerHTML=L.length?L.map(g=>`<div class="gr"><div><b>${esc(g.name)}</b><span>${g.n} ${g.n===1?'cupo':'cupos'}</span></div><div class="ra"><button class="b s" data-act="cp" data-i="${esc(g.id)}">Copiar enlace</button><a class="b s p" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('Hola '+g.name+', te esperamos en los XV años de '+S.ev.name+'. Esta es tu invitación: '+glink(g))}">Enviar por WhatsApp</a><button class="b s" data-act="see" data-i="${esc(g.id)}">Ver</button><button class="b s del" data-act="dg" data-i="${esc(g.id)}">Eliminar</button></div><div class="lnk" id="l-${esc(g.id)}" hidden></div></div>`).join('')
 :`<p class="empty">${S.guests.length?'Ningún invitado coincide.':'Aún no hay invitados. Agrega el primero arriba.'}</p>`}
let openSec='';
function panel(){
 const T=[['inv','Invitados'],['txt','Textos y secciones'],['fot','Fotos y música'],['est','Estilo'],['pub','Publicar']];
 const tot=S.guests.reduce((a,g)=>a+g.n,0),d=Math.max(0,Math.ceil((target()-Date.now())/864e5));
 $('#app').innerHTML=`<header class="top"><h1>Invitación de ${esc(S.ev.name)}</h1><div class="stats"><div><b>${S.guests.length}</b><span>invitaciones</span></div><div><b>${tot}</b><span>cupos</span></div><div><b>${d}</b><span>días para la fiesta</span></div></div>
 <nav class="tabs" role="tablist">${T.map(([k,l])=>`<button role="tab" data-tab="${k}" aria-selected="${tab===k}">${l}</button>`).join('')}</nav></header>
 <div class="pw has"><div class="col" id="pc">${tab==='inv'?tabInv():tab==='txt'?tabTexts():tab==='fot'?tabFotos():tab==='est'?tabEstilo():tabPub()}</div><aside class="phone" id="pv" aria-label="Vista previa"></aside></div>
 <div class="bar"><span class="st" id="st" role="status">${esc(status)}</span><button class="b" id="see">Ver invitación</button><button class="b p" id="sv" ${dirty?'':'disabled style="opacity:.5"'}>Guardar cambios</button></div>`;
 drawList('');pvFirst=true;preview();bind()}
let pvT=null,pvFirst=true;
function preview(){clearTimeout(pvT);pvT=setTimeout(()=>{const p=$('#pv');if(!p||getComputedStyle(p).display==='none')return;const st=p.scrollTop;p.innerHTML=`<div class="cq">${invHTML(S.guests[0]||{name:'Familia Ejemplo',n:2,id:'x'})}</div>`;p.scrollTop=st;animate(p,!pvFirst);if(pvFirst)go(p);pvFirst=false;tick()},200)}
function mark(){dirty=true;status='Cambios sin guardar';try{localStorage.setItem('xv-draft',JSON.stringify({base:S.savedAt,data:S}))}catch(e){}const st=$('#st');if(st)st.textContent=status;const sv=$('#sv');if(sv){sv.disabled=false;sv.style.opacity=''}preview()}
function bind(){
 for(const b of document.querySelectorAll('[data-tab]'))b.onclick=()=>{tab=b.dataset.tab;try{localStorage.setItem('xv-tab',tab)}catch(e){}panel()};
 $('#sv').onclick=()=>save('Cambios guardados');
 $('#see').onclick=()=>{fromPanel=true;guestView(S.guests[0]||null);scrollTo(0,0)};
 const pc=$('#pc');
 pc.oninput=e=>{const t=e.target,p=t.dataset.p;if(!p)return;setP(p,t.type==='checkbox'?t.checked:t.value);if(t.type==='checkbox'){const sp=t.closest('summary')?.querySelector('span:last-child');if(sp)sp.className=t.checked?'':'off'}mark()};
 pc.onchange=async e=>{const t=e.target;if(t.type==='radio'&&tab==='est'){panel();return}
  if(t.dataset.one!==undefined&&t.files[0]){const p=t.dataset.one;await withBusy('Subiendo foto…',async()=>{setP(p,await upImg(t.files[0],p==='ev.cover'?'fotos/portada.jpg':'fotos/padres.jpg'))});mark();panel()}
  if(t.dataset.many!==undefined&&t.files.length){const fs=[...t.files];let i=0;await withBusy('',async()=>{for(const f of fs){i++;say(`Subiendo foto ${i} de ${fs.length}…`);S.sec.galeria.photos.push(await upImg(f))}});mark();panel()}
  if(t.dataset.audio!==undefined&&t.files[0]){await withBusy('Subiendo canción…',async()=>{S.music.src=await upAudio(t.files[0]);if(!S.music.title)S.music.title=t.files[0].name.replace(/\.[^.]+$/,'')});mark();panel()}};
 pc.onclick=e=>{const b=e.target.closest('[data-act]');if(!b)return;e.preventDefault();const a=b.dataset.act,i=+b.dataset.i;
  if(a==='rm'){getP(b.dataset.l).splice(i,1);keepOpen(b);mark();panel()}
  else if(a==='clr'){setP(b.dataset.l,'');mark();panel()}
  else if(a==='addev'){S.sec.eventos.items.push({name:'Nuevo evento',date:S.ev.date,time:'',place:'',addr:'',map:''});keepOpen(b);mark();panel()}
  else if(a==='addit'){S.sec.itinerario.items.push({time:'',what:''});keepOpen(b);mark();panel()}
  else if(a==='up'&&i>0){const L=S.sec.itinerario.items;[L[i-1],L[i]]=[L[i],L[i-1]];keepOpen(b);mark();panel()}
  else if(a==='ghsave'){const o={};for(const el of pc.querySelectorAll('[data-g]'))o[el.dataset.g]=el.value.trim();try{localStorage.setItem('xv-gh',JSON.stringify(o))}catch(e){}say('Probando conexión…');gh('').then(()=>{say('Conectado a '+o.owner+'/'+o.repo+'. Ya puedes guardar.')},err=>say('No se pudo conectar: '+err.message))}
  else if(a==='ghout'){try{const c=cfg();c.token='';localStorage.setItem('xv-gh',JSON.stringify(c))}catch(e){}panel()}
  else if(a==='dl'){const u=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:'application/json'}));const l=document.createElement('a');l.href=u;l.download='datos.json';document.body.appendChild(l);l.click();l.remove()}
  else if(a==='mv'){const L=S.sec.galeria.photos,j=i+(+b.dataset.d);if(j>=0&&j<L.length){[L[i],L[j]]=[L[j],L[i]];mark();panel()}}
  else{const g=S.guests.find(x=>x.id===b.dataset.i);if(!g)return;
   if(a==='see'){fromPanel=true;guestView(g);scrollTo(0,0)}
   else if(a==='cp'){const u=glink(g),box=$('#l-'+g.id),show=()=>{box.hidden=false;box.innerHTML=`<input readonly value="${esc(u)}" aria-label="Enlace de la invitación">`;box.firstChild.select()};(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>{b.textContent='Enlace copiado';setTimeout(()=>b.textContent='Copiar enlace',1800)},show)}
   else if(a==='dg'){if(!b.classList.contains('sure')){b.classList.add('sure');b.textContent='¿Eliminar?';setTimeout(()=>{b.classList.remove('sure');b.textContent='Eliminar'},3000);return}S.guests=S.guests.filter(x=>x!==g);save('Eliminado: '+g.name)}}};
 for(const d of pc.querySelectorAll('details[data-k]'))d.ontoggle=()=>{if(d.open)openSec=d.dataset.k};
 const af=$('#af');if(af){const gc=$('#gc');$('#mn').onclick=()=>gc.value=Math.max(1,(+gc.value||1)-1);$('#pl').onclick=()=>gc.value=Math.min(20,(+gc.value||0)+1);
  af.onsubmit=ev=>{ev.preventDefault();const name=$('#gn').value.trim();if(!name)return;S.guests.unshift({id:'i'+Math.random().toString(36).slice(2,8),name,n:Math.min(20,Math.max(1,parseInt(gc.value)||1))});save('Invitado agregado: '+name)}}
 const q=$('#q');if(q)q.oninput=()=>drawList(q.value)}
function keepOpen(b){const d=b.closest('details[data-k]');if(d)openSec=d.dataset.k}
const say=m=>{status=m;const st=$('#st');if(st)st.textContent=m};
async function withBusy(m,f){if(m)say(m);try{await f()}catch(e){say('No se pudo subir: '+(e&&e.message||'archivo no válido'));throw e}}

/* ---------- subidas ---------- */
const loadImg=f=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>j(new Error('la imagen no se pudo leer'));i.src=URL.createObjectURL(f)});
function scale(i,max){const r=Math.min(1,max/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*r);c.height=Math.round(i.naturalHeight*r);c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c}
async function upImg(f,path){const i=await loadImg(f);const d=scale(i,1600).toDataURL('image/jpeg',.85);path=path||'fotos/g-'+Date.now().toString(36)+Math.random().toString(36).slice(2,5)+'.jpg';
 await putFile(path,d.split(',')[1],'Subir foto');LOCAL[path]=d;return path}
async function upAudio(f){if(f.size>20*1024*1024)throw new Error('la canción pesa más de 20 MB');const d=await new Promise((r,j)=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.onerror=j;fr.readAsDataURL(f)});const ext=((f.name.match(/\.(mp3|m4a|ogg|wav)$/i)||[,'mp3'])[1]).toLowerCase();const path='musica/cancion.'+ext;
 await putFile(path,d.split(',')[1],'Subir canción');LOCAL[path]=URL.createObjectURL(f);return path}

/* ---------- guardar ---------- */
async function save(m){
 if(!ready()){try{localStorage.setItem('xv-draft',JSON.stringify({base:S.savedAt,data:S}))}catch(e){}dirty=true;say(m+'. Falta conectar GitHub en la pestaña Publicar para guardarlo.');if(!fromPanel)panel();return}
 say(m+'. Guardando…');const prev=S.savedAt;S.savedAt=Date.now();
 try{await putFile('datos.json',utf8b64(JSON.stringify(S,null,1)),'Actualizar invitación');dirty=false;try{localStorage.removeItem('xv-draft')}catch(e){}say(m+'. Guardado: la invitación se actualiza en 1 a 2 minutos.')}
 catch(e){S.savedAt=prev;try{localStorage.setItem('xv-draft',JSON.stringify({base:S.savedAt,data:S}))}catch(_){}say('No se pudo guardar ('+e.message+'). Tus cambios siguen en este navegador.')}
 if(!fromPanel)panel()}

function render(){if(PAGE==='inv'){guestView(guestFromURL());return}if(fromPanel)return;panel()}
async function init(){
 $('#app').innerHTML='<p style="padding:48px 20px;text-align:center;font:16px Figtree,sans-serif;color:#7a827d">Cargando…</p>';
 let raw=null;
 if(PAGE==='panel'&&ready()){try{const f=await gh('datos.json');if(f&&f.content)raw=JSON.parse(fromb64(f.content))}catch(e){status='No se pudo leer desde GitHub: '+e.message}}
 if(!raw){try{const r=await fetch('datos.json?v='+Date.now(),{cache:'no-store'});if(r.ok)raw=await r.json()}catch(e){}}
 S=merge(D,raw||{});
 if(PAGE==='panel'){try{const l=JSON.parse(localStorage.getItem('xv-draft')||'null');if(l&&l.base===S.savedAt&&l.data){S=merge(D,l.data);dirty=true;status='Tienes cambios sin guardar'}}catch(e){}
  if(!ready()&&!status){tab='pub';status='Conecta GitHub para poder guardar.'}}
 render()}
init();
}
