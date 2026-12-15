/* OpusWeb iso: richly detailed 2.5D on canvas 2D. World units, z up.
   The trick: face() hands you a flat 2D plane (a wall, a floor) so any drawing lands in perspective. */
const Iso=(()=>{
const C=.866,S=.5,TAU=Math.PI*2,INK="rgba(52,32,38,.55)";
/* multiply a "#rrggbb" colour by k */
const shade=(h,k)=>{const n=parseInt(h.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};
function pen(g){
 const P=(x,y,z=0)=>[(x-y)*C,(x+y)*S-z];
 const poly=(pts,fill,line=.025,stroke=INK)=>{g.beginPath();pts.forEach((p,i)=>g[i?"lineTo":"moveTo"](...P(...p)));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(line){g.lineWidth=line;g.strokeStyle=stroke;g.stroke()}};
 /* the three visible faces of a box */
 function box(x,y,z,w,d,h,col,{line=.025,top=1.12,left=.92,right=.72}={}){
  poly([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],shade(col,left),line);
  poly([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],shade(col,right),line);
  poly([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],shade(col,top),line)}
 /* draw in the plane of a face. kind: "back" (runs along x, v goes down from z),
    "side" (runs toward the corner along y), "floor" (u along x, v along y) */
 function face(kind,x,y,z,draw){g.save();const o=P(x,y,z);
  if(kind==="back")g.transform(C,S,0,1,...o);else if(kind==="side")g.transform(C,-S,0,1,...o);else g.transform(C,S,-C,S,...o);draw(g);g.restore()}
 function cyl(x,y,z,r,h,col,{line=.025}={}){const[cx,cy]=P(x,y,z),rx=r*1.22,ry=r*.7;g.lineWidth=line;g.strokeStyle=INK;
  const q=g.createLinearGradient(cx-rx,0,cx+rx,0);q.addColorStop(0,shade(col,1.08));q.addColorStop(1,shade(col,.66));g.fillStyle=q;g.beginPath();g.moveTo(cx-rx,cy-h);g.lineTo(cx-rx,cy);g.ellipse(cx,cy,rx,ry,0,Math.PI,0,true);g.lineTo(cx+rx,cy-h);g.fill();g.stroke();g.fillStyle=shade(col,1.18);g.beginPath();g.ellipse(cx,cy-h,rx,ry,0,0,TAU);g.fill();g.stroke()}
 /* a soft blob: sacks, loaves, foliage, heads */
 function blob(x,y,z,rx,ry,col,rot=0,line=.022){const[cx,cy]=P(x,y,z);const q=g.createRadialGradient(cx-rx*.35,cy-ry*.45,0,cx,cy,Math.max(rx,ry)*1.25);q.addColorStop(0,shade(col,1.22));q.addColorStop(1,shade(col,.72));g.fillStyle=q;g.beginPath();g.ellipse(cx,cy,rx,ry,rot,0,TAU);g.fill();if(line){g.lineWidth=line;g.strokeStyle=INK;g.stroke()}}
 function line(a,b,w,col){g.lineWidth=w;g.strokeStyle=col;g.lineCap="round";g.beginPath();g.moveTo(...P(...a));g.lineTo(...P(...b));g.stroke()}
 /* additive light */
 function glow(x,y,z,r,rgb,a){if(a<=0)return;const[cx,cy]=P(x,y,z),q=g.createRadialGradient(cx,cy,0,cx,cy,r);q.addColorStop(0,`rgba(${rgb},${a})`);q.addColorStop(1,`rgba(${rgb},0)`);const o=g.globalCompositeOperation;g.globalCompositeOperation="lighter";g.fillStyle=q;g.beginPath();g.arc(cx,cy,r,0,TAU);g.fill();g.globalCompositeOperation=o}
 /* two-bone joint: returns [elbowX,elbowY,endX,endY] */
 function ik(ax,ay,bx,by,l1,l2,bend){let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||.001;const m=l1+l2-.001;if(d>m){dx*=m/d;dy*=m/d;d=m}d=Math.max(d,Math.abs(l1-l2)+.001);const a=Math.atan2(dy,dx),c=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))))*bend;return[ax+Math.cos(a+c)*l1,ay+Math.sin(a+c)*l1,ax+dx,ay+dy]}
 /* a jointed worker, no face. Local units: hx = forward, hy = height above the floor.
    f: facing (1 right, -1 left). walk: gait phase, amt: 0 standing .. 1 walking. lean, crouch.
    h1/h2: near/far hand targets [hx,hy]. part: "body" | "arms" | "all" (split to put a table between).
    hold(g,x,y): draw something in the near hand. */
 function person(x,y,z,{f=1,walk=0,amt=0,lean=0,crouch=0,h1,h2,head=0,hold,part="all",k=1.38,shirt="#4f7d8c",pants="#3d3441",apron="#f4ead9",skin="#c98a63",hair="#2e1c1c",cap="#f4ead9",swing=0}={}){
  const[cx,cy]=P(x,y,z);g.save();g.translate(cx,cy);g.scale(k*f,k);g.lineCap="round";g.lineJoin="round";
  const bob=Math.abs(Math.cos(walk))*.06*amt,hipY=-.74+crouch*.3-bob,L=lean+amt*.07+crouch*.35,sx=Math.sin(L)*.66,sy=hipY-Math.cos(L)*.66,br=Math.sin(walk*.0+performance.now()/620+x)*.008;
  const limb=(ax,ay,[ex,ey,hx,hy],w1,w2,c)=>{g.strokeStyle=INK;g.lineWidth=w1+.045;g.beginPath();g.moveTo(ax,ay);g.lineTo(ex,ey);g.stroke();g.lineWidth=w2+.045;g.beginPath();g.moveTo(ex,ey);g.lineTo(hx,hy);g.stroke();g.strokeStyle=c;g.lineWidth=w1;g.beginPath();g.moveTo(ax,ay);g.lineTo(ex,ey);g.stroke();g.lineWidth=w2;g.beginPath();g.moveTo(ex,ey);g.lineTo(hx,hy);g.stroke()};
  const leg=(o,dx,c)=>{const ph=walk+o,fx=dx+Math.sin(ph)*.3*amt,fy=-Math.max(0,Math.cos(ph))*.17*amt-.07,J=ik(dx*.6,hipY,fx,fy,.36,.36,-1);limb(dx*.6,hipY,J,.19,.15,c);g.fillStyle="#2a2026";g.beginPath();g.ellipse(J[2]+.07,J[3]+.03,.15,.075,amt*Math.sin(ph)*.25,0,TAU);g.fill()};
  const arm=(near,target)=>{const ax=sx+(near?.04:-.09),ay=sy+.08+br,sw=Math.sin(walk+(near?Math.PI:0))*.42*amt+swing*(near?1:-1)*.3,t=target?[target[0],-target[1]]:[ax+Math.sin(sw)*.62+.04,ay+Math.cos(sw)*.62],J=ik(ax,ay,t[0],t[1],.34,.33,1),c=near?shirt:shade(shirt,.72);limb(ax,ay,J,.17,.12,c);g.strokeStyle=skin;g.lineWidth=.1;g.beginPath();g.moveTo(J[0]+(J[2]-J[0])*.55,J[1]+(J[3]-J[1])*.55);g.lineTo(J[2],J[3]);g.stroke();g.fillStyle=near?skin:shade(skin,.8);g.beginPath();g.arc(J[2],J[3],.085,0,TAU);g.fill();if(near&&hold)hold(g,J[2],J[3])};
  if(part!=="arms"){g.fillStyle="rgba(40,20,20,.28)";g.beginPath();g.ellipse(0,0,.44,.17,0,0,TAU);g.fill();leg(Math.PI,-.12,shade(pants,.75));arm(false,h2);leg(0,.12,pants);
   g.strokeStyle=INK;g.lineWidth=.5;g.beginPath();g.moveTo(0,hipY);g.lineTo(sx,sy+br);g.stroke();g.strokeStyle=shirt;g.lineWidth=.455;g.stroke();g.strokeStyle=shade(shirt,1.25);g.lineWidth=.09;g.beginPath();g.moveTo(-.11,hipY-.06);g.lineTo(sx-.13,sy+.06);g.stroke();
   /* apron, strap and knot, skirt swings with the step */
   const sk=Math.sin(walk)*.07*amt;g.fillStyle=apron;g.strokeStyle=INK;g.lineWidth=.02;g.beginPath();g.moveTo(sx*.75+.02,sy*.75+hipY*.25);g.lineTo(sx*.75+.23,sy*.75+hipY*.25+.02);g.lineTo(.25+sk,hipY+.3);g.quadraticCurveTo(.05+sk,hipY+.37,-.08+sk,hipY+.3);g.closePath();g.fill();g.stroke();g.strokeStyle=shade(apron,.75);g.lineWidth=.045;g.beginPath();g.moveTo(sx*.75+.12,sy*.75+hipY*.25);g.lineTo(sx+.02,sy+.02);g.moveTo(-.2,hipY);g.lineTo(.22,hipY);g.moveTo(-.2,hipY);g.lineTo(-.3+sk,hipY+.14);g.stroke();
   /* neck, head in profile, hair, ear, cap */
   const hx=sx+Math.sin(L+head)*.3+.02,hy=sy-Math.cos(L+head)*.3+br;g.strokeStyle=skin;g.lineWidth=.13;g.beginPath();g.moveTo(sx,sy);g.lineTo(hx,hy);g.stroke();g.translate(hx,hy);g.rotate(head+L*.4);
   g.fillStyle=skin;g.strokeStyle=INK;g.lineWidth=.025;g.beginPath();g.arc(0,0,.21,0,TAU);g.fill();g.stroke();g.beginPath();g.ellipse(.2,.03,.055,.045,0,0,TAU);g.fill();g.fillStyle=hair;g.beginPath();g.arc(-.01,-.01,.22,1.75,4.95);g.quadraticCurveTo(-.02,-.04,-.07,.17);g.fill();g.fillStyle=shade(skin,.85);g.beginPath();g.arc(-.03,.04,.05,0,TAU);g.fill();
   g.fillStyle=cap;g.beginPath();g.moveTo(-.22,-.1);g.quadraticCurveTo(-.3,-.36,-.04,-.33);g.quadraticCurveTo(.2,-.38,.21,-.12);g.closePath();g.fill();g.stroke();
   g.rotate(-head-L*.4);g.translate(-hx,-hy)}
  if(part!=="body")arm(true,h1);
  g.restore()}
 /* rising puffs (flour, steam, smoke) and dust in a lamp cone; pass the clock */
 function puffs(x,y,z,time,{n=7,rgb="235,230,240",rise=1,spread=.3,size=.12,speed=.5,a=.4}={}){for(let i=0;i<n;i++){const u=(time*speed+i/n)%1,[cx,cy]=P(x,y,z),r=size*(.4+u);g.fillStyle=`rgba(${rgb},${a*(1-u)*Math.min(1,u*6)})`;g.beginPath();g.ellipse(cx+Math.sin(i*7.3+u*4)*spread*(.3+u),cy-u*rise,r,r*.8,0,0,TAU);g.fill()}}
 function motes(x,y,z,time,rgb="255,226,160"){const[cx,cy]=P(x,y,z),q=g.createLinearGradient(0,cy,0,cy+2.8),o=g.globalCompositeOperation;q.addColorStop(0,`rgba(${rgb},.16)`);q.addColorStop(1,`rgba(${rgb},0)`);g.globalCompositeOperation="lighter";g.fillStyle=q;g.beginPath();g.moveTo(cx-.2,cy);g.lineTo(cx+.2,cy);g.lineTo(cx+1.5,cy+2.8);g.lineTo(cx-1.5,cy+2.8);g.fill();
  for(let i=0;i<24;i++){const u=(i*.618+time*.025*(1+i%3*.4))%1,w=((i*.381)%1-.5)*(.4+u*2.4);g.fillStyle=`rgba(${rgb},${.55*Math.sin(u*Math.PI)})`;g.beginPath();g.arc(cx+w+Math.sin(time*.7+i)*.08,cy+u*2.6,.018,0,TAU);g.fill()}g.globalCompositeOperation=o}
 return{puffs,motes,g,P,poly,box,face,cyl,blob,line,glow,person,shade}}
