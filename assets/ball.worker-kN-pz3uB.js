(function(){function e(e,t){let n=e.getContext(`webgl`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,powerPreference:`high-performance`});if(!n)return null;let r=(e,t)=>{let r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),n.getShaderParameter(r,n.COMPILE_STATUS)?r:(console.warn(n.getShaderInfoLog(r)),null)},i=r(n.VERTEX_SHADER,`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`),a=r(n.FRAGMENT_SHADER,`
precision highp float;
uniform vec2 uRes; uniform float uTime;
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 tis(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=tis(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float map(vec3 p){
  float t=uTime;
  float amp=.085+.04*sin(t*.21);                             // resta una sfera: la forma ondeggia e si evolve piano
  float d=length(p)-1.0;
  d+=amp*snoise(p*.95+vec3(t*.09,t*.06,-t*.08));
  d+=.02*sin(2.6*p.x+t*.5)*sin(2.3*p.y-t*.4)*sin(2.8*p.z+t*.35);
  return d*.7;
}
vec3 nrm(vec3 p){vec2 e=vec2(.0025,-.0025);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
vec3 env(vec3 d){
  float a=uTime*.12; float c=cos(a), s=sin(a); d.xz=mat2(c,-s,s,c)*d.xz;   // le luci girano piano attorno al vetro
  vec3 col=mix(vec3(.01,.03,.09),vec3(.10,.25,.55),smoothstep(-.7,.9,d.y));
  // niente grandi riflessi tondi: sottili fessure di luce (come strisce da studio fotografico) che il vetro piega in archi
  col+=vec3(.55,.75,1.)*smoothstep(.03,.0,abs(d.y-.38))*.95;
  col+=vec3(.4,.62,1.)*smoothstep(.035,.0,abs(d.x*.95+d.z*.3+.55))*step(0.,d.z)*.8;
  col+=vec3(.3,.5,1.)*smoothstep(.03,.0,abs(d.y+.55-d.x*.25))*.55;
  col+=vec3(.12,.3,.85)*smoothstep(.5,.95,dot(d,normalize(vec3(-.1,-.85,.5))))*.5;
  return col;
}
vec3 shade(vec3 p, vec3 rd){
  vec3 n=nrm(p);
  float fr=pow(1.-max(dot(n,-rd),0.),3.); float F=.03+.97*fr;
  vec3 refl=env(reflect(rd,n));
  vec3 rf=refract(rd,n,1./1.5);
  float ti=.04;
  for(int i=0;i<26;i++){float d=-map(p+rf*ti); if(d<.003)break; ti+=max(d,.025); if(ti>3.)break;}
  vec3 pe=p+rf*ti; vec3 ne=-nrm(pe);
  vec3 o=refract(rf,ne,1.5); if(dot(o,o)<.001) o=reflect(rf,ne);
  vec3 tr=exp(-vec3(1.5,.7,.18)*ti*.95);                  // il vetro assorbe rosso e verde: resta il blu
  vec3 refr=env(o)*tr*1.15+vec3(.015,.08,.28)*(1.-exp(-ti*1.3));
  vec3 col=refr*(1.-F)+refl*F*.9+vec3(.08,.2,.5)*pow(fr,2.);
  col=col/(1.+col*.28); return pow(col,vec3(.92));
}
void main(){
  vec2 uv=(gl_FragCoord.xy*2.-uRes)/min(uRes.x,uRes.y);
  vec3 ro=vec3(0.,0.,3.7); vec3 rd=normalize(vec3(uv*.5,-1.));
  float b=dot(ro,rd); float c=dot(ro,ro)-1.7*1.7; float h=b*b-c;
  if(h<=0.){gl_FragColor=vec4(0.);return;}
  float t=-b-sqrt(h); bool hit=false; float minD=9.; vec3 pm=ro+rd*t;
  for(int i=0;i<64;i++){vec3 p=ro+rd*t; float d=map(p); if(d<minD){minD=d;pm=p;} if(d<.0015){hit=true;break;} t+=d; if(t>6.)break;}
  float px=3.7/min(uRes.x,uRes.y)*1.6;                       // ampiezza di un pixel nello spazio della scena
  if(!hit){
    float cov=1.-smoothstep(0.,px,minD);                     // bordo sfumato di un pixel: niente scalini
    if(cov<=.01){gl_FragColor=vec4(0.);return;}
    vec3 col=shade(pm,rd); gl_FragColor=vec4(col*cov,cov); return;
  }
  vec3 col=shade(ro+rd*t,rd);
  gl_FragColor=vec4(col,1.);
}`);if(!i||!a)return null;let o=n.createProgram();if(n.attachShader(o,i),n.attachShader(o,a),n.linkProgram(o),!n.getProgramParameter(o,n.LINK_STATUS))return null;n.useProgram(o);let s=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,s),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);let c=n.getAttribLocation(o,`p`);n.enableVertexAttribArray(c),n.vertexAttribPointer(c,2,n.FLOAT,!1,0,0);let l=n.getUniformLocation(o,`uRes`),u=n.getUniformLocation(o,`uTime`);n.clearColor(0,0,0,0);let d=t.getContext(`2d`);return{size(r){e.width=r,e.height=r,t.width=r,t.height=r,n.viewport(0,0,r,r)},draw(r,i){n.clear(n.COLOR_BUFFER_BIT),n.uniform2f(l,e.width,e.height),n.uniform1f(u,r),n.drawArrays(n.TRIANGLES,0,3),i&&(d.clearRect(0,0,t.width,t.height),d.drawImage(e,0,0))}}}let t;onmessage=({data:n})=>{if(n.canvas){(t=e(n.canvas,n.ghost))||postMessage({failed:!0});return}if(!t)return;if(n.size){t.size(n.size);return}let r=performance.now();t.draw(n.t,n.ghost),postMessage({ms:performance.now()-r})}})();