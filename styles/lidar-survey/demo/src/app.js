(()=>{
const{clamp,lerp,ease,smoother,seg,rng}=Kit,$=s=>document.querySelector(s),cv=$("#gl"),ov=$("#ov"),O=ov.getContext("2d"),TAU=Math.PI*2;
const still=matchMedia("(prefers-reduced-motion:reduce)").matches,small=matchMedia("(max-width:860px)").matches;
const gl=cv.getContext("webgl2",{antialias:true});
if(!gl){$("#status").textContent="This page needs WebGL2.";document.querySelector("section").style.cssText="opacity:1;visibility:visible";return}

/* ---------- the site: a stepwell as a height field (metres, z up, rim at 0) ---------- */
const HALF=22,N=512,CELL=HALF*2/(N-1),RIM=17,TIER=2.4,TIERS=5,DEPTH=3,WATER=-13.6;
function shape(x,y){
 const d=RIM-Math.max(Math.abs(x),Math.abs(y));                     /* distance inward from the rim */
 if(d<0){ /* courtyard, wall, and the pillared gallery on the north side */
  if(y<-18.2&&y>-20.8&&Math.abs(x)<13){const col=((x+13)%2.6)<.7,back=y<-20.1;return back?3.6:col&&y>-18.9?3.6:0}
  return Math.max(Math.abs(x),Math.abs(y))>21.2?1.1:0}
 const k=Math.floor(d/TIER);if(k>=TIERS)return WATER-1.4+((Math.abs(x)<3&&Math.abs(y)<3)?0:.0);
 const f=d-k*TIER,u=Math.abs(x)>Math.abs(y)?y:x,P=4.2,v=(((u+(k%2)*P/2)%P)+P)%P/P,tri=Math.abs(v*2-1);
 if(f<1.15){ /* a pair of stair flights cut into each tier */
  const steps=Math.min(10,Math.floor(tri*11));return-DEPTH*k-steps*DEPTH/10}
 return-DEPTH*(k+1)}
const HG=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const h=shape(-HALF+i*CELL,-HALF+j*CELL);HG[j*N+i]=h}
const H=(x,y)=>{const i=((x+HALF)/CELL+.5)|0,j=((y+HALF)/CELL+.5)|0;return i<0||j<0||i>=N||j>=N?-999:HG[j*N+i]};
const floorH=(x,y)=>Math.max(H(x,y),WATER);

/* ---------- the scanner: real ray casting, so shadows are real ---------- */
function cast(st,nAz,nEl){const pos=new Float32Array(nAz*nEl*4),r=rng(17+st.i);let n=0;const sz=floorH(st.x,st.y)+1.7,cov=new Uint8Array(44*44);
 for(let a=0;a<nAz;a++){const az=a/nAz*TAU,ca=Math.cos(az),sa=Math.sin(az);
  for(let e=0;e<nEl;e++){const el=-1.45+(e+r()*.7)/nEl*1.7,ce=Math.cos(el),dx=ca*ce,dy=sa*ce,dz=Math.sin(el);let t=.4,px,py,pz,hit=false;
   while(t<62){px=st.x+dx*t;py=st.y+dy*t;pz=sz+dz*t;const h=H(px,py);if(h===-999)break;if(pz<=h){let lo=t-clamp(t*.006,.05,.2),hi=t;for(let q=0;q<5;q++){const m=(lo+hi)/2;if(sz+dz*m<=H(st.x+dx*m,st.y+dy*m))hi=m;else lo=m}t=hi;hit=true;break}t+=clamp(t*.006,.05,.2)}
   if(!hit)continue;px=st.x+dx*t;py=st.y+dy*t;pz=sz+dz*t;if(pz<WATER)continue;                                     /* water absorbs the pulse */
   pos.set([px+(r()-.5)*.03,py+(r()-.5)*.03,pz,a/nAz],n*4);n++;
   const ci=(px+HALF)|0,cj=(py+HALF)|0;if(ci>=0&&cj>=0&&ci<44&&cj<44)cov[cj*44+ci]=1}}
 return{data:pos.subarray(0,n*4),n,cov}}
const stations=[[-16,13],[15.6,14],[13,-13.4],[-13.4,-12.8]].map(([x,y],i)=>({i,x,y,hx:x,hy:y,dx:0,dy:0,state:null,prog:0}));
/* coverage = share of dry half-metre cells with at least one return */
const wet=new Uint8Array(44*44);let dry=0;for(let j=0;j<44;j++)for(let i=0;i<44;i++){const h=H(-HALF+i+.5,-HALF+j+.5);if(h<WATER)wet[j*44+i]=1;else dry++}
function coverage(list){let c=0;for(let k=0;k<wet.length;k++)if(!wet[k]&&list.some(s=>s.cloud.cov[k]))c++;return c/dry}

/* ---------- GL ---------- */
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,"#version 300 es\nprecision highp float;\n"+s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);const u={};return{p,u:n=>u[n]??=gl.getUniformLocation(p,n)}}
const RAMP=`vec3 ramp(float z){float t=clamp((z+13.6)/17.2,0.,1.);vec3 a=vec3(.08,.27,.27),b=vec3(.24,.55,.43),c=vec3(.89,.95,.86);return t<.6?mix(a,b,t/.6):mix(b,c,(t-.6)/.4);}`;
const PT=prog(`in vec4 a;uniform mat4 M;uniform float reveal,tint,front,cut,size,solid;out vec3 c;
void main(){bool hide=a.w>reveal||a.y>cut||(a.x<front);gl_Position=hide?vec4(2.,2.,2.,1.):M*vec4(a.xyz,1.);gl_PointSize=clamp(size/gl_Position.w,1.2,5.);
 float fresh=smoothstep(.06,0.,reveal-a.w)*step(reveal,.999),seam=smoothstep(2.5,0.,a.x-front);
 vec3 stone=vec3(.78,.70,.55)*(.62+.38*fract(a.x*7.3+a.y*3.1));${""}c=mix(stone,ramp(a.z),tint);c=mix(c,vec3(.83,1.,.94),max(fresh,seam));}`.replace("void main",RAMP+"void main"),
 `in vec3 c;out vec4 o;void main(){vec2 q=gl_PointCoord-.5;if(dot(q,q)>.25)discard;o=vec4(c,1.);}`);
