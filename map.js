/* Общие мелочи, карта, столкновения, лучи и поиск пути */
const $=i=>document.getElementById(i),TAU=Math.PI*2,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,rnd=(a=0,b=1)=>a+Math.random()*(b-a),ex=(r,dt)=>1-Math.exp(-r*dt),wrap=a=>{a=(a+Math.PI)%TAU;return a<0?a+Math.PI:a-Math.PI},pick=a=>a[Math.random()*a.length|0];
const B=[];// x0,y0,z0,x1,y1,z1,материал,цвет,без столкновений
const MX=30,MZ=20,CELL=1,GW=MX*2,GH=MZ*2;
const bx=(m,x,z,w,d,h,y=0,c=0xffffff,o={})=>{const put=(x,z)=>B.push({a:[x-w/2,y,z-d/2],b:[x+w/2,y+h,z+d/2],m,c,...o});put(x,z);if(!o.one)put(-x,-z)};
const wall=(x0,z0,x1,z1,h=3.4,y=0,c=0xd9cdb8)=>bx('plaster',(x0+x1)/2,(z0+z1)/2,Math.abs(x1-x0)||.35,Math.abs(z1-z0)||.35,h,y,c);
let LP=[],CM=-1;/* лампы: x y z цвет радиус сила */
const MAPS=[{n:'Метро',f(){const W=(x0,z0,x1,z1,h,y=0,m='tile',c=0xffffff,t=.3)=>bx(m,(x0+x1)/2,(z0+z1)/2,Math.abs(x1-x0)||t,Math.abs(z1-z0)||t,h,y,c),crate=(x,z,s=1.1,y=0)=>bx('crate',x,z,s,s,s,y,0xd2b080);
 bx('tile',0,-20.5,62,1,5.4,0,0xffffff);bx('tile',-30.5,0,1,42,5.4,0,0xffffff);bx('conc',0,0,62,42,.4,5.4,0x8d9296,{one:1});
 for(const x of[-20,-12,-4,4,12,20]){bx('marble',x,-4,.9,.9,5.4,0,0xe9e2d4)}
 // вагон, через который можно пройти насквозь
 const T=0x2f6f8f,D=[-16.5,-10.5,-3.5];bx('metal',-10,-10,18,3,.3,0,0x50565c);bx('metal',-10,-10,18.1,3.1,.22,2.75,0xaab4ba);
 for(const z of[-11.45,-8.55]){let x=-19;for(const d of[...D,99]){const e=d>9?-1:d-.95;W(x,z,e,z,.85,.3,'metal',T,.12);W(x,z,e,z,.55,2.2,'metal',0xd5dbdd,.12);for(let q=x+.1;q<=e;q+=Math.max(1.2,(e-x-.2)/Math.max(1,Math.round((e-x)/2.1))))bx('metal',q,z,.16,.12,1.05,1.15,0xd5dbdd);x=d+.95}}
 for(const x of[-18.94,-1.06]){W(x,-11.5,x,-10.7,2.45,.3,'metal',T,.12);W(x,-9.3,x,-8.5,2.45,.3,'metal',T,.12);W(x,-10.7,x,-9.3,.35,2.4,'metal',0xd5dbdd,.12)}
 for(const[a,b]of[[-15.3,-11.8],[-9.3,-4.7]])bx('seat',(a+b)/2,-11.17,b-a,.44,.46,.3,0x9a4a32);
 // служебный коридор за стеной
 W(-22,-13.6,-17.45,-13.6,5.4);W(-15.55,-13.6,-6.45,-13.6,5.4);W(-4.55,-13.6,2,-13.6,5.4);W(-17.45,-13.6,-15.55,-13.6,3,2.4);W(-6.45,-13.6,-4.55,-13.6,3,2.4);
 bx('metal',-11.5,-19.4,3.4,1.1,2,0,0x5c6b62);bx('metal',-20.3,-19.3,1.8,1.2,1.9,0,0x6d5a48);crate(-8.3,-16.6,1.2);crate(-13.3,-14.8,1.05);crate(-1.3,-18.7,1.3);crate(-1.4,-17.2,1);crate(-1.3,-18.7,.85,1.3);
 // верхняя площадка со ступенями
 bx('gran',18.5,-16.8,15,5.4,1.2,0,0xb9b4aa);for(let i=0;i<3;i++){bx('gran',10.75-i*.5,-16.8,.5,3.4,.9-i*.3,0,0xa9a49a);bx('gran',22.5,-13.85+i*.5,3.4,.5,.9-i*.3,0,0xa9a49a)}
 bx('metal',14.6,-14.2,5.6,.12,.95,1.2,0x3b4248);crate(17.2,-17.8,1.1,1.2);bx('metal',21.6,-19,3,.9,1.9,1.2,0x7a2f2a);
 // турникеты
 for(let z=-12;z<=-6;z++)bx('metal',7.4,z,1.5,.28,1.02,0,0xb4bcc0);
 // зал
 bx('kiosk',0,0,3.4,2.6,2.7,0,0x2c5a63,{one:1});bx('seat',-8,-4,3,.7,.5,0,0x7a5230);bx('seat',8.2,-3.9,2.6,.7,.5,0,0x7a5230);bx('gran',-15.9,.4,1,4,1.1,0,0xb9b4aa);bx('gran',-7.6,1.7,3.2,.6,1.1,0,0xb9b4aa);crate(-11.7,-6.6,1.15);crate(3.4,-9.3,1.3);crate(4.6,-10.2,1.1);bx('gran',13.4,-9.8,.7,3.6,1.1,0,0xb9b4aa);crate(18.6,-8.2,1.4);crate(19.8,-7.4,1);
 // прикрытие у старта
 bx('tile',-23.6,0,.5,5.4,2.9,0,0xffffff);bx('gran',-24,-9,.7,3.4,1.15,0,0xb9b4aa);bx('gran',-24.2,8.8,.6,3.6,1.15,0,0xb9b4aa);bx('barrel',-22.6,-12.3,.6,.6,.95,0,0xb06a24,{cyl:1});bx('barrel',2.9,-14.6,.6,.6,.95,0,0x2f6fa8,{cyl:1});
 for(const x of[-26,-17,-8,1,10,19]){LP.push([x,5.2,-1.2,1,.8,.52,8,1]);LP.push([-x,5.2,1.2,1,.8,.52,8,1])}for(const x of[-22,-14,-6,3,11,20])for(const s of[-1,1])LP.push([x*-s,5.2,6.7*s,.72,.86,1,7.5,.8]);for(const x of[-16.5,-10,-3.5])for(const s of[-1,1])LP.push([x*-s,2.7,10*s,.75,.95,1,4.6,.85]);for(const s of[-1,1]){for(const x of[-19,-11,-3])LP.push([x*-s,3.6,16.6*s,1,x===-11?.62:.3,x===-11?.34:.16,7,.9]);for(const x of[13,19,26])LP.push([x*-s,5.2,16*s,1,.84,.6,8,1]);LP.push([-27*-s,5.2,10*s,.72,.86,1,8,.8])}},goal:[[0,3],[-10.5,-10],[10.5,10],[-10,-16.5],[10,16.5],[-2.5,-2.5],[15,-16],[-15,16],[9,-10],[-9,10],[20,-10.5],[-20,10.5],[0,-7],[0,7],[26,0],[-26,0]]},
{n:'Двор',f(){const crate=(x,z,s=1.1,y=0)=>bx('crate',x,z,s,s,s,y,0xe2c08d),bar=(x,z,w,d)=>bx('conc',x,z,w,d,1.05,0,0xc4c4c0);
 bx('brick',0,-20.5,62,1,6,0,0xc79a82);bx('brick',-30.5,0,1,42,6,0,0xc79a82);
 // дом с двумя дверями в сторону центра и боковых улиц
 wall(-16,-12,-13.2,-12);wall(-11.4,-12,-4,-12);wall(-16,-5,-9.2,-5);wall(-7.4,-5,-4,-5);wall(-16,-12,-16,-9.3);wall(-16,-7.6,-16,-5);wall(-4,-12,-4,-9.7);wall(-4,-7.3,-4,-5);wall(-4,-9.7,-4,-7.3,1.05);
 wall(-13.2,-12,-11.4,-12,1.1,2.3);wall(-9.2,-5,-7.4,-5,1.1,2.3);wall(-16,-9.3,-16,-7.6,1.1,2.3);wall(-4,-9.7,-4,-7.3,1.1,2.3);bx('conc',-10,-8.5,12.7,7.7,.28,3.4,0x9a948c);bx('conc',-10,-12.2,12.7,.3,.5,3.68,0x8a847c);bx('conc',-10,-4.8,12.7,.3,.5,3.68,0x8a847c);
 crate(-6.3,-10.6);crate(-5.2,-11,1);bx('metal',-14.8,-6,1.6,1,1.9,0,0x5d6a70);bx('crate',-10.6,-8.6,2.2,1.1,.85,0,0xc9a06a);
 // контейнеры и ящики
 bx('cont',-10,6.3,6,2.5,2.6,0,0x3f7f8c);bx('cont',-14.6,10.6,2.5,6,2.6,0,0xb5562f);bx('cont',-14.6,10.6,2.5,6,2.6,2.6,0x7c8a3e);crate(-6.2,5.7,1.1);crate(-6.1,10.4,1.3);crate(-6.1,10.4,.9,1.3);crate(-7.5,10.9,1);crate(-10.4,8.2,1.05);crate(-11.5,8.25,1.7);
 // центр
 bx('cont',-20.6,1,2.5,6,2.6,0,0x8a3b36);bar(-7,-1.6,.5,3);bar(-13.6,2,3,.5);bar(-2.6,3.1,.5,2.4);bx('conc',0,0,3,3,.4,0,0xa8a59d,{one:1});bx('metal',0,0,1.5,1.5,1.9,.4,0x55636b,{one:1});crate(-15.4,-3.2,1.2);
 // боковая улица
 bar(-1.4,-14.6,.5,3);crate(-20,-16.4,1.5);crate(-20.1,-14.7,1.1);crate(-9.6,-18.8,1.3);bx('car',7.6,-17.6,4.3,1.9,.95,0,0x9fb0b8,{car:1});bx('conc',21,-17.5,8,5,1.5,0,0xb3aea4);for(let i=0;i<4;i++)bx('conc',16.7-i*.45,-17.5,.6,3,1.2-i*.3,0,0xa19c92);crate(21.5,-15.7,1,1.5);bar(-14,-14.5,3,.5);
 // прикрытие у старта
 bx('plaster',-23.2,-9.5,.35,7,2.8,0,0xc9bba3);bx('plaster',-23.2,10.5,.35,5,2.8,0,0xc9bba3);bar(-24.8,-3.2,.5,2.4);
 for(const[x,z]of[[-17,-13.2],[-5,-13],[-22.5,15.8],[-3.2,-19.2]])bx('barrel',x,z,.6,.6,.95,0,x<-10?0x2f6fa8:0xb03a2c,{cyl:1})},goal:[[0,3],[-8.5,-8.5],[8.5,8.5],[0,-16],[0,16],[-19,-3],[19,3],[22,-13],[-22,13],[-10,3],[10,-3],[7,-14.5],[-7,14.5],[26,0],[-26,0]]}];
