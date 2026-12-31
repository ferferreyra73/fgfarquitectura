// Armenia 498: caminar en 360, plantas, fotos y unidades
const $=s=>document.querySelector(s),D=DATOS,E={id:'calle',donde:'portada',d:1,p:0,noche:false,foto:0},INI='calle';
const vis=new Visor($('#vista')),R=180/Math.PI,dif=(a,b)=>((a-b+540)%360+360)%360-180;
const pt=i=>D.puntos[i],dup=i=>+i[0]||0,cu=(d,q)=>`${d}_${String(q).padStart(2,'0')}`,vista=i=>i+(E.noche&&pt(i).noche?'n':'');
const boton=(t,f,c)=>{const b=document.createElement('button');b.textContent=t;if(c)b.className=c;b.onclick=f;return b};
const rumbo=(a,b)=>pt(a).h?.[b]??Math.atan2(pt(b).y-pt(a).y,pt(b).x-pt(a).x)*R;

// ---------- recorrido
let antes=null;
function ir(i,o={}){
  const de=E.id;antes=o.paso?de:null;E.id=i;const P=pt(i);if(dup(i)){E.d=dup(i);E.p=P.p}vis.piso=P.o;vis.techo=P.t;vis.radio=P.r;
  vis.ver(vista(i),o).then(()=>{if(E.id===i)for(const j of cerca(i).slice(0,2))for(const k of'frblud')vis.foto(`pano/${vista(j)}/${k}.webp`,1).catch(()=>{})}).catch(()=>aviso('No se pudo cargar esta vista. Probá de nuevo.'));
  vis.prepara(P.va.map(vista));pintar();
}
const saltar=(i)=>{queda=0;if(chico())desplegar(false);ir(i,{yaw:pt(i).yaw,pitch:pt(i).pitch??-6})};
const cerca=i=>[...pt(i).va].sort((a,b)=>Math.abs(dif(rumbo(i,a),vis.yaw))-Math.abs(dif(rumbo(i,b),vis.yaw)));
function caminar(j){                                // paso hacia el punto vecino sin cambiar hacia donde se mira
  const A=pt(E.id),B=pt(j);ir(j,{paso:[B.x-A.x,B.y-A.y,B.z-A.z]});$('#ayuda').classList.remove('se')}
let queda=0;
function paso(sentido){                             // 1 avanza, -1 retrocede
  if(vis.av<1){queda=sentido;return}queda=0;const o=sentido>0?vis.yaw:vis.yaw+180,j=pt(E.id).va.map(k=>[Math.abs(dif(rumbo(E.id,k),o)),k]).sort((a,b)=>a[0]-b[0])[0];
  if(j&&j[0]<(sentido>0?58:72))caminar(j[1]);else if(!pt(E.id).va.length)aviso('Desde acá solo se mira. Elegí otro lugar en la lista.');else if(!vis.teclas.has('sigue'))aviso('Por acá no se sigue. Girá hasta ver una flecha en el piso.')}
