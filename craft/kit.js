/* OpusWeb craft kit. Plain JS, no dependencies: paste into the page (tools/build.py does it).
   Scroll is a story timeline, the visitor can break the thing, the thing shows the consequence, then heals. */
const Kit=(()=>{
const clamp=(x,a=0,b=1)=>Math.min(Math.max(x,a),b),lerp=(a,b,t)=>a+(b-a)*t,
 ease=t=>t*t*(3-2*t),smoother=t=>t*t*t*(t*(t*6-15)+10),back=t=>1+2.7*(t-1)**3+1.7*(t-1)**2,
 /* 0..1 progress of p through [a,b] */
 seg=(p,a,b)=>clamp((p-a)/(b-a)),
 rng=s=>()=>((s=(s*16807)%2147483647)/2147483647);

/* Heavy scroll: the page position is a target, the story follows with weight. */
function scroller(rate=3.2){let v=null;return{p:0,step(dt){const max=document.documentElement.scrollHeight-innerHeight,t=max>0?clamp(scrollY/max):0;
 v=v===null?t:v+(t-v)*(1-Math.exp(-dt*rate));return this.p=v}}}

/* Keyframes on the timeline: track([[0,{z:1}],[.2,{z:2}]])(p) */
function track(keys){return p=>{let i=0;while(i<keys.length-2&&p>keys[i+1][0])i++;const[a,A]=keys[i],[b,B]=keys[i+1],u=smoother(seg(p,a,b)),o={};for(const k in A)o[k]=lerp(A[k],B[k],u);return o}}

/* Spring for anything with weight: s={x,v} */
function spring(s,target,dt,K=170,D=16){const n=Math.ceil(dt/.008)||1,h=dt/n;for(let i=0;i<n;i++){s.v+=((target-s.x)*K-s.v*D)*h;s.x+=s.v*h}return s.x}

/* Damage and repair. pick(x,y) returns a breakable thing {dx,dy} or null.
   The visitor drags it off; it stays out for `wait`s (show the consequence), then it is carried home. */
function tamper(el,{pick,onGrab,onDrop,onHome,wait=1.6}){let held=null,start=null,strikes=0;const out=new Set();
 el.addEventListener("pointerdown",e=>{const o=pick(e.clientX,e.clientY);if(!o)return;held=o;start=[e.clientX-o.dx,e.clientY-o.dy];o.state="held";out.add(o);el.setPointerCapture(e.pointerId);onGrab&&onGrab(o)});
 el.addEventListener("pointermove",e=>{if(held){held.dx=e.clientX-start[0];held.dy=e.clientY-start[1]}});
 const release=()=>{if(!held)return;const o=held;held=null;if(Math.hypot(o.dx,o.dy)<24){o.state=null;o.dx=o.dy=0;out.delete(o);return}o.state="out";o.t=0;o.from=[o.dx,o.dy];o.strike=strikes=strikes%3+1;onDrop&&onDrop(o)};
 el.addEventListener("pointerup",release);el.addEventListener("pointercancel",release);
 return{get broken(){return out.size>0},get held(){return held},
  /* keyboard and button route to the same damage */
  pull(o,dx,dy){if(out.has(o))return;out.add(o);o.state="held";o.dx=dx;o.dy=dy;held=o;onGrab&&onGrab(o);release()},
  step(dt){for(const o of out){if(o.state!=="out")continue;o.t+=dt;const u=smoother(seg(o.t,wait,wait+1.3));o.dx=o.from[0]*(1-u);o.dy=o.from[1]*(1-u)-Math.sin(u*Math.PI)*90;
   if(u>=1){o.state=null;o.dx=o.dy=0;out.delete(o);onHome&&onHome(o)}}},
  reset(){for(const o of out){o.state=null;o.dx=o.dy=0}out.clear();held=null}}}

/* Opt-in sound. tick(freq) for mechanisms, ding() for a bell. Never autoplays. */
function audio(){let a=null;const note=(f,dur,vol,type="sine")=>{if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,a.currentTime);g.gain.exponentialRampToValueAtTime(1e-4,a.currentTime+dur);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+dur)};
 return{get on(){return!!a},toggle(){if(a){a.close();a=null}else a=new(window.AudioContext||window.webkitAudioContext)();return!!a},
  tick(f=2200){note(f,.035,.05,"square")},ding(f=880){note(f,1.6,.12);note(f*2.76,.7,.04)}}}

return{clamp,lerp,ease,smoother,back,seg,rng,scroller,track,spring,tamper,audio}})();
