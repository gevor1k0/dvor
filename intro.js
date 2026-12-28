/* Заставка «Штурм» и живая сцена за меню */
const ST={on:0,nv:0,pw:1,L:null,t:-1,seen:0},SGO={co:1,m:0,ph:'p',f:3,r:0};
const actor=(id)=>({id,nm:'',tm:0,act:1,x:0,y:0,z:0,yaw:0,pit:0,vx:0,vy:0,vz:0,cr:0,ads:1,al:1,own:1,gr:1,w:'qr',ph:0,spk:-9,ln:0,dt:9,sh:0});
function stOff(){if(ST.L){for(const e of ST.L)if(e.m)SC.remove(e.m,e.m.sh);ST.L=null}ST.on=0}
function stActors(dt){const g=G,m=me;G=SGO;me={tm:0,id:'_'};try{bodies(dt,ST.L)}finally{G=g;me=m}}
const smo=k=>{k=cl(k);return k*k*(3-2*k)},cut=(p,q,a,b,k)=>{cam.position.set(...p.map((v,i)=>mix(v,q[i],k)));cam.lookAt(...a.map((v,i)=>mix(v,b[i],k)))},lens=f=>{if(Math.abs(cam.fov-f)>.01){cam.fov=f;cam.updateProjectionMatrix()}};
const mvA=(e,x,z,yaw,cr,dt)=>{if(dt>0){e.vx=(x-e.x)/dt;e.vz=(z-e.z)/dt;if(Math.hypot(e.vx,e.vz)>6)e.vx=e.vz=0}e.x=x;e.z=z;e.yaw=yaw;e.cr=cr};
/* спокойная сцена: дом светится, двое бойцов на подходе */
function stMenu(dt){const[a,b]=ST.L;ST.nv=0;ST.pw=1;mvA(a,2.3,8.3,.12+Math.sin(T*.5)*.05,1,dt);mvA(b,3.7,9.5,.3+Math.sin(T*.4+2)*.09,0,dt);a.pit=.05;b.pit=.03;const k=T*.16;cut([-.9+Math.sin(k)*.5,1.55+Math.sin(k*1.3)*.12,13.1+Math.cos(k)*.35],[0,0,0],[1.55+Math.sin(k*.8)*.15,2.35,4],[0,0,0],0);lens(50)}
function stIntro(dt){const o=ST.t,t=ST.t+=dt,[a,b]=ST.L,at=s=>o<s&&t>=s,I=$('intro');a.pit=b.pit=0;
 if(at(.05)){SF.drone(9.4);doorsReset()}if(at(.4)||at(1.5)||at(2.4))SF.cric();if(at(.6))I.classList.add('c1');if(at(3))I.classList.remove('c1');
 ST.pw=t<3.1?1:t<3.65?(Math.random()<.45?.15:1):0;if(at(3.1))SF.power();if(at(4.5))SF.nv(1);ST.nv=t>=4.7&&t<8.55?1:0;
 // бойцы идут вдоль стены к двери
 const k=smo((t-4.4)/2.1),in_=smo((t-7.75)/.9);mvA(a,mix(-3.4,-.42,k)+in_*.75,mix(5.55,4.75,k)-in_*.35,mix(-1.35,-1.5,k)+in_*1.35,t<6.4?1:0,dt);mvA(b,mix(-4.9,-1.4,k)+in_*.6,mix(5.75,4.72,k),-1.45,1,dt);
 if(t<4.5){cut([10.5,5.6,15.4],[7.2,3.6,12.6],[0,2.9,0],[-.2,2.5,0],smo(t/4.5));lens(46)}
 else if(t<6.75){cut([-5.6,1.15,8.3],[-3.5,1.35,7.4],[-2.6,1.2,5],[.1,1.35,4.5],smo((t-4.5)/2.2));lens(48)}
 else{cut([-2.5,1.72,5.35],[-2.05,1.68,5.15],[1,1.25,4],[1,1.25,3.8],smo((t-6.75)/1.6));lens(56);if(at(7.45)){const d=DR.find(d=>d.at===4&&!d.ax&&d.y<1);if(d){d.t=1;d.s=1;d.v=1.6;SF.door([.5,1,4],.4)}}doors(dt)}
 if(at(8.4)){SF.flash([.5,1,2]);I.classList.add('fl')}if(at(8.55)){SF.title();I.classList.add('ti');doorsReset()}if(t>=8.55){stMenu(dt);if(at(8.8))I.classList.remove('fl')}
 if(t>12.8)introEnd()}
function introEnd(){const I=$('intro');ST.t=-1;I.classList.add('bye');setTimeout(()=>{I.hidden=true},500);doorsReset();show('menu')}
function introStart(){const I=$('intro');I.hidden=false;I.className='wait';scr='intro';$('menu').hidden=true;I.onclick=()=>{if(I.className==='wait'){wake();goFull();I.className='';ST.t=0;return}if(ST.t>=0&&ST.t<8.4){ST.t=8.39;I.classList.remove('c1');return}if(ST.t>9.2)introEnd()}}
function stage(dt){if(!ST.L)ST.L=[actor('s1'),actor('s2')];ST.on=1;if(ST.t>=0)stIntro(dt);else stMenu(dt);cam.updateMatrixWorld();CY=cam.rotation.y;stActors(dt)}
