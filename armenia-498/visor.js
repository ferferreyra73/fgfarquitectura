// Visor 360 propio: seis caras por punto, sin bibliotecas de terceros.
// Ejes: x hacia adelante, y a la derecha, z arriba (los mismos del modelo). yaw en grados.
class Visor{
  constructor(lienzo){
    const g=lienzo.getContext('webgl2',{antialias:false,powerPreference:'high-performance'});this.g=g;this.c=lienzo;this.ok=!!g;
    this.yaw=0;this.pitch=0;this.fov=90;this.vy=0;this.vp=0;this.mezcla=1;this.quieto=0;this.girar=false;this.alDibujar=null;this.turno=0;this.cache=new Map();
    if(!g)return;
    this.tope=matchMedia('(pointer:coarse)').matches?2:5;   // en tablets y telefonos se guardan menos vistas en memoria
    lienzo.addEventListener('webglcontextlost',e=>e.preventDefault());lienzo.addEventListener('webglcontextrestored',()=>location.reload());
    const vs=`#version 300 es
    in vec2 p;out vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}`,
    fs=`#version 300 es
    precision highp float;in vec2 q;out vec4 o;uniform samplerCube A,B;uniform float m;uniform vec2 t;uniform vec4 r;
    void main(){vec3 d=normalize(vec3(1.,q.x*t.x,q.y*t.y));
      d=vec3(d.x*r.y-d.z*r.x,d.y,d.x*r.x+d.z*r.y);
      d=vec3(d.x*r.w-d.y*r.z,d.x*r.z+d.y*r.w,d.z);
      vec3 c=d.yzx;o=vec4(mix(texture(A,c).rgb,texture(B,c).rgb,m),1.);}`;
    const sh=(k,s)=>{const x=g.createShader(k);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x};
    const P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,vs));g.attachShader(P,sh(g.FRAGMENT_SHADER,fs));g.linkProgram(P);g.useProgram(P);this.P=P;
    const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'p');g.vertexAttribPointer(g.getAttribLocation(P,'p'),2,g.FLOAT,false,0,0);g.enableVertexAttribArray(g.getAttribLocation(P,'p'));
    this.u={};for(const n of['A','B','m','t','r'])this.u[n]=g.getUniformLocation(P,n);g.uniform1i(this.u.A,0);g.uniform1i(this.u.B,1);
    this.a=this.tex(null);this.b=this.a;this.gestos();requestAnimationFrame(this.cuadro.bind(this));
  }
  tex(caras){                                       // caras en el orden f r b l u d
    const g=this.g,x=g.createTexture();g.bindTexture(g.TEXTURE_CUBE_MAP,x);const D={f:g.TEXTURE_CUBE_MAP_POSITIVE_Z,r:g.TEXTURE_CUBE_MAP_POSITIVE_X,b:g.TEXTURE_CUBE_MAP_NEGATIVE_Z,l:g.TEXTURE_CUBE_MAP_NEGATIVE_X,u:g.TEXTURE_CUBE_MAP_POSITIVE_Y,d:g.TEXTURE_CUBE_MAP_NEGATIVE_Y};
    [...'frblud'].forEach((k,i)=>{if(caras)g.texImage2D(D[k],0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,caras[i]);else g.texImage2D(D[k],0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array([21,25,26,255]))});
    g.texParameteri(g.TEXTURE_CUBE_MAP,g.TEXTURE_MAG_FILTER,g.LINEAR);if(caras)g.generateMipmap(g.TEXTURE_CUBE_MAP);g.texParameteri(g.TEXTURE_CUBE_MAP,g.TEXTURE_MIN_FILTER,caras?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);
    for(const w of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_CUBE_MAP,w,g.CLAMP_TO_EDGE);return x;
  }
  foto(u,veces=4){                                 // si la conexion falla prueba de nuevo, cada vez con mas pausa
    return new Promise((s,n)=>{const i=new Image();i.onload=()=>s(i);i.onerror=()=>veces>1?setTimeout(()=>this.foto(u,veces-1).then(s,n),500*(5-veces)):n(new Error('no carga '+u));i.src=u})}
  async baja(id){                                   // tira chica con las seis caras, para que aparezca enseguida
    const t=await this.foto(`pano/${id}/chica.webp`),h=t.height,o=[];for(let i=0;i<6;i++){const c=document.createElement('canvas');c.width=c.height=h;c.getContext('2d').drawImage(t,i*h,0,h,h,0,0,h,h);o.push(c)}return o;
  }
  async ver(id,yaw){
    if(!this.ok)return;const n=++this.turno,g=this.g;let x=this.cache.get(id),lleno=!!x;
    if(!x)x=this.tex(await this.baja(id));
    if(n!==this.turno){if(!lleno)g.deleteTexture(x);return}
    if(this.a!==this.b&&this.mezcla>.5)this.a=this.b;this.b=x;this.mezcla=0;if(yaw!=null){this.yaw=yaw;this.pitch=-3}this.vy=this.vp=0;
    if(!lleno){
      const F=await Promise.all([...'frblud'].map(k=>this.foto(`pano/${id}/${k}.webp`)));if(n!==this.turno)return;
      const y=this.tex(F);if(this.b===x)this.b=y;if(this.a===x)this.a=y;g.deleteTexture(x);this.cache.set(id,y);
      if(this.cache.size>this.tope)for(const[k,v]of this.cache)if(v!==this.a&&v!==this.b){g.deleteTexture(v);this.cache.delete(k);break}
    }
  }
  tan(){const w=this.c.clientWidth,h=this.c.clientHeight,a=w/h,m=Math.tan(this.fov*Math.PI/360);return a>=1?[m,m/a]:[m*Math.max(a,.62)*1.05,m*Math.max(a,.62)*1.05/a]}
  proyecta(dx,dy,dz){                               // direccion del modelo -> lugar en pantalla
    const y=this.yaw*Math.PI/180,p=this.pitch*Math.PI/180,x1=dx*Math.cos(y)+dy*Math.sin(y),y1=-dx*Math.sin(y)+dy*Math.cos(y),x2=x1*Math.cos(p)+dz*Math.sin(p),z2=-x1*Math.sin(p)+dz*Math.cos(p);
    if(x2<=.05)return null;const[t,s]=this.tan();return[(y1/x2/t*.5+.5)*this.c.clientWidth,(-z2/x2/s*.5+.5)*this.c.clientHeight];
  }
  cuadro(ahora){
    const dt=Math.min(.05,(ahora-(this.antes||ahora))/1000);this.antes=ahora;const g=this.g,d=Math.min(devicePixelRatio||1,2),w=Math.round(this.c.clientWidth*d),h=Math.round(this.c.clientHeight*d);
    if(this.c.width!==w||this.c.height!==h){this.c.width=w;this.c.height=h}
    if(!this.agarrado){this.yaw+=this.vy*dt;this.pitch+=this.vp*dt;const f=Math.exp(-dt*4);this.vy*=f;this.vp*=f}
    if(this.girar)this.yaw+=dt*2.2;this.pitch=Math.max(-85,Math.min(85,this.pitch));this.yaw=((this.yaw+180)%360+360)%360-180;this.mezcla=Math.min(1,this.mezcla+dt*2.2);
    const y=this.yaw*Math.PI/180,p=this.pitch*Math.PI/180,[t,s]=this.tan();g.viewport(0,0,w,h);g.useProgram(this.P);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_CUBE_MAP,this.a);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_CUBE_MAP,this.b);g.activeTexture(g.TEXTURE0);
    const m=this.mezcla;g.uniform1f(this.u.m,m*m*(3-2*m));g.uniform2f(this.u.t,t,s);g.uniform4f(this.u.r,Math.sin(p),Math.cos(p),Math.sin(y),Math.cos(y));g.drawArrays(g.TRIANGLES,0,3);
    if(this.alDibujar)this.alDibujar();requestAnimationFrame(this.cuadro.bind(this));
  }
  gestos(){
    const c=this.c,D=new Map();let sep=0;
    c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);D.set(e.pointerId,[e.clientX,e.clientY,e.timeStamp]);this.agarrado=true;this.vy=this.vp=0;sep=0;c.dispatchEvent(new Event('toco'))});
    c.addEventListener('pointermove',e=>{const a=D.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1],dt=Math.max(8,e.timeStamp-a[2])/1000;D.set(e.pointerId,[e.clientX,e.clientY,e.timeStamp]);
      if(D.size===2){const[p,q]=[...D.values()],s=Math.hypot(p[0]-q[0],p[1]-q[1]);if(sep)this.zoom(sep/s);sep=s;return}
      const k=2*Math.atan(this.tan()[0])*180/Math.PI/c.clientWidth;this.yaw-=dx*k;this.pitch+=dy*k;this.vy=.7*this.vy+.3*(-dx*k/dt);this.vp=.7*this.vp+.3*(dy*k/dt)});
    const f=e=>{const a=D.get(e.pointerId);if(a&&e.timeStamp-a[2]>90)this.vy=this.vp=0;D.delete(e.pointerId);sep=0;if(!D.size)this.agarrado=false};c.addEventListener('pointerup',f);c.addEventListener('pointercancel',f);
    c.addEventListener('wheel',e=>{e.preventDefault();this.zoom(1+Math.sign(e.deltaY)*.06)},{passive:false});
    addEventListener('keydown',e=>{const v={ArrowLeft:[-60,0],ArrowRight:[60,0],ArrowUp:[0,40],ArrowDown:[0,-40]}[e.key];if(v&&!document.querySelector('.hoja:not([hidden]),dialog[open]')&&document.activeElement.tagName!=='BUTTON'){this.vy=v[0]*1.6||this.vy;this.vp=v[1]*1.6||this.vp;e.preventDefault()}});
  }
  zoom(k){this.fov=Math.max(38,Math.min(98,this.fov*k))}
}