const TE={ArrowLeft:'izq',ArrowRight:'der',ArrowUp:'ad',ArrowDown:'at',a:'izq',d:'der',w:'ad',s:'at',A:'izq',D:'der',W:'ad',S:'at'};
addEventListener('keydown',e=>{
  if(e.key==='Escape'&&E.donde!=='portada'&&!$('#foto').open)return abrir('portada');
  const t=TE[e.key];if(!t||E.donde!=='recorrer'||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();$('#ayuda').classList.remove('se');
  if(e.repeat)return;vis.teclas.add(t);if(t==='ad')paso(1);if(t==='at')paso(-1)});
addEventListener('keyup',e=>{const t=TE[e.key];if(t){vis.teclas.delete(t);vis.teclas.delete('sigue')}});addEventListener('blur',()=>vis.teclas.clear());
vis.alTocar=(x,y)=>{                                // tocar la escena camina hacia ese lado
  if(E.donde!=='recorrer'||vis.av<1)return;const d=vis.rayo(x,y),w=Math.atan2(d[1],d[0])*R,j=pt(E.id).va.map(k=>[Math.abs(dif(rumbo(E.id,k),w)),k]).sort((a,b)=>a[0]-b[0])[0];if(j&&j[0]<34)caminar(j[1])};

// ---------- la lista de lugares, a la izquierda: abierta si hay espacio; en pantallas chicas se abre tocando el nombre
const chico=()=>innerWidth<700||innerHeight<520;let era=chico(),izq=0,lis=[0,0];
function desplegar(si){document.body.classList.toggle('lista',si);$('#titulo').setAttribute('aria-expanded',si);medir()}
function lista(F){const L=$('#lista');L.replaceChildren(...F);const y=L.querySelector('.ya:not(.z)')||L.querySelector('.ya');if(y&&y.offsetHeight){const r=y.getBoundingClientRect(),q=L.getBoundingClientRect();if(r.top<q.top+20||r.bottom>q.bottom-20)L.scrollTop+=r.top-q.top-q.height/2}borde();sigue()}
function sigue(){const L=$('#lista');L.classList.toggle('mas',L.scrollHeight-L.clientHeight-L.scrollTop>6)}
$('#lista').addEventListener('scroll',sigue,{passive:true});$('#titulo').onclick=()=>{desplegar(!document.body.classList.contains('lista'));$('#ayuda').classList.remove('se');lista([...$('#lista').children])};
addEventListener('resize',()=>{if(era!==chico()){era=chico();desplegar(!era)}sigue()});

function pintar(){
  const i=E.id,P=pt(i),r=E.donde==='recorrer',d=dup(i),U=D.unidades;document.body.dataset.donde=E.donde;
  $('#t1').textContent=P.n;$('#t2').textContent=d?`Dúplex ${d} · ${U[d-1].estilo}`:'Armenia 498';document.title=(r?`${P.n} · `:'')+'Armenia 498';
  const F=[],pon=(t,f,si,h)=>{F.push(boton(t,f,si?'z ya':'z'));if(si)F.push(...h)};
  pon('Afuera',()=>saltar(INI),!d,D.afuera.map(a=>boton(pt(a).n,()=>saltar(a),pt(a).n===P.n?'ya':'')));
  U.forEach((u,k)=>pon('Dúplex '+(k+1),()=>saltar(cu(k+1,d&&pt(cu(k+1,P.q))?P.q:0)),d===k+1,D.cuartos.map((c,q)=>pt(cu(d,q))?boton(c.nombre,()=>saltar(cu(d,q)),P.q===q?'ya':''):null).filter(Boolean)));
  lista(F);
  const m=$('#mini');if(m.dataset.m!==P.m){m.dataset.m=P.m;m.querySelector('img').src=`img/${P.m}.webp`;m.querySelector('div').style.aspectRatio=D.mapas[P.m].w/D.mapas[P.m].h}
  const b=$('#noche');b.hidden=!P.noche;b.textContent=E.noche?'De día':'De noche';
  medir();vis.huella='';flechas();history.replaceState(null,'','#'+(r?i:E.donde));
}
const enplano=(p,m)=>{const M=D.mapas[m];return[.5+(M.cy-p.y)/M.ay,.5+(p.x-M.cx)/M.ax]};     // lugar en la lamina, de 0 a 1 (el frente a la calle queda abajo)
let FL=[],GI=null;const NS='http://www.w3.org/2000/svg';
function flechas(){                                 // una flecha en el piso hacia cada punto vecino
  const S=$('#flechas'),c=$('#carteles');S.replaceChildren();c.replaceChildren();FL=[];const P=pt(E.id);
  for(const j of P.va){const Q=pt(j),l=Math.hypot(Q.x-P.x,Q.y-P.y)||1,u=rumbo(E.id,j)/R,g=document.createElementNS(NS,'path');g.setAttribute('role','button');g.setAttribute('aria-label','Caminar hacia '+Q.n);g.onclick=()=>vis.av>=1&&caminar(j);S.append(g);
    let b=null;if(Q.n!==P.n){b=boton(Q.n,()=>vis.av>=1&&caminar(j),'cartel');c.append(b)}
    FL.push([g,Math.cos(u),Math.sin(u),Math.max(2.5,Math.min(3.7,l)),b,Q.z-P.z>.5?.5:0])}
  GI=document.createElementNS(NS,'path');GI.setAttribute('role','button');GI.setAttribute('aria-label','Girar hacia el camino');GI.classList.add('ya');GI.onclick=()=>GI.hacia!=null&&mirar(GI.hacia);S.append(GI)}
let suelo=1e9;                                      // hasta donde llegan las flechas: por abajo, el borde de la pantalla; por la izquierda, la columna
const medir=()=>{suelo=innerHeight-(innerWidth<700||innerHeight<520?74:64);izq=document.body.classList.contains('lista')&&!chico()?$('#lado').offsetWidth*.72:0;borde();vis.huella=''};const borde=()=>{const L=$('#lista'),b=[...L.children].map(e=>e.getBoundingClientRect()).filter(r=>r.width);lis=izq&&b.length?[Math.max(...b.map(r=>r.right))+8,L.getBoundingClientRect().bottom]:[0,0]};
addEventListener('resize',()=>{medir();vis.huella=''});
const FO=[[.66,0],[.04,.62],[-.44,.62],[.12,0],[-.44,-.62],[.04,-.62]];
let meta=null;const mirar=y=>{if(vis.calma){vis.yaw=y;vis.huella=''}else{meta=y;vis.vy=0;vis.huella=''}};   // gira de a poco hacia un rumbo
let tec=0;
vis.alDibujar=dt=>{
  if(E.donde!=='recorrer')return;const P=pt(E.id),va=vis.av<1,h=innerHeight,w=innerWidth;$('#flechas').classList.toggle('no',va);$('#carteles').classList.toggle('no',va);
  const T=vis.teclas;if(!va&&(T.has('ad')||T.has('at'))){if(++tec>2){T.add('sigue');paso(T.has('ad')?1:-1)}}else{tec=0;if(!va&&queda)paso(queda)}
  const usados=[],fi=Math.atan((suelo/h*2-1)*vis.tan()[1])*R,H=Math.min(P.o,1.8);let ya=null,menor=58,algo=false,cerca1=null;for(const e of FL){const v=Math.atan2(e[2],e[1])*R,a=Math.abs(dif(v,vis.yaw));if(a<menor){menor=a;ya=e[0]}if(!cerca1||a<cerca1[0])cerca1=[a,v]}
  if(meta!=null){const d=dif(meta,vis.yaw);vis.yaw+=d*Math.min(1,(dt||.016)*5.5);if(Math.abs(d)<.5||vis.teclas.size||vis.agarrado)meta=null}
  for(const[g,x,y,l,b]of FL){const k=l/4,pi=Math.min(vis.pitch,fi-Math.atan2(H,l-.44*k)*R),q=FO.map(([a,v])=>vis.proyecta(x*(l+a*k)-y*v*k,y*(l+a*k)+x*v*k,-H,pi)),cx=q.every(Boolean)?(q[0][0]+q[3][0])/2:-1,vale=cx>Math.max(w*.04,izq+24)&&cx<w*.96,sube=vale?Math.max(0,Math.max(...q.map(p=>p[1]))-suelo):0,X0=vale?Math.min(...q.map(p=>p[0])):0,X1=vale?Math.max(...q.map(p=>p[0])):0,Y0=vale?Math.min(...q.map(p=>p[1]))-sube:0,mp=$('#mini'),lado=vale&&X0<lis[0]&&Y0<lis[1]?lis[0]-X0:vale&&X1>w-mp.offsetWidth-20&&Y0<mp.offsetHeight+20?w-mp.offsetWidth-20-X1:0;
    g.setAttribute('d',vale?q.map((p,n)=>(n?'L':'M')+(p[0]+lado).toFixed(1)+' '+(p[1]-sube).toFixed(1)).join('')+'Z':'');g.classList.toggle('ya',g===ya);algo=algo||vale;
    if(b){const p=vale&&vis.proyecta(x*l,y*l,.95-H,pi);if(p)p[1]-=sube;const mi=$('#mini');if(p&&p[0]>izq+60&&p[0]<w-60&&p[1]>70&&!(p[0]>w-mi.offsetWidth-100&&p[1]<mi.offsetHeight+46)&&p[1]<h-70){let v=p[1];for(const u of usados)if(Math.abs(u[0]-p[0])<150&&Math.abs(u[1]-v)<44)v=u[1]-46;usados.push([p[0],v]);b.style.visibility='';b.style.transform=`translate(${p[0].toFixed(1)}px,${v.toFixed(1)}px) translate(-50%,-50%)`}else b.style.visibility='hidden'}}
  if(GI){let s='';if(!algo&&cerca1){const l=dif(cerca1[1],vis.yaw)>0?1:-1,t=Math.max(26,Math.min(44,w*.035)),X=l>0?w-t*1.1-14:izq+t*1.1+14,Y=Math.min(suelo-t*1.7,h-66-t*1.15);GI.hacia=cerca1[1];s=[[.8,0],[0,1.1],[-.75,1.1],[.05,0],[-.75,-1.1],[0,-1.1]].map(([a,b],n)=>(n?'L':'M')+(X+l*a*t).toFixed(1)+' '+(Y+b*t).toFixed(1)).join('')+'Z'}GI.setAttribute('d',s)}
  const f=$('#mini i');let u=enplano(P,P.m);if(va&&antes&&pt(antes).m===P.m){const e=vis.av,k=e*e*(3-2*e),v=enplano(pt(antes),P.m);u=[v[0]+(u[0]-v[0])*k,v[1]+(u[1]-v[1])*k]}
  const M=$('#mini div').style,Z=D.mapas[P.m].zoom;M.width=Z*100+'%';M.left=`clamp(${100-Z*100}%,${50-u[0]*Z*100}%,0%)`;const cj=$('#mini'),alto=cj.clientHeight-2,am=(cj.clientWidth-2)*Z/(D.mapas[P.m].w/D.mapas[P.m].h);M.top=am<=alto?(alto-am)/2+'px':Math.min(0,Math.max(alto-am,alto/2-u[1]*am))+'px';
  f.style.left=u[0]*100+'%';f.style.top=u[1]*100+'%';f.style.transform=`translate(-50%,-50%) rotate(${vis.yaw+180}deg)`;
};
let ta;function aviso(t){if(E.donde!=='recorrer')return;const a=$('#ayuda');a.textContent=t;a.classList.add('se');clearTimeout(ta);ta=setTimeout(()=>a.classList.remove('se'),6000)}
$('#vista').addEventListener('toco',()=>{vis.girar=false;$('#ayuda').classList.remove('se')});

// ---------- hojas
const HOJAS=['plantas','fotos','unidades'];
function abrir(q){
  E.donde=q;for(const h of document.querySelectorAll('.hoja'))h.hidden=h.id!==q;vis.girar=q==='portada'&&!vis.calma;vis.teclas.clear();
  if(q==='portada')ir(INI,{yaw:pt(INI).yaw,pitch:0});
  if(q==='recorrer')aviso(matchMedia('(pointer:coarse)').matches?'Tocá las flechas del piso para caminar. Arrastrá para mirar.':'Flecha arriba para caminar, los costados para girar. O clic en el piso.');
  if(q==='plantas')plano();if(q==='fotos')galeria();if(q==='unidades')fichas();pintar();scrollTo(0,0);
}
document.querySelectorAll('[data-ir]').forEach(b=>b.onclick=()=>{abrir(b.dataset.ir);if(b.dataset.a)saltar(b.dataset.a)});
$('#menu').onclick=()=>abrir('portada');$('#mini').onclick=()=>abrir('plantas');$('#noche').onclick=()=>{E.noche=!E.noche;ir(E.id)};
function plano(){
  $('#pd').replaceChildren(...D.unidades.map((u,k)=>boton('Dúplex '+(k+1),()=>{E.d=k+1;plano()},E.d===k+1?'ya':'')));
  $('#pp').replaceChildren(...['Planta baja','Planta alta'].map((t,k)=>boton(t,()=>{E.p=k;plano()},E.p===k?'ya':'')));
  const m=`plano_${E.d}_${E.p}`,M=D.mapas[m],u=D.unidades[E.d-1];$('#plano img').src=`img/${m}.webp`;$('#plano').style.aspectRatio=M.w/M.h;
  $('#rotulos').replaceChildren(...D.cuartos.map((c,q)=>{const j=cu(E.d,q),r=D.rotulos[j];if(c.planta!==E.p||!pt(j)||!r)return null;const[a,v]=enplano(r,m);if(a<.03||a>.97||v<.02||v>.98)return null;
    const b=boton('',()=>{abrir('recorrer');saltar(j)});b.innerHTML=`<b>${r.n||c.nombre}</b><span>${r.m2} m²</span>`;b.style.left=a*100+'%';b.style.top=v*100+'%';return b}).filter(Boolean));
  for(const b of $('#rotulos').children){const w=$('#plano').clientWidth,x=parseFloat(b.style.left)/100*w,q=b.offsetWidth/2+6;if(w)b.style.left=Math.max(q,Math.min(w-q,x))+'px'}   // ningun cartel cortado en el borde
  $('#planodatos').innerHTML=`<h3>Dúplex ${E.d}</h3><p class="est">${u.estilo}</p><p>75 m² cubiertos. ${u.patio}.${u.ampliacion?' '+u.ampliacion+'.':''}</p><p>Tocá un ambiente para entrar.</p>`;
  $('#planodatos').append(boton('Entrar caminando',()=>{abrir('recorrer');saltar(cu(E.d,0))},'fuerte'));
}
addEventListener('resize',()=>E.donde==='plantas'&&plano());$('#plano img').addEventListener('load',()=>E.donde==='plantas'&&plano.w!==$('#plano').clientWidth&&(plano.w=$('#plano').clientWidth,plano()));
function galeria(){const g=$('#grilla');if(g.children.length)return;g.append(...D.fotos.map((f,k)=>{const b=boton('',()=>foto(k));b.innerHTML=`<img loading="lazy" src="img/foto_${f[0]}_c.webp" alt=""><span>${f[1]}</span>`;return b}))}
function foto(k){const n=D.fotos.length;E.foto=(k+n)%n;const f=D.fotos[E.foto],d=$('#foto');d.querySelector('img').src=`img/foto_${f[0]}.webp`;d.querySelector('img').alt=f[1];d.querySelector('p').textContent=f[1];if(!d.open)d.showModal()}
$('#foto .ant').onclick=()=>foto(E.foto-1);$('#foto .sig').onclick=()=>foto(E.foto+1);$('#foto .cer').onclick=()=>$('#foto').close();
$('#foto').addEventListener('keydown',e=>{if(e.key==='ArrowLeft')foto(E.foto-1);if(e.key==='ArrowRight')foto(E.foto+1)});

function fichas(){$('#fichas').replaceChildren(...D.unidades.map((u,k)=>{const a=document.createElement('article');a.innerHTML=`<img loading="lazy" src="img/plano_${k+1}_0.webp" alt="Planta baja del dúplex ${k+1}"><div><h3>Dúplex ${k+1}</h3><p class="est">${u.estilo}</p><dl>${u.datos.map(([x,y])=>`<div><dt>${x}</dt><dd>${y}</dd></div>`).join('')}</dl></div>`;const f=document.createElement('footer');f.append(boton('Entrar',()=>{abrir('recorrer');saltar(cu(k+1,0))},'fuerte'),boton('Ver las plantas',()=>{E.d=k+1;E.p=0;abrir('plantas')}));a.lastElementChild.append(f);return a}))}

// ---------- arranque
if(!vis.ok)document.body.classList.add('sin3d');desplegar(!era);
const h=decodeURIComponent(location.hash.slice(1));
if(D.puntos[h]){abrir('recorrer');saltar(h)}else if(h==='recorrer'){abrir('recorrer');saltar(INI)}else{abrir(HOJAS.includes(h)?h:'portada');if(HOJAS.includes(h))vis.ver(INI,{yaw:pt(INI).yaw}).catch(()=>{})}
