(()=>{
const{clamp,lerp,ease,smoother,seg,rng}=Kit,$=s=>document.querySelector(s),cv=$("#c"),G=cv.getContext("2d"),TAU=Math.PI*2,sin=Math.sin,cos=Math.cos;
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const W0=11,D=8,FH=4.3;
const layer=document.createElement("canvas"),g=layer.getContext("2d"),A=Iso.pen(g),{P,poly,box,face,cyl,blob,line,glow,person,shade,puffs,motes}=A;
let W,H,dpr,wide,t=0,p=0,now={lit:[0,0,0,0],sky:["#141a44","#3b3470"],night:1,clock:250,dawn:0},bk=0,cups=0,held=0;
function size(){W=innerWidth;H=innerHeight;dpr=Math.min(1.75,devicePixelRatio||1);for(const c of[cv,layer]){c.width=W*dpr;c.height=H*dpr}wide=W>860}addEventListener("resize",size);size();
const INK="rgba(52,32,38,.55)";
const rr=(x,y,w,h,r,fill,ln=.025)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();if(ln){g.lineWidth=ln;g.strokeStyle=INK;g.stroke()}};
const oval=(x,y,a,b,fill,rot=0)=>{g.fillStyle=fill;g.beginPath();g.ellipse(x,y,a,b,rot,0,TAU);g.fill()};
const ln2=(a,b,c,d,col="#7a5a40",w=.04)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap="round";g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
const mix=(a,b,u)=>{const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),p1=h(a),p2=h(b);return"#"+p1.map((v,i)=>Math.round(lerp(v,p2[i],u)).toString(16).padStart(2,"0")).join("")};
const HD=(x,y,z,f,hx,hy,k=1.38)=>{const[a,b]=P(x,y,z);return[a+f*hx*k,b-hy*k]};
const wob=(a,b,s=1)=>sin(t*a)*b*(still?0:s);
const TEA="#a8602a",MILK="#f4ead4";
/* people */
const SK=["#b57a52","#9a6443","#c98a63","#8a5a3c","#a86f48"];
const MASTER={shirt:"#e9e0cc",apron:"#d8cdb4",pants:"#efe6d2",cap:"#b5352f",skin:SK[0],hair:"#3a2a2a"},
 KARTIK={shirt:"#4f8a9a",apron:"#3f7280",pants:"#3d3441",cap:"#2a1c1c",skin:SK[2],hair:"#2a1c1c"},
 MASHI={shirt:"#c0453c",apron:"#a8372f",pants:"#c0453c",cap:"#c0453c",skin:SK[1],hair:"#d8d4cc"},
 CHOTU={shirt:"#d9a441",apron:"#b8862e",pants:"#3a4c6a",cap:"#2a1c1c",skin:SK[3],hair:"#2a1c1c"},
 DIDA={shirt:"#5d8a5a",apron:"#f1e6cc",pants:"#5d8a5a",cap:"#5d8a5a",skin:SK[4],hair:"#4a3a3a"},
 PORTER={shirt:"#8a5a74",apron:"#6a4058",pants:"#4a3a50",cap:"#e8dcc0",skin:SK[1],hair:"#2a1c1c"};

/* ---------- things held, drawn in a worker's local units ---------- */
function kettleShape(x,y,s,tilt,f,col="#c4c8ce",soot=.5){g.save();g.translate(x,y);g.scale(f*s,s);g.rotate(tilt*f);g.lineJoin="round";
 g.strokeStyle=INK;g.lineWidth=.025/s;
 g.fillStyle=col;g.beginPath();g.moveTo(.2,-.28);g.lineTo(.56,-.52);g.lineTo(.6,-.46);g.lineTo(.26,-.1);g.closePath();g.fill();g.stroke();
 g.strokeStyle="#3a3036";g.lineWidth=.06;g.beginPath();g.arc(0,-.38,.3,Math.PI*1.08,Math.PI*1.95);g.stroke();
 const q=g.createLinearGradient(-.32,0,.32,0);q.addColorStop(0,"#eef0f2");q.addColorStop(.5,col);q.addColorStop(1,"#7e848c");g.fillStyle=q;g.strokeStyle=INK;g.lineWidth=.025/s;
 g.beginPath();g.moveTo(-.2,-.5);g.quadraticCurveTo(-.4,-.2,-.3,0);g.lineTo(.3,0);g.quadraticCurveTo(.4,-.2,.2,-.5);g.closePath();g.fill();g.stroke();
 const sq=g.createLinearGradient(0,-.15,0,0);sq.addColorStop(0,"rgba(30,20,20,0)");sq.addColorStop(1,`rgba(30,20,20,${soot})`);g.fillStyle=sq;g.fillRect(-.3,-.15,.6,.15);
 oval(0,-.5,.2,.06,"#aeb4bb");g.stroke();oval(0,-.56,.06,.04,"#3a3036");g.restore()}
function cupShape(x,y,s=1,lvl=1,steam=false){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle="#b5603a";g.strokeStyle=INK;g.lineWidth=.02/s;g.beginPath();g.moveTo(-.1,-.2);g.lineTo(.1,-.2);g.lineTo(.068,0);g.quadraticCurveTo(0,.02,-.068,0);g.closePath();g.fill();g.stroke();g.fillStyle="rgba(255,225,190,.3)";g.fillRect(-.085,-.12,.03,.1);
 oval(0,-.2,.1,.035,"#8a4a26");if(lvl>0)oval(0,-.2,.085,.027,TEA);g.restore();
 if(steam&&!still&&lvl>0)for(let i=0;i<3;i++){const u=(((t*.6+i/3+x*3)%1)+1)%1;oval(x+sin(u*6+i)*.05,y-.25-u*.5*s,.035+u*.05,.03+u*.04,`rgba(245,240,250,${.35*(1-u)})`)}}
const holdKettle=(tilt=0,s=1)=>(gg,x,y)=>kettleShape(x-.03,y+.18,s,tilt,1);
const holdCup=(lvl=1)=>(gg,x,y)=>cupShape(x+.05,y+.17,1.15,lvl,true);
const holdFan=(a)=>(gg,x,y)=>{g.save();g.translate(x+.04,y);g.rotate(a);g.fillStyle="#d9b46a";g.strokeStyle=INK;g.lineWidth=.025;g.beginPath();g.moveTo(0,0);g.lineTo(.34,-.3);g.quadraticCurveTo(.62,0,.34,.3);g.closePath();g.fill();g.stroke();g.strokeStyle="#8a6a34";g.lineWidth=.02;for(let i=-2;i<3;i++){g.beginPath();g.moveTo(0,0);g.lineTo(.34+.13,i*.1);g.stroke()}g.restore()};
const holdPestle=(gg,x,y)=>{rr(x-.05,y-.04,.12,.7,.05,"#a39b8d")};
const holdPaper=(lift)=>(gg,x,y)=>{g.fillStyle="#efe8d6";g.strokeStyle=INK;g.lineWidth=.02;g.beginPath();g.moveTo(x,y+.1);g.lineTo(x+.04,y-.85);g.lineTo(x+.62,y-.9);g.lineTo(x+.6,y+.05);g.closePath();g.fill();g.stroke();g.fillStyle="rgba(40,30,30,.55)";for(let i=0;i<7;i++)g.fillRect(x+.1,y-.75+i*.11,.4,.035);g.fillStyle="#222";g.fillRect(x+.08,y-.84,.46,.1)};
const holdTray=(n,lvl=1)=>(gg,x,y)=>{rr(x-.2,y,.9,.06,.02,"#b9bcc2");for(let i=0;i<n;i++)cupShape(x-.05+i*.22,y,1.1,lvl)};
const holdTong=(gg,x,y)=>{ln2(x,y,x+.62,y-.05,"#7a7d84",.07)};
const holdLadle=(a)=>(gg,x,y)=>{ln2(x,y,x+.5*cos(a),y+.5*sin(a)+.0,"#8a6a44",.06);oval(x+.5*cos(a),y+.5*sin(a),.1,.07,"#bfc3ca")};
const holdCan=(tilt)=>(gg,x,y)=>{g.save();g.translate(x,y+.15);g.rotate(tilt);rr(-.2,-.4,.4,.52,.06,"#d6dade");rr(-.22,-.48,.44,.1,.04,"#aeb3b9");g.restore()};
const holdRag=(gg,x,y)=>{oval(x+.05,y+.03,.14,.1,"#e8e0cd")};

/* ---------- walls and rooms ---------- */
function room(zf,{wall,floor,paper,tile=false,open=false}){
 box(-.45,-.45,zf-.35,W0+.45,D+.45,.35,"#8a5a4a");
 face("floor",0,0,zf,()=>{g.fillStyle=floor;g.fillRect(0,0,W0,D);const r=rng(7+(zf|0)+3);
  if(tile){for(let i=0;i<W0*2;i++)for(let j=0;j<D*2;j++){g.fillStyle=(i+j)%2?"rgba(255,235,210,.13)":"rgba(70,25,20,.14)";g.fillRect(i*.5+.02,j*.5+.02,.46,.46)}}
  else{for(let j=0;j<16;j++){g.fillStyle=`rgba(40,15,10,${.05+r()*.12})`;g.fillRect(0,j*.5,W0,.46);let x=r()*3;while(x<W0){g.fillStyle="rgba(40,15,10,.35)";g.fillRect(x,j*.5,.03,.5);x+=1.5+r()*2.5}}}
  for(let i=0;i<50;i++){g.fillStyle=`rgba(20,10,10,${.04+r()*.08})`;g.beginPath();g.ellipse(r()*W0,r()*D,.1+r()*.4,.06+r()*.2,r()*3,0,TAU);g.fill()}
  g.fillStyle="rgba(30,10,25,.22)";g.fillRect(0,0,W0,.35);if(!open)g.fillRect(0,0,.35,D)});
 for(const[kind,x,y,len,k]of[["back",0,0,W0,1],["side",0,D,D,.82]]){if(open&&kind==="side")continue;
  face(kind,x,y,zf+FH-.35,()=>{const h=FH-.35;g.fillStyle=shade(wall,k);g.fillRect(0,0,len,h);paper&&paper(g,len,h,kind);
   const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,"rgba(30,10,30,.38)");q.addColorStop(.3,"rgba(30,10,30,0)");q.addColorStop(1,"rgba(255,220,180,.06)");g.fillStyle=q;g.fillRect(0,0,len,h);
   g.fillStyle="#5d3a35";g.fillRect(0,h-.14,len,.14);g.fillRect(0,0,len,.1);g.strokeStyle="rgba(52,32,38,.6)";g.lineWidth=.03;g.strokeRect(0,0,len,h)})}
 if(!open){box(-.45,-.45,zf,.45,D+.45,FH-.35,"#b4604a");for(let z=.1;z<FH-.5;z+=.36)line([-.45,D,zf+z],[0,D,zf+z],.03,"rgba(80,30,20,.6)")}
 else{box(-.45,-.45,zf,.45,.9,FH-.35,"#b4604a");box(-.45,D-.5,zf,.45,.95,FH-.35,"#b4604a")}
 box(0,-.45,zf,W0,.45,FH-.35,"#c46d53");
 for(let z=.1;z<FH-.5;z+=.36)line([W0,-.45,zf+z],[W0,0,zf+z],.03,"rgba(80,30,20,.6)")}
function windowAt(u,v,w,h,sky,shut=true){rr(u-.12,v-.12,w+.24,h+.24,.06,"#6f4438");const q=g.createLinearGradient(0,v,0,v+h);q.addColorStop(0,sky[0]);q.addColorStop(1,sky[1]);rr(u,v,w,h,.02,q);
 const r=rng(u*97|0);if(now.night>.3)for(let i=0;i<8;i++){g.fillStyle="rgba(255,246,220,.8)";g.fillRect(u+r()*w,v+r()*h*.6,.035,.035)}
 g.fillStyle="#8a5a48";g.fillRect(u+w/2-.04,v,.08,h);g.fillRect(u,v+h/2-.04,w,.08);rr(u-.2,v+h+.1,w+.4,.14,.03,"#a9735a");
 if(shut){for(const s of[-1,1]){const sx=s<0?u-w*.42:u+w+.02;rr(sx,v-.1,w*.4,h+.2,.02,"#3f7a5a");for(let k=0;k<h/.11;k++){g.fillStyle="rgba(10,40,25,.35)";g.fillRect(sx+.03,v-.06+k*.11,w*.4-.06,.04)}}}}
function shelf(u,v,len,items,seed){const r=rng(seed);rr(u,v,len,.09,.02,"#8a5539");for(let x=u+.12;x<u+len-.3;){const k=items[Math.floor(r()*items.length)];
  if(k==="jar"){const h=.34+r()*.22;rr(x,v-h,.3,h,.08,["#d9a441","#8db8a8","#c9605a","#e8dcc0","#a8602a"][r()*5|0]);rr(x+.04,v-h-.07,.22,.08,.02,"#7a4a3a");rr(x+.06,v-h*.6,.18,.16,.02,"#fbf1dd",0);x+=.38}
  else if(k==="tin"){const h=.3+r()*.2;rr(x,v-h,.3,h,.03,["#c9605a","#3f6fa0","#d9a441","#5d8a5a"][r()*4|0]);g.fillStyle="#f4ead4";g.fillRect(x+.04,v-h*.7,.22,h*.28);x+=.38}
  else if(k==="cups"){for(let i=0;i<4;i++){rr(x+i*.04,v-.1-i*.1,.24,.1,.03,"#b5603a")}x+=.4}
  else if(k==="glass"){for(let i=0;i<3;i++){rr(x+i*.15,v-.26,.12,.26,.02,"rgba(220,240,250,.55)");rr(x+i*.15+.01,v-.14,.1,.13,.01,"rgba(168,96,42,.8)",0)}x+=.55}
  else if(k==="biscuit"){rr(x,v-.45,.4,.45,.08,"rgba(225,240,245,.5)");for(let i=0;i<4;i++)oval(x+.2,v-.1-i*.08,.15,.04,"#d99b4a");rr(x-.01,v-.52,.42,.08,.03,"#c9605a");x+=.5}
  else if(k==="pot"){rr(x+.05,v-.22,.26,.22,.03,"#b5623f");for(let i=0;i<6;i++)oval(x+.18+(r()-.5)*.36,v-.32-r()*.26,.11,.07,["#4f8a58","#67a266","#3f7049"][r()*3|0],r()*3);x+=.55}
  else{const c=["#c98a45","#d9a05a"][r()*2|0];oval(x+.24,v-.17,.25,.17,c);x+=.56}}}
function bulb(x,y,z,on,len=1){line([x,y,z+len],[x,y,z+.15],.02,"#2a1c24");const[cx,cy]=P(x,y,z);oval(cx,cy+.03,.1,.12,on?"#fff3c4":"#8b8390");if(on)glow(x,y,z,1.2,"255,230,150",.5)}
function lamp(x,y,z,on,len=1){line([x,y,z+len],[x,y,z+.15],.025,"#3a2630");const[cx,cy]=P(x,y,z);g.fillStyle="#2f5a62";g.beginPath();g.moveTo(cx-.32,cy);g.quadraticCurveTo(cx,cy-.55,cx+.32,cy);g.closePath();g.fill();oval(cx,cy+.02,.12,.09,on?"#fff3c4":"#8b8390")}
function sack(x,y,z,col="#e4d3ae",txt="",s=1){blob(x,y,z+.42*s,.5*s,.56*s,col);blob(x,y,z+.98*s,.2*s,.13*s,mix(col,"#000000",.1));line([x-.12,y+.12,z+.9*s],[x+.12,y-.12,z+.9*s],.05,"#9c6440");if(txt){const[cx,cy]=P(x,y,z+.42*s);g.fillStyle="#a8372f";g.font=`${.2*s}px Georgia`;g.textAlign="center";g.fillText(txt,cx,cy+.06);g.textAlign="start"}}
function bhar3(x,y,z,n,rows=1){for(let k=0;k<rows;k++)for(let i=0;i<n;i++)cyl(x+i*.26,y+k*.3,z,.12,.2,"#b5603a",{line:.015})}
function bharTower(x,y,z,h){for(let i=0;i<h;i++){cyl(x,y,z+i*.09,.13,.14,i%2?"#b5603a":"#c06b42",{line:.014})}}
function calendar(u,v,col,txt){rr(u,v,.7,.9,.03,"#f4ead4");rr(u+.05,v+.05,.6,.5,.02,col);g.fillStyle="#7a2f34";g.font=".11px Georgia";g.fillText(txt,u+.1,v+.72)}
function strand(u,v,n,col,len=.16){ln2(u,v,u,v+.12,"#6b5030",.02);for(let i=0;i<n;i++)oval(u+((i%2)-.5)*.12,v+.2+i*len,.1,.09,col)}
function radio(x,y,z,on){box(x,y,z,.6,.3,.4,"#6a4a34");box(x+.05,y+.28,z+.05,.5,.04,.3,"#d9c9a0",{line:.01});
 if(on&&!still)for(let i=0;i<3;i++){const u=(t*.7+i/3)%1,[cx,cy]=P(x+.3,y+.15,z+.4);g.strokeStyle=`rgba(255,235,190,${.5*(1-u)})`;g.lineWidth=.03;g.beginPath();g.arc(cx,cy-.1,.15+u*.5,-2.4,-.7);g.stroke()}
 if(on&&!still){const[cx,cy]=P(x+.3,y+.15,z+.7);g.fillStyle="#ffe4a8";g.font=".24px Georgia";const u=(t*.5)%1;g.globalAlpha=1-u;g.fillText("♪",cx+u*.5,cy-u*.8);g.globalAlpha=1}}
function fanCeil(x,y,z,s=1){line([x,y,z+.5],[x,y,z],.03,"#3a2a2a");const[cx,cy]=P(x,y,z),a=still?0:t*9;oval(cx,cy,.1,.07,"#3a2a2a");for(let i=0;i<3;i++){const b=a+i*TAU/3;g.strokeStyle="#8a8d94";g.lineWidth=.1;g.lineCap="round";g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+cos(b)*s*1.1,cy+sin(b)*s*.65);g.stroke()}
 g.fillStyle="rgba(255,255,255,.06)";g.beginPath();g.ellipse(cx,cy,s*1.15,s*.68,0,0,TAU);g.fill()}
function crow(cx,cy,s,fl){g.save();g.translate(cx,cy);g.scale(s,s);g.fillStyle="#1d1a22";g.beginPath();g.ellipse(0,0,.2,.11,-.2,0,TAU);g.fill();g.beginPath();g.arc(.2,-.08,.08,0,TAU);g.fill();g.fillStyle="#6a6040";g.beginPath();g.moveTo(.27,-.09);g.lineTo(.4,-.06);g.lineTo(.27,-.04);g.fill();if(fl){g.strokeStyle="#1d1a22";g.lineWidth=.07;g.beginPath();g.moveTo(-.03,-.03);g.quadraticCurveTo(-.15,-.35*fl,-.3,-.22*fl);g.stroke()}else{g.fillStyle="#1d1a22";g.beginPath();g.moveTo(-.2,0);g.lineTo(-.4,.05);g.lineTo(-.2,.06);g.fill()}g.restore()}
function dog(x,y,z,sleeping,col="#d9913f"){const br=sin(t*1.8)*.03;blob(x,y,z+.22,.5,.27+br,col);blob(x+.42,y,z+.3,.22,.2,mix(col,"#ffffff",.08));const[cx,cy]=P(x+.42,y,z+.45);for(const d of[-.13,.1]){g.fillStyle=mix(col,"#000000",.2);g.beginPath();g.moveTo(cx+d-.08,cy+.05);g.lineTo(cx+d,cy-.16);g.lineTo(cx+d+.08,cy+.05);g.fill()}
 const[tx,ty]=P(x-.4,y,z+.2),fl=sin(t*(sleeping?1.3:6))*(sleeping?.1:.3);g.strokeStyle=col;g.lineWidth=.12;g.lineCap="round";g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(tx-.4,ty+.05,tx-.5,ty-.25+fl);g.stroke();
 if(sleeping)for(let i=0;i<3;i++){const k=(t*.35+i/3)%1,[zx,zy]=P(x+.5,y,z+.6);g.fillStyle=`rgba(255,240,220,${.6*(1-k)})`;g.font=`${.18+k*.18}px Georgia`;g.fillText("z",zx+k*.5,zy-k*.8)}}

/* ---------- FLOOR 0: the godown. Coal, milk, ginger ---------- */
const COALP=()=>ease(seg(p,.1,.22));
function godown(z){room(z,{wall:"#62737a",floor:"#8f7a6e",paper:(g,len,h)=>{const r=rng(len*31|0);for(let v=0,row=0;v<h;v+=.5,row++)for(let u=-(row%2)*.5;u<len;u+=1.05){g.fillStyle=`rgba(${r()<.5?"255,235,215":"20,5,20"},${.04+r()*.14})`;g.beginPath();g.roundRect(u+.04,v+.04,.96,.42,.12);g.fill()}
  for(let i=0;i<9;i++){g.fillStyle="rgba(70,40,30,.2)";g.beginPath();g.ellipse(r()*len,h*.7+r()*h*.3,.4+r()*.5,.2+r()*.3,0,0,TAU);g.fill()}}});
 face("back",0,0,z+3.95,()=>{
  shelf(.5,1.35,3.6,["jar","tin"],3);shelf(.5,2.4,3.6,["jar","tin","jar"],9);shelf(7,1.5,3.6,["tin","jar","cups"],5);shelf(7,2.6,3.6,["jar","cups","tin"],15);
  windowAt(4.8,.55,1.2,.95,now.sky);
  for(let i=0;i<5;i++)strand(4.3+i*.55,1.8,3+(i%3),["#c0453c","#d9a441","#e8dcc0","#5d8a5a","#c0453c"][i]);
  calendar(5.6,1.7,"#3f6fa0","DEC");calendar(10.3,.4,"#c9605a","FRI");
  ln2(0,.6,W0,.55,"#5a6870",.12);ln2(0,.62,W0,.57,"rgba(255,255,255,.18)",.03);
  rr(4.6,2.5,.9,.7,.03,"#f4ead4");g.fillStyle="#7a2f34";g.font=".11px Georgia";g.fillText("CUPS TODAY",4.67,2.78);for(let i=0;i<Math.floor(cups/5)&&i<18;i++){const bx=4.68+(i%9)*.09,by=2.9+Math.floor(i/9)*.11;ln2(bx,by,bx,by+.08,"#222",.02)}
  g.fillStyle="#d9a441";g.beginPath();g.arc(1.3,.3,.16,0,TAU);g.fill();ln2(1.3,.3,1.3,.8,"#9c6440",.03);
  for(let i=0;i<7;i++)oval(.8+i*.16,.18,.05,.07,"#e8c24c");
 });
 face("side",0,D,z+3.95,()=>{rr(.3,.4,1.2,1.7,.5,"#2a1c24");for(let i=0;i<6;i++){rr(.35+i*.18,1.8+ (i%2?0:0)-i*.2+.4,.4,.06,.01,"#6a4a34",0)}
  shelf(2.2,1.4,2.2,["tin","jar"],11);radio(2.5,.1,0,false);
  ln2(4.6,.5,7.5,.5,"#5a4a40",.03);for(const[u,c,w]of[[5,"#c0453c",.55],[5.8,"#e8dcc0",.5],[6.5,"#4f8a9a",.5]]){g.fillStyle=c;g.beginPath();g.moveTo(u,.5);g.lineTo(u+w,.5);g.lineTo(u+w+.04*sin(t*1.2+u),1.5);g.lineTo(u+.04,1.5);g.fill()}
  rr(5.2,1.9,1.2,1,.05,"#6f4438");rr(5.3,2,1,.8,.02,"#f1ddb6");oval(5.8,2.5,.25,.18,"#c98a45");
  for(let i=0;i<4;i++)oval(.8+i*.15,3.2,.05,.07,"#e8c24c");
 });
 /* barrels, crates, chests, sacks */
 for(const[x,y]of[[1,1.2],[2.2,1]]){cyl(x,y,z,.46,1.1,"#9c6440");for(const h of[.25,.8]){const[cx,cy]=P(x,y,z+h);g.strokeStyle="#4a3a40";g.lineWidth=.07;g.beginPath();g.ellipse(cx,cy,.58,.33,0,0,Math.PI);g.stroke()}}
 for(const[x,y,dz,tx]of[[3.2,.4,0,"ASSAM"],[4.3,.4,0,"CTC"],[3.7,.4,.78,"DOOARS"]]){box(x,y,z+dz,1,.8,.78,"#b98450");face("back",x,y+.8,z+dz+.78,()=>{g.fillStyle="#3a2a24";g.font=".18px Georgia";g.textAlign="center";g.fillText(tx,.5,.35);g.textAlign="start";g.fillRect(.08,.5,.84,.03)})}
 sack(9.6,.9,z,"#e4d3ae","CHINI");sack(10.4,1.6,z,"#d9c9a0","CHINI",.9);sack(9.3,1.8,z,"#c9b48a","CHA");
 for(const[x,y,dz]of[[1,3.1,0],[2.05,3.1,0],[1.5,3.1,.8]]){box(x,y,z+dz,1,.9,.8,"#c9a06a");for(let i=0;i<4;i++)for(let j=0;j<3;j++)cyl(x+.2+i*.2,y+.2+j*.2,z+dz+.8,.08,.12,"#b5603a",{line:.01});line([x,y+.9,z+dz+.1],[x+1,y+.9,z+dz+.7],.05,"#7a4f30")}
 for(let i=0;i<14;i++){const r=rng(i+9);blob(1+r()*1.4,5.2+r()*1.2,z+.12,.16+r()*.14,.1,"#2a2428",0,.01)}
 for(let j=0;j<3;j++)for(let i=0;i<4-j;i++){box(.4+i*.62,6.6,z+j*.3,.6,.9,.28,"#8a5539");blob(.7+i*.62,6.65,z+j*.3+.14,.13,.1,"#e3b877")}
 /* water drum and brass pot */
 cyl(10.2,3.6,z,.55,1,"#3f6fa0");rr2tap(10.2,4.2,z);for(const x of[9.2]){cyl(x,3.8,z,.25,.4,"#d9a441");cyl(x+.3,4.2,z,.18,.3,"#d9a441")}
 /* milk cans */
 for(const[x,y]of[[8.8,.7],[9.45,.7]])canAt(x,y,z);
 box(2.4,1.7,z,1,.7,.78,"#7a5a3a");radio(2.6,1.8,z+.78,true);
 /* the hearth: sigri coal basket */
 const heat=COALP();for(let i=0;i<10;i++){const r=rng(i+3);blob(3.3+(r()-.5)*.9,3+(r()-.5)*.7,z+.1+r()*.1,.12,.1,"#2a2428",0,.01)}
 cyl(3.3,3,z,.55,.5,"#6a625a");oval(...P(3.3,3,z+.5),.44,.26,"#2a1c1c");
 for(let i=0;i<9;i++){const r=rng(i+40),[cx,cy]=P(3.3+(r()-.5)*.55,3+(r()-.5)*.35,z+.55);oval(cx,cy,.1,.065,`rgb(${lerp(40,255,heat*(.6+.4*sin(t*3+i)))|0},${lerp(30,120,heat)|0},${lerp(30,40,heat)|0})`)}
 glow(3.3,3,z+.7,2.8*heat+.1,"255,120,40",.55*heat);
 if(!still&&heat>.1)for(let i=0;i<10;i++){const u=(t*(.7+(i%4)*.15)+i*.31)%1,[cx,cy]=P(3.3,3,z+.6);g.globalCompositeOperation="lighter";oval(cx+sin(i*7+u*5)*.4*u,cy-u*1.8,.03,.03,`rgba(255,${150+i*9},60,${(1-u)*heat})`);g.globalCompositeOperation="source-over"}
 puffs(3.3,3,z+.9,t,{rise:1.5,n:5,rgb:"150,140,150",speed:.3,size:.14,a:.3*heat});
 /* Kartik fans the coal, crouched, wrist flicking */
 {const fl=sin(t*13),w=still?0:fl;person(2.4,3.7,z,{...KARTIK,f:1,crouch:.75,lean:.3,head:.3,h1:[.78,.56+w*.1],h2:[.35,.3],hold:holdFan(w*.5-.2),k:1.15});
  if(!still)puffs(3.3,3.1,z+.7,t*3,{rise:.7,n:4,rgb:"210,200,200",speed:.7,size:.1,a:.25*heat})}
 /* mortar and pestle: Mashi pounds ginger */
 {const pound=!still?Math.abs(sin(t*4.4)):0;cyl(6.4,5.2,z,.38,.5,"#9a948a");oval(...P(6.4,5.2,z+.5),.3,.17,"#6a6458");oval(...P(6.4,5.2,z+.5),.24,.13,"#c9a06a");
  person(5.65,5.35,z,{...MASHI,f:1,crouch:.9,lean:.22,head:.2,h1:[.58,.78+pound*.42],h2:[.42,.5],hold:holdPestle,k:1.3});
  if(!still)for(let i=0;i<4;i++){const u=(t*2.2+i*.37)%1,[cx,cy]=P(6.4,5.2,z+.55);oval(cx+(i-1.5)*.1*u*2,cy-u*(.6+.2*(i%2))+u*u*.5,.03,.03,i%2?"#e0c070":"#5d8a5a")}
  for(let i=0;i<3;i++)blob(7.2+i*.2,5.9,z+.1,.11,.08,"#e3c8a0",0,.01),oval(...P(7.8,5.4,z+.05),.06,.03,"#5d8a5a")}
 /* the rope, the hoist, the porter */
 {const haul=seg(p,.255,.37),busy=haul>0&&haul<1;
  if(busy){const c=(p*220+t*3)%TAU;person(9.3,5.9,z,{...PORTER,f:-1,lean:-.12+sin(c)*.1,crouch:.12+sin(c)*.12,head:-.45,h1:[.4,1.75+sin(c)*.4],h2:[.4,1.75-sin(c)*.4]})}
  else person(9.3,5.9,z,{...PORTER,f:-1,h1:[.3,1.0],h2:[.2,.95],head:wob(.8,.1)})}
 /* the dog, the mouse, the radio, the bulb */
 dog(7.4,7.1,z,true);
 {const u=(t*.13)%1;if(u<.45){const x=lerp(10,4.5,u/.45),[cx,cy]=P(x,7.3+sin(u*40)*.12,z+.1);oval(cx,cy,.16,.09,"#8b8390");oval(cx-.15,cy-.03,.08,.06,"#9a92a0");g.strokeStyle="#8b8390";g.lineWidth=.03;g.beginPath();g.moveTo(cx+.15,cy);g.quadraticCurveTo(cx+.3,cy-.1+sin(t*20)*.05,cx+.45,cy);g.stroke()}}

 for(const[x,y]of[[6.2,1.1],[6.8,1.3]])box(x,y,z,.5,.5,.3,"#c9a06a");
 glow(5,3,z+2.9,4.5,"255,190,110",.3*now.lit[0]);bulb(5,3,z+3.1,now.lit[0]>.5,.9);motes(5,3,z+3.1,t);if(now.lit[0]>.5)bulb(8.6,3.4,z+3.1,true,.9);
 /* spiders: a web in the corner */
 g.strokeStyle="rgba(240,240,250,.35)";g.lineWidth=.012;const[wx,wy]=P(0,0,z+3.95);for(let i=0;i<6;i++){g.beginPath();g.moveTo(wx,wy);g.lineTo(wx+(i-2.5)*.22+.5,wy+.85);g.stroke()}
}
function rr2tap(x,y,z){line([x,y,z+.5],[x+.3,y,z+.4],.07,"#b9a050")}
function canAt(x,y,z,lift=0){cyl(x,y,z+lift,.3,.7,"#d6dade");cyl(x,y,z+lift+.7,.22,.12,"#c6cacf");cyl(x,y,z+lift+.82,.12,.1,"#aeb3b9")}

/* ---------- FLOOR 1: the stall ---------- */
const STOVE=[5,1.4],STOVE2=[7,1.4],TAVA=[9.2,1.4],MST=[4.7,2.1],CHT=[.95,3.7];
function stoveAt(x,y,z,heat,rise=1){cyl(x,y,z,.52,.62,"#a9543f");g.fillStyle="#2a1c1c";const[cx,cy]=P(x,y,z+.62);oval(cx,cy,.4,.22,"#2a1c1c");
 if(heat>0){glow(x,y,z+.7,2,"255,120,40",.5*heat);if(!still)for(let i=0;i<5;i++){const f=(.2+abs(sin(t*8+i*2.1))*.3)*heat;g.fillStyle=i%2?"rgba(255,190,70,.9)":"rgba(255,130,40,.85)";g.beginPath();g.moveTo(cx-.3+i*.15,cy+.02);g.quadraticCurveTo(cx-.3+i*.15+sin(t*9+i)*.05,cy-f*1.5,cx-.2+i*.15,cy+.02);g.fill()}}
 const[mx,my]=P(x,y-.05,z+.25);oval(mx,my,.19,.12,"#1a1214")}
const abs=Math.abs;
function stall(z){room(z,{wall:"#dbab45",floor:"#b4553d",tile:true,open:true,paper:(g,len,h,kind)=>{g.fillStyle="#3f6fa0";g.fillRect(0,h*.58,len,h*.42);g.fillStyle="rgba(255,255,255,.35)";g.fillRect(0,h*.58,len,.07);const r=rng(len|0);for(let i=0;i<26;i++){g.fillStyle=`rgba(255,240,220,${.1+r()*.2})`;g.beginPath();g.ellipse(r()*len,r()*h,.2+r()*.5,.1+r()*.3,r()*3,0,TAU);g.fill()}for(let i=0;i<16;i++){g.fillStyle="rgba(90,50,30,.2)";g.fillRect(r()*len,h*.58+r()*h*.4,.02,.2+r()*.3)}}});
 const dawn=now.dawn,hot=bk>0?(sin(clamp(1-bk/4)*3)*.5+.5)*.0+.15:1;
 /* back wall */
 face("back",0,0,z+3.95,()=>{
  shelf(.4,1.3,3.4,["biscuit","jar","biscuit","tin"],21);shelf(.4,2.4,3.4,["cups","glass","tin"],23);
  rr(3.9,.3,1.7,1.3,.06,"#8a3f2c");rr(4,.4,1.5,1.1,.04,"#e8c24c");
  /* the shrine: picture, garland, diya */
  rr(4.35,.55,.8,.85,.05,"#2c2a5a");oval(4.75,.85,.16,.18,"#4a74c0");g.strokeStyle="#e8c24c";g.lineWidth=.04;g.beginPath();g.arc(4.75,.85,.25,Math.PI*1.1,Math.PI*1.9);g.stroke();for(let i=0;i<4;i++)ln2(4.75,1.0,4.75+(i-1.5)*.12,1.2+(i%2)*.05,"#c0453c",.04);
  for(let i=0;i<9;i++)oval(4.3+i*.1,1.45+sin(i*.9)*.09,.06,.06,i%2?"#f2a23a":"#e8c24c");
  rr(4.2,1.55,1.1,.07,.02,"#6f4438");oval(4.75,1.52,.08,.04,"#e0a070");oval(4.75,1.46+wob(9,.01),.025,.05+wob(13,.012),"#ffd66a");
  for(let i=0;i<2;i++){ln2(5.05+i*.08,1.52,5.05+i*.08,1.15,"#8a5a34",.025)}
  /* rate board */
  rr(6.2,.35,2.6,1.9,.06,"#27352f");g.fillStyle="#f4ead4";g.font=".24px 'Alfa Slab One',Georgia";g.fillText("BAKUL LANE CHA",6.35,.72);g.font=".19px Georgia";["bhar cha        10","lebu cha          8","toast             15","ghugni          20"].forEach((s,i)=>g.fillText(s,6.4,1.12+i*.28));
  /* clock, always the real story time */
  rr(9.6,.35,1,1,.5,"#fbf1dd");const m=now.clock;for(const[a,l]of[[(m/60%12)/12,.24],[(m%60)/60,.38]])ln2(10.1,.85,10.1+sin(a*TAU)*l,.85-cos(a*TAU)*l,"#222",.03);
  /* banana bunch, packets curtain */
  ln2(.5,.3,3.4,.38,"#6b5030",.03);for(let k=0;k<3;k++)for(let i=0;i<6;i++){g.fillStyle="#e8c24c";g.save();g.translate(1+k*.45+i*.02,.5+i*.07);g.rotate(.4+i*.05);g.beginPath();g.ellipse(0,0,.05,.18,0,0,TAU);g.fill();g.restore()}
  for(let i=0;i<14;i++){strand(6.4+i*.28,2.35,2,["#c0453c","#3f6fa0","#e8c24c","#5d8a5a"][i%4],.2)}
  calendar(9.9,1.6,"#c0453c","SAT");
  rr(.45,2.9,.01,.01,0,"#000",0);
 });
 /* floor shadow and counter along the open front */
 box(-.9,1.2,z,1.3,5.6,1.05,"#7a4a34");face("back",-.9,6.8,z+1.05,()=>{for(let i=0;i<5;i++)rr(.1+i*.24,.1,.2,.8,.03,"#8d5a40")});box(-1,1.1,z+1.05,1.5,5.8,.1,"#d9b07a");
 line([-1,1.1,z+1.2],[-1,6.9,z+1.2],.03,"rgba(255,255,255,.25)");
 /* stoves: A boil, B hot water, tava */
 stoveAt(...STOVE,z,bk>0?.2:1);stoveAt(...STOVE2,z,.85);stoveAt(...TAVA,z,.9);
 box(3.8,.2,z,2.3,.9,.34,"#8a5539");
 /* kettle B, bubbling, always */
 {const[cx,cy]=P(STOVE2[0],STOVE2[1],z+.62);kettleShape(cx,cy+.02,1,0,1,"#c4c8ce",.8);puffs(STOVE2[0]+.2,STOVE2[1]-.2,z+1.4,t,{rise:1.3,n:6,speed:.5,size:.14,a:.4})}
 /* tava, ghugni pot and a heap of toast */
 {const[cx,cy]=P(TAVA[0],TAVA[1],z+.62);oval(cx,cy,.46,.26,"#2a2428");oval(cx,cy-.02,.42,.23,"#3a3338");puffs(TAVA[0],TAVA[1],z+.8,t,{rise:1,n:5,speed:.7,size:.1,a:.3,rgb:"255,240,220"})}
 cyl(7.9,.6,z+.34,.3,.45,"#b9a050");puffs(7.9,.6,z+.9,t,{rise:1,n:4,speed:.5,size:.1,a:.3});
 /* tea shelf front: jars, tins, stacks of bhar */
 for(let i=0;i<4;i++)bharTower(1+i*.32,.9,z,9+i%3*2);bhar3(.7,1.7,z,4,2);bharTower(10.2,.9,z,16);bharTower(10.5,1.2,z,12);
 cyl(2.1,2.2,z,.3,.5,"#3f6fa0");cyl(2.1,2.2,z+.5,.22,.18,"#d9d4c4");
 for(const[x,y,c]of[[8,3.3,"#c9605a"],[8.4,3.5,"#5d8a5a"]])box(x,y,z,.7,.5,.5,c);
 /* low stools and a bamboo bench */
 for(const[x,y]of[[3,5.4],[4.3,6],[6,5.8]]){cyl(x,y,z,.28,.45,"#9c6440");oval(...P(x,y,z+.45),.28,.16,"#b87e50")}
 box(8,5.3,z,2.6,.5,.12,"#a8864e");for(const x of[8.1,10.3])box(x,5.4,z,.18,.3,.5,"#7a5a34");
 /* the glass case */
 box(1.2,5.2,z,1.5,.9,.7,"#5a3a2a");g.globalAlpha=.3;box(1.25,5.25,z+.7,1.4,.8,.6,"#dff6ff",{line:.03});g.globalAlpha=1;for(let i=0;i<5;i++)oval(...P(1.55+i*.2,5.6,z+.85),.1,.05,"#d99b4a");
 /* ---------- the master ---------- */
 const br=seg(p,.4,.55),pourT=seg(p,.545,.66);
 let rise=0;const ph=p;
 const raising=[.512,.527,.543].map(c=>Math.exp(-(((ph-c)*160)**2))).reduce((a,b)=>a+b,0),lift=clamp(raising*1.4),foam=ph>.5&&ph<.56?(.35+.65*abs(sin((ph-.5)*160)))*(1-lift*.7):0;
 let kettleOnStove=true,m1=null,m2=null,mhold=null,lean=0,head=0,extra=null;
 const[sx,sy]=STOVE,spill=bk>0,u=bk>0?clamp(1-bk/4):0;
 if(ph<.43){m1=[.25,.95];m2=[.2,.9];head=wob(.7,.08)}
 else if(ph<.47){const k=seg(ph,.43,.47),a=sin(k*TAU*2);m1=[.78,1.25+abs(a)*.25];m2=[.3,.95];mhold=null;head=.15;extra="leaf"}
 else if(ph<.5){m1=[.62,1.3];m2=[.3,.95];mhold=holdCan(sin(seg(ph,.47,.5)*Math.PI)*1.3);extra="milk";head=.1;lean=.08}
 else if(ph<.56){const c=t*5.5;if(lift>.3){kettleOnStove=false;m1=[.75,.75+lift*.25];m2=[.4,.95];mhold=holdKettle(0)}else{m1=[.7+.12*cos(c),.9+.12*sin(c)];m2=[.28,.9];mhold=holdLadle(c*.0+.9+sin(c)*.3)}lean=.05;head=.1}
 else if(ph<.66){kettleOnStove=false;extra="pour"}
 else{m1=[.3,.9];m2=[.5,1.3];head=wob(1.1,.08)}
 if(spill){kettleOnStove=false}
 /* kettle on the stove top */
 if(kettleOnStove){const[cx,cy]=P(sx,sy,z+.62);kettleShape(cx,cy,1.15,0,1,"#c4c8ce",.85);
  const[fx,fy]=P(sx,sy,z+1.25);if(foam>0)blob(sx,sy,z+1.18+foam*.1,.26+foam*.08,.12+foam*.05,"#f4ead4",0,.01);
  if(ph>.43)puffs(sx+.1,sy,z+1.4,t,{rise:1.6,n:8,speed:.55,size:.17,a:.42})}
 if(spill){/* the kettle lies on its side and the tea runs across the counter */
  const[cx,cy]=P(sx+.9,sy+.4,z+.66);kettleShape(cx,cy+.15,1.15,-1.35*clamp(u*6),1,"#c4c8ce",.85);puffs(sx,sy,z+.9,t*2,{rise:2,n:10,speed:.9,size:.22,a:.5,rgb:"240,240,250"})}
 /* the master, drawn behind the table when pouring below */
 const ex=MST[0],ey=MST[1];
 if(spill){const a=clamp(u*5),b=seg(u,.35,.6);const shock=u<.5;person(ex-.2,ey+.1,z,{...MASTER,f:1,lean:shock?-.3*a:-.05,head:shock?-.4:.15,h1:shock?[.5,1.95]:[.5,.9-.3*abs(sin(t*9))],h2:shock?[.3,2.0]:[.3,.9],crouch:shock?0:.1,amt:0})}
 else if(extra==="pour"){const k=seg(ph,.56,.66),sw=sin(t*(still?0:2.6)),hi=.5+.5*sin(t*(still?0:2.6)+0.0),aY=1.5+.55*hi,bY=.7+.05*hi;
  person(ex,ey,z,{...MASTER,f:1,lean:-.05+hi*.1,head:-.25,h1:[.45+.12*hi,aY],h2:[.55,bY],hold:holdKettle(.9*hi+.1,1),k:1.38});
  /* second kettle in the far hand, tea thrown between them */
  const[b1,b2]=HD(ex,ey,z,1,.55,bY);kettleShape(b1,b2+.2,1,-.0,1,"#d0b070",.6);
  const[a1,a2]=HD(ex,ey,z,1,.45+.12*hi,aY);const sx0=a1+.5,sy0=a2+.05;g.strokeStyle=TEA;g.lineWidth=.07;g.lineCap="round";g.beginPath();g.moveTo(sx0+.1,sy0-.1);g.bezierCurveTo(sx0+.14,sy0+.4,b1+.3,b2-.3,b1+.12,b2-.55+.15);g.stroke();g.strokeStyle="rgba(255,230,190,.55)";g.lineWidth=.02;g.beginPath();g.moveTo(sx0+.09,sy0-.1);g.bezierCurveTo(sx0+.12,sy0+.4,b1+.29,b2-.3,b1+.11,b2-.55+.15);g.stroke();
  puffs(ex+.6,ey-.2,z+2.4,t,{rise:.8,n:5,speed:.6,size:.12,a:.35,rgb:"245,238,245"})}
 else{person(ex,ey,z,{...MASTER,f:1,lean,head,h1:m1,h2:m2,hold:mhold,k:1.38});
  if(extra==="leaf"&&!still){const[ha,hb]=HD(ex,ey,z,1,.78,1.3);for(let i=0;i<5;i++){const v=(t*3+i*.2)%1;oval(ha+.1+(i-2)*.03,hb+v*.7,.025,.015,"#4a2a18")}}
  if(extra==="milk"&&!still){const[ha,hb]=HD(ex,ey,z,1,.62,1.3);g.strokeStyle=MILK;g.lineWidth=.06;g.beginPath();g.moveTo(ha+.3,hb+.15);g.lineTo(ha+.4,hb+.8);g.stroke()}
  if(mhold&&ph>=.5&&ph<.56&&lift<=.3){/* ladle stirs the kettle */}}
 /* the big kettle carried when lifted is drawn in hand; pour continues */
 /* the tea puddle and the spill */
 if(spill){const k=clamp(u*3)*(1-seg(u,.72,1)),[px,py]=P(.5,3.1,z+1.17);g.fillStyle="rgba(168,96,42,.85)";g.beginPath();g.ellipse(px,py,.8*k,.3*k,0,0,TAU);g.fill();g.fillStyle="rgba(255,230,190,.3)";g.beginPath();g.ellipse(px-.2,py-.05,.3*k,.1*k,0,0,TAU);g.fill();
  /* the tea running off the counter edge */
  if(k>.1){g.strokeStyle=TEA;g.lineWidth=.07;const[ex1,ey1]=P(-1,3.3,z+1.05);g.beginPath();g.moveTo(ex1,ey1);g.lineTo(ex1+.02,ey1+.8*k);g.stroke()}}
 /* ---------- Dida at the tava ---------- */
 {const c=(t*.8)%1,fl=sin(c*TAU),ph2=smoother(clamp(c*2)),toss=c<.5?c*2:0,gl=Math.max(0,fl);
  person(8.9,2.2,z,{...DIDA,f:1,lean:.12+.08*fl,head:.2,h1:[.75,.78+gl*.5],h2:[.55,.85],hold:holdTong,k:1.3});
  const[hx,hy]=P(TAVA[0],TAVA[1],z+.7);if(c<.5){const y=-sin(toss*Math.PI)*1.1;oval(hx-.1+toss*.1,hy+y-.05,.22,.1,"#f0cd92");oval(hx-.1+toss*.1,hy+y-.07,.17,.07,"#d9913f")}else{oval(hx-.1,hy-.05,.22,.1,"#f0cd92");oval(hx-.1,hy-.06,.17,.065,"#c27c36")}
  for(let i=0;i<3;i++)oval(hx-.3+i*.12,hy+.2-.0,.18,.07,"#d9913f")}
 /* ---------- Chotu fills the bhars ---------- */
 {const serve=clamp(seg(ph,.6,.66)*3),k=(t*.55)%1,fillc=sin(k*TAU),tl=p>.6?(.5+.5*fillc):0;
  for(let i=0;i<5;i++){const[cx,cy]=P(-.3+i*.0,2.2+i*.55,z+1.17);cupShape(cx,cy,1.1,p>.6&&!spill?clamp(seg(p,.6,.66)+(i%2)*.2):0,true)}
  const cx=CHT[0],cy=CHT[1];
  if(spill){const wip=sin(t*10);person(cx+.4,3.1,z,{...CHOTU,f:-1,crouch:.5,lean:.3,head:.3,h1:[.65+.1*wip,1.25],h2:[.4,.9]});}
  else person(cx,cy,z,{...CHOTU,f:-1,lean:.14,head:-.2,h1:p>.6?[.55,1.1+.3*max0(fillc)]:[.4,1],h2:[.3,.95],hold:p>.6?holdKettle(.0+.5*max0(fillc),.9):null,k:1.3})}
 /* ---------- customers in the lane ---------- */
 for(let i=0;i<5;i++){const arrive=seg(p,.58+i*.03,.64+i*.03),yy=lerp(14+i,[2.3,3.4,4.5,5.6,6.7][i],ease(arrive));if(arrive<=0)continue;const mv=arrive<1,ck=(t*.35+i*1.3)%1;
  const sip=!mv&&ck>.55&&ck<.8,reach=!mv&&ck<.2,wav=!mv&&i===3&&ck>.85;
  const pal=[{shirt:"#b44a3c",pants:"#efe6d2",cap:"#efe6d2",apron:"#9a3a2e",skin:SK[3]},{shirt:"#4f7d8c",pants:"#3d3441",cap:"#2a1c1c",apron:"#3f6a78",skin:SK[0]},{shirt:"#d9a441",pants:"#4a3a50",cap:"#2a1c1c",apron:"#b8862e",skin:SK[2]},{shirt:"#8a5a74",pants:"#3a4c6a",cap:"#e8dcc0",apron:"#6a4058",skin:SK[1]},{shirt:"#5d8a5a",pants:"#efe6d2",cap:"#4a3a2a",apron:"#4a7a4a",skin:SK[4]}][i];
  const h1=reach?[.7,1.1]:sip?[.3,1.68]:wav?[.4,2.0+.1*sin(t*12)]:[.35,1.05],ph3=mv?{walk:yy*5.2,amt:1}:{};
  person(-2.1,yy,z,{...pal,f:1,head:sip?-.35:.1+.1*sin(t*.9+i),lean:sip?-.06:.02,crouch:(i===2&&!mv)?.55:0,h1,h2:[.25,.95],hold:(!mv&&!reach&&!wav)?holdCup(1):null,k:1.3,...ph3})}
 /* dog waits outside for a biscuit */
 dog(-2.9,7.3,z,false,"#c9a070");
 /* ---------- the shop's awning and sign ---------- */
 for(let j=0;j<8;j++)poly([[-1.2,.6+j*.9,z+3.1],[-1.2,1.5+j*.9,z+3.1],[.2,1.5+j*.9,z+3.55],[.2,.6+j*.9,z+3.55]],j%2?"#f4ead4":"#c0453c",.02);
 /* the hanging bulb and fan, the light of the stall */
 glow(4,3.4,z+3,5,"255,200,120",.36*now.lit[1]);bulb(4,3.4,z+3.2,now.lit[1]>.5,.9);bulb(8,3.4,z+3.2,now.lit[1]>.5,.9);bulb(.8,3.4,z+3,now.lit[1]>.5,.5);motes(4,3.4,z+3.2,t);
 const bd=now.dawn;if(bd>.05){g.globalCompositeOperation="lighter";poly([[0,.5,z+1.9],[0,1.2,z+1.9],[3.4,2.7,z+.04],[2.2,2.1,z+.04]],`rgba(255,200,130,${.12*bd})`,0);g.globalCompositeOperation="source-over"}
}
const max0=x=>Math.max(0,x);

/* ---------- FLOOR 2: the adda loft ---------- */
function loft(z){room(z,{wall:"#7da7a4",floor:"#b0794e",paper:(g,len,h,kind)=>{for(let u=.2;u<len;u+=.55){g.fillStyle="rgba(255,250,230,.12)";g.fillRect(u,0,.18,h*.6)}g.fillStyle="#3f6b72";g.fillRect(0,h*.6,len,h*.4);for(let u=0;u<len;u+=.42){g.fillStyle="rgba(10,30,30,.25)";g.fillRect(u,h*.6,.04,h*.4)}
  const r=rng(len*13|0);for(let i=0;i<14;i++){g.fillStyle="rgba(240,230,210,.2)";g.beginPath();g.ellipse(r()*len,r()*h*.6,.3+r()*.4,.15+r()*.2,0,0,TAU);g.fill()}}});
 face("back",0,0,z+3.95,()=>{
  windowAt(1.2,.7,1.3,1.4,now.sky);windowAt(8.6,.7,1.3,1.4,now.sky);
  /* poster of a football match, a photograph row, a ledger of bets, a shelf of books */
  rr(3.2,.5,1.5,1.1,.04,"#c9503c");g.fillStyle="#f4ead4";g.font=".2px 'Alfa Slab One',Georgia";g.fillText("LANE v LANE",3.3,.95);g.font=".14px Georgia";g.fillText("Sunday, 3 pm, the maidan",3.3,1.25);oval(4.5,1.35,.1,.1,"#f4ead4");
  for(let i=0;i<4;i++){rr(5.1+i*.48,.55,.4,.55,.02,"#6f4438");rr(5.15+i*.48,.6,.3,.45,.01,["#c9b48a","#a8b9c0","#d8c8a0","#b8a8c0"][i]);oval(5.3+i*.48,.82,.06,.07,"#3a2a2a")}
  shelf(3,2.2,3.2,["jar","book","tin"],41);shelf(6.6,2.1,1.9,["book","book","jar"],43);
  ln2(.5,.2,10.5,.2,"#5a4a40",.03);for(let i=0;i<5;i++){rr(.8+i*1.2,.25,.5,.9,.04,["#e8dcc0","#c0453c","#4f8a9a","#e8dcc0","#d9a441"][i],.02)}
  calendar(.6,2.2,"#d9a441","JAN");
 });
 face("side",0,D,z+3.95,()=>{windowAt(.9,.8,1.2,1.3,now.sky);rr(2.6,.8,1.6,2,.06,"#33413f");g.fillStyle="#f4ead4";g.font=".19px Georgia";["TODAY'S SCORES","carrom   Ayan 21","chess    Pintu 2","cards     (ask)"].forEach((s,i)=>g.fillText(s,2.75,1.15+i*.34));shelf(4.6,1.9,2.6,["tin","jar","book"],52);
  rr(5.5,.6,.9,.9,.45,"#fbf1dd");for(const[a,l]of[[(now.clock/60%12)/12,.22],[(now.clock%60)/60,.34]])ln2(5.95,1.05,5.95+sin(a*TAU)*l,1.05-cos(a*TAU)*l,"#222",.03)});
 /* the ceiling fan and the lamp */
 fanCeil(5,3.4,z+3.6,.9);
 /* rug, carrom table, stools, charpai */
 face("floor",1.8,2.6,z+.02,()=>{rr(0,0,5.2,3.6,.15,"#7a2f34",.03);rr(.2,.2,4.8,3.2,.1,"#a8574a",.02);for(let i=0;i<6;i++)for(let j=0;j<4;j++){g.fillStyle="rgba(240,200,120,.35)";g.beginPath();g.arc(.5+i*.85,.5+j*.85,.1,0,TAU);g.fill()}});
 for(const[x,y]of[[2.4,3.2],[6.3,3.2],[2.4,5.6],[6.3,5.6]])box(x,y,z,.18,.18,.85,"#7a4f30");
 box(2.2,3,z+.85,4.4,2.8,.14,"#d9a86a");
 face("floor",2.45,3.25,z+1.0,()=>{rr(0,0,3.9,2.3,.05,"#e8c88a",.03);rr(.1,.1,3.7,2.1,.03,"#f0d9a0",.02);for(const[x,y]of[[.14,.14],[3.76,.14],[.14,2.16],[3.76,2.16]]){g.fillStyle="#2a1c1c";g.beginPath();g.arc(x,y,.14,0,TAU);g.fill()}g.strokeStyle="rgba(120,40,30,.5)";g.lineWidth=.025;g.beginPath();g.arc(1.95,1.15,.6,0,TAU);g.stroke();g.beginPath();g.arc(1.95,1.15,.12,0,TAU);g.stroke();
  const r=rng(9),mv=ease(seg(p,.8,.86));const coins=[];for(let i=0;i<18;i++){const a=r()*TAU,d=r()*.5;coins.push([1.95+cos(a)*d+(i<9?-.0:0),1.15+sin(a)*d*.9,i%2])}coins.forEach(([x,y,c],i)=>{const out=(i<5&&mv>i/7)?1:0;g.fillStyle=c?"#f4ead4":"#2a1c1c";g.beginPath();g.arc(x+out*(i<3?-1.5:1.5),y+out*(i%2?.5:-.4)*(i<3?1:-1),.07,0,TAU);g.fill();g.strokeStyle="rgba(120,60,30,.6)";g.lineWidth=.015;g.stroke()});
  const sx=1.1+sin(t*(still?0:.6))*.3;g.fillStyle="#c0453c";g.beginPath();g.arc(1.0+(.5*seg(sin(t*.6)+0,-1,1)),1.9,.09,0,TAU);g.fill()});
 /* carrom players: a flick of the finger, coins clack */
 {const c=(t*.7)%1,fl=c<.2?1:0,wind=c<.2?smoother(c/.2):max0(1-(c-.2)*3);
  /* player one, behind the table (y smaller), hand reaching in */
  person(3.9,3.1,z,{...CHOTU,shirt:"#a8574a",apron:"#8a4238",f:1,lean:.3+.05*wind,head:.35,h1:[.55+.15*wind,.98],h2:[.4,.95],part:"body",k:1.38});
  /* player two sits across, drawn after the table */
  person(6.6,3.1,z,{...MASTER,shirt:"#6a82a8",apron:"#586f94",cap:"#e8dcc0",skin:SK[1],pants:"#4a4a58",f:-1,lean:.28,head:.3,h1:[.65-.2*wind,1.0],h2:[.45,.95],part:"body",k:1.38});
  /* the audience: an uncle leans over */
  person(4.9,2.2,z,{...PORTER,shirt:"#d9d4c4",apron:"#c9c4b4",pants:"#efe6d2",f:1,lean:.28,head:.4,h1:[.35,1.0],h2:[.2,1.1],k:1.38,hold:holdCup(.8)});
  person(3.9,3.1,z,{...CHOTU,shirt:"#a8574a",apron:"#8a4238",f:1,lean:.3+.05*wind,head:.35,h1:[.55+.15*wind,.98],h2:[.4,.95],part:"arms",k:1.38});
  person(6.6,3.1,z,{...MASTER,shirt:"#6a82a8",apron:"#586f94",cap:"#e8dcc0",skin:SK[1],pants:"#4a4a58",f:-1,lean:.28,head:.3,h1:[.65-.2*wind,1.0],h2:[.45,.95],part:"arms",k:1.38});
  if(fl&&!still)for(let i=0;i<3;i++){const[cx,cy]=P(5.2+i*.05,4.4,z+1.2);oval(cx+(c*8+i)*.1,cy-c*2,.03,.03,"rgba(255,240,200,.9)")}}
 /* the reader holds the paper in both hands */
 {const flip=sin(t*.5)>.8?.2:0;person(9.2,3.4,z,{...PORTER,shirt:"#c9c4b4",apron:"#a9a494",pants:"#4a4a58",cap:"#e8dcc0",f:-1,head:.2,h1:[.5,1.5],h2:[.3,1.4],hold:holdPaper(flip),k:1.38});
  box(9.4,3.9,z,.7,.6,.5,"#9c6440");cyl(9.8,4.9,z,.2,.5,"#6a625a")}
 /* the dozing uncle on the charpai */
 box(8,5.8,z,2,1,.5,"#8a6a44");face("floor",8,5.8,z+.5,()=>{g.strokeStyle="rgba(240,220,170,.6)";g.lineWidth=.04;for(let i=0;i<10;i++){g.beginPath();g.moveTo(i*.2,0);g.lineTo(i*.2,1);g.stroke()}for(let i=0;i<6;i++){g.beginPath();g.moveTo(0,i*.2);g.lineTo(2,i*.2);g.stroke()}});
 {const b=sin(t*1.4)*.04;blob(9,6.3,z+.75+b,.8,.3,"#e8e0cc");blob(8.2,6.3,z+.9,.24,.22,SK[1]);blob(10,6.3,z+.72,.3,.2,"#efe6d2");for(let i=0;i<3;i++){const k=(t*.3+i/3)%1,[zx,zy]=P(8.2,6.3,z+1.2);g.fillStyle=`rgba(255,240,220,${.7*(1-k)})`;g.font=`${.2+k*.2}px Georgia`;g.fillText("z",zx+k*.6,zy-k*.9)}}
 /* the tea tray comes up the stairs and goes round */
 {const m=Iso.route([[9.8,7.3,.8,"pick"],[7.4,6.8,.1,"mid"],[5.4,5.2,.9,"give"],[7.4,6.8,.1,"back"]],1.6,t),give=m.at==="give",carry=!(m.at==="pick");
  person(m.x,m.y,z,{...CHOTU,...m,f:give?-1:m.f,crouch:give?sin(m.u*Math.PI)*.35:0,head:give?-.2:0,h1:give?[.55+sin(m.u*Math.PI)*.25,1.2]:[.55,1.12],h2:[.35,1.1],hold:carry?holdTray(4,1):null,k:1.3})}
 /* the light: sunbeams through the shutters at sunrise */
 const bd=now.dawn;if(bd>.05){g.globalCompositeOperation="lighter";for(const[a,b]of[[1.2,0],[8.6,0]]){poly([[a+.2,0,z+3],[a+1.4,0,z+3],[a+3.2,3.2,z+.03],[a+1.2,2.2,z+.03]],`rgba(255,205,140,${.15*bd})`,0)}g.globalCompositeOperation="source-over"}
 /* pigeons on the sill and a cat on the cabinet */
 for(let i=0;i<3;i++){const[cx,cy]=P(1.2+i*.5,.2,z+3.1);g.fillStyle="#8f95a0";g.beginPath();g.ellipse(cx,cy,.17,.12,0,0,TAU);g.fill();g.beginPath();g.arc(cx+.14,cy-.1+wob(3+i,.015),.06,0,TAU);g.fill();ln2(cx+.18,cy-.1,cx+.26,cy-.08,"#e8a850",.02)}
 box(.3,5,z,1.3,1,.9,"#8a5539");const cb=sin(t*1.6)*.02;blob(.95,5.5,z+1.1,.4,.2+cb,"#3a3438");blob(1.3,5.5,z+1.2,.17,.15,"#3a3438");
 glow(5,3.4,z+3,5,"255,205,140",.35*now.lit[2]);lamp(3,3.4,z+3.1,now.lit[2]>.5,1);lamp(8,3.4,z+3.1,now.lit[2]>.5,1);motes(3,3.4,z+3.1,t);motes(8,3.4,z+3.1,t,"255,230,170");
}