const SF=prog(`in vec3 a;uniform mat4 M;out vec3 w;void main(){w=a;gl_Position=M*vec4(a,1.);}`,
 `in vec3 w;uniform float front,cut,tint;out vec4 o;${RAMP}
void main(){if(w.x>front||w.y>cut)discard;vec3 n=normalize(cross(dFdx(w),dFdy(w)));if(n.z<0.)n=-n;
 float sun=max(dot(n,normalize(vec3(-.6,.45,.55))),0.),ao=mix(.38,1.,clamp((w.z+13.6)/13.6,0.,1.));
 vec3 c=vec3(.74,.70,.63)*(.24+.86*sun)*ao;c=mix(c,c*ramp(w.z)*1.7,tint*.35);
 float g=abs(fract(w.z/3.-.5)-.5)/fwidth(w.z/3.);c+=vec3(.12,.16,.14)*(1.-min(g,1.))*step(w.z,-.5);
 c=mix(c,vec3(.83,1.,.94),smoothstep(.45,0.,front-w.x)*step(front,23.));
 if(w.z<-13.59)c=vec3(.015,.035,.045)+vec3(.05,.09,.1)*pow(sun,8.);o=vec4(c,1.);}`);
/* surface mesh: every other grid cell */
const MS=384,verts=new Float32Array(MS*MS*3),idx=new Uint32Array((MS-1)*(MS-1)*6);
for(let j=0;j<MS;j++)for(let i=0;i<MS;i++){const x=-HALF+i/(MS-1)*HALF*2,y=-HALF+j/(MS-1)*HALF*2;verts.set([x,y,floorH(x,y)],(j*MS+i)*3)}
for(let j=0,n=0;j<MS-1;j++)for(let i=0;i<MS-1;i++){const a=j*MS+i;idx.set([a,a+1,a+MS,a+1,a+MS+1,a+MS],n);n+=6}
function vao(data,size,index){const v=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,size,gl.FLOAT,false,0,0);if(index){gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,index,gl.STATIC_DRAW)}gl.bindVertexArray(null);return{v,b}}
const surf=vao(verts,3,idx);
const FULL=small?[600,240]:[960,340];
function scan(s,lo){s.cloud=cast(s,...(lo?[180,80]:FULL));if(!s.gl)s.gl=vao(s.cloud.data,4);else{gl.bindBuffer(gl.ARRAY_BUFFER,s.gl.b);gl.bufferData(gl.ARRAY_BUFFER,s.cloud.data,gl.DYNAMIC_DRAW)}s.lo=lo}
stations.forEach(s=>scan(s));
const covAt=[1,2,3,4].map(n=>coverage(stations.slice(0,n))),totalPts=stations.reduce((a,s)=>a+s.cloud.n,0);
const rimW=RIM*2,deep=-WATER;$("#dW").textContent=rimW.toFixed(1)+" m";$("#dD").textContent=deep.toFixed(1)+" m";$("#wl").textContent="−"+deep.toFixed(1)+" m";

