'use strict';
const cv=document.getElementById('c'),gl=cv.getContext('webgl2',{antialias:false,powerPreference:'high-performance'});
if(!gl){document.getElementById('nogl').style.display='block'}else(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,sm=t=>t*t*(3-2*t),TAU=Math.PI*2;
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
/* ---------- pixel textures (32x32, 16px per metre) ---------- */
const T=32,mk=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d',{willReadFrequently:true})]};
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const layers=[],L={};
function tex(name,fn){const[c,g]=mk(T),r=rng(name.length*977+name.charCodeAt(0)*31+7);const px=(x,y,col,w=1,h=1)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};fn(px,r);L[name]=layers.length;layers.push(c)}
const ramp=(px,r,cols,x0=0,y0=0,w=T,h=T,bias=.5)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++){const v=clamp(bias+(r()-.5)*.55+(BAYER[(y&3)*4+(x&3)]/16-.5)*.3);px(x,y,cols[Math.floor(v*(cols.length-.01))])}};
tex('cobble',(px,r)=>{px(0,0,'#3a3248',T,T);for(let j=0;j<4;j++)for(let i=0;i<4;i++){const x=i*8+(j%2)*4,y=j*8,b=.3+r()*.5;for(let k=0;k<7;k++)for(let m=0;m<7;m++){if((k==0||k==6)&&(m==0||m==6))continue;const v=b+(m<2?.25:m>4?-.25:0)+(r()-.5)*.2;px((x+k)%T,y+m,['#544a66','#6a5f7a','#80748c','#9a8d9c'][Math.floor(clamp(v,0,.99)*4)])}}});
const brick=(name,cols,mortar)=>tex(name,(px,r)=>{px(0,0,mortar,T,T);for(let j=0;j<8;j++)for(let i=-1;i<4;i++){const x=i*8+(j%2)*4,c=cols[Math.floor(r()*cols.length)];for(let k=0;k<7;k++)for(let m=0;m<3;m++){const X=(x+k+T)%T;px(X,j*4+m,c);if(m==0&&r()<.6)px(X,j*4+m,cols[cols.length-1])}}});
brick('brick',['#8a3f45','#9d4a48','#7a3540','#c2685a'],'#4a2a38');brick('stone',['#5d5872','#6c6680','#524d68','#8b859c'],'#343048');
const plaster=(name,cols)=>tex(name,(px,r)=>{ramp(px,r,cols);for(let y=0;y<T;y++){px(0,y,'#3d2730',3,1);px(3,y,'#6b4438')}px(0,0,'#3d2730',T,3);px(0,3,'#6b4438',T,1);for(let k=4;k<T;k++){px(k,T+3-k,'#3d2730',2,1)}});
plaster('cream',['#c2a682','#d2b892','#dfc8a0']);plaster('teal',['#3f7377','#4a8486','#579492']);plaster('rose',['#a75a68','#bb6b74','#c97c7e']);
const shingle=(name,cols)=>tex(name,(px,r)=>{px(0,0,cols[0],T,T);for(let j=0;j<5;j++)for(let i=0;i<9;i++){const x=i*4+(j%2)*2,y=j*7,c=cols[1+Math.floor(r()*2)];for(let m=0;m<6;m++)for(let k=0;k<3;k++){if(m==5&&k!=1)continue;px((x+k)%T,(y+m)%T,m==0?cols[0]:(k==0?cols[3]:c))}}});
shingle('roofR',['#3a1c30','#8c3442','#a2404a','#c25c54']);shingle('roofB',['#181c38','#2f4670','#38527e','#557198']);shingle('roofG',['#14282c','#2c5a52','#34675a','#4f8a70']);
tex('wood',(px,r)=>{for(let j=0;j<4;j++){ramp(px,r,['#5c3a34','#6e473a','#80543f'],j*8,0,8,T,.3+r()*.5);for(let y=0;y<T;y++)px(j*8,y,'#341f28');px(j*8+3,2,'#2a1820');px(j*8+3,T-3,'#2a1820')}});
tex('dark',(px,r)=>ramp(px,r,['#1d1628','#251c32','#2d223a']));
tex('leaf',(px,r)=>ramp(px,r,['#173430','#23493a','#2f6044','#4a7d4c']));
tex('red',(px,r)=>{for(let i=0;i<4;i++)ramp(px,r,i%2?['#d8c9a8','#e8dabb']:['#a12f3c','#bb3d45'],i*8,0,8,T)});
/* windows: alpha < 1 marks glass that can glow */
function windowTex(name,frame,sill){tex(name,px=>{px(0,0,frame,T,T);for(let y=3;y<28;y++)for(let x=4;x<28;x++){const lit=y>18&&(x<12||x>21);px(x,y,lit?'rgba(176,92,40,.5)':y<9?'rgba(255,214,130,.5)':'rgba(255,184,84,.5)')}px(15,3,frame,2,25);px(4,14,frame,24,2);px(2,28,sill,28,3);for(let i=0;i<7;i++)px(5+i*3+(i%2),25,['#2f6044','#d15a6a','#4a7d4c'][i%3],2,3)})}
windowTex('win','#3d2730','#8b6a52');
tex('door',(px,r)=>{px(0,0,'#2a1820',T,T);ramp(px,r,['#2c5a52','#34675a','#3f7a66'],3,3,26,29);for(const x of[9,16,22])px(x,3,'#1f3e3c',1,29);px(3,12,'#1a2a30',26,2);px(23,19,'#ffd27a',3,3);px(11,6,'rgba(255,190,90,.5)',10,5)});
tex('sign',(px,r)=>{ramp(px,r,['#3a2030','#46283a'],0,0,T,T);px(0,0,'#d9ae63',T,2);px(0,30,'#d9ae63',T,2);for(const[x,y,w,h]of[[13,7,6,2],[11,9,10,3],[10,12,12,9],[11,21,10,2],[12,23,8,3]])px(x,y,'rgba(255,205,110,.5)',w,h);px(14,13,'rgba(255,240,190,.5)',4,7);px(15,4,'#d9ae63',2,3)});
/* ---------- sprites (48x64) ---------- */
const SW=48,SH=64,sprites=[],S={};
function sprite(name,fn){const[c,g]=mk(SW,SH);const px=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)};fn(px);
 /* selout outline */const d=g.getImageData(0,0,SW,SH),o=new Uint8ClampedArray(d.data),A=(x,y)=>x<0||y<0||x>=SW||y>=SH?0:o[(y*SW+x)*4+3];
 for(let y=0;y<SH;y++)for(let x=0;x<SW;x++)if(!A(x,y))for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(A(x+dx,y+dy)){const i=(y*SW+x)*4,j=((y+dy)*SW+x+dx)*4;d.data[i]=o[j]*.28;d.data[i+1]=o[j+1]*.2;d.data[i+2]=o[j+2]*.32;d.data[i+3]=255;break}
 g.putImageData(d,0,0);S[name]=sprites.length;sprites.push(c)}