/* ---------- ROOF ---------- */
function roof(z){box(-.45,-.45,z-.35,W0+.45,D+.45,.35,"#8a5a4a");face("floor",0,0,z,()=>{g.fillStyle="#9a9aa0";g.fillRect(0,0,W0,D);const r=rng(5);for(let i=0;i<40;i++){g.fillStyle=`rgba(40,60,40,${.1+r()*.15})`;g.beginPath();g.ellipse(r()*W0,r()*D,.3+r()*.4,.15+r()*.2,0,0,TAU);g.fill()}});
 box(-.45,-.45,z,W0+.45,.45,.9,"#c46d53");box(-.45,-.45,z,.45,D+.45,.9,"#b4604a");
 cyl(8,2,z,.9,1.5,"#4f6a7a");cyl(8,2,z+1.5,.95,.2,"#3a4c5a");for(let i=0;i<4;i++)line([7.4+i*.4,1.4,z],[7.4+i*.4,1.4,z+.7],.08,"#5a4a40");
 for(let i=0;i<3;i++)ln2(...P(1,3+i*1.4,z+2.4),...P(1,3+i*1.4+.0,z+2.4),"#333",.01);
 line([1,3,z+2.4],[1,7,z+2.4],.03,"#3a2a2a");line([1,3,z],[1,3,z+2.4],.07,"#5a4a40");line([1,7,z],[1,7,z+2.4],.07,"#5a4a40");
 [["#c0453c",3.4],["#e8dcc0",4.4],["#4f8a9a",5.4]].forEach(([c,y],i)=>{const[cx,cy]=P(1,y,z+2.4),s=sin(t*1.3+i)*.07*(still?0:1);g.fillStyle=c;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+.7,cy+s);g.lineTo(cx+.72,cy+1.1+s);g.lineTo(cx+.04,cy+1.1);g.fill()});
 for(let i=0;i<4;i++){blob(4+i*.6,5.5,z+.18,.3,.18,["#4f8a58","#67a266","#c9605a","#d9a441"][i],0)}
 line([10,6,z],[10,6,z+3.3],.04,"#2a2430");line([9.6,6,z+3],[10.4,6,z+3],.03,"#2a2430");line([9.7,6,z+2.6],[10.3,6,z+2.6],.03,"#2a2430");
 const[kx,ky]=P(6,2.5,z+3.6+sin(t*.8)*.12);g.fillStyle="#d95a4a";g.beginPath();g.moveTo(kx,ky-.5);g.lineTo(kx+.35,ky);g.lineTo(kx,ky+.5);g.lineTo(kx-.35,ky);g.fill();g.strokeStyle="#3a2a2a";g.lineWidth=.015;g.beginPath();g.moveTo(kx,ky+.5);g.quadraticCurveTo(kx+.2,ky+1.1,kx-.1,ky+2);g.stroke();
 const wing=sin(t*5);crow(...P(3,6,z+.95),1,0);crow(...P(3.6,6.4,z+.95),.9,0)}