/* ---------- camera ---------- */
const keys=Kit.track([
 [0,{yaw:0,pit:1.56,dist:92,z:-2}],[.085,{yaw:0,pit:1.5,dist:86,z:-2}],
 [.2,{yaw:-.35,pit:.92,dist:78,z:-5}],[.32,{yaw:.15,pit:.8,dist:74,z:-6}],[.46,{yaw:.62,pit:.55,dist:62,z:-7}],
 [.58,{yaw:.25,pit:.62,dist:60,z:-7}],[.7,{yaw:-.12,pit:1.02,dist:80,z:-5}],[.77,{yaw:-.12,pit:1.02,dist:80,z:-5}],
 [.85,{yaw:0,pit:.2,dist:74,z:-5}],[.9,{yaw:0,pit:.2,dist:74,z:-5}],[1,{yaw:-.55,pit:.56,dist:60,z:-6}]]);
let W,Hh,dpr,wide,M=new Float32Array(16),cam;
function setCam(p){cam=keys(p);const{yaw,pit,dist,z}=cam,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
 /* eye looks from the south (+y) down toward the centre */
 const R=[cy,-sy,0],U=[-sy*sp,-cy*sp,cp],F=[-sy*cp,-cy*cp,-sp],eye=[-F[0]*dist,-F[1]*dist,z-F[2]*dist];
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],f=1/Math.tan(.34),asp=W/Hh,fit=wide?Math.min(1,asp/1.6):asp*1.25,sx=f/asp*fit,syy=f*fit,offx=wide?.34:0,offy=wide?0:.24,near=1,far=300,A=(far+near)/(far-near),B=-2*far*near/(far-near);
 const rx=[R[0],R[1],R[2],-dot(R,eye)],ry=[U[0],U[1],U[2],-dot(U,eye)],rz=[F[0],F[1],F[2],-dot(F,eye)];
 for(let c=0;c<4;c++){M[c*4]=sx*rx[c]+offx*rz[c];M[c*4+1]=syy*ry[c]+offy*rz[c];M[c*4+2]=A*rz[c]+(c===3?B:0);M[c*4+3]=rz[c]}}