/* Tara: yellow raincoat, long pole with a flame */
function tara(name,{legs=0,arm=0,bob=0,blink=false}){sprite(name,px=>{const y=bob;
 const lg=[[0,0],[-4,3],[0,0],[4,-3]][legs];px(18+lg[0],48,5,12,'#33406a');px(26+lg[1],48,5,12,'#283258');px(17+lg[0],59,7,4,'#4a2c28');px(25+lg[1],59,7,4,'#3a2020');
 px(16,29+y,17,8,'#f2b632');px(14,37+y,21,9,'#f2b632');px(13,46+y,23,5,'#d99a22');px(14,32+y,3,17,'#d99a22');px(23,31+y,2,19,'#a9741c');for(const b of[34,39,44])px(26,b+y,2,2,'#7a2f2a');
 px(15,28+y,19,4,'#c23b45');px(30,31+y,4,10,'#a12f3c');
 px(16,13+y,17,15,'#e8ac82');px(14,9+y,21,8,'#3b2036');px(13,14+y,4,17,'#3b2036');px(33,14+y,3,10,'#3b2036');px(10,26+y,5,9,'#3b2036');
 px(13,5+y,23,6,'#f2b632');px(17,2+y,15,4,'#ffd15a');px(10,11+y,29,3,'#d99a22');
 if(blink){px(21,20+y,3,1,'#3b2036');px(29,20+y,3,1,'#3b2036')}else{px(21,18+y,3,4,'#3b2036');px(29,18+y,3,4,'#3b2036');px(21,18+y,1,1,'#fff')}px(19,23+y,3,2,'#e58a78');px(25,25+y,4,1,'#a4584c');
 if(arm){px(32,28+y,5,5,'#f2b632');px(35,20+y,5,11,'#f2b632');px(35,17+y,5,4,'#e8ac82');px(37,2,2,34,'#8a5a3c');px(35,0,6,4,'#ffd27a')}
 else{px(32,32+y,5,11,'#f2b632');px(33,42+y,4,4,'#e8ac82');px(36,8+y,2,52,'#8a5a3c');px(34,4+y,6,5,'#4a3a4e');px(36,1+y,2,4,'#ffd27a')}})}