/* ---------- the street and the earth ---------- */
function ground(z){
 box(-6.5,-3.5,z-5.5,6.05,D+12,5.15,"#4a3346",{top:1});
 const r=rng(77);for(let i=0;i<70;i++)blob(-.5-r()*5.8,D+8.5,z-.7-r()*4.6,.08+r()*.24,.06+r()*.13,r()<.5?"#6d5566":"#8a6a62",0,.012);
 line([-6,D+8.4,z-2.4],[-.5,D+8.4,z-2.7],.3,"#6f7d86");line([-6,D+8.4,z-3.8],[-.5,D+8.4,z-3.9],.1,"#c9a06a");
 /* road, footpath, rails */
 box(-6.5,-3.5,z-.35,4.2,D+12,.35,"#3f4350");box(-2.3,-3.5,z-.35,1.85,D+12,.45,"#8d8896");
 for(let y=-3;y<D+8;y+=1.4)line([-4.2,y,z+.01],[-4.2,y+.7,z+.01],.05,"rgba(240,230,180,.5)");
 for(const x of[-5.2,-4.1,-3.4]){}
 for(const x of[-5.5,-3.6])line([x,-3.4,z+.01],[x,D+8,z+.01],.06,"#9a98a6");for(let y=-3;y<D+8;y+=.7)line([-5.8,y,z],[-3.3,y,z],.035,"rgba(60,40,40,.6)");
 /* lamp posts and the tram wire */
 for(const y of[-1.2,6.5,13]){line([-2.2,y,z],[-2.2,y,z+4.4],.14,"#2c2a44");line([-2.2,y,z+4.4],[-3.5,y,z+4.4],.07,"#2c2a44");blob(-3.5,y,z+4.35,.3,.3,now.night>.4?"#ffe6a8":"#9a93a8");glow(-3.5,y,z+4.2,3.2,"255,200,120",.5*now.night)}
 line([-4.4,-3.4,z+5],[-4.4,D+8,z+5],.03,"#2a2430");
 for(let i=0;i<5;i++){const y=1+i*2.2,fl=!still&&sin(t*.4+i*5)>.93?sin(t*20):0;crow(...P(-4.4,y,z+5.1),.9,fl)}
 /* the tram, a blue and cream box on rails, lit windows */
 {const y0=(still?9:26-((t*1.5)%46));const x=-5.9,len=6.2,y=y0;box(x,y,z+.3,1.9,len,1.9,"#e8dcc0");box(x,y,z+2.2,1.9,len,.5,"#3f6fa0");box(x-.02,y,z+.3,1.94,len,.35,"#3f6fa0");
  face("side",x+1.9,y+len,z+2.2,()=>{for(let i=0;i<6;i++){rr(.2+i*1,.1,.8,.9,.06,now.night>.4?"#ffe6a8":mix("#8fb8e0","#ffe6a8",.3));for(let k=0;k<(now.night>.4?3:1);k++)oval(.6+i,.55,.15,.2,"rgba(60,40,40,.5)")}});
  line([x+.95,y+1,z+2.7],[x+.95,y+1.6,z+3.4],.05,"#2a2430");line([x+.95,y+1.6,z+3.4],[-4.4,y+1.6,z+5],.03,"#2a2430");glow(x+1.9,y,z+1,2,"255,230,160",.4*now.night);
  const hy=y;oval(...P(x+1,hy,z+2.8),.1,.06,"#e8c24c")}
 /* the rickshaw, pulled by hand */
 {const m=Iso.route([[-3.2,13,0,"a"],[-3.2,-3,0,"b"]],1.1,t+4),rx=m.x,ry=m.y;
  if(ry>-3&&ry<14){const pu={shirt:"#d9d4c4",apron:"#c9c4b4",pants:"#efe6d2",cap:"#b5352f",skin:SK[3]};
   person(rx,ry,z,{...pu,...m,f:1,lean:.28,head:.2,h1:[.65,.95],h2:[.5,.9],k:1.38});
   const by=ry+2.3;for(const sx of[-.35,.35])line([rx+sx,ry,z+.95],[rx+sx,by,z+.8],.05,"#4a3a30");
   box(rx-.5,by-.3,z+.6,1,1.5,.2,"#6a1f24");box(rx-.5,by+.7,z+.8,1,.4,.7,"#a8372f");for(let i=0;i<2;i++){face("side",rx+.55,by+1.4,z+.6,()=>{g.strokeStyle="#2a2430";g.lineWidth=.1;g.beginPath();g.arc(.7,.35,.5,0,TAU);g.stroke();g.lineWidth=.02;for(let k=0;k<10;k++){g.beginPath();g.moveTo(.7,.35);g.lineTo(.7+cos(k*.63)*.5,.35+sin(k*.63)*.5);g.stroke()}})}
   g.fillStyle="#d9a441";g.beginPath();const[hx,hy2]=P(rx,by+.3,z+1.4);g.ellipse(hx,hy2,.6,.5,0,Math.PI,0);g.fill()}}
 /* the taxi that has been parked all night */
 {const x=-5.8,y=11,len=3.6;box(x,y,z+.3,1.8,len,.8,"#e8b422");box(x+.1,y+.7,z+1.1,1.6,2,.7,"#e8b422");face("side",x+1.8,y+len,z+.3,()=>{for(const u of[.5,2.6]){g.fillStyle="#1a1a22";g.beginPath();g.arc(u,.75,.34,0,TAU);g.fill();g.fillStyle="#9a98a6";g.beginPath();g.arc(u,.75,.14,0,TAU);g.fill()}});face("side",x+1.7,y+2.7,z+1.8,()=>{rr(.1,.05,.8,.6,.05,"#8fb8e0");rr(1.05,.05,.8,.6,.05,"#8fb8e0")});glow(x+1.8,y+len,z+.7,2,"255,230,160",.3*now.night)}
 /* the newspaper boy on a bicycle */
 {const m=Iso.route([[-1.6,14,0,"a"],[-1.6,-2,0,"b"]],1.5,t+9);if(m.y>-1.5&&m.y<13){const by=m.y,bx=m.x;
   for(const d of[0,1.4]){face("side",bx,by+d+.55,z+.55,()=>{g.strokeStyle="#2c2a44";g.lineWidth=.07;g.beginPath();g.arc(.55,.55,.5,0,TAU);g.stroke();g.lineWidth=.02;for(let k=0;k<8;k++){g.beginPath();g.moveTo(.55,.55);g.lineTo(.55+cos(k*.785+t*8)*.5,.55+sin(k*.785+t*8)*.5);g.stroke()}})}
   box(bx-.2,by+.45,z+.9,.4,.8,.5,"#d9d4c4");line([bx,by+.5,z+.6],[bx,by+1,z+1.2],.06,"#c9605a");
   person(bx,by+.9,z,{shirt:"#4f7d8c",apron:"#3f6a78",pants:"#3d3441",cap:"#c9605a",skin:SK[2],hair:"#2a1c1c",f:1,lean:.25,crouch:.35,walk:t*6,amt:.0,h1:[.55,1.0],h2:[.4,.9],k:1.2})}}
 /* the flower seller by the lamp post */
 {for(let i=0;i<14;i++){const r=rng(i+120);blob(-1.4+(r()-.5)*.8,11+(r()-.5)*.6,z+.5+r()*.1,.15,.1,i%3?"#f2a23a":"#e8c24c",0,.01)}cyl(-1.4,11,z,.5,.5,"#9c6440")}
}

