/* Миссия на двоих: ночной коттедж. Карта, охрана, заложник, двери, ночное видение */
const PW={value:1},DR=[],DEC=[],HY=2.8;
Object.assign(WP,{qr:{n:'Автомат с глушителем',dmg:46,rof:10,mag:30,res:90,rl:2.1,sh:.026,sa:.003,ru:.62,rs:.34,fov:46,sp:.98,auto:1,slot:0,q:1},qp:{n:'Пистолет с глушителем',dmg:40,rof:5.5,mag:12,res:36,rl:1.4,sh:.018,sa:.003,ru:.7,rs:.25,fov:54,sp:1.05,slot:1,q:1}});
GUN.qr=()=>{const g=GUN.rifle();g.b.cyl('#15181a',0,.054,-.63,.019,.019,.2,14,PI2).cyl('#000',0,.054,-.731,.009,.009,.002,10,PI2);for(let i=0;i<5;i++)g.b.cyl('#0b0d0e',0,.054,-.56-i*.034,.0198,.0198,.006,14,PI2);return{...g,mz:-.735}};
GUN.qp=()=>{const g=GUN.pist();g.b.cyl('#15181a',0,.056,-.25,.0165,.0165,.16,14,PI2).cyl('#000',0,.056,-.331,.008,.008,.002,10,PI2);return{...g,mz:-.335}};
/* поверхности */
Object.assign(TXF,{paint:g=>{const w=256;g.fillStyle='#dedbd3';g.fillRect(0,0,w,w);spk(g,w,2600,.035,1,4);sta(g,w,6,'70,60,45',.09)},ftile:g=>{const w=256;g.fillStyle='#8d8d88';g.fillRect(0,0,w,w);for(let j=0;j<4;j++)for(let i=0;i<4;i++){g.fillStyle=`hsl(40 7% ${(i+j)%2?rnd(80,86):rnd(66,72)}%)`;g.fillRect(i*64+1,j*64+1,62,62);g.fillStyle='#fff2';g.fillRect(i*64+2,j*64+2,60,3)}sta(g,w,4,'70,55,40',.12)},siding:g=>{const w=256;for(let i=0;i<10;i++){const l=rnd(74,84),y=i*25.6;g.fillStyle=`hsl(36 9% ${l}%)`;g.fillRect(0,y,w,26);g.fillStyle='#fff4';g.fillRect(0,y,w,2);const q=g.createLinearGradient(0,y+17,0,y+26);q.addColorStop(0,'#0000');q.addColorStop(1,'#0009');g.fillStyle=q;g.fillRect(0,y+17,w,9);g.fillStyle='#0004';g.fillRect((i*97)%w,y,2,25)}for(let i=0;i<150;i++){g.fillStyle=`rgba(60,45,30,${rnd(.03,.12)})`;g.fillRect(rnd(-40,w),rnd(0,w),rnd(30,120),1)}},
 shing:g=>{const w=256;for(let j=0;j<8;j++)for(let i=-1;i<8;i++){g.fillStyle=`hsl(215 9% ${rnd(48,68)|0}%)`;g.fillRect(i*32+(j%2)*16,j*32,31,31);g.fillStyle='#0006';g.fillRect(i*32+(j%2)*16,j*32+26,31,6)}spk(g,w,1500,.15)},
 wood:g=>{const w=512;for(let i=0;i<8;i++){let y=-rnd(0,200);while(y<w){const h=rnd(150,280);g.fillStyle=`hsl(${rnd(24,32)} ${rnd(17,25)}% ${rnd(56,72)}%)`;g.fillRect(i*64,y,63,h-2);for(let k=0;k<9;k++){g.fillStyle=`rgba(50,25,8,${rnd(.05,.2)})`;g.fillRect(i*64+rnd(0,60),y,rnd(1,2.5),h-2)}y+=h}g.fillStyle='#0008';g.fillRect(i*64+62,0,2,w)}},
 grass:g=>{const w=512;g.fillStyle='#6d7a50';g.fillRect(0,0,w,w);sta(g,w,30,'40,60,25',.35);sta(g,w,12,'120,105,60',.25);for(let i=0;i<9000;i++){g.strokeStyle=`hsla(${rnd(70,105)|0},30%,${rnd(24,60)|0}%,.5)`;const x=rnd(0,w),y=rnd(0,w);g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd(-3,3),y-rnd(3,9));g.stroke()}},
 gravel:g=>{const w=256;g.fillStyle='#8b857a';g.fillRect(0,0,w,w);for(let i=0;i<2600;i++){g.fillStyle=`hsl(35 6% ${rnd(35,80)|0}%)`;g.beginPath();g.ellipse(rnd(0,w),rnd(0,w),rnd(1,4),rnd(1,3),rnd(0,3),0,TAU);g.fill()}},
 wp:g=>{const w=256;g.fillStyle='#dcd8cc';g.fillRect(0,0,w,w);for(let i=0;i<4;i++){g.fillStyle='#0000000f';g.fillRect(i*64,0,32,w)}g.strokeStyle='#00000026';g.lineWidth=2.4;for(let j=0;j<4;j++)for(let i=0;i<4;i++){const x=i*64+(j%2?48:16),y=j*64+32;g.beginPath();for(const s of[-1,1]){g.moveTo(x,y+18);g.bezierCurveTo(x+s*20,y+6,x+s*16,y-14,x,y-20);g.moveTo(x,y+6);g.quadraticCurveTo(x+s*10,y,x+s*6,y-8)}g.stroke()}sta(g,w,3,'70,55,35',.12)},
 panel:g=>{const w=256;for(let i=0;i<4;i++){g.fillStyle=`hsl(27 22% ${rnd(58,68)}%)`;g.fillRect(i*64,0,64,w);for(let k=0;k<14;k++){g.fillStyle=`rgba(40,18,6,${rnd(.04,.18)})`;g.fillRect(i*64+rnd(0,62),0,rnd(1,3),w)}g.fillStyle='#0007';g.fillRect(i*64,0,3,w);g.fillStyle='#fff2';g.fillRect(i*64+3,0,1,w)}},
 carpet:g=>{const w=256;g.fillStyle='#b9b2a6';g.fillRect(0,0,w,w);spk(g,w,9000,.16,1,2)}});