tara('idle0',{});tara('idle1',{bob:1});tara('blink',{blink:true});for(let i=0;i<4;i++)tara('walk'+i,{legs:i,bob:i%2?0:-1});tara('light0',{arm:1});tara('light1',{arm:1,bob:-1});
for(let f=0;f<2;f++)sprite('cat'+f,px=>{px(14,48,18,11,'#2b2440');px(15,58,4,5,'#2b2440');px(27,58,4,5,'#2b2440');px(26,38,13,12,'#2b2440');px(26,34,4,5,'#2b2440');px(35,34,4,5,'#2b2440');px(29,43,2,2,'#ffd27a');px(35,43,2,2,'#ffd27a');px(9+f*2,36+f*3,4,14,'#2b2440');px(11,48,6,5,'#2b2440');px(28,49,8,3,'#c23b45')});
const folk=(name,coat,hair,hat)=>{for(let f=0;f<2;f++)sprite(name+f,px=>{px(18,49,5,13,'#2e2a48');px(26,49,5,13,'#2e2a48');px(15,30+f,19,20,coat);px(11,31+f,5,14,coat);px(33,31-f*6+f,5,f?8:14,coat);px(33,f?25:45,5,4,'#c98a68');px(11,45+f,5,4,'#c98a68');px(17,15+f,15,15,'#c98a68');px(15,11+f,19,7,hair);px(15,15+f,4,11,hair);if(hat){px(13,8+f,23,4,hat);px(17,4+f,15,5,hat)}px(21,21+f,2,3,'#241628');px(27,21+f,2,3,'#241628')})};
folk('baker','#7d9cc0','#4a2a30','#efe3c8');folk('old','#7b4a72','#c9c2d4',null);folk('boy','#4f8a70','#241628','#a12f3c');
sprite('post',px=>{px(22,14,4,48,'#2a2238');px(19,60,10,4,'#2a2238');px(18,56,12,4,'#3a3050');px(16,2,16,3,'#3a3050');px(19,0,10,3,'#2a2238');px(17,5,2,12,'#2a2238');px(29,5,2,12,'#2a2238');px(23,5,2,12,'#2a2238');px(15,16,18,3,'#3a3050');px(14,24,20,2,'#3a3050')});
sprite('glass',px=>{px(19,5,4,11,'#ffe9a8');px(25,5,4,11,'#ffc857');px(22,7,4,9,'#fff8dc')});
sprite('tree',px=>{px(21,44,7,20,'#4a2c28');const r=rng(91);for(let i=0;i<46;i++){const x=24+(r()-.5)*32,y=25+(r()-.5)*34;px(x-6,y-5,12,10,'#1d4038')}for(let i=0;i<90;i++){const x=22+(r()-.5)*30,y=22+(r()-.5)*32;px(x-2,y-2,5,3,r()<.3?'#56905a':'#2f6044')}});
sprite('barrel',px=>{px(13,38,22,26,'#80543f');px(11,44,26,14,'#80543f');for(const y of[41,59])px(11,y,26,3,'#3a3050');for(const x of[17,24,31])px(x,38,1,26,'#4a2c28');px(14,36,20,3,'#a4725a')});
sprite('crate',px=>{px(10,40,28,24,'#8a5a3c');px(10,40,28,4,'#a9744c');px(10,60,28,4,'#5c3a34');px(10,40,4,24,'#5c3a34');px(34,40,4,24,'#5c3a34');for(let i=0;i<20;i++)px(14+i,44+i*.8,3,3,'#5c3a34');for(let i=0;i<5;i++)px(12+i*5,35,5,6,['#c23b45','#f2b632','#56905a'][i%3])});
sprite('pots',px=>{for(const[x,c]of[[6,'#d15a6a'],[19,'#f2b632'],[32,'#9b7bd0']]){px(x,54,11,10,'#a4584c');px(x-1,53,13,3,'#c2685a');px(x+1,44,9,9,'#2f6044');px(x+2,42,3,3,c);px(x+7,45,3,3,c);px(x+4,48,3,3,c)}});
sprite('boat',px=>{for(let y=0;y<14;y++){const i=Math.floor(y*.8);px(i,46+y,48-i*2,1,y<2?'#d9ae63':y<5?'#a12f3c':y%4?'#80543f':'#5c3a34')}px(6,42,12,4,'#8a5a3c');px(8,38,7,4,'#c2a682');px(20,43,7,3,'#56905a')});
sprite('glow',px=>{});{const[c,g]=[sprites[S.glow],sprites[S.glow].getContext('2d')];g.clearRect(0,0,SW,SH);const q=g.createRadialGradient(24,32,0,24,32,23);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.25,'rgba(255,255,255,.42)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,SW,SH)}
/* ---------- world geometry: pos3 uv2 nrm3 layer1 glowId1 ---------- */
const V=[];
function quad(a,b,c,d,layer,gid=-1,uv){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1,w=Math.hypot(...u)/2,h=Math.hypot(...v)/2;
 const t=uv||[[0,h],[w,h],[w,0],[0,0]],p=[a,b,c,d];for(const i of[0,1,2,0,2,3])V.push(...p[i],...t[i],n[0]/l,n[1]/l,n[2]/l,layer,gid)}
function box(x0,y0,z0,x1,y1,z1,side,top=side){const s=L[side];quad([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],s);quad([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],s);quad([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],s);quad([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],s);quad([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],L[top])}
const FULL=[[0,1],[1,1],[1,0],[0,0]];
let gidN=0;const windows=[];
function pane(x,y,z,w,h,layer,order){const id=gidN++;windows.push({id,order,x,y,z});quad([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],L[layer],id,FULL);return id}
function house(x,w,h,wall,roof,z=-4.2,d=2.6,seed=1){const r=rng(seed*131+5),x0=x-w/2,x1=x+w/2,zb=z-d;
 box(x0,0,zb,x1,.5,z+.06,'stone');box(x0,.5,zb,x1,h,z,wall,wall);box(x0-.08,h-.14,zb,x1+.08,h+.04,z+.14,'wood');
 const rh=w*.42+.4,o=.3,A=[x0-o,h,z+o],B=[x1+o,h,z+o],C=[x1+o,h,zb-o],D=[x0-o,h,zb-o],m=(z+zb)/2,P=[x0-o,h+rh,m],Q=[x1+o,h+rh,m];
 quad(A,B,Q,P,L[roof]);quad(C,D,P,Q,L[roof]);
 for(const[px,s]of[[x0,-1],[x1,1]]){const a=[px,h,z],b=[px,h,zb],c=[px,h+rh-.15,m];quad(s<0?b:a,s<0?a:b,c,c,L[wall])}
 box(x-.09,h+rh-.1,m-.09,x+.09,h+rh+.28,m+.09,'wood');box(x0+w*.2,h+.4,m-.6,x0+w*.2+.45,h+rh+.5,m-.15,'brick','dark');
 quad([x-.6,h+.35,z+.04+o*.6],[x+.0,h+.35,z+.04+o*.6],[x+0,h+.95,z+.04+o*.6],[x-.6,h+.95,z+.04+o*.6],L.win,gidN,FULL);windows.push({id:gidN++,order:r(),x:x-.3,y:h+.6,z});
 const n=Math.max(1,Math.floor(w/1.35));for(let row=0;row<Math.floor((h-1.6)/1.25);row++)for(let i=0;i<n;i++){const px=x0+(i+.5)*w/n;pane(px,2+row*1.25,z+.03,.72,.85,'win',r());box(px-.46,1.9+row*1.25,z,px+.46,2+row*1.25,z+.2,'wood')}
 const dx=x0+.3+r()*(w-1.3);quad([dx,.5,z+.08],[dx+.75,.5,z+.08],[dx+.75,1.7,z+.08],[dx,1.7,z+.08],L.door,gidN,FULL);windows.push({id:gidN++,order:r(),x:dx+.4,y:1.1,z});box(dx-.12,0,z,dx+.87,.5,z+.45,'stone');
 if(w>2.6)pane(dx>x?x0+.7:x1-.7,.72,z+.08,.85,.85,'win',r())}
/* ground, quay, far bank */
box(-22,-1.6,-13,22,0,2,'stone','cobble');box(-22,-.02,1.65,22,.14,2.05,'stone','stone');
for(let x=-20;x<=20;x+=2.5)box(x-.09,.1,1.72,x+.09,.52,1.92,'dark','wood');
box(-22,-1.6,8.5,22,-.25,12,'stone','cobble');
/* jetty */ box(-7.4,-.5,1.9,-5,-.3,4.2,'wood');for(const[x,z]of[[-7.3,4.1],[-5.1,4.1],[-7.3,2.8],[-5.1,2.8]])box(x-.1,-1.2,z-.1,x+.1,.1,z+.1,'wood');
const W0=[['rose','roofB',-15.5,3.4,3.6],['cream','roofR',-11.8,3,4.3],['teal','roofR',-8.3,3.2,3.2],['cream','roofG',-4.6,3.4,4.6],['rose','roofG',4.6,3.2,4.2],['teal','roofB',8.3,3.4,3.4],['cream','roofB',12,3,4.7],['rose','roofR',15.6,3.4,3.3]];
W0.forEach(([a,b,x,w,h],i)=>house(x,w,h,a,b,-3.6-(i%2)*.35,2.6,i+2));
/* the lamp shop */
house(0,4.6,3.5,'cream','roofR',-3.1,3,40);
for(let i=0;i<9;i++){const x=-2.25+i*.5;quad([x,1.95,-2.35],[x+.5,1.95,-2.35],[x+.5,2.3,-3.05],[x,2.3,-3.05],L.red,-1,[[(i%4)/4,.5],[(i%4+1)/4,.5],[(i%4+1)/4,0],[(i%4)/4,0]])}
const signId=gidN++;windows.push({id:signId,order:0,x:0,y:2.8,z:-3});quad([-.55,2.38,-2.3],[.55,2.38,-2.3],[.55,3.45,-2.3],[-.55,3.45,-2.3],L.sign,signId,FULL);
/* second row and clock tower up the hill */
box(-22,0,-13,22,1.3,-7.6,'stone','cobble');
{const r=rng(77);for(let x=-19,i=0;x<20;x+=3.1+r()*.6,i++){if(Math.abs(x-6.5)<2.2)continue;const n0=V.length,w0=windows.length;house(x,2.3+r()*.6,2.6+r()*1.4,['teal','cream','rose'][i%3],['roofB','roofG','roofR'][(i+1)%3],0,2,90+i);for(let k=n0;k<V.length;k+=10){V[k+1]+=1.3;V[k+2]-=8.3}for(let k=w0;k<windows.length;k++){windows[k].y+=1.3;windows[k].z-=8.3;windows[k].far=1}}}
box(5.4,1.3,-10.6,7.6,7.4,-8.6,'stone');box(5.2,7.4,-10.8,7.8,7.7,-8.4,'wood');
{const A=[5.2,7.7,-8.4],B=[7.8,7.7,-8.4],C=[7.8,7.7,-10.8],D=[5.2,7.7,-10.8],P=[6.5,9.9,-9.6];for(const[a,b]of[[A,B],[B,C],[C,D],[D,A]])quad(a,b,P,P,L.roofB)}
const clockId=gidN++;windows.push({id:clockId,order:0,x:6.5,y:6.5,z:-8.6});pane(6.5,3,-8.56,.8,1,'win',.5);
quad([6,6,-8.55],[7,6,-8.55],[7,7,-8.55],[6,7,-8.55],L.sign,clockId,FULL);
/* ---------- lamps, story ---------- */
const LAMPS=[-13,-9,-5.6,-1.9,2.6,6.8,11].map((x,i)=>({x,z:.85,at:.13+i*.092,lit:0,out:0}));
const props=[['tree',-18,-1.6,3.6],['tree',-13.9,-1.9,3],['tree',10.2,-2,3.2],['tree',18,-1,3.8],['barrel',-9.6,-2.4,1.5],['barrel',-9,-2.1,1.5],['crate',-2.6,-2.1,1.5],['crate',2.3,-2.2,1.5],['barrel',3.1,-2,1.4],['pots',-1.5,-2.5,1.4],['pots',1.5,-2.45,1.4],['pots',6,-2.6,1.4],['pots',-6.3,-2.8,1.4],['crate',13.6,-1.6,1.5],['crate',-6.8,3.6,1.3],['barrel',-5.5,3.8,1.3],['tree',-16,9.6,3.6],['tree',-9,10,3],['tree',7,9.8,3.4],['tree',15,10,3.2]];
/* ---------- GL ---------- */
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;precision highp sampler2DArray;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
function prog(vs,fs){const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={};return{p,u:n=>u[n]??(u[n]=gl.getUniformLocation(p,n))}}
const LIGHTING=`
uniform vec4 lp[12];uniform vec3 lc[12];uniform vec4 oc[18];uniform float ol[18];uniform int no;uniform sampler2DArray spr;uniform vec3 eye;uniform float fs;
float shadow(vec3 p,vec3 l){float s=1.;for(int i=0;i<no;i++){vec3 c=oc[i].xyz;float h=oc[i].w,w=h*.75;vec2 d=l.xz-c.xz;float D=length(d);if(D<.25)continue;vec2 n=d/D;vec3 r=l-p;float den=dot(r.xz,n);if(abs(den)<1e-4)continue;float t=dot(c.xz-p.xz,n)/den;if(t<.02||t>.98)continue;vec3 q=p+r*t;vec2 uv=vec2(dot(q.xz-c.xz,vec2(-n.y,n.x))/w+.5,1.-(q.y-c.y)/h);if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)continue;s*=1.-.82*step(.5,textureLod(spr,vec3(uv,ol[i]),0.).a);}return s;}
vec3 light(vec3 p,vec3 n,bool sharp){vec3 sum=mix(vec3(.17,.15,.30),vec3(.28,.33,.56),n.y*.5+.5);sum+=vec3(.20,.25,.46)*max(dot(n,normalize(vec3(-.5,.8,.45))),0.);
 for(int i=0;i<12;i++){float I=lp[i].w;if(I<.01)continue;vec3 d=lp[i].xyz-p;float r=length(d);if(r>9.)continue;float a=I/(1.+.34*r*r)*smoothstep(9.,3.,r);float nd=max(dot(n,d/r),0.)*.85+.15;if(a*nd<.015)continue;sum+=lc[i]*a*nd*(sharp?shadow(p+n*.02,lp[i].xyz):1.);}return sum;}
vec3 fog(vec3 c,vec3 p){float f=clamp((length(p-eye)-fs)/34.,0.,.85);return mix(c,vec3(.075,.07,.17),f);}`;
const world=prog(`layout(location=0)in vec3 p;layout(location=1)in vec2 t;layout(location=2)in vec3 n;layout(location=3)in vec2 m;uniform mat4 vp;out vec3 P,N;out vec2 U;flat out vec2 M;void main(){P=p;N=n;U=t;M=m;gl_Position=vp*vec4(p,1);}`,
`in vec3 P,N;in vec2 U;flat in vec2 M;out vec4 o;uniform sampler2DArray tex;uniform sampler2D gmap;uniform float time;${LIGHTING}
void main(){vec4 t=texture(tex,vec3(U,M.x));vec3 n=normalize(N);vec3 c=t.rgb*light(floor(P*16.+.001)/16.+n*.001,n,n.y>.6&&P.y<.3);
 if(M.y>-.5&&t.a<.9){float g=texelFetch(gmap,ivec2(int(M.y),0),0).r;c=mix(t.rgb*vec3(.12,.14,.3),t.rgb*(1.25+.12*sin(time*7.+M.y*3.)),g);} o=vec4(fog(c,P),1);}`);
const bill=prog(`uniform mat4 vp;uniform vec3 pos;uniform vec2 sz;uniform vec3 right;uniform float flip;out vec2 U;out vec3 P;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1);U=vec2(flip>0.?q.x:1.-q.x,1.-q.y);P=pos+right*(q.x-.5)*sz.x+vec3(0,q.y*sz.y,0);gl_Position=vp*vec4(P,1);}`,
`in vec2 U;in vec3 P;out vec4 o;uniform float layer,emit,alpha;uniform vec3 tint;${LIGHTING}
void main(){vec4 t=texture(spr,vec3(U,layer));if(emit>1.5){o=vec4(tint*t.a*alpha,0);return;}if(t.a<.5)discard;vec3 n=normalize(vec3(eye.x-P.x,2.,eye.z-P.z));vec3 c=emit>0.?t.rgb*tint:t.rgb*min(light(P,n,false)+vec3(.12,.1,.14),vec3(1.45));o=vec4(fog(c,P),alpha);}`);
const water=prog(`uniform mat4 vp;out vec3 P;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1);P=vec3(mix(-22.,22.,q.x),-.62,mix(2.,8.5,q.y));gl_Position=vp*vec4(P,1);}`,
`in vec3 P;out vec4 o;uniform float time;${LIGHTING}
void main(){vec3 p=floor(P*16.)/16.;float w=sin(p.x*2.3+time*1.4+sin(p.z*3.+time))*.5+sin(p.z*7.-time*2.2+p.x*.7)*.5;vec3 c=mix(vec3(.035,.05,.13),vec3(.07,.12,.25),step(.35,w));
 for(int i=0;i<12;i++){float I=lp[i].w;if(I<.01)continue;vec3 L=lp[i].xyz;float t=(eye.y+.62)/(eye.y+L.y+1.24);vec2 hit=mix(eye.xz,L.xz,t);float dx=p.x-hit.x+w*.22*(1.+(p.z-2.)*.2);float band=exp(-dx*dx*7.)*exp(-abs(p.z-hit.y)*.34);c+=lc[i]*I*band*step(-.25,sin(p.z*13.+time*3.+w*2.))*.62;}
 c+=vec3(.25,.3,.55)*step(.985,sin(p.x*5.1+time)*sin(p.z*9.3-time*.7));o=vec4(fog(c,P),1);}`);
const pts=prog(`layout(location=0)in vec4 p;layout(location=1)in vec4 c;uniform mat4 vp;uniform float sc;out vec4 C;void main(){gl_Position=vp*vec4(p.xyz,1);gl_PointSize=max(1.,p.w*sc/gl_Position.w);C=c;}`,`in vec4 C;out vec4 o;void main(){o=vec4(C.rgb*C.a,0);}`);
const VS=`out vec2 U;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);U=q;gl_Position=vec4(q*2.-1.,0,1);}`;
const bright=prog(VS,`in vec2 U;out vec4 o;uniform sampler2D s;uniform vec2 d;uniform float cut;void main(){vec3 c=vec3(0);float w[5]=float[](.227,.195,.122,.054,.016);for(int i=-4;i<=4;i++){vec3 t=texture(s,U+d*float(i)*1.5).rgb;t=max(t-cut,0.);c+=t*w[abs(i)];}o=vec4(c,1);}`);
const final=prog(VS,`in vec2 U;out vec4 o;uniform sampler2D s,b1,b2;uniform vec2 px;uniform float focus,time,flash;
void main(){float coc=smoothstep(.17,.48,abs(U.y-focus));vec3 c=vec3(0);for(int i=0;i<16;i++){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/16.)*coc*7.;c+=texture(s,U+vec2(cos(a),sin(a))*r*px).rgb;}c/=16.;
 c+=texture(b1,U).rgb*.55+texture(b2,U).rgb*.95;c+=flash*vec3(.35,.4,.6);c=c*(1.+c*.18)/(1.+c*.42);vec2 v=U-.5;c*=1.-dot(v,v)*.85;c=pow(c,vec3(.95,.98,.94));o=vec4(c,1);}`);
function texArray(list,w,h,wrap){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1,gl.RGBA8,w,h,list.length);list.forEach((c,i)=>gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,w,h,1,gl.RGBA,gl.UNSIGNED_BYTE,c));for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,wrap],[gl.TEXTURE_WRAP_T,wrap]])gl.texParameteri(gl.TEXTURE_2D_ARRAY,k,v);return t}
const atlas=texArray(layers,T,T,gl.REPEAT),sprTex=texArray(sprites,SW,SH,gl.CLAMP_TO_EDGE);
const gmap=gl.createTexture(),gdata=new Uint8Array(512*4);gl.bindTexture(gl.TEXTURE_2D,gmap);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA8,512,1);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
const vao=gl.createVertexArray();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);
[[3,0],[2,3],[3,5],[2,8]].forEach(([n,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,40,o*4)});
const pvao=gl.createVertexArray(),pbuf=gl.createBuffer();gl.bindVertexArray(pvao);gl.bindBuffer(gl.ARRAY_BUFFER,pbuf);for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,i*16)}
const empty=gl.createVertexArray();
const hdr=!!gl.getExtension('EXT_color_buffer_float');
function target(w,h,depth){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,hdr?gl.RGBA16F:gl.RGBA8,w,h);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);let rb;if(depth){rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb)}return{t,f,w,h,rb}}
let W,H,RW,RH,scene,q1,q2,e1,e2;
function resize(){W=innerWidth;H=innerHeight;const d=Math.min(devicePixelRatio||1,2);cv.width=W*d;cv.height=H*d;const k=Math.min(1,Math.sqrt(1.1e6/(W*H)));RW=Math.round(W*k);RH=Math.round(H*k);
 for(const t of[scene,q1,q2,e1,e2])if(t){gl.deleteFramebuffer(t.f);gl.deleteTexture(t.t);if(t.rb)gl.deleteRenderbuffer(t.rb)}
 scene=target(RW,RH,true);q1=target(RW>>2,RH>>2);q2=target(RW>>2,RH>>2);e1=target(RW>>3,RH>>3);e2=target(RW>>3,RH>>3)}