/* ---------- sky ---------- */
function sky(dawn){const q=G.createLinearGradient(0,0,0,H);q.addColorStop(0,mix("#0b0f2e","#5f86b8",dawn));q.addColorStop(.55,mix("#241f50","#e0a2a0",dawn));q.addColorStop(1,mix("#46315f","#ffd29a",dawn));G.fillStyle=q;G.fillRect(0,0,W,H);
 const r=rng(4);for(let i=0;i<170;i++){G.fillStyle=`rgba(255,245,230,${(1-dawn)*(.25+r()*.6)*(.8+.2*sin(t*2+i))})`;G.fillRect(r()*W,r()*H*.6,1.4,1.4)}
 if(dawn>0){const y=H*(.98-dawn*.4),s=G.createRadialGradient(W*.8,y,0,W*.8,y,H*.55);s.addColorStop(0,`rgba(255,240,190,${dawn})`);s.addColorStop(.12,`rgba(255,200,130,${.7*dawn})`);s.addColorStop(1,"rgba(255,160,120,0)");G.fillStyle=s;G.fillRect(0,0,W,H);
  G.fillStyle=`rgba(255,236,180,${dawn})`;G.beginPath();G.arc(W*.8,y,H*.045,0,TAU);G.fill()}
 /* haze bands of a winter morning */
 for(let i=0;i<4;i++){G.fillStyle=`rgba(255,${200+i*10},${190},${.05+.04*dawn})`;G.fillRect(0,H*(.55+i*.1),W,H*.05)}
 /* skyline and a cantilever bridge in the distance */
 const by=H*.8,col=mix("#1d1b46","#8b6f9a",dawn);G.fillStyle=col;G.strokeStyle=col;G.lineWidth=2;
 const ox=-p*60;for(let x=-80;x<W+80;x+=170){const px=x+ox%170;G.beginPath();G.moveTo(px,by);G.lineTo(px,by-H*.18);G.lineTo(px+50,by-H*.34);G.lineTo(px+110,by-H*.18);G.lineTo(px+110,by);G.stroke();
  for(let k=0;k<7;k++){G.beginPath();G.moveTo(px+k*16,by-H*.18);G.lineTo(px+k*16+16,by-H*.18+ (k%2?-20:20));G.stroke()}}
 G.beginPath();G.moveTo(0,by-H*.18);G.lineTo(W,by-H*.18);G.stroke();
 const r2=rng(9);let x=-40-p*30;while(x<W+60){const w=30+r2()*70,h=H*(.04+r2()*.15),y=H*.9-h;G.fillStyle=mix("#161338","#5d4a70",dawn);G.fillRect(x,y,w,H-y);if(r2()<.4){G.beginPath();G.moveTo(x,y);G.lineTo(x+w/2,y-w*.3);G.lineTo(x+w,y);G.fill()}
  for(let wy=y+8;wy<H*.9;wy+=15)for(let wx=x+7;wx<x+w-8;wx+=13){const k=r2();if(k<.12*(1-dawn*.85)){G.fillStyle=`rgba(255,200,110,${.45+k*3})`;G.fillRect(wx,wy,4,6)}}x+=w+4}
 /* crows across the sky and a smoke thread */
 for(let i=0;i<7;i++){const u=((t*.03*(1+i%3*.3)+i*.19)%1),x=lerp(-80,W+80,u),y=H*(.15+.28*((i*.37)%1))+sin(t*2+i)*8,fl=sin(t*(11+i%3)+i);G.strokeStyle=`rgba(20,16,30,${.5+.3*dawn})`;G.lineWidth=2;G.beginPath();G.moveTo(x-9,y-4*fl);G.quadraticCurveTo(x-4,y-8*fl-3,x,y);G.quadraticCurveTo(x+4,y-8*fl-3,x+9,y-4*fl);G.stroke()}}

/* ---------- story ---------- */
const scroll=Kit.scroller(still?60:2.8),sound=Kit.audio(),sections=[...document.querySelectorAll("section")];
const FLOORS=[godown,stall,loft,roof];
const inBreak=()=>p>.545&&p<.7;
function knock(){if(bk>0)return;bk=4;sound.tick(300);cups=Math.max(0,cups)}
$("#break").onclick=knock;
const keys=Kit.track([
 [0,{f:1.25,z:.7,gap:0,dx:0}],[.09,{f:1.25,z:.72,gap:0,dx:0}],
 [.135,{f:0,z:1.42,gap:1.4,dx:0}],[.23,{f:0,z:1.5,gap:1.4,dx:-.3}],[.27,{f:0,z:1.58,gap:1.4,dx:.8}],[.37,{f:0,z:1.55,gap:1.4,dx:.6}],
 [.42,{f:1,z:1.4,gap:1.4,dx:-.2}],[.5,{f:1,z:1.55,gap:1.4,dx:.7}],[.6,{f:1,z:1.55,gap:1.4,dx:.4}],[.68,{f:1,z:1.36,gap:1.4,dx:-.7}],
 [.77,{f:1,z:1.36,gap:1.4,dx:-.9}],[.82,{f:2,z:1.5,gap:1.4,dx:0}],[.9,{f:2,z:1.5,gap:1.4,dx:0}],
 [.95,{f:1.3,z:.72,gap:0,dx:-.5}],[1,{f:1.3,z:.66,gap:0,dx:-.6}]]);
const TIMES=[[0,250],[.1,255],[.24,275],[.39,290],[.545,315],[.67,340],[.79,360],[.915,390],[1,398]];
const clockAt=Kit.track(TIMES.map(([a,m])=>[a,{m}]));
let view={u:60,ox:0,oy:0},mouse=null,kettleScr=[0,0];
function frame(ms){const dt=Math.min(.05,(ms-(frame.l||ms))/1000);frame.l=ms;t+=still?0:dt;p=scroll.step(dt);
 if(bk>0){bk=Math.max(0,bk-dt);if(!bk)sound.tick(900)}
 const clock=clockAt(p).m,dawn=ease(seg(clock,310,395)),night=1-dawn;
 cups=Math.floor(seg(p,.62,.97)*83)+(held?1:0);
 now={clock,dawn,night,sky:[mix("#141a44","#8fb8e0",dawn),mix("#3b3470","#ffd8a8",dawn)],lit:[ease(seg(p,.04,.08)),ease(seg(p,.03,.06)),ease(seg(p,.76,.8)),1]};
 const k=keys(p),unit=(wide?Math.min(W*.6/18,H/18):Math.min(W/17,H*.5/14))*k.z*(wide?1:lerp(1,.86,seg(k.z,.9,1.4)));
 const gap=k.gap,fz=i=>i*(FH+gap),mid=fz(k.f)+1.9,[fx,fy]=[(W0/2+k.dx-D/2)*Iso.C,(W0/2+k.dx+D/2)*Iso.S-mid];
 const cx=wide?W*.64:W*.5,cy=wide?H*.52:H*.33;view={u:unit,ox:cx-fx*unit,oy:cy-fy*unit};
 G.setTransform(dpr,0,0,dpr,0,0);sky(dawn);
 const paint=(fn,z,dim,tintNight,alpha=1)=>{if(alpha<.01)return;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,layer.width,layer.height);g.setTransform(dpr*unit,0,0,dpr*unit,dpr*view.ox,dpr*view.oy);fn(z);
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="source-atop";if(tintNight>0){g.fillStyle=`rgba(22,18,66,${tintNight})`;g.fillRect(0,0,layer.width,layer.height)}if(dim>0){g.fillStyle=`rgba(14,10,38,${dim})`;g.fillRect(0,0,layer.width,layer.height)}g.globalCompositeOperation="source-over";
  G.setTransform(1,0,0,1,0,0);G.globalAlpha=alpha;G.drawImage(layer,0,0);G.globalAlpha=1};
 const focus=seg(k.z,.75,1.3);
 paint(ground,fz(1),focus*.5,night*.35);
 FLOORS.forEach((f,i)=>{const z=fz(i),sy=view.oy+((W0+D)/2*Iso.S-z)*unit;if(sy<-unit*10||sy>H+unit*14)return;
  const lit=i<3?now.lit[i]:1-night,away=clamp((i-k.f-.15)*1.5)*focus;
  paint(f,z+away*3.5,focus*clamp((k.f-i)*1.4)*.6,(1-lit)*.3*(i===3?night:1)+night*.12,1-away)});
 G.setTransform(dpr,0,0,dpr,0,0);
 const ts=(x,y,z)=>[view.ox+(x-y)*Iso.C*unit,view.oy+((x+y)*Iso.S-z)*unit];
 /* the milk can rides the rope up from the godown to the stall */
 const hoist=seg(p,.255,.38);if(hoist>0&&hoist<1&&!still||still&&false){const z=lerp(fz(0)+.6,fz(1)+1.4,smoother(hoist)),[ax,ay]=ts(9.3,5.4,fz(1)+3.9),[bx,by]=ts(9.3,5.4,z);G.strokeStyle="#e8dcc0";G.lineWidth=2;G.beginPath();G.moveTo(ax,ay);G.lineTo(bx,by-unit);G.stroke();
  G.fillStyle="#d6dade";G.strokeStyle="#5a5a64";G.lineWidth=1.5;G.beginPath();G.roundRect(bx-unit*.3,by-unit*.75,unit*.6,unit*.7,unit*.08);G.fill();G.stroke();G.fillStyle="#aeb3b9";G.fillRect(bx-unit*.18,by-unit*.9,unit*.36,unit*.15)}
 /* the tea steam the finale: the lane breathing, cups flying up on tray */
 kettleScr=ts(STOVE[0],STOVE[1],fz(1)+1.1);
 for(const s of sections){const a=+s.dataset.a,b=+s.dataset.b,o=Math.min(seg(p,a-.002,a+.012),1-seg(p,b-.012,b+.002));s.style.opacity=o;s.style.visibility=o>0?"visible":"hidden"}
 const txt=bk>0?(bk>2.8?"The kettle is over. Tea across the counter, the flame hisses, Chotu runs for a rag.":"Wiping up. A fresh kettle is going on."):"Tea is thrown between two kettles to cool and froth it. Knock the kettle and see what a spill costs.";if($("#status").textContent!==txt)$("#status").textContent=txt;
 const h=Math.floor(clock/60),m=Math.floor(clock%60),ck=h+":"+String(m).padStart(2,"0");if($("#clock").textContent!==ck)$("#clock").textContent=ck;
 $("#cups").textContent=cups;
 cv.style.cursor=inBreak()&&mouse&&Math.hypot(mouse[0]-kettleScr[0],mouse[1]-kettleScr[1])<unit*1.3?"pointer":"default";
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
cv.addEventListener("pointermove",e=>mouse=[e.clientX,e.clientY]);
cv.addEventListener("click",e=>{if(inBreak()&&Math.hypot(e.clientX-kettleScr[0],e.clientY-kettleScr[1])<view.u*1.3)knock()});
$("#snd").onclick=e=>{const on=sound.toggle();e.target.textContent=on?"Sound on":"Sound off";e.target.setAttribute("aria-pressed",on)};
$("#hold").onclick=e=>{held=1;e.target.textContent="Held. Hot, no sugar, till seven.";sound.ding()};
})();