/* план дома: x −6…6, z −5…4; стены по целым метрам, проёмы по метру */
const MIS={sp:[[.5,15.4,0],[-1.6,15.6,0],[2,16.6,0],[-3,16.6,0]],brk:[6.25,-1.5],hst:[4.9,1.5,HY],
 g:[{r:[[-3.5,7.5],[9.5,7.5],[9.5,-7.5],[-8.5,-7.5],[-8.5,7.5]],w:'smg',fl:1},{r:[[2.5,5.5]],y:Math.PI,w:'pist',cig:1},{r:[[-1.6,3.4]],y:.95,w:'pist'},{r:[[-2.5,-3.5],[-5.5,-1.5],[-.5,-1.5]],w:'smg',fl:1},{r:[[.5,2.5],[-.5,-4.5]],w:'shot',fl:1},{r:[[3.5,3.4]],y:.3,w:'pist'},{r:[[.5,-4.5,HY],[-.5,2.5,HY],[-2.5,1.5,HY]],w:'smg',fl:1},{r:[[-2.4,-1.5,HY]],y:1.3,w:'pist'},{r:[[3.3,.6,HY]],y:Math.PI*.6,w:'smg'}]};
const RECT=(m,x0,z0,x1,z1,y0,y1,c=0xffffff,o={})=>{const b={a:[Math.min(x0,x1),y0,Math.min(z0,z1)],b:[Math.max(x0,x1),y1,Math.max(z0,z1)],m,c,...o};B.push(b);return b};
MAPS.push({n:'Коттедж',co:1,st:[.5,15.5],goal:[[0,3]],f(){DEC.length=0;DR.length=0;const S=['siding',0xe4ddcf],T=.1;
 // стена вдоль x (ax=0) или z (ax=1): проёмы [начало, конец, вид]
 const wl=(ax,at,p,q,y,A,Z,H=[])=>{const h=y?2.5:2.6,part=(a,b,y0,y1,o={})=>{if(b-a<.01)return;const f=ax?[Z,A,A,Z,A,A]:[A,Z,A,Z,A,A];return ax?RECT(A[0],at-T,a,at+T,b,y+y0,y+y1,A[1],{f,...o}):RECT(A[0],a,at-T,b,at+T,y+y0,y+y1,A[1],{f,...o})};let c=p-T*0;for(const[a,b,k]of H){part(c,a,0,h);part(a,b,2.12,h);if(k==='w'||k==='x'){part(a,b,0,.95);const G=ax?RECT('none',at-.03,a,at+.03,b,y+.95,y+2.12,0,{gl:k==='w'?1:0}):RECT('none',a,at-.03,b,at+.03,y+.95,y+2.12,0,{gl:k==='w'?1:0});DEC.push({k:'win',ax,at,a,b,y,x:k==='x'})}else if(k==='d')DR.push({ax,at,a,b0:b,y,o:0,t:0,s:1});if(k!=='w'&&k!=='x')DEC.push({k:'jam',ax,at,a,b,y});c=b}part(c,q,0,h)};
 const LV=['wp',0xb9c2a0],KT=['paint',0xe9dfc8],HL=['wp',0xd8c3a0],OF=['panel',0xe0d2c2],UT=['tile',0xe8ecec],MB=['wp',0xb7a6b4],B2=['paint',0xa9bccb],HR=['paint',0xa7a094],BT=['tile',0xdfeaf0];
 // наружные: A смотрит в +z/+x
 wl(0,4,-6.1,-1,0,S,LV,[[-5,-3,'w']]);wl(0,4,-1,2,0,S,HL,[[0,1,'d']]);wl(0,4,2,6.1,0,S,OF,[[3,5,'w']]);
 wl(0,-5,-6.1,-1,0,KT,S,[[-4.5,-3,'w']]);wl(0,-5,-1,2,0,HL,S,[[-1,0,'d']]);wl(0,-5,2,6.1,0,UT,S);
 wl(1,-6,-5,-1,0,KT,S,[[-3,-2,'w']]);wl(1,-6,-1,4,0,LV,S,[[2.7,3.6,'w']]);wl(1,6,-5,0,0,S,UT,[[-4,-3,'w']]);wl(1,6,0,4,0,S,OF,[[1.4,2.6,'w']]);
 wl(1,-1,-5,-1,0,HL,KT,[[-4,-3,'d']]);wl(1,-1,-1,4,0,HL,LV,[[1,3,'o']]);wl(0,-1,-6,-1,0,LV,KT,[[-5,-4,'d']]);
 wl(1,2,-5,0,0,UT,HL);wl(1,2,0,4,0,OF,HL,[[2,3,'d']]);wl(0,0,2,6,0,OF,UT,[[4,5,'d']]);
 // второй этаж
 wl(0,4,-6.1,-1,HY,S,MB,[[-5,-3,'w']]);wl(0,4,-1,2,HY,S,HL,[[0,1,'w']]);wl(0,4,2,6.1,HY,S,HR,[[3,5,'x']]);
 wl(0,-5,-6.1,-1,HY,B2,S,[[-4.8,-3.6,'w']]);wl(0,-5,-1,2,HY,HL,S,[[-.6,.4,'w']]);wl(0,-5,2,6.1,HY,BT,S,[[3,4,'w']]);
 wl(1,-6,-5,0,HY,B2,S,[[-2.4,-1.2,'w']]);wl(1,-6,0,4,HY,MB,S);wl(1,6,-5,0,HY,S,BT);wl(1,6,0,4,HY,S,HR);
 wl(1,-1,-5,0,HY,HL,B2,[[-3,-2,'d']]);wl(1,-1,0,4,HY,HL,MB,[[1,2,'d']]);wl(0,0,-6,-1,HY,MB,B2);wl(1,2,-5,0,HY,BT,HL,[[-5,-4,'d']]);wl(1,2,0,4,HY,HR,HL,[[2,3,'d']]);wl(0,0,2,6,HY,HR,BT);
 // перекрытия с проёмом над лестницей, потолок, лестница
 for(const[a,b,c,d]of[[-6.1,-5.1,1,4.1],[1,1,2,4.1],[1,-5.1,2,-4],[2,-5.1,6.1,4.1]])RECT('paint',a,b,c,d,2.6,HY,0xe6e2d8);RECT('paint',-6.1,-5.1,6.1,4.1,5.3,5.42,0xe6e2d8);
 for(let i=0;i<14;i++)RECT('panel',1.02,1-i*5/14,1.98,1-(i+1)*5/14,0,(i+1)*.2,0xb98a62);RECT('none',.97,-4,1.03,1,HY,HY+1,0,{});RECT('none',1,.97,2,1.03,HY,HY+1,0,{});RECT('none',.97,-4,1.02,-.4,0,1.2,0,{});
 // двор
 const F=(a,b,c,d)=>RECT('none',a,b,c,d,0,3,0,{gl:1,fence:1});F(-13,-11,13,-10.9);F(-13.05,-11,-12.95,12);F(12.95,-11,13.05,12);F(-13,11.95,-1,12.05);F(2,11.95,13,12.05);F(-15,18.2,15,18.4);F(-15.1,12,-15,18.3);F(15,12,15.1,18.3);
 const it=(k,x,z,w,d,h,y=0,r=0)=>{RECT('none',x-w/2,z-d/2,x+w/2,z+d/2,y,y+h,0,{nw:1});DEC.push({k,x,z,w,d,h,y,r})},dc=(k,x,z,y=0,r=0,o)=>DEC.push({k,x,z,y,r,...o});
 it('van',6.4,15.6,5,2.1,2.3);it('pick',9.6,4.2,2,4.4,1.4);for(const[x,z]of[[-10.5,-8.5],[-11,3.5],[-7.2,10.4],[11,-9],[11.3,10.6],[4.6,-9.6],[-4,-9.8]])it('tree',x,z,.6,.6,3);it('logs',-7,-3.6,.9,2.2,1.1);it('bush',-3,4.75,3.4,.7,.7);it('bush',4.4,4.75,2.2,.7,.7);it('table2',-3.6,-7.4,1.6,.9,.75);it('ac',6.6,-3.9,.7,.9,.8);dc('brk',6.1,-1.5);dc('post',-1.7,11);dc('path',.5,8);
 // гостиная
 it('sofa',-3,1.6,.95,2.1,.8,0,-1);it('ctab',-4.5,1.6,.6,1.1,.42);it('fire',-5.75,1.3,.5,1.7,1.25);it('arm',-5.2,-.2,.85,.85,.8,0,1);it('book',-2.4,-.72,2,.36,2.1,0,0);it('plant',-1.5,3.55,.45,.45,1.3);
 // кухня
 it('cnt',-3.9,-4.6,3.4,.62,.92);it('frd',-5.6,-4.5,.7,.75,1.9);it('dtab',-2.9,-2.3,1.3,.85,.76);
 // холл, кабинет, котельная
 it('cons',-.76,-.5,.3,1.1,.8);it('coat',1.7,3.65,.4,.35,1.8);it('desk',5.3,2,.8,1.7,.76);it('book',2.32,.9,.36,1.4,2.1,0,1);it('chr',4.4,2,.5,.5,.95,0,-1);it('wash',2.7,-4.6,.65,.62,.9);it('wash',3.4,-4.6,.65,.62,.9);it('boil',5.5,-4.4,.65,.65,1.8);it('shlf',5.7,-1.5,.4,1.9,1.9);
 // спальни, комната с заложником, ванная, площадка
 it('bed',-5,2,2,1.7,.55,HY);it('nst',-5.7,.75,.45,.45,.55,HY);it('ward',-2.6,.42,1.8,.6,2.1,HY);it('bed1',-5.4,-3.8,.95,2,.5,HY);it('bed1',-3,-3.9,.95,2,.5,HY);it('nst',-4.2,-4.6,.45,.45,.55,HY);it('ward',-4.6,-.42,1.8,.6,2.1,HY,2);
 it('box',5.4,3.4,.9,.8,.8,HY);it('box',2.6,3.6,.7,.6,.6,HY);it('nst',5.6,.5,.5,.5,.7,HY,3);dc('chair',4.9,1.5,HY);it('tub',5.1,-.5,1.6,.75,.6,HY);it('sink',3,-.4,.7,.5,.85,HY);it('wc',5.5,-4.55,.45,.65,.75,HY);it('arm',1.5,3.4,.8,.8,.8,HY,2);
 // свет: в доме от щитка, остальное горит всегда (последнее число)
 const l=(x,y,z,c,r,p,k=0)=>LP.push([x,y,z,...c,r,p,k]),W=[1,.76,.5],Q=[1,.85,.66];l(-3.5,2.35,1.5,W,6,1);l(-3,2,-2.4,Q,5.5,1.15);l(0,2.4,2.6,W,5,.9);l(0,2.4,-2.6,W,5,.8);l(4.2,2.35,2,Q,5,1);l(4,2.4,-2.6,[.85,.95,1],5,.9);l(-3.4,HY+2.2,2,W,5,.85);l(-3.5,HY+2.25,-2.4,Q,5,.7);l(0,HY+2.25,-2,W,5,.8);l(0,HY+2.25,2.4,W,4.5,.7);l(4,HY+2.25,-2.4,[.85,.95,1],5,.9);l(.5,2.5,4.5,W,6,.9);
 l(-5.3,.45,1.3,[1,.42,.12],4.2,.95,1);l(5.55,HY+.98,.55,[1,.55,.2],4.6,.9,1);l(-1.7,2.9,10.6,[1,.72,.42],6.5,.75,1)}});
const isIn=e=>e.x>-6&&e.x<6&&e.z>-5&&e.z<4;
/* двери: толкаем телом, створка уходит от вошедшего */
function doorsReset(){for(const d of DR){d.o=d.t=0;if(!d.b)d.b={a:d.ax?[d.at-.03,d.y,d.a]:[d.a,d.y,d.at-.03],b:d.ax?[d.at+.03,d.y+2.12,d.b0]:[d.b0,d.y+2.12,d.at+.03],m:'door',c:0};if(!B.includes(d.b))B.push(d.b);if(d.g)d.g.rotation.y=d.ax?-Math.PI/2:0}}
function doors(dt){for(const d of DR){const cx=d.ax?d.at:(d.a+d.b0)/2,cz=d.ax?(d.a+d.b0)/2:d.at;if(!d.t)for(const e of Object.values(E)){if(!e.al||e.dn||Math.abs(e.y-d.y)>1||Math.abs(e.x-cx)>.95||Math.abs(e.z-cz)>.95||e.hs&&!(G.f&2))continue;const n=d.ax?e.x-cx:e.z-cz,t=d.ax?e.z-cz:e.x-cx;if(Math.abs(n)>.85||Math.abs(t)>.62)continue;d.t=1;d.s=n>0?1:-1;d.v=cl(Math.hypot(e.vx,e.vz)/2.6,.75,2.6);SF.door([cx,d.y+1,cz],d.v>1.6?.5:.16);break}
 if(d.t&&d.o<1){d.o=Math.min(1,d.o+dt*d.v*1.5);const k=1-Math.pow(1-d.o,2.2);if(d.g)d.g.rotation.y=(d.ax?-Math.PI/2:0)+(d.ax?-1:1)*d.s*k*1.7;if(d.o>.3){const i=B.indexOf(d.b);if(i>=0)B.splice(i,1)}}}}
/* места бойцов */
function misAt(e){if(e.hs)return[MIS.hst[0],MIS.hst[1],Math.PI/2,HY];if(e.bot){const p=MIS.g[+e.id[1]],q=p.r[0];return[q[0],q[1],p.y??0,q[2]||0]}const l=Object.values(E).filter(o=>!o.bot).map(o=>o.id).sort(),q=MIS.sp[Math.max(0,l.indexOf(e.id))%4];return[q[0],q[1],q[2],0]}
function setGuards(){for(const e of Object.values(E))if(e.bot)drop(e);for(let i=0;i<9;i++)mkEnt('b'+i,1,'Охранник',1,1);mkEnt('b9',0,'Заложник',1,1).hs=1}
const crew=()=>Object.values(E).filter(e=>!e.bot&&e.rn===G.r);
/* ведущий: ход миссии */
let endT=0;function misHost(dt){if(G.ph==='l'||G.ph==='o')return;if(G.ph==='f'){G.t-=dt;if(G.t<=0){G.ph='p';G.t=0}return}G.t+=dt;const P=crew(),o=G.f;for(const e of P)G.f|=(e.u||0)&3;if(G.f&1&&!(o&1)){const g=Object.values(E).filter(e=>e.bot&&!e.hs&&e.al&&e.ai&&e.ai.st<1).sort((a,b)=>Math.hypot(a.x-7,a.z+1.5)-Math.hypot(b.x-7,b.z+1.5));for(const q of g.slice(0,1))noise(q,[7,-1.5,0],3)}
 if(P.length&&P.every(e=>!e.al||e.dn)){if((endT+=dt)>2.2){G.w=1;G.ph='o'}}else endT=0;const h=E.b9,A=P.filter(e=>e.al);if(G.f&2&&A.length&&A.every(e=>e.z>12.8&&!e.dn)&&(!h||h.z>12.2)){G.w=0;G.ph='o'}}
const goalT=()=>!(G.f&1)&&!(G.f&2)?'Отключите свет: щиток на правой стене дома':!(G.f&2)?'Найдите заложника на втором этаже':'Выведите заложника к фургону';
/* охрана */
function noise(e,p,d=1){const a=e.ai;if(!a||a.st>1)return;a.ls=p;a.st=1;a.dl=rnd(.5,1.1)*d;a.lk=0;a.p=[];a.pi=0;a.aw=Math.max(a.aw,.45)}
function walk(e,a,x,z,y,v,dt){const k=(x*2|0)+','+(z*2|0)+','+(y>1.5);if(a.pk!==k||(a.go-=dt)<0){a.pk=k;a.go=6;a.p=path(e.x,e.z,x,z,e.y,y);a.pi=0}let q=a.p[a.pi];while(q&&Math.hypot(q[0]-e.x,q[1]-e.z)<.3)q=a.p[++a.pi];if(!q||Math.hypot(x-e.x,z-e.z)<.5&&Math.abs(y-e.y)<.6)return null;for(let j=Math.min(a.p.length-1,a.pi+4);j>a.pi;j--)if(clearH(e,a.p[j])){a.pi=j;q=a.p[j];break}const d=Math.hypot(q[0]-e.x,q[1]-e.z)||1;if((a.sk+=dt)>1.2){if(Math.hypot(e.x-a.px,e.z-a.pz)<.25){a.pk='';a.nx=(a.nx||0)+1}else a.nx=0;a.sk=0;a.px=e.x;a.pz=e.z}return[(q[0]-e.x)/d*v,(q[1]-e.z)/d*v,Math.atan2(e.x-q[0],e.z-q[1])]}
const clearH=(e,q)=>{if(Math.abs(q[2]-e.y)>.12)return 0;const n=Math.ceil(Math.hypot(q[0]-e.x,q[1]-e.z)/.3);for(let i=1;i<=n;i++)if(hitB(e.x+(q[0]-e.x)*i/n,e.y+.06,e.z+(q[1]-e.z)*i/n,.34,1.7))return 0;return 1};
function guard(e,dt){if(e.hs)return captive(e,dt);const w=WP[e.w],P=MIS.g[+e.id[1]]||MIS.g[1],df=G.df,a=e.ai??={p:[],pi:0,pk:'',go:0,st:0,aw:0,sn:rnd(0,.1),ex:0,ey:0,et:0,rt:0,bu:0,bp:0,pt:0,wt:rnd(1,3),sb:{},ls:null,lk:0,sk:0,px:0,pz:0,sT:0,sd:1};e.mg??=w.mag;e.sl=e.ln=0;
 if(!e.al||G.ph!=='p'){body(e,0,0,dt);e.aw=0;return}
 if(a.bl>0){a.bl-=dt;e.cr=1;e.yaw+=Math.sin(T*5+e.x)*dt*2;e.pit=-.5;body(e,0,0,dt);e.aw=2;return}
 const dark=G.f&1,o=[e.x,e.y+(e.cr?1.1:1.52),e.z];
 if((a.sn-=dt)<0){a.sn=.1;let best=null,bd=1e9,vis=0;
  for(const f of Object.values(E)){if(f===e||f.hs)continue;const dy=f.y-e.y,d=Math.hypot(f.x-e.x,f.z-e.z),D=d+Math.abs(dy)*1.7;if(f.tm===1){if(!f.al&&!a.sb[f.id]&&d<7&&Math.abs(dy)<1&&Math.abs(wrap(Math.atan2(e.x-f.x,e.z-f.z)-e.yaw))<.95&&see(o,[f.x,f.y+.35,f.z])){a.sb[f.id]=1;noise(e,[f.x,f.z,f.y]);a.aw=.7}else if(f.al&&T-f.spk<.15&&D<15&&a.st<2&&f.ai?.ls)noise(e,f.ai.ls);continue}
   if(!f.al||f.dn)continue;const an=Math.abs(wrap(Math.atan2(e.x-f.x,e.z-f.z)-e.yaw)),fired=T-f.spk<.15,sp=Math.hypot(f.vx,f.vz),lit=!dark&&isIn(f)?1:!dark&&Math.abs(f.x-.5)<4&&f.z<8?.45:.08;let R=mix(3.6,13,lit)*(f.cr?.72:1)*(a.st===2?1.8:a.st===1?1.2:1)*[.85,1,1.15][df];if(dark&&P.fl&&an<.3)R=Math.max(R,10);if(fired)R=Math.max(R,7);
   const L=d<R+.5||fired?see(o,[f.x,f.y+(f.cr?1:1.42),f.z]):false;if(L&&d<R&&(an<1.05||d<.9||a.st===2&&an<1.7)){vis=1;a.aw+=.1*(a.st===2?8:mix(4.2,.9,cl(d/R))*(sp<.4?.65:1))*[.75,1,1.3][df];if(d<bd){bd=d;best=f}a.ls=[f.x,f.z,f.y];a.lt=1.6}
   const nr=fired?WP[f.w]?.q?5:22:sp<.5?0:f.cr?.9:sp<2.1?1.7:sp<3.3?4:8;if(nr&&D*(L?1:1.3)<nr&&a.st<2)noise(e,[f.x,f.z,f.y])}
  if(!vis)a.aw=Math.max(0,a.aw-.022);a.tg=null;if(best&&a.aw>=.4&&a.st<1){a.st=1;a.dl=rnd(.4,.8);a.lk=0}if(best&&a.aw>=1){if(a.st<2){a.st=2;a.rt=[.85,.6,.4][df]*rnd(.8,1.3);a.hd=1;G.f|=4;for(const g of Object.values(E))if(g!==e&&g.tm&&g.al&&g.ai&&Math.hypot(g.x-e.x,g.z-e.z)+Math.abs(g.y-e.y)*1.5<8)noise(g,a.ls,1.8)}a.tg=best}}
 a.lt=(a.lt||0)-dt;e.cd-=dt;a.bp-=dt;if(e.rl&&(a.rT-=dt)<0){e.rl=0;e.mg=w.mag}let m=null,ty=null,tp=0,mx=0,mz=0;const t=a.tg;
 if(a.st===2&&t){const d=Math.hypot(t.x-e.x,t.z-e.z);if((a.et-=dt)<0){a.et=rnd(.25,.5);a.hd*=.8;const q=[.1,.06,.032][df]*(.5+a.hd)*(dark?1.35:1);a.ex=rnd(-q,q);a.ey=rnd(-q,q)*.6}ty=Math.atan2(e.x-t.x,e.z-t.z)+a.ex;tp=Math.atan2(t.y+(t.cr?.8:1.2)-o[1],d)+a.ey;a.rt-=dt;if((a.sT-=dt)<0){a.sT=rnd(.5,1.3);a.sd=pick([-1,0,0,1]);e.cr=Math.random()<.3?1:0}const s=Math.sin(e.yaw),c=Math.cos(e.yaw);mx=c*a.sd*1.5;mz=-s*a.sd*1.5;
  if(a.rt<0&&e.cd<0&&!e.rl&&a.bp<0&&Math.abs(wrap(ty-e.yaw))<.1){if(e.mg<=0){e.rl=1;a.rT=w.rl}else{e.mg--;e.cd=1/w.rof*(w.auto?1:rnd(1.2,1.9));shoot(e,o,e.yaw,e.pit,w.sa+.01+a.bu*.003);e.pit+=w.ru*.006;if(++a.bu>=(w.auto?[3,4,6][df]:2)){a.bu=0;a.bp=rnd(.4,.95)}}}}
 else{e.cr=0;if(a.st===2){if(a.lt<0){a.st=1;a.dl=.3;a.lk=0;a.srch=1}else ty=a.ls?Math.atan2(e.x-a.ls[0],e.z-a.ls[1]):null}
  else if(a.st===1&&a.ls){const L=a.ls;if((a.dl-=dt)>0)ty=Math.atan2(e.x-L[0],e.z-L[1]);else if(!a.lk){m=walk(e,a,L[0],L[1],L[2],a.srch?2.4:1.6,dt);if(!m||a.nx>2){a.lk=rnd(3,5);a.ly=e.yaw;a.nx=0}}else{ty=a.ly+Math.sin(T*1.5)*1.5;if((a.lk-=dt)<=0){a.st=0;a.aw=0;a.srch=0;a.ls=null;a.wt=0;a.pk=''}}}
  else{const r=P.r,q=r[a.pt%r.length];if((a.wt-=dt)<0){m=walk(e,a,q[0],q[1],q[2]||0,1.15,dt);if(!m){a.ly=r.length>1?e.yaw:P.y;a.wt=r.length>1?rnd(2,4.5):rnd(4,8);if(r.length>1)a.pt++;a.pk=''}}if(!m)ty=(a.ly??P.y??e.yaw)+Math.sin(T*.7+e.x)*.45}}
 if(m){mx=m[0];mz=m[1];ty=m[2]+Math.sin(T*1.2+e.z)*.18}if(ty!=null)e.yaw+=wrap(ty-e.yaw)*ex(a.st===2?[5,7,10][df]:3.6,dt);e.pit+=(tp-e.pit)*ex(8,dt);e.ac=7;body(e,mx,mz,dt);e.aw=a.st}