function proj(x,y,z){const w=M[3]*x+M[7]*y+M[11]*z+M[15];return[((M[0]*x+M[4]*y+M[8]*z+M[12])/w+1)/2*W,(1-(M[1]*x+M[5]*y+M[9]*z+M[13])/w)/2*Hh,w]}
/* screen point back onto a horizontal plane */
function unproj(sx,sy,z){const nx=sx/W*2-1,ny=1-sy/Hh*2,a=M[0]-nx*M[3],b=M[4]-nx*M[7],c=nx*(M[11]*z+M[15])-(M[8]*z+M[12]),d=M[1]-ny*M[3],e=M[5]-ny*M[7],f=ny*(M[11]*z+M[15])-(M[9]*z+M[13]),det=a*e-b*d;return[(c*e-b*f)/det,(a*f-c*d)/det]}

/* ---------- story, break and heal ---------- */
const scroll=Kit.scroller(still?60:3),sound=Kit.audio();let p=0,clock=0,moved=null,lastCast=0,shownCov=0;
const inBreak=()=>p>.645&&p<.775;
const head=s=>proj(s.x,s.y,floorH(s.x,s.y)+1.7);
const tamper=Kit.tamper(ov,{wait:4,
 pick(x,y){if(!inBreak())return null;return stations.find(s=>{const[X,Y]=head(s);return Math.hypot(x-X,y-Y)<34})||null},
 onGrab(s){moved=s;const z=floorH(s.hx,s.hy)+1.7;s.anchor=proj(s.hx,s.hy,z);s.az=z;sound.tick(1500)},
 onHome(s){s.x=s.hx;s.y=s.hy;scan(s);moved=null;sound.ding(990)}});
ov.addEventListener("pointerdown",()=>{ov.style.touchAction=inBreak()?"none":"pan-y"});
$("#move").onclick=()=>{const s=stations[0],z=floorH(s.hx,s.hy)+1.7,a=proj(s.hx,s.hy,z),b=proj(-5,7,z);tamper.pull(s,b[0]-a[0],b[1]-a[1])};
function follow(){const s=moved;if(!s)return;const[x,y]=unproj(s.anchor[0]+s.dx,s.anchor[1]+s.dy,s.az),nx=clamp(x,-20.5,20.5),ny=clamp(y,-17.8,20.5);
 if(Math.hypot(nx-s.x,ny-s.y)>.25&&clock-lastCast>.09){s.x=nx;s.y=ny;scan(s,true);lastCast=clock}
 else if(s.lo&&clock-lastCast>.4&&s.state==="out"&&s.t<3.5){scan(s)}}

/* ---------- overlay: instruments ---------- */
function tripod(s){const[x,y,w]=head(s);if(w<0)return;const k=clamp(70/w,.6,1.5);O.strokeStyle="#ffb347";O.fillStyle="#ffb347";O.lineWidth=1.6;
 O.beginPath();for(const d of[-9,0,9]){O.moveTo(x,y);O.lineTo(x+d*k,y+18*k)}O.stroke();O.beginPath();O.arc(x,y,5.5*k,0,TAU);O.fill();
 if(inBreak()){O.globalAlpha=.5+.3*Math.sin(clock*3);O.beginPath();O.arc(x,y,16,0,TAU);O.stroke();O.globalAlpha=1}
 O.font='500 14px "Barlow Condensed",sans-serif';O.fillText("S"+(s.i+1),x+9*k,y-7*k)}
function beam(s){if(s.prog<=0||s.prog>=1)return;const[x,y]=head(s),az=s.prog*TAU;
 for(let q=0;q<14;q++){const el=-1.3+q*.11,dx=Math.cos(az)*Math.cos(el),dy=Math.sin(az)*Math.cos(el),dz=Math.sin(el),z0=floorH(s.x,s.y)+1.7;let t=.5;while(t<50){const h=H(s.x+dx*t,s.y+dy*t);if(h===-999||z0+dz*t<=h)break;t+=.25}
  if(t>=50)continue;const[X,Y]=proj(s.x+dx*t,s.y+dy*t,z0+dz*t);O.strokeStyle="rgba(212,255,240,.35)";O.lineWidth=1;O.beginPath();O.moveTo(x,y);O.lineTo(X,Y);O.stroke();O.fillStyle="#d4fff0";O.fillRect(X-1.5,Y-1.5,3,3)}}