const ov=(b,x,y,z,r,h)=>b.a[0]<x+r&&b.b[0]>x-r&&b.a[2]<z+r&&b.b[2]>z-r&&b.a[1]<y+h&&b.b[1]>y,hitB=(x,y,z,r,h)=>{for(const b of B)if(ov(b,x,y,z,r,h))return b;return null};
/* луч по коробкам: расстояние и нормаль */
const RH={t:0,n:[0,0,0],b:null};
function ray(o,d,max){let T=max,B0=null,N=0,S=0;for(const b of B){if(b.gl)continue;let t0=0,t1=T,n=-1,s=0,ok=1;for(let i=0;i<3;i++){if(Math.abs(d[i])<1e-7){if(o[i]<b.a[i]||o[i]>b.b[i]){ok=0;break}continue}const q=1/d[i];let a=(b.a[i]-o[i])*q,c=(b.b[i]-o[i])*q,g=-1;if(a>c){const z=a;a=c;c=z;g=1}if(a>t0){t0=a;n=i;s=g}if(c<t1)t1=c;if(t0>t1){ok=0;break}}if(ok&&n>=0&&t0<T){T=t0;B0=b;N=n;S=s}}if(d[1]<-1e-6){const t=-o[1]/d[1];if(t<T&&t>0){T=t;N=1;S=1;B0=null}}RH.t=T;RH.b=B0;RH.n=[0,0,0];RH.n[N]=S;return T}
const see=(a,b)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d)||1;return ray(a,d.map(v=>v/l),l)>=l-.01};
/* движение тела: скольжение, ступеньки, прыжок */
const PR0=.32;
function body(e,wx,wz,dt){const h=e.cr?1.25:1.8,ac=e.sl?1.1:e.gr?(e.ac||11):1.5;e.vx+=(wx-e.vx)*ex(ac,dt);e.vz+=(wz-e.vz)*ex(ac,dt);e.vy-=17*dt;e.land=0;
 for(const[k,v,i]of[['x','vx',0],['z','vz',2]]){const p=e[k]+e[v]*dt,X=i?e.x:p,Z=i?p:e.z,b=hitB(X,e.y+.01,Z,PR0,h);if(!b)e[k]=p;else{const up=b.b[1]-e.y;if(up<=.48&&e.vy<1&&!hitB(X,b.b[1]+.01,Z,PR0,h)){e[k]=p;e.y=b.b[1]}else e[v]=0}}
 let y=e.y+e.vy*dt,b=hitB(e.x,y,e.z,PR0,h);e.gr=0;if(b){if(e.vy<=0){if(e.vy<-3)e.land=-e.vy;y=Math.max(b.b[1],0);e.gr=1}else y=e.y;e.vy=0}if(y<=0){if(e.vy<-3)e.land=-e.vy;y=0;e.vy=0;e.gr=1}e.y=y;e.x=cl(e.x,-29.6,29.6);e.z=cl(e.z,-19.6,19.6)}