function captive(e,dt){const a=e.ai??={p:[],pi:0,pk:'',go:0,sk:0,px:0,pz:0};if(!(G.f&2)||G.ph!=='p'){e.vx=e.vz=0;return}a.f=(a.f||0)+dt;if(a.f<.8)return;let b=null,m=99;for(const f of crew())if(f.al&&!f.dn){const d=Math.hypot(f.x-e.x,f.z-e.z)+Math.abs(f.y-e.y)*2;if(d<m){m=d;b=f}}let q=null;if(b&&(m>1.9||e.z<12.3&&b.z>12.8))q=walk(e,a,b.x,b.z,b.y,m>4?3.6:2.3,dt);if(q)e.yaw+=wrap(q[2]-e.yaw)*ex(7,dt);e.cr=b?.cr||0;if(e.cr&&q){q[0]*=.75;q[1]*=.75}e.ac=8;body(e,q?q[0]:0,q?q[1]:0,dt)}
/* действия рядом: щиток, заложник, раненый напарник */
function useT(){if(!G?.co||G.ph!=='p'||!me?.al||me.dn)return null;const nr=(x,z,y,r)=>Math.hypot(me.x-x,me.z-z)<r&&Math.abs(me.y-y)<1;for(const f of crew())if(f!==me&&f.al&&f.dn&&nr(f.x,f.z,f.y,1.7))return{k:'rv',id:f.id,t:'Поднять напарника',d:2.6};if(!(G.f&1)&&!(me.u&1)&&nr(MIS.brk[0]+.4,MIS.brk[1],0,1.5))return{k:1,t:'Отключить свет',d:1.1};const h=E.b9;if(h&&!(G.f&2)&&!(me.u&2)&&nr(h.x,h.z,h.y,1.7))return{k:2,t:'Освободить',d:1.8};return null}
function misMe(dt){const u=V.uT=useT();if(V.uA&&u&&V.uA===u.k&&Math.hypot(me.x-V.ux,me.z-V.uz)<.7){V.uP+=dt/u.d;if(V.uP>=1){V.uA=0;if(u.k==='rv'){me.rv=[u.id,(me.rv?.[1]||0)+1];const f=E[u.id];if(f?.own)standUp(f);toast('Напарник снова в строю')}else{me.u=(me.u||0)|u.k;if(u.k===2)toast('Заложник идёт за вами')}SF.click(900,.25)}}else{V.uA=0;V.uP=0}
 if(me.dn){me.dnT-=dt;const p=crew().find(f=>f!==me&&f.rv&&f.rv[0]===me.id);if(p&&p.rv[1]!==me.rs)standUp(me);else if(me.dnT<=0||!crew().some(f=>f!==me&&f.al&&!f.dn)&&(me.dnT-=dt*8)<=0){me.dn=0;me.hp=0;me.al=0;me.dt=0;me.de++;V.dT=0}}else if(me.al){V.sH=(V.sH||0)+dt;if(V.sH>5&&me.hp<100)me.hp=Math.min(100,me.hp+dt*14)}}
