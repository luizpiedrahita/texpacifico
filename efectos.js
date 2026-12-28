/* TexPacifico: tela en movimiento en la portada y filas de botones que se desplazan solas */
'use strict';
(()=>{
const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Filas de botones: se mueven solas, se pueden deslizar con el dedo y se detienen al tocarlas
const F=document.getElementById('mv');
if(F){
  const filas=[...F.querySelectorAll('.mr')],b=F.querySelector('.mp');let pausa=quieto,sobre=false,vis=true,ant=0;
  const st=filas.map((f,i)=>{const u=f.firstElementChild,otra=()=>{const c=u.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('a').forEach(a=>a.tabIndex=-1);f.append(c)},llenar=()=>{while(u.offsetWidth&&f.children.length<9&&f.scrollWidth<u.offsetWidth+f.clientWidth+40)otra()};otra();llenar();addEventListener('resize',llenar);
    const o={f,d:i%2?-1:1,x:0,hasta:0};
    const alto=()=>{o.hasta=performance.now()+2500};
    f.addEventListener('pointerdown',alto,{passive:true});f.addEventListener('touchmove',alto,{passive:true});f.addEventListener('wheel',alto,{passive:true});
    return o});
  const poner=()=>{b.setAttribute('aria-pressed',pausa);b.textContent=pausa?b.dataset.s:b.dataset.p};
  b.hidden=false;poner();b.addEventListener('click',()=>{pausa=!pausa;poner()});
  F.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')sobre=true});F.addEventListener('pointerleave',()=>sobre=false);
  F.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))sobre=true});F.addEventListener('focusout',()=>sobre=false);
  new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(F);
  const paso=t=>{requestAnimationFrame(paso);const dt=Math.min(50,t-ant);ant=t;if(!vis||document.hidden)return;
    for(const o of st){const m=o.f.firstElementChild.offsetWidth;if(!m)continue;
      if(pausa||sobre||t<o.hasta){o.x=o.f.scrollLeft}
      else{o.x+=o.d*dt*.032}
      if(o.x>=m)o.x-=m;else if(o.x<=0&&o.d<0)o.x+=m;
      if(Math.abs(o.f.scrollLeft-o.x)>=.5)o.f.scrollLeft=o.x}};
  requestAnimationFrame(paso);
}
// Tela que ondea en la portada, con los tonos de la carta de burda
const H=document.querySelector('.he');
if(!H||quieto||(navigator.deviceMemory&&navigator.deviceMemory<2)||(navigator.connection&&navigator.connection.saveData))return;
const c=document.createElement('canvas'),gl=c.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});if(!gl)return;
c.className='tl';c.setAttribute('aria-hidden','true');
const T=document.createElement('canvas');T.width=T.height=1024;
{const g=T.getContext('2d'),P=['#0d317b','#181d30','#0299c8','#e1e2d4','#c5064c','#5c0922','#0d317b','#f8b3a4','#c49dca','#152d31','#7cd8ea','#c8a98c'],A=[120,46,84,38,104,60,130,52,70,96,58,166];let x=0;
P.forEach((p,i)=>{g.fillStyle=p;g.fillRect(x,0,A[i]+1,1024);const s=g.createLinearGradient(x,0,x+A[i],0);s.addColorStop(0,'#0006');s.addColorStop(.18,'#0000');s.addColorStop(.85,'#fff1');s.addColorStop(1,'#0003');g.fillStyle=s;g.fillRect(x,0,A[i]+1,1024);x+=A[i]});
g.strokeStyle='#00000024';g.lineWidth=1.6;g.beginPath();for(let y=0;y<1024;y+=8)for(let a=0;a<1024;a+=8){g.moveTo(a,y);g.lineTo(a+4,y+6);g.lineTo(a+8,y)}g.stroke()}
const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();
gl.attachShader(p,sh(gl.VERTEX_SHADER,`attribute vec2 a;uniform float t,r;uniform vec2 m;varying vec2 u;varying float l;
float o(vec2 q){return .20*sin(q.x*2.2+t*.9+q.y*.7)+.10*sin(q.y*2.6-t*1.2+q.x)+.04*sin(q.x*5.5-t*1.6);}
void main(){vec2 q=a*vec2(2.4,1.7)+m;float e=.02;float z=o(q);
vec3 n=normalize(vec3(-(o(q+vec2(e,0.))-z)/e,-(o(q+vec2(0.,e))-z)/e,1.));
l=.42+.62*max(0.,dot(n,normalize(vec3(-.55,.5,.9))));u=a*.5+.5;
vec2 s=a*1.32+vec2(z*.16,z*.10);float w=1.+z*.18;gl_Position=vec4(s.x*w,s.y*w,0.,1.);}`));
gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision mediump float;uniform sampler2D i;varying vec2 u;varying float l;
void main(){vec3 k=texture2D(i,vec2(u.x+u.y*.22,u.y)).rgb*l;gl_FragColor=vec4(mix(vec3(.039,.129,.275),k,.43),1.);}`));
gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return;gl.useProgram(p);
const N=56,V=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const a=x/N*2-1,b=y/N*2-1,d=2/N;V.push(a,b,a+d,b,a,b+d,a+d,b,a+d,b+d,a,b+d)}
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);
const A=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(A);gl.vertexAttribPointer(A,2,gl.FLOAT,false,0,0);
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,T);gl.generateMipmap(gl.TEXTURE_2D);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);
const L=n=>gl.getUniformLocation(p,n),ut=L('t'),um=L('m');let vis=true,mx=0,my=0,x=0,y=0,viva=true;
H.append(c);const medir=()=>{const d=Math.min(devicePixelRatio||1,1.5);c.width=c.clientWidth*d;c.height=c.clientHeight*d;gl.viewport(0,0,c.width,c.height)};medir();new ResizeObserver(medir).observe(c);
c.addEventListener('webglcontextlost',()=>{viva=false;c.remove()});
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(H);
addEventListener('pointermove',e=>{mx=(e.clientX/innerWidth-.5)*.7;my=(e.clientY/innerHeight-.5)*.4},{passive:true});
const z=t=>{if(!viva)return;requestAnimationFrame(z);const q=document.getElementById('mv')?.querySelector('.mp');if(!vis||document.hidden||q?.getAttribute('aria-pressed')==='true')return;
x+=(mx-x)*.05;y+=(my-y)*.05;gl.uniform1f(ut,t/1000);gl.uniform2f(um,x,y);gl.drawArrays(gl.TRIANGLES,0,V.length/2)};requestAnimationFrame(z);
})();