addEventListener('resize',resize);resize();
/* ---------- camera ---------- */
/* p, target x,y,z, distance, pitch, yaw */
const KEYS=[[0,-12.5,1.6,-1,19,.46,.22],[.13,-12,1.1,-.6,14,.5,.16],[.32,-6.4,1.2,-.6,13,.46,-.12],[.47,-1,1.5,-1.2,11,.38,.04],[.62,2.8,1.1,-.4,14,.55,.2],[.76,8.4,1.3,-.8,13.5,.46,-.18],[.86,5,2,-2,22,.5,-.08],[1,0,2.2,-3,33,.5,0]];
function camAt(p){let i=0;while(i<KEYS.length-2&&p>KEYS[i+1][0])i++;const a=KEYS[i],b=KEYS[i+1],u=sm(clamp((p-a[0])/(b[0]-a[0])));return a.map((v,k)=>lerp(v,b[k],u))}
let VP,eye,right,sc,fogStart=18;
function camera(p,mx,my){let[,tx,ty,tz,d,pitch,yaw]=camAt(p);const asp=W/H;if(asp<1){tx=lerp(hx+.4,tx,clamp((p-.8)/.12));d*=lerp(1.25,1.4,clamp((p-.8)/.2));ty-=1.2}yaw+=mx*.07;pitch+=my*.035;
 fogStart=Math.max(18,d*.95);
 eye=[tx+Math.sin(yaw)*Math.cos(pitch)*d,ty+Math.sin(pitch)*d,tz+Math.cos(yaw)*Math.cos(pitch)*d];
 let f=[tx-eye[0],ty-eye[1],tz-eye[2]];const fl=Math.hypot(...f);f=f.map(v=>v/fl);let r=[-f[2],0,f[0]];const rl=Math.hypot(...r);r=r.map(v=>v/rl);const u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];right=r;
 const t=Math.tan(.34),n=.5,F=90,sx=1/(t*asp),sy=1/t,A=(F+n)/(n-F),B=2*F*n/(n-F),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];sc=RH*sy/2;
 const view=[r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-dot(r,eye),-dot(u,eye),dot(f,eye),1];
 const P=[sx,0,0,0,0,sy,0,0,0,0,A,-1,0,0,B,0];VP=new Float32Array(16);for(let c=0;c<4;c++)for(let ro=0;ro<4;ro++)for(let k=0;k<4;k++)VP[c*4+ro]+=P[k*4+ro]*view[c*4+k]}
