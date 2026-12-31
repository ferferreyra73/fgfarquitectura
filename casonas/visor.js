// Visor 360 propio, sin bibliotecas. Seis caras por punto y paso suave de un punto al otro.
// Ejes: x adelante, y a la derecha, z arriba (los del modelo, en metros). yaw en grados.
class Visor{
  constructor(lienzo){
    const g=lienzo.getContext('webgl2',{antialias:false,powerPreference:'high-performance'});this.g=g;this.c=lienzo;this.ok=!!g;
    this.yaw=0;this.pitch=0;this.fov=90;this.vy=0;this.vp=0;this.girar=false;this.alDibujar=null;this.alTocar=null;this.turno=0;this.cache=new Map();this.fotos=new Map();
    this.av=1;this.D=[0,0,0];this.dura=.7;this.piso=1.6;this.techo=1.1;this.radio=9;this.teclas=new Set();this.calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
    if(!g)return;
    this.tope=matchMedia('(pointer:coarse)').matches?3:7;   // en telefonos se guardan menos vistas en memoria
    lienzo.addEventListener('webglcontextlost',e=>e.preventDefault());lienzo.addEventListener('webglcontextrestored',()=>location.reload());
    const vs=`#version 300 es
    in vec2 p;out vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}`,
    // al caminar, cada vista se corre como si el piso, el techo y las paredes estuvieran a su distancia
    fs=`#version 300 es
    precision highp float;in vec2 q;out vec4 o;uniform samplerCube A,B;uniform float m,k;uniform vec2 t;uniform vec4 r;uniform vec3 D,h;
    void main(){vec3 d=normalize(vec3(1.,q.x*t.x,q.y*t.y));
      d=vec3(d.x*r.y-d.z*r.x,d.y,d.x*r.x+d.z*r.y);
      d=vec3(d.x*r.w-d.y*r.z,d.x*r.z+d.y*r.w,d.z);
      vec3 a=d,b=d;if(k<1.){float s=min(h.z,d.z<0.?h.x/max(-d.z,.001):h.y/max(d.z,.001));a=normalize(d*s+D*k);b=normalize(d*s-D*(1.-k));}
      o=vec4(mix(texture(A,a.yzx).rgb,texture(B,b.yzx).rgb,m),1.);}`;
    const sh=(k,s)=>{const x=g.createShader(k);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x};
    const P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,vs));g.attachShader(P,sh(g.FRAGMENT_SHADER,fs));g.linkProgram(P);g.useProgram(P);this.P=P;
    const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(P,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
    this.u={};for(const n of['A','B','m','k','t','r','D','h'])this.u[n]=g.getUniformLocation(P,n);g.uniform1i(this.u.A,0);g.uniform1i(this.u.B,1);
    this.a=this.tex(null);this.b=this.a;this.gestos();requestAnimationFrame(this.cuadro.bind(this));
  }
  tex(caras){                                       // caras en el orden f r b l u d
    const g=this.g,x=g.createTexture();g.bindTexture(g.TEXTURE_CUBE_MAP,x);const D=[g.TEXTURE_CUBE_MAP_POSITIVE_Z,g.TEXTURE_CUBE_MAP_POSITIVE_X,g.TEXTURE_CUBE_MAP_NEGATIVE_Z,g.TEXTURE_CUBE_MAP_NEGATIVE_X,g.TEXTURE_CUBE_MAP_POSITIVE_Y,g.TEXTURE_CUBE_MAP_NEGATIVE_Y];
    D.forEach((k,i)=>{if(caras)g.texImage2D(k,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,caras[i]);else g.texImage2D(k,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array([24,30,34,255]))});
    g.texParameteri(g.TEXTURE_CUBE_MAP,g.TEXTURE_MAG_FILTER,g.LINEAR);if(caras)g.generateMipmap(g.TEXTURE_CUBE_MAP);g.texParameteri(g.TEXTURE_CUBE_MAP,g.TEXTURE_MIN_FILTER,caras?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);
    for(const w of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_CUBE_MAP,w,g.CLAMP_TO_EDGE);return x;
  }
  foto(u,veces=4){                                  // si la conexion falla prueba de nuevo, cada vez con mas pausa
    return new Promise((s,n)=>{const i=new Image();i.onload=()=>s(i);i.onerror=()=>veces>1?setTimeout(()=>this.foto(u,veces-1).then(s,n),500*(5-veces)):n(new Error('no carga '+u));i.src=u})}
  chica(id){                                        // tira con las seis caras chicas: aparece enseguida
    if(!this.fotos.has(id))this.fotos.set(id,this.foto(`pano/${id}/chica.webp`).then(t=>{const h=t.height,o=[];for(let i=0;i<6;i++){const c=document.createElement('canvas');c.width=c.height=h;c.getContext('2d').drawImage(t,i*h,0,h,h,0,0,h,h);o.push(c)}return o}).catch(e=>{this.fotos.delete(id);throw e}));
    return this.fotos.get(id)}
  prepara(ids){for(const i of ids)this.chica(i).catch(()=>{})}
  async ver(id,o={}){                               // o.yaw: hacia donde mirar; o.paso: [dx,dy,dz] en metros si se llega caminando
    if(!this.ok)return;const n=++this.turno,g=this.g;let x=this.cache.get(id),lleno=!!x;
    if(!x)x=this.tex(await this.chica(id));
    if(n!==this.turno){if(!lleno)g.deleteTexture(x);return}
    if(this.a!==this.b)this.a=this.b;this.b=x;this.av=0;this.D=o.paso&&!this.calma?o.paso:[0,0,0];const l=Math.hypot(...this.D);this.dura=l?Math.min(1.05,.42+l*.09):.5;
    if(o.yaw!=null){this.yaw=o.yaw;this.pitch=o.pitch??-3;this.vy=this.vp=0}
    if(this.llega)this.llega();const llego=new Promise(s=>this.llega=s);
    if(!lleno){
      const F=await Promise.all([...'frblud'].map(k=>this.foto(`pano/${id}/${k}.webp`)));const sobra=()=>{if(x!==this.a&&x!==this.b)g.deleteTexture(x)};if(n!==this.turno)return sobra();
      await llego;if(n!==this.turno)return sobra();
      const y=this.tex(F);if(this.b===x)this.b=y;if(this.a===x)this.a=y;g.deleteTexture(x);this.cache.set(id,y);
    }else{this.cache.delete(id);this.cache.set(id,x);await llego}
    if(this.cache.size>this.tope)for(const[k,v]of this.cache)if(v!==this.a&&v!==this.b){g.deleteTexture(v);this.cache.delete(k);break}
  }
  tan(){const w=this.c.clientWidth,h=this.c.clientHeight,a=w/h,m=Math.tan(this.fov*Math.PI/360);if(a<1)return[m*Math.max(a,.62)*1.05,m*Math.max(a,.62)*1.05/a];const v=Math.max(m/a,m*.44);return[v*a,v]}
  proyecta(dx,dy,dz,pi=this.pitch){                               // direccion del modelo -> lugar en pantalla
    const y=this.yaw*Math.PI/180,p=pi*Math.PI/180,x1=dx*Math.cos(y)+dy*Math.sin(y),y1=-dx*Math.sin(y)+dy*Math.cos(y),x2=x1*Math.cos(p)+dz*Math.sin(p),z2=-x1*Math.sin(p)+dz*Math.cos(p);
    if(x2<=.05)return null;const[t,s]=this.tan();return[(y1/x2/t*.5+.5)*this.c.clientWidth,(-z2/x2/s*.5+.5)*this.c.clientHeight];
  }
  rayo(px,py){                                      // lugar en pantalla -> direccion del modelo
    const[t,s]=this.tan(),u=(px/this.c.clientWidth*2-1)*t,v=(1-py/this.c.clientHeight*2)*s,y=this.yaw*Math.PI/180,p=this.pitch*Math.PI/180,x=Math.cos(p)-v*Math.sin(p),z=Math.sin(p)+v*Math.cos(p);return[x*Math.cos(y)-u*Math.sin(y),x*Math.sin(y)+u*Math.cos(y),z]}
  cuadro(ahora){
    const dt=Math.max(0,Math.min(.05,(ahora-(this.antes||ahora))/1000));this.antes=ahora;const g=this.g,d=Math.min(devicePixelRatio||1,2),w=Math.round(this.c.clientWidth*d),h=Math.round(this.c.clientHeight*d);
    if(this.c.width!==w||this.c.height!==h){this.c.width=w;this.c.height=h}
    const T=this.teclas,gy=(T.has('der')?1:0)-(T.has('izq')?1:0);if(gy)this.vy+=(gy*78-this.vy)*Math.min(1,dt*9);
    if(!this.agarrado){this.yaw+=this.vy*dt;this.pitch+=this.vp*dt;const f=Math.exp(-dt*(gy?0:5));this.vy*=f;this.vp*=f}
    if(this.girar)this.yaw+=dt*2.2;this.pitch=Math.max(-85,Math.min(85,this.pitch));this.yaw=((this.yaw+180)%360+360)%360-180;
    if(this.av<1){this.av=Math.min(1,this.av+dt/this.dura);if(this.av===1&&this.llega){this.llega();this.llega=null}}
    const hu=[this.yaw.toFixed(3),this.pitch.toFixed(3),this.fov,this.av,w,h].join();if(hu===this.huella&&this.ta===this.a&&this.tb===this.b&&!T.size){requestAnimationFrame(this.cuadro.bind(this));return}this.huella=hu;this.ta=this.a;this.tb=this.b;
    const y=this.yaw*Math.PI/180,p=this.pitch*Math.PI/180,[t,s]=this.tan(),e=this.av,k=e*e*(3-2*e),l=Math.min(1,Math.max(0,(e-.12)/.76)),m=this.D[0]||this.D[1]?l*l*(3-2*l):k;
    g.viewport(0,0,w,h);g.useProgram(this.P);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_CUBE_MAP,this.a);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_CUBE_MAP,this.b);g.activeTexture(g.TEXTURE0);
    g.uniform1f(this.u.m,m);g.uniform1f(this.u.k,k);g.uniform3f(this.u.D,...this.D);g.uniform3f(this.u.h,this.piso,this.techo,this.radio);g.uniform2f(this.u.t,t,s);g.uniform4f(this.u.r,Math.sin(p),Math.cos(p),Math.sin(y),Math.cos(y));g.drawArrays(g.TRIANGLES,0,3);
    if(this.alDibujar)this.alDibujar(dt);requestAnimationFrame(this.cuadro.bind(this));
  }
  gestos(){
    const c=this.c,D=new Map();let sep=0,ini=null;
    c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);D.set(e.pointerId,[e.clientX,e.clientY,e.timeStamp]);this.agarrado=true;this.vy=this.vp=0;sep=0;ini=D.size===1?[e.clientX,e.clientY,e.timeStamp]:null;c.dispatchEvent(new Event('toco'))});
    c.addEventListener('pointermove',e=>{const a=D.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1],dt=Math.max(8,e.timeStamp-a[2])/1000;D.set(e.pointerId,[e.clientX,e.clientY,e.timeStamp]);
      if(D.size===2){const[p,q]=[...D.values()],s=Math.hypot(p[0]-q[0],p[1]-q[1]);if(sep)this.zoom(sep/s);sep=s;return}
      const k=2*Math.atan(this.tan()[0])*180/Math.PI/c.clientWidth;this.yaw-=dx*k;this.pitch+=dy*k;this.vy=.7*this.vy+.3*(-dx*k/dt);this.vp=.7*this.vp+.3*(dy*k/dt)});
    const f=e=>{const a=D.get(e.pointerId);if(a&&e.timeStamp-a[2]>90)this.vy=this.vp=0;D.delete(e.pointerId);sep=0;if(!D.size)this.agarrado=false;
      if(e.type==='pointerup'&&ini&&!D.size&&Math.hypot(e.clientX-ini[0],e.clientY-ini[1])<7&&e.timeStamp-ini[2]<450&&this.alTocar)this.alTocar(e.clientX,e.clientY)};c.addEventListener('pointerup',f);c.addEventListener('pointercancel',f);
    c.addEventListener('wheel',e=>{e.preventDefault();this.zoom(1+Math.sign(e.deltaY)*.06)},{passive:false});
  }
  zoom(k){this.fov=Math.max(38,Math.min(98,this.fov*k))}
}