function standUp(e){e.dn=0;e.hp=55;e.dt=9;if(e===me){V.sH=0;SF.beep(700)}}
const fallCo=v=>{if(!G.co||v.bot||v.dn||!crew().some(f=>f!==v&&f.al&&!f.dn))return 0;v.hp=1;v.dn=1;v.dnT=35;v.dt=0;v.rl=0;const p=crew().find(f=>f!==v&&f.rv&&f.rv[0]===v.id);v.rs=p?p.rv[1]:undefined;if(v===me){V.fire=0;V.ads=0;V.lean=0;V.uA=0;banner('Вы ранены','Напарник может вас поднять')}return 1};
/* светошумовая */
function flashBang(n){const p=[n.x,n.y+.25,n.z];SF.flash(p);burst(p,3.2,.12);burst(p,1.6,.2,2);puffs(p,6,.7,'#b9bcc0',.5,1.6);wL.position.set(...p);wL.t=.16;for(const e of Object.values(E))if(e.own&&e.bot&&!e.hs&&e.al&&Math.hypot(e.x-n.x,e.y-n.y,e.z-n.z)<7&&see(p,[e.x,e.y+1.4,e.z])){if(e.ai){e.ai.bl=rnd(3,4.2);e.ai.st=2;e.ai.lt=0;e.ai.aw=.5}}if(me?.al&&!me.dn){const c=cam.position,d=Math.hypot(c.x-n.x,c.y-n.y,c.z-n.z);if(d<9&&see(p,c.toArray())){const f=dirOf(me.yaw,me.pit),q=((n.x-c.x)*f[0]+(n.y-c.y)*f[1]+(n.z-c.z)*f[2])/d;V.wh=cl((q>0?1.5:.5)-d*.08,0,1.5)}}}