function dim(a,b,label,u){if(u<=0)return;const A=proj(...a),B=proj(...b),E=[lerp(A[0],B[0],u),lerp(A[1],B[1],u)],n=Math.hypot(B[0]-A[0],B[1]-A[1])||1,tx=-(B[1]-A[1])/n*7,ty=(B[0]-A[0])/n*7;
 O.strokeStyle="#ffb347";O.lineWidth=1.5;O.beginPath();O.moveTo(A[0],A[1]);O.lineTo(...E);for(const q of[A,E]){O.moveTo(q[0]-tx,q[1]-ty);O.lineTo(q[0]+tx,q[1]+ty)}O.stroke();
 if(u>.9){O.font=`300 ${wide?30:21}px "Barlow Condensed",sans-serif`;const w=O.measureText(label).width,cx=(A[0]+B[0])/2,cy=(A[1]+B[1])/2;O.fillStyle="#05080a";O.fillRect(cx-w/2-8,cy-18,w+16,32);O.fillStyle="#ffb347";O.fillText(label,cx-w/2,cy+9)}}

/* ---------- frame ---------- */
const sections=[...document.querySelectorAll("section")];
function words(cov){for(const s of sections){const a=+s.dataset.a,b=+s.dataset.b,o=Math.min(seg(p,a-.002,a+.012),1-seg(p,b-.012,b+.002));s.style.opacity=o;s.style.visibility=o>0?"visible":"hidden"}
 for(const e of document.querySelectorAll("[data-cov]"))e.textContent=Math.round(cov*100)+"%";
 $("#pts").textContent=Math.round(stations.reduce((a,s)=>a+s.cloud.n*s.prog,0)).toLocaleString("en-IN");
 if(inBreak()){const was=Math.round(covAt[3]*100),is=Math.round(cov*100),t=moved?`Station ${moved.i+1} is off its mark. ${is<was?`Down from ${was}%: the new gaps are what nobody sees now.`:is>was?`Up from ${was}%: that spot sees more than our plan did.`:`Still ${was}%, but look at where the gaps moved.`}`:"Drag an amber station. Watch what falls into shadow.";if($("#status").textContent!==t)$("#status").textContent=t}}