/* walk a looping route. stops: [x,y,pauseSeconds,tag]. Spread the result into person():
   {x,y,f,walk,amt} plus at (tag while paused), i (leg index), u (progress of pause or leg) */
function route(stops,speed,time){const legs=stops.map((a,i)=>{const b=stops[(i+1)%stops.length],d=Math.hypot(b[0]-a[0],b[1]-a[1]);return{a,b,d,walk:d/speed}}),face=(a,b)=>((b[0]-a[0])-(b[1]-a[1]))>=0?1:-1;
 let u=time%legs.reduce((n,l)=>n+l.a[2]+l.walk,0),i=0,gone=0;for(const l of legs){const[x,y,wait,tag]=l.a;if(u<wait)return{x,y,at:tag,u:u/wait,i,walk:0,amt:0,f:face(l.a,l.b)};u-=wait;
  if(u<l.walk){const k=u/l.walk;return{x:x+(l.b[0]-x)*k,y:y+(l.b[1]-y)*k,at:null,u:k,i,walk:(gone+k*l.d)*5.2,amt:Math.max(0,Math.min(1,Math.min(k,1-k)*l.d*4)),f:face(l.a,l.b)}}u-=l.walk;gone+=l.d;i++}return{x:stops[0][0],y:stops[0][1],at:null,u:0,i:0,walk:0,amt:0,f:1}}
return{pen,route,shade,C,S}})();