const project=(x,y,z)=>{const w=VP[3]*x+VP[7]*y+VP[11]*z+VP[15];return[((VP[0]*x+VP[4]*y+VP[8]*z+VP[12])/w*.5+.5)*W,(.5-(VP[1]*x+VP[5]*y+VP[9]*z+VP[13])/w*.5)*H,w]};
/* ---------- story ---------- */
const LINES=[[0,'TARA','The storm took every flame on Lantern Quay. Seven lamps. One pole. Scroll, and walk with me.'],
[.12,'TARA','Trim the wick flat, lift the glass, touch the flame. A flat wick burns clean and keeps the glass clear.'],
[.3,'OLD SAVITRI','There. I can see my own front step again. Bless you, child.'],
[.44,'TARA','That one is ours. My mother mends lamps at the front bench, my sister cuts glass at the back.'],
[.58,'MILO THE BAKER','Light on the quay means the dough goes in. Loaves at five, same as always.'],
[.74,'TARA','Last post. Look up the hill: when the quay is lit, the town wakes to it.'],
[.9,'MEHRA & DAUGHTERS','Lamp repair ₹180. Glass, cut to fit, ₹240. A year of street lighting, one visit each dusk. Come by the red awning.']];
let p=0,target_=0,t=0,line=-1,typed=0,flash=0,mx=0,my=0,hx=-14.6,face=1,visited=new Set;
const say=document.getElementById('say'),who=document.getElementById('who'),nEl=document.getElementById('n'),pips=document.getElementById('pips'),next=document.getElementById('next');
LAMPS.forEach(()=>pips.append(document.createElement('i')));
const maxS=()=>document.documentElement.scrollHeight-innerHeight||1;
next.onclick=()=>{const n=LINES.find(l=>l[0]>p+.03);scrollTo({top:maxS()*(n?Math.min(1,n[0]+.03):0),behavior:still?'auto':'smooth'})};
/* break and heal: snuffed lamps are relit, one after another, when Tara reaches them */
const snuff=(l,delay=0)=>{if(l.lit>.3&&!l.out)l.out=3+delay};
document.getElementById('gust').onclick=()=>{let k=0;LAMPS.forEach(l=>{if(l.lit>.3&&!l.out){snuff(l,k*.9);k++}});flash=1};
cv.addEventListener('click',e=>{for(const l of LAMPS){const[x,y,w]=project(l.x,2.4,l.z);if(w>0&&Math.hypot(e.clientX-x,e.clientY-y)<60){snuff(l);return}}});
addEventListener('pointermove',e=>{mx=e.clientX/W*2-1;my=e.clientY/H*2-1});
/* where Tara is for a given story time: she stands at each lamp as it lights */
const WAY=[[0,-14.6],...LAMPS.flatMap(l=>[[l.at-.035,l.x-.95],[l.at+.022,l.x-.95]]),[.8,11],[.9,1],[1,1]];
function walkAt(p){let i=0;while(i<WAY.length-2&&p>WAY[i+1][0])i++;const a=WAY[i],b=WAY[i+1];return lerp(a[1],b[1],clamp((p-a[0])/(b[0]-a[0]||1)))}
const rain=Array.from({length:420},(_,i)=>{const r=rng(i*71+3);r();return[r()*36-18,r()*12,r()*16-9,7+r()*5]});
const flies=Array.from({length:70},(_,i)=>{const r=rng(i*53+9);r();r();return[r()*34-17,.3+r()*2.4,r()*8-4,r()*TAU]});
const lanterns=Array.from({length:60},(_,i)=>{const r=rng(i*193+11);r();r();return[r()*30-15,r()*8,r()*9-9,r()*TAU,.35+r()*.5]});
const stars=Array.from({length:260},(_,i)=>{const r=rng(i*311+7);r();r();return[r()*120-60,r()*24-2,-34-r()*6,r()*TAU]});
const buf=new Float32Array(1100*8),lp=new Float32Array(48),lc=new Float32Array(36),oc=new Float32Array(72),ol=new Float32Array(18);
let last=performance.now();
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
 target_=clamp(scrollY/maxS());p+=(target_-p)*(still?1:Math.min(1,dt*3.2));
 /* lamps */
 let count=0;LAMPS.forEach((l,i)=>{if(l.out>0){l.out-=dt;if(l.out<0)l.out=0}const gust=l.out>0&&l.out<=3;const want=p>=l.at&&!gust?1:0;l.lit+=(want-l.lit)*Math.min(1,dt*(want?5:14));if(l.lit>.5){count++;if(!visited.has(i))visited.add(i)}pips.children[i].className=l.lit>.5?'on':''});nEl.textContent=count;
 /* Tara */
 const out=LAMPS.filter(l=>l.out>0&&l.out<1.5&&p>=l.at);const goal=out.length?out[0].x-.95:walkAt(p);const dx=goal-hx;const speed=still?99:Math.max(2.5,Math.abs(dx)*2.6);hx+=clamp(dx,-speed*dt,speed*dt);const walking=Math.abs(dx)>.06;if(walking)face=dx>0?1:-1;
 const lighting=!walking&&LAMPS.some(l=>Math.abs(l.x-.95-hx)<.2&&p>l.at-.03&&p<l.at+.025);if(lighting)face=1;
 const hero=walking?S['walk'+(Math.floor(t*9)%4)]:lighting?S['light'+(Math.floor(t*3)%2)]:(t%3.7<.13?S.blink:S['idle'+(Math.floor(t*1.6)%2)]);
 camera(p,mx,my);
 /* line of dialogue */
 let k=0;LINES.forEach((l,i)=>{if(p>=l[0])k=i});if(k!==line){line=k;typed=still?999:0;who.textContent=LINES[k][1];next.textContent=k==LINES.length-1?'Back to dusk':'Walk on'}
 {const s=LINES[line][2],n=Math.min(s.length,Math.floor(typed+=dt*55));if(say.dataset.n!==line+':'+n){say.dataset.n=line+':'+n;say.textContent=s.slice(0,n);const rest=document.createElement('span');rest.textContent=s.slice(n);say.append(rest)}}
 /* which windows glow: each house wakes after the lamp nearest to it */
 const dawn=clamp((p-.82)/.14);
 for(const w of windows){let on=0;const l=LAMPS.reduce((a,b)=>Math.abs(b.x-w.x)<Math.abs(a.x-w.x)?b:a);if(w.far)on=dawn*1.2>w.order?1:(w.order<.12?1:0);else on=(l.lit>.5&&w.order<.86)||dawn>w.order||w.order<.06?1:0;if(w.id===signId)on=1;if(w.id===clockId)on=.75;gdata[w.id*4]=on*255}
 gl.bindTexture(gl.TEXTURE_2D,gmap);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,512,1,gl.RGBA,gl.UNSIGNED_BYTE,gdata);
 /* lights: 7 lamps, Tara's flame, shop, two doors, boat */
 lp.fill(0);lc.fill(0);let n=0;const light=(x,y,z,I,c)=>{lp.set([x,y,z,I],n*4);lc.set(c,n*3);n++};
 LAMPS.forEach((l,i)=>light(l.x,2.55,l.z,l.lit*(4.4+.35*Math.sin(t*11+i*2)+.25*Math.sin(t*23+i)),[1,.62,.27]));
 const poleX=hx+face*(lighting?.7:.45);light(poleX,lighting?2.5:2.2,1.35,1.7+.3*Math.sin(t*17),[1,.7,.35]);
 light(0,1.5,-1.9,2.6,[1,.66,.34]);light(-8.3,1.3,-2.6,.7+dawn,[1,.55,.3]);light(8.3,1.3,-2.6,.3+LAMPS[5].lit+dawn,[1,.55,.3]);
 const bx=lerp(-19,-3.2,sm(clamp((p-.2)/.55)))+Math.sin(t*.4)*.4,by=-.72+Math.sin(t*1.7)*.05;light(bx+1.1,.9,4.8,1.6,[.45,.85,.8]);
 /* actors and props */
 const actors=[[hero,hx,0,1.25,2.45,face],[S['cat'+(Math.floor(t*1.3)%2)],p<.5?-7.4:lerp(-7.4,.9,sm(clamp((p-.5)/.1))),p<.5?1.5:-1.7,.9,1.3,1],[S['old'+(p>.3&&p<.44?Math.floor(t*3)%2:0)],-6.9,-1.7,0,2.25,1],[S['baker'+(p>.56?Math.floor(t*4)%2:0)],4.6,-1.5,0,2.35,1],[S['boy'+(Math.floor(t*2)%2)],lerp(9.4,1.6,dawn),-1.1,0,1.9,-1]];
 const occ=[];for(const[s,x,z,,h]of actors.map(a=>[a[0],a[1],a[2],a[3],a[4]]))occ.push([x,0,z,h,s]);for(const l of LAMPS)occ.push([l.x+.001,0,l.z,3,S.post]);for(const[s,x,z,h]of props)if(z>-3&&z<2)occ.push([x,0,z,h,S[s]]);
 const cx=camAt(p)[1];occ.sort((a,b)=>Math.abs(a[0]-cx)-Math.abs(b[0]-cx));const no=Math.min(18,occ.length);for(let i=0;i<no;i++){oc.set(occ[i].slice(0,4),i*4);ol[i]=occ[i][4]}
 flash=Math.max(0,flash-dt*2.2);
 gl.bindFramebuffer(gl.FRAMEBUFFER,scene.f);gl.viewport(0,0,RW,RH);gl.clearColor(.05,.045,.12,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D_ARRAY,sprTex);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,gmap);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,atlas);
 const use=P=>{gl.useProgram(P.p);gl.uniformMatrix4fv(P.u('vp'),false,VP);gl.uniform4fv(P.u('lp[0]'),lp);gl.uniform3fv(P.u('lc[0]'),lc);gl.uniform4fv(P.u('oc[0]'),oc);gl.uniform1fv(P.u('ol[0]'),ol);gl.uniform1i(P.u('no'),no);gl.uniform1i(P.u('spr'),1);gl.uniform3fv(P.u('eye'),eye);gl.uniform1f(P.u('time'),t);gl.uniform1f(P.u('fs'),fogStart)};
 use(world);gl.uniform1i(world.u('tex'),0);gl.uniform1i(world.u('gmap'),2);gl.bindVertexArray(vao);gl.drawArrays(gl.TRIANGLES,0,V.length/10);
 use(water);gl.bindVertexArray(empty);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 use(bill);gl.uniform3fv(bill.u('right'),right);
 const spr=(s,x,y,z,w,h,o={})=>{gl.uniform1f(bill.u('layer'),s);gl.uniform3f(bill.u('pos'),x,y,z);gl.uniform2f(bill.u('sz'),w,h);gl.uniform1f(bill.u('flip'),o.flip||1);gl.uniform1f(bill.u('emit'),o.emit||0);gl.uniform1f(bill.u('alpha'),o.a??1);gl.uniform3fv(bill.u('tint'),o.tint||[1,1,1]);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
 for(const[s,x,z,h]of props)spr(S[s],x,z>7?-.25:z>1.9?-.3:0,z,h*.75,h);
 for(const[s,x,z,,h,f]of actors)spr(s,x,0,z,h*.75,h,{flip:f});
 for(const l of LAMPS){spr(S.post,l.x,0,l.z,2.25,3);if(l.lit>.05)spr(S.glass,l.x,0,l.z+.02,2.25,3,{emit:1,tint:[2*l.lit,1.7*l.lit,1.2*l.lit]})}
 /* ferry */
 spr(S['boy'+(Math.floor(t*2)%2)],bx-.3,by+.25,4.55,1.15,1.55);spr(S.boat,bx,by-.35,4.62,3.6,2.3);spr(S.post,bx+1.1,by+.2,4.6,1.1,1.5);spr(S.glass,bx+1.1,by+.22,4.63,1.1,1.5,{emit:1,tint:[1,2,1.8]});
 /* glows, particles */
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);
 const glow=(x,y,z,s,c,a)=>spr(S.glow,x,y-s/2,z,s*.75,s,{emit:2,tint:c,a});
 for(const l of LAMPS)if(l.lit>.02)glow(l.x,2.55,l.z+.3,3.4,[1,.55,.2],l.lit*.55);
 glow(poleX,lighting?2.45:2.25,.3,1.6,[1,.65,.3],.55);glow(0,1.3,-2.5,3.6,[1,.55,.25],.22);glow(bx+1.1,by+1.3,4.7,1.8,[.3,.9,.8],.4);
 glow(-13,13,-30,9,[.55,.62,1],.5);glow(-13,13,-29.9,3.4,[1,.97,.85],1.6);
 let m=0;const pt=(x,y,z,s,r,g,b,a)=>{if(m<1100)buf.set([x,y,z,s,r,g,b,a],m++*8)};
 for(const[x,y,z,f]of stars)pt(x,y,z,.16,.8,.85,1,.35+.35*Math.sin(t+f));
 const storm=clamp(1-p*3.2)+flash;for(let i=0;i<rain.length*Math.min(1,storm);i++){const[x,y,z,v]=rain[i],yy=((y-t*v)%12+12)%12;for(let j=0;j<3;j++)pt(x+cx*.6-yy*.12-j*.015,yy+j*.11,z,.035,.45,.55,.85,.55-j*.14)}
 for(const[x,y,z,f]of flies){const a=clamp(p*2.5-.2);pt(x+Math.sin(t*.5+f)*.7,y+Math.sin(t*.9+f*2)*.4,z+Math.cos(t*.4+f)*.6,.07,2,1.5,.5,a*Math.max(0,Math.sin(t*2+f*5)))}
 /* chimney smoke and Tara's sparks */
 for(let i=0;i<14;i++){const u=(t*.2+i/14)%1;pt(-1.2+u*u*1.4+Math.sin(i*4+t)*.1,4.9+u*2.4,-4.9,.15+u*.5,.35,.32,.5,(1-u)*.3)}
 for(let i=0;i<8;i++){const u=(t*1.3+i/8)%1;pt(poleX+Math.sin(i*9+t*3)*.15*u,(lighting?2.6:2.3)+u*.7,1.35,.05,2,1.1,.4,1-u)}
 const rise=clamp((p-.87)/.12);if(rise>0)for(const[x,y,z,f,v]of lanterns){const yy=1+((y+t*v)%9)*1+rise*2,xx=x+Math.sin(t*.4+f)*.5;glow(xx,yy,z,1.1,[1,.45,.18],rise*.5);pt(xx,yy,z,.2,2.2,1.35,.55,rise)}
 gl.useProgram(pts.p);gl.uniformMatrix4fv(pts.u('vp'),false,VP);gl.uniform1f(pts.u('sc'),sc);gl.bindVertexArray(pvao);gl.bindBuffer(gl.ARRAY_BUFFER,pbuf);gl.bufferData(gl.ARRAY_BUFFER,buf.subarray(0,m*8),gl.DYNAMIC_DRAW);gl.drawArrays(gl.POINTS,0,m);
 gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(empty);
 /* bloom and tilt-shift */
 const pass=(dst,src,dx,dy,cut)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,dst.f);gl.viewport(0,0,dst.w,dst.h);gl.useProgram(bright.p);gl.bindTexture(gl.TEXTURE_2D,src.t);gl.uniform1i(bright.u('s'),0);gl.uniform2f(bright.u('d'),dx,dy);gl.uniform1f(bright.u('cut'),cut);gl.drawArrays(gl.TRIANGLES,0,3)};
 gl.activeTexture(gl.TEXTURE0);pass(q1,scene,1/q1.w,0,hdr?.82:.7);pass(q2,q1,0,1/q1.h,0);pass(e1,q2,1.5/e1.w,0,0);pass(e2,e1,0,1.5/e1.h,0);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.useProgram(final.p);[scene,q2,e2].forEach((s,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,s.t)});
 gl.uniform1i(final.u('s'),0);gl.uniform1i(final.u('b1'),1);gl.uniform1i(final.u('b2'),2);gl.uniform2f(final.u('px'),1/RW*(RH/800),1/RH*(RH/800));const f=project(hx,1,0)[1];gl.uniform1f(final.u('focus'),p>.82?.5:clamp(1-f/H,.3,.65));gl.uniform1f(final.u('flash'),flash*flash*(still?0:.5));gl.drawArrays(gl.TRIANGLES,0,3);
 gl.activeTexture(gl.TEXTURE0);
 if(!document.hidden)requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){last=performance.now();requestAnimationFrame(frame)}});
requestAnimationFrame(frame);
})();