let lastDone=0;
function frame(ms){const dt=Math.min(.05,(ms-(frame.l||ms))/1000);frame.l=ms;clock+=dt;p=scroll.step(dt);
 if(!inBreak()&&moved){const s=moved;tamper.reset();s.x=s.hx;s.y=s.hy;scan(s);moved=null}
 tamper.step(dt);setCam(p);follow();
 const range=[[.1,.215],[.235,.285],[.285,.335],[.335,.39]];stations.forEach((s,i)=>s.prog=seg(p,...range[i]));
 const done=stations.filter(s=>s.prog>=1).length;if(done>lastDone)sound.ding(700+done*90);lastDone=done;
 let cov=0;if(moved)cov=coverage(stations);else{const i=stations.findIndex(s=>s.prog<1);cov=i<0?covAt[3]:lerp(i?covAt[i-1]:0,covAt[i],stations[i].prog)}
 const tint=ease(seg(p,.4,.45))*(1-ease(seg(p,.63,.66))*.6),front=p<.52?-30:p>=.625?30:lerp(-23,24,ease(seg(p,.525,.62)));
 /* while a station is off its mark, show only returns: shadows must stay dark */
 const lift=inBreak()?ease(seg(p,.64,.665))*(1-ease(seg(p,.765,.778))):0,sFront=moved||lift>.5?-30:front,pFront=moved||lift>.5?-30:front;
 const cut=p<.79?99:lerp(23,0,ease(seg(p,.795,.85)))+(p>.9?ease(seg(p,.9,.96))*23:0);
 gl.viewport(0,0,cv.width,cv.height);gl.clearColor(.02,.031,.039,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
 gl.useProgram(SF.p);gl.uniformMatrix4fv(SF.u("M"),false,M);gl.uniform1f(SF.u("front"),sFront);gl.uniform1f(SF.u("cut"),cut);gl.uniform1f(SF.u("tint"),tint);gl.bindVertexArray(surf.v);gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_INT,0);
 gl.useProgram(PT.p);gl.uniformMatrix4fv(PT.u("M"),false,M);gl.uniform1f(PT.u("front"),pFront);gl.uniform1f(PT.u("cut"),cut);gl.uniform1f(PT.u("tint"),tint);gl.uniform1f(PT.u("size"),(wide?190:120)*dpr);
 for(const s of stations){const dots=p<.095?-1:s.prog||-1;gl.uniform1f(PT.u("reveal"),moved===s?1.1:dots);gl.bindVertexArray(s.gl.v);gl.drawArrays(gl.POINTS,0,s.cloud.n)}
 O.setTransform(dpr,0,0,dpr,0,0);O.clearRect(0,0,W,Hh);
 /* before the first pulse: the plan, as a photograph would give it */
 const plan=1-seg(p,.085,.115);if(plan>0){O.globalAlpha=plan;const sq=(h,fill)=>{O.fillStyle=fill;O.beginPath();[[-h,-h],[h,-h],[h,h],[-h,h]].forEach(([x,y],i)=>{const q=proj(x,y,0);O[i?"lineTo":"moveTo"](q[0],q[1])});O.fill()};
  sq(HALF,"#8d8370");sq(RIM+.5,"#a69a83");sq(RIM,"#17130e");sq(RIM-TIER,"#080706");
  const r=rng(5);for(let i=0;i<900;i++){const x=(r()-.5)*44,y=(r()-.5)*44;if(Math.max(Math.abs(x),Math.abs(y))<RIM)continue;const q=proj(x,y,0);O.fillStyle=r()<.5?"rgba(40,32,22,.35)":"rgba(230,218,190,.25)";O.fillRect(q[0],q[1],2+r()*4,2+r()*3)}
  const c=proj(0,0,0);O.fillStyle="#8fa29b";O.font='500 18px "Barlow Condensed",sans-serif';O.textAlign="center";O.fillText("depth unknown",c[0],c[1]+5);O.textAlign="start";O.globalAlpha=1}
 if(p>.095&&p<.79){for(const s of stations)if(s.prog>0){beam(s);tripod(s)}}
 const u=ease(seg(p,.845,.88))*(1-seg(p,.9,.915));if(u>0){dim([-RIM,0,2.6],[RIM,0,2.6],rimW.toFixed(1)+" m",u);dim([RIM+2.6,0,0],[RIM+2.6,0,WATER],deep.toFixed(1)+" m",u);
  for(let k=1;wide&&k<=TIERS;k++){const q=proj(-RIM-1,0,-DEPTH*k);if(-DEPTH*k<WATER)break;O.fillStyle="#8fa29b";O.font='500 14px "Barlow Condensed",sans-serif';O.globalAlpha=u;O.fillText("−"+DEPTH*k+" m",q[0]-34,q[1]+4);O.globalAlpha=1}}
 words(cov);ov.style.cursor=tamper.held?"grabbing":inBreak()?"grab":"default";
 requestAnimationFrame(frame)}
function size(){W=innerWidth;Hh=innerHeight;dpr=Math.min(2,devicePixelRatio||1);for(const c of[cv,ov]){c.width=W*dpr;c.height=Hh*dpr}wide=W>860}
addEventListener("resize",size);size();requestAnimationFrame(frame);
$("#snd").onclick=e=>{const on=sound.toggle();e.target.textContent=on?"Sound on":"Sound off";e.target.setAttribute("aria-pressed",on)};
$("#book").onclick=e=>e.target.textContent="Noted. We will write back.";
})();
