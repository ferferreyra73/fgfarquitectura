// Armenia 498: recorrido, plantas, fotos y unidades
const $=s=>document.querySelector(s),D=DATOS,E={d:1,q:0,p:0,noche:false,donde:'portada',foto:0};
const vis=new Visor($('#vista'));
const id=()=>E.q<0?EXT_(E.q):`${E.d}_${String(E.q).padStart(2,'0')}`;
const EXT_=q=>D.afuera[-q-1].id;
const pt=i=>D.puntos[i];
const nombre=i=>{const a=D.afuera.find(x=>x.id===i);return a?a.nombre:D.cuartos[+i.slice(2)].nombre};
const boton=(t,f,c)=>{const b=document.createElement('button');b.textContent=t;if(c)b.className=c;b.onclick=f;return b};

// ---------- recorrido
function ir(i,yaw){
  const a=D.afuera.findIndex(x=>x.id===i);
  if(a>=0)E.q=-a-1;else{E.d=+i[0];E.q=+i.slice(2)}
  const P=pt(i),n=E.noche&&P.noche;if(yaw==null)yaw=P.yaw;
  vis.ver(i+(n?'n':''),yaw).catch(()=>aviso('No se pudo cargar esta vista. Probá de nuevo.'));
  pintar();
}
function pintar(){
  const i=id(),r=E.donde==='recorrer',P=pt(i);
  document.body.dataset.donde=E.donde;document.body.classList.toggle('afuera',E.q<0);
  $('#t1').textContent=E.q<0?'Armenia 498':'Dúplex '+E.d;$('#t2').textContent=E.q<0?nombre(i):`${D.unidades[E.d-1].estilo} · ${nombre(i)}`;
  document.title=(r?`${$('#t1').textContent} · ${nombre(i)}`:'Armenia 498')+' · Recorrido virtual';
  const nd=$('#duplex');nd.replaceChildren(boton('Afuera',()=>ir('calle'),E.q<0?'ya':''),...D.unidades.map((u,k)=>boton('Dúplex '+(k+1),()=>ir(`${k+1}_${String(E.q>=0&&pt(`${k+1}_${String(E.q).padStart(2,'0')}`)?E.q:2).padStart(2,'0')}`),E.q>=0&&E.d===k+1?'ya':'')));
  const nc=$('#cuartos');nc.replaceChildren(...(E.q<0?D.afuera.map((a,k)=>boton(a.nombre,()=>ir(a.id),E.q===-k-1?'ya':'')):D.cuartos.map((c,k)=>pt(`${E.d}_${String(k).padStart(2,'0')}`)?boton(c.nombre,()=>ir(`${E.d}_${String(k).padStart(2,'0')}`),E.q===k?'ya':''):null).filter(Boolean)));
  if(r)nc.querySelector('.ya')?.scrollIntoView({inline:'center',block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  const m=$('#mini');m.hidden=E.q<0;if(E.q>=0){E.p=D.cuartos[E.q].planta;m.firstElementChild.src=`img/plano_${E.d}_${E.p}.webp`;const[u,v]=enplano(P,E.d);m.lastElementChild.style.left=u*100+'%';m.lastElementChild.style.top=v*100+'%'}
  const b=$('#noche');b.hidden=!P.noche;b.textContent=E.noche?'Ver de día':'Ver de noche';
  carteles(i);location.replace('#'+(r?i:E.donde));
}
const enplano=(P,d)=>[.5+(D.planoy[d-1]-P.y)/1080,.5+(P.x+1180)/1560];
let CA=[];
function carteles(i){
  const P=pt(i),c=$('#puntos');CA=[];c.replaceChildren();
  for(const j of P.va||[]){const T=pt(j);if(!T)continue;
    const dx=T.x-P.x,dy=T.y-P.y,l=Math.hypot(dx,dy)||1,dz=(T.z-P.z)-Math.min(105,l*.42);
    const t=+j[0]&&E.q<0?'Dúplex '+j[0]:nombre(j),b=boton(t,()=>ir(j,Math.atan2(dy,dx)*180/Math.PI),'cartel');c.append(b);CA.push([b,dx,dy,dz,t,null])}
}
vis.alDibujar=()=>{
  // cartel sobre su lugar si se ve; si queda fuera de la vista pasa al borde, con una flecha hacia ese lado
  if(E.donde!=='recorrer')return;const w=innerWidth,h=innerHeight,puesto=[];
  const m=Math.min(80,w*.16),fuera=[];
  const pone=(c,borde,T)=>{const[b,,,,t]=c;if(c[5]!==borde){c[5]=borde;b.className='cartel '+borde;b.textContent=borde==='izq'?'‹  '+t:borde==='der'?t+'  ›':t}b.style.transform=T};
  for(const c of CA){const p=vis.proyecta(c[1],c[2],c[3]);
    if(p&&p[0]>m&&p[0]<w-m&&p[1]>90&&p[1]<h-90){let v=p[1];for(const o of puesto)if(Math.abs(o[0]-p[0])<150&&Math.abs(o[1]-v)<52)v=o[1]-54;puesto.push([p[0],v]);pone(c,'',`translate(${p[0].toFixed(1)}px,${v.toFixed(1)}px) translate(-50%,-50%)`)}
    else fuera.push(c)}
  for(const c of fuera){const a=((Math.atan2(c[2],c[1])*180/Math.PI-vis.yaw+540)%360+360)%360-180,d=a>0,x=d?w-75:75;let v=h*.4;for(let k=0;k<6&&puesto.some(o=>Math.abs(o[0]-x)<150&&Math.abs(o[1]-v)<52);k++)v+=54;puesto.push([x,v]);
    pone(c,d?'der':'izq',d?`translate(${w-14}px,${v}px) translate(-100%,-50%)`:`translate(14px,${v}px) translate(0,-50%)`)}
  if(E.q>=0)$('#mini i').style.transform=`translate(-50%,-50%) rotate(${vis.yaw+180}deg)`;
};
let ta;function aviso(t){if(E.donde!=='recorrer')return;const a=$('#ayuda');a.textContent=t;a.classList.add('se');clearTimeout(ta);ta=setTimeout(()=>a.classList.remove('se'),5200)}
$('#vista').addEventListener('toco',()=>{vis.girar=false;$('#ayuda').classList.remove('se')});

// ---------- hojas
function abrir(q){
  E.donde=q;for(const h of document.querySelectorAll('.hoja'))h.hidden=h.id!==q;vis.girar=q!=='recorrer'&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(q==='portada'){E.q=-1;ir('calle')}
  if(q==='recorrer'){if(E.q===-1){vis.pitch=-3}aviso('Arrastrá para mirar alrededor. Tocá un cartel para avanzar.')}
  if(q==='plantas')plano();if(q==='fotos')galeria();if(q==='unidades')fichas();pintar();scrollTo(0,0);
}
document.querySelectorAll('[data-ir]').forEach(b=>b.onclick=()=>abrir(b.dataset.ir));
$('#menu').onclick=()=>abrir('portada');$('#mini').onclick=()=>abrir('plantas');$('#noche').onclick=()=>{E.noche=!E.noche;ir(id(),vis.yaw)};
function plano(){
  $('#pd').replaceChildren(...D.unidades.map((u,k)=>boton('Dúplex '+(k+1),()=>{E.d=k+1;plano()},E.d===k+1?'ya':'')));
  document.querySelectorAll('#pp button').forEach(b=>{b.classList.toggle('ya',+b.dataset.p===E.p);b.onclick=()=>{E.p=+b.dataset.p;plano()}});
  $('#plano img').src=`img/plano_${E.d}_${E.p}.webp`;const u=D.unidades[E.d-1];
  $('#rotulos').replaceChildren(...D.cuartos.map((c,k)=>{const j=`${E.d}_${String(k).padStart(2,'0')}`,R=D.rotulos[j];if(c.planta!==E.p||!pt(j)||!R)return null;const[a,v]=enplano(R,E.d);if(a<.03||a>.97||v<.02||v>.98)return null;const b=boton('',()=>{abrir('recorrer');ir(j)});b.innerHTML=`<b>${R.n||c.nombre}</b><span>${R.m2} m²</span>`;b.style.left=a*100+'%';b.style.top=v*100+'%';return b}).filter(Boolean));
  $('#planodatos').innerHTML=`<h3>Dúplex ${E.d}</h3><p class="est">${u.estilo}</p><p>75 m² cubiertos. ${u.patio}.${u.ampliacion?' '+u.ampliacion+'.':''}</p><p>Tocá un ambiente para entrar.</p>`;
  $('#planodatos').append(boton('Entrar caminando',()=>{abrir('recorrer');ir(`${E.d}_00`)},'fuerte'));
}
function galeria(){const g=$('#grilla');if(g.children.length)return;g.append(...D.fotos.map((f,k)=>{const b=boton('',()=>foto(k));b.innerHTML=`<img loading="lazy" src="img/foto_${f[0]}_c.webp" alt=""><span>${f[1]}</span>`;return b}))}
function foto(k){const n=D.fotos.length;E.foto=(k+n)%n;const f=D.fotos[E.foto],d=$('#foto');d.querySelector('img').src=`img/foto_${f[0]}.webp`;d.querySelector('img').alt=f[1];d.querySelector('p').textContent=f[1];if(!d.open)d.showModal()}
$('#foto .ant').onclick=()=>foto(E.foto-1);$('#foto .sig').onclick=()=>foto(E.foto+1);$('#foto .cer').onclick=()=>$('#foto').close();
$('#foto').addEventListener('keydown',e=>{if(e.key==='ArrowLeft')foto(E.foto-1);if(e.key==='ArrowRight')foto(E.foto+1)});
function fichas(){$('#fichas').replaceChildren(...D.unidades.map((u,k)=>{const a=document.createElement('article');a.innerHTML=`<img loading="lazy" src="img/plano_${k+1}_0.webp" alt="Planta baja del dúplex ${k+1}"><div><h3>Dúplex ${k+1}</h3><p class="est">${u.estilo}</p><dl>${u.datos.map(([x,y])=>`<div><dt>${x}</dt><dd>${y}</dd></div>`).join('')}</dl></div>`;const f=document.createElement('footer');f.append(boton('Entrar',()=>{abrir('recorrer');ir(`${k+1}_00`)},'fuerte'),boton('Ver las plantas',()=>{E.d=k+1;E.p=0;abrir('plantas')}));a.lastElementChild.append(f);return a}))}
addEventListener('keydown',e=>{if(e.key==='Escape'&&E.donde!=='portada'&&!$('#foto').open)abrir('portada')});

// avisa que la barra sigue hacia la derecha
const sigue=b=>b.classList.toggle('sigue',b.scrollWidth-b.clientWidth-b.scrollLeft>6);
for(const b of document.querySelectorAll('.barra')){b.addEventListener('scroll',()=>sigue(b),{passive:true});new MutationObserver(()=>requestAnimationFrame(()=>sigue(b))).observe(b,{childList:true})}
addEventListener('resize',()=>document.querySelectorAll('.barra').forEach(sigue));

// ---------- arranque
if(location.pathname.includes('/armenia-498/'))$('#estudio').hidden=false;   // dentro de fgfarquitectura.com
if(!vis.ok)document.body.classList.add('sin3d');
const h=decodeURIComponent(location.hash.slice(1));
if(pt(h)){abrir('recorrer');ir(h)}else abrir(['plantas','fotos','unidades'].includes(h)?h:'portada');
if(['plantas','fotos','unidades'].includes(h))vis.ver('calle',pt('calle').yaw).catch(()=>{});
