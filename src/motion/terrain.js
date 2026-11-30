/* eslint-disable */
/* ---------- living contour terrain (raw WebGL, no libraries) ----------
   A survey-map landscape drawn as amber contour lines. Drifts slowly, tilts toward the
   pointer, and flattens as the page scrolls. One canvas, moved into whichever page banner
   is showing. Static frame with reduced motion; CSS contours when WebGL is missing. */
export const Terrain=(()=>{
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  const cv=document.createElement("canvas"); cv.id="terrain"; cv.setAttribute("aria-hidden","true");
  let gl=null, prog, uni={}, count=0, slot=null, host=null, raf=0, visible=true, last=0, t=0, kind="home";
  let px=0, py=0, tx=0, ty=0, scrollK=0;
  const coarse=matchMedia("(pointer: coarse)").matches;
  const VS=`attribute vec2 a;uniform mat4 m;uniform float T,A,F;varying float h;varying vec2 g;varying float z;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,s=.55;for(int k=0;k<3;k++){v+=s*n(p);p=p*2.1+vec2(3.1,1.7);s*=.45;}return v;}
void main(){vec2 p=a*F;float e=fbm(p*.038+vec2(T*.006,T*.011));e=smoothstep(.15,.95,e)*1.6;
 e+=n(p*.016+vec2(-T*.003,4.))*.9;
 h=e;g=p;vec3 w=vec3(p.x,e*A,p.y);vec4 c=m*vec4(w,1.);z=c.w;gl_Position=c;}`;
  const FS=`#extension GL_OES_standard_derivatives:enable
precision highp float;varying float h;varying vec2 g;varying float z;uniform float T,D,S;
void main(){float c=h*D;float w=fwidth(c);float d=abs(fract(c-.5)-.5)/max(w,1e-4);
 float line=1.-smoothstep(0.,1.15,d);
 float maj=1.-smoothstep(0.,1.2,abs(fract(c/5.-.5)-.5)*5./max(w,1e-4));
 vec2 gg=abs(fract(g/6.-.5)-.5)/fwidth(g/6.);float grid=(1.-smoothstep(0.,1.,min(gg.x,gg.y)))*.08;
 float sweep=exp(-pow((g.y+40.-mod(T*3.2,120.))*.09,2.));
 float fog=smoothstep(170.,40.,z)*smoothstep(6.,22.,z);
 float a=(line*(.20+.55*maj)+grid+line*sweep*.8)*fog*S;
 vec3 col=mix(vec3(1.,.62,.12),vec3(1.,.83,.5),maj*.6+sweep*.5);
 
 gl_FragColor=vec4(col*a,a);}`;
  function mat(aspect,eye,tgt){
    const fov=kind==="home"?0.86:0.9, f=1/Math.tan(fov/2), n=1, ff=240;
    const P=new Float32Array([f/aspect,0,0,0, 0,f,0,0, 0,0,(ff+n)/(n-ff),-1, 0,0,2*ff*n/(n-ff),0]);
    const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], nrm=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l);},
          cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
    const zA=nrm(sub(eye,tgt)), xA=nrm(cr([0,1,0],zA)), yA=cr(zA,xA);
    const V=[xA[0],yA[0],zA[0],0, xA[1],yA[1],zA[1],0, xA[2],yA[2],zA[2],0, -dt(xA,eye),-dt(yA,eye),-dt(zA,eye),1];
    const o=new Float32Array(16);
    for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=P[k*4+r]*V[c*4+k];o[c*4+r]=s;}
    return o;
  }
  function init(){
    gl=cv.getContext("webgl",{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:"high-performance"});
    if(!gl||!gl.getExtension("OES_standard_derivatives")) return false;
    const sh=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);return gl.getShaderParameter(s,gl.COMPILE_STATUS)?s:null;};
    const v=sh(gl.VERTEX_SHADER,VS), f=sh(gl.FRAGMENT_SHADER,FS); if(!v||!f) return false;
    prog=gl.createProgram(); gl.attachShader(prog,v); gl.attachShader(prog,f); gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog,gl.LINK_STATUS)) return false;
    gl.useProgram(prog);
    const NX=coarse?120:200, NZ=coarse?90:150, W=120, Z0=-150, Z1=6;
    const pos=new Float32Array((NX+1)*(NZ+1)*2); let k=0;
    for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){pos[k++]=-W/2+W*i/NX; pos[k++]=Z0+(Z1-Z0)*j/NZ;}
    const idx=new Uint16Array(NX*NZ*6); k=0;
    for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+1,c=a+NX+1,d=c+1; idx.set([a,c,b,b,c,d],k); k+=6;}
    count=idx.length;
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,pos,gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW);
    const loc=gl.getAttribLocation(prog,"a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
    ["m","T","A","F","D","S"].forEach(n=>uni[n]=gl.getUniformLocation(prog,n));
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST);
    cv.addEventListener("webglcontextlost",e=>{e.preventDefault();cancelAnimationFrame(raf);raf=0;gl=null;cv.classList.remove("on");slot&&slot.classList.remove("gl");});
    return true;
  }
  function size(){
    if(!host) return;
    const r=host.getBoundingClientRect(), dpr=Math.min(devicePixelRatio||1,coarse?1.5:2);
    const w=Math.max(1,Math.round(r.width*dpr)), h=Math.max(1,Math.round(r.height*dpr));
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
  }
  function draw(){
    if(!gl||!host) return;
    size(); gl.viewport(0,0,cv.width,cv.height); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT);
    px+=(tx-px)*.05; py+=(ty-py)*.05;
    const home=kind==="home", flat=home?scrollK:0;
    const lift=(home?24:22)+flat*16;
    const eye=[px*5, lift-py*2, 8], tgt=[-px*6, (home?-4:-2)-flat*10, -80];
    gl.uniformMatrix4fv(uni.m,false,mat(cv.width/cv.height,eye,tgt));
    gl.uniform1f(uni.T,t); gl.uniform1f(uni.A,(home?13:10)*(1-flat*.75)); gl.uniform1f(uni.F,1);
    gl.uniform1f(uni.D,home?9.:8.); gl.uniform1f(uni.S,(home?1.3:1.05)*(innerWidth<900?.75:1));
    gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0);
  }
  function loop(now){
    raf=0; if(!visible||document.hidden||!gl) return;
    const step=coarse?33:16;
    if(now-last>=step){ t+=Math.min(now-last,80)/1000; last=now; draw(); }
    raf=requestAnimationFrame(loop);
  }
  function run(){ if(gl&&!reduce.matches&&visible&&!document.hidden&&!raf){ last=performance.now(); raf=requestAnimationFrame(loop);} }
  const io='IntersectionObserver' in window?new IntersectionObserver(es=>{visible=es[0].isIntersecting; run();}):null;
  function mount(target){
    if(!target) return;
    let s=target.querySelector(".terrain-slot");
    if(!s){ s=document.createElement("div"); s.className="terrain-slot"; s.setAttribute("aria-hidden","true"); target.prepend(s); }
    if(slot&&slot!==s) slot.classList.remove("gl");
    slot=s; host=target; kind=target.classList.contains("hero")?"home":"page";
    if(gl!==false && !gl){ if(!init()){ gl=false; return; } }
    if(!gl) return;
    s.appendChild(cv); slot.classList.add("gl");
    if(io){ io.disconnect(); io.observe(target); }
    t=kind==="home"?t:t; draw(); requestAnimationFrame(()=>cv.classList.add("on")); run();
  }
  addEventListener("pointermove",e=>{ tx=e.clientX/innerWidth*2-1; ty=e.clientY/innerHeight*2-1; },{passive:true});
  addEventListener("scroll",()=>{ if(host&&kind==="home"){ scrollK=Math.min(1,Math.max(0,scrollY/(host.offsetHeight||1))); if(reduce.matches) draw(); } },{passive:true});
  addEventListener("resize",()=>{ if(gl){ draw(); } });
  document.addEventListener("visibilitychange",run);
  return {mount};
})();