/* сетка проходимости для ботов */
const GN=GW*GH,NV=new Float32Array(GN*2).fill(-1),EG=new Uint8Array(GN*2),ci=(x,z,y=0)=>cl(Math.floor(x+MX),0,GW-1)+cl(Math.floor(z+MZ),0,GH-1)*GW+(y>1.5?GN:0),cxz=i=>[i%GW-MX+.5,((i%GN)/GW|0)-MZ+.5],N8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
const FREE=[];
function navMap(){const st=MAPS[CM].st||[-27.5,.5];NV.fill(-1);EG.fill(0);FREE.length=0;const q=[ci(...st)];NV[q[0]]=0;for(let n=0;n<q.length;n++){const i=q[n],y=NV[i],X=i%GW,Z=(i%GN)/GW|0,[cx,cz]=cxz(i);for(let k=0;k<4;k++){const nx=X+N8[k][0],nz=Z+N8[k][1];if(nx<0||nz<0||nx>=GW||nz>=GH)continue;const c=nx+nz*GW,[x,z]=cxz(c);let h=0,nw=0;for(const b of B)if(b.a[0]<x+.34&&b.b[0]>x-.34&&b.a[2]<z+.34&&b.b[2]>z-.34&&b.b[1]<=y+.62&&b.b[1]>h){h=b.b[1];nw=b.nw}if(nw||h>y+.62)continue;const j=c+(h>1.5?GN:0);if(NV[j]<0&&hitB(x,h+.02,z,.34,1.8))continue;if(Math.abs(h-y)<=.62&&!hitB((x+cx)/2,Math.max(h,y)+.3,(z+cz)/2,.3,1.4))EG[i]|=1<<k;if(NV[j]>=0)continue;NV[j]=h;q.push(j)}}NV.forEach((v,i)=>v>=0&&FREE.push(i))}
function setMap(i){CM=i;B.length=0;LP=[];MAPS[i].f();navMap()}
const near=(i,y=0)=>{if(NV[i]>=0)return i;const[x,z]=cxz(i);let b=FREE[0],m=1e9;for(const j of FREE){const[a,c]=cxz(j),d=(a-x)**2+(c-z)**2+(NV[j]-y)**2*(MAPS[CM].co?4:0);if(d<m){m=d;b=j}}return b};
const PF=new Int32Array(GN*2),PQ=new Int32Array(GN*4),stepN=(i,k)=>{if(!(EG[i]&1<<k))return-1;const j=i%GN+N8[k][0]+N8[k][1]*GW;for(const q of i<GN?[j,j+GN]:[j+GN,j])if(NV[q]>=0&&Math.abs(NV[q]-NV[i])<=.62)return q;return-1},DG={4:[0,2],5:[0,3],6:[1,2],7:[1,3]};
function path(x,z,tx,tz,y=0,ty=0){const s=near(ci(x,z,y),y),t=near(ci(tx,tz,ty),ty),P=i=>{const c=cxz(i);c.push(NV[i]);return c};if(s===t)return[P(t)];PF.fill(-1);PF[t]=t;let a=0,b=0;PQ[b++]=t;while(a<b){const i=PQ[a++];if(i===s)break;for(let k=0;k<8;k++){let j;if(k<4)j=stepN(i,k);else{const[p,q]=DG[k],u=stepN(i,p),v=stepN(i,q);if(u<0||v<0)continue;j=stepN(u,q);if(j<0||stepN(v,p)!==j)continue}if(j<0||PF[j]>=0)continue;PF[j]=i;PQ[b++]=j}}if(PF[s]<0)return[];const r=[];let i=s;for(let n=0;n<500&&i!==t;n++){i=PF[i];r.push(P(i))}return r}
const SPW=[[-27.5,.5],[-27.5,-3.5],[-27.5,4.5],[-26,-6.5],[-26,7.5],[-28.5,-7.5],[-28.5,8.5],[-28.5,2.5]],spawnAt=(tm,i)=>{const[x,z]=SPW[i%8];return tm?[-x,-z,Math.PI/2]:[x,z,-Math.PI/2]};
