/* Люди: плавные объёмы, лица, кисти с пальцами, снаряжение */
const hsh=(a,b,c)=>{const v=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return v-Math.floor(v)};
const vno=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),f=t=>t*t*(3-2*t),a=f(x-X),b=f(y-Y),c=f(z-Z),h=(i,j,k)=>hsh(X+i,Y+j,Z+k);return mix(mix(mix(h(0,0,0),h(1,0,0),a),mix(h(0,1,0),h(1,1,0),a),b),mix(mix(h(0,0,1),h(1,0,1),a),mix(h(0,1,1),h(1,1,1),a),b),c)};
// пятнистая ткань: цвет выбирается для каждой грани
let camo=(P,s=11)=>(x,y,z)=>{const n=vno(x*s+3,y*s*1.5+7,z*s+11);return P[n<.38?0:n<.56?1:n<.7?2:3]};
const skinF=(b,shade,line=.045)=>(x,y,z)=>y<line&&z<.02?shade:b;
/* труба из колец: [y, rx, rz, oz, ox, тень] */
function loft(b,c,R,o={}){const s=o.seg||12,p=2/(o.p||2.3),v=[],ix=[],sh=[];R=[...R].sort((a,q)=>a[0]-q[0]);const n=R.length;for(const[y,rx,rz,oz=0,ox=0,k=1]of R)for(let i=0;i<s;i++){const a=(i+.5)/s*TAU,C=Math.cos(a),S=Math.sin(a);v.push(ox+rx*Math.sign(C)*Math.abs(C)**p,y,oz+rz*Math.sign(S)*Math.abs(S)**p);sh.push(k)}
 for(let j=0;j<n-1;j++)for(let i=0;i<s;i++){const a=j*s+i,q=j*s+(i+1)%s;ix.push(a,a+s,q,q,a+s,q+s)}for(const[j,d]of[[0,0],[n-1,1]]){const m=v.length/3,r=R[j];v.push(r[4]||0,r[0],r[3]||0);sh.push(r[5]??1);for(let i=0;i<s;i++){const a=j*s+i,q=j*s+(i+1)%s;d?ix.push(a,m,q):ix.push(a,q,m)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();if(o.m)g.applyMatrix4(o.m);const P=g.attributes.position.array,N=g.attributes.normal.array,k=new C3;for(let i=0;i<ix.length;i+=3){const t=[ix[i],ix[i+1],ix[i+2]];if(typeof c==='function'){const q=[0,1,2].map(e=>(v[t[0]*3+e]+v[t[1]*3+e]+v[t[2]*3+e])/3);k.set(c(q[0]+(o.sd||0),q[1],q[2]))}else k.set(c);k.convertSRGBToLinear();for(const e of t){const w=sh[e];b.p.push(P[e*3],P[e*3+1],P[e*3+2]);b.n.push(N[e*3],N[e*3+1],N[e*3+2]);b.c.push(k.r*w,k.g*w,k.b*w)}}return b}
const along=(a,d,tw=0)=>{const A=new V3(...a),D=new V3(...d).sub(A),l=D.length(),q=new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),D.divideScalar(l));if(tw)q.multiply(new THREE.Quaternion().setFromAxisAngle(new V3(0,1,0),tw));return[new THREE.Matrix4().makeRotationFromQuaternion(q).setPosition(A),l]};
const limb=(b,c,a,d,R,o={})=>{const[m,l]=along(a,d);return loft(b,c,R.map(r=>[r[0]*l,...r.slice(1)]),{seg:10,p:2,...o,m})};
/* локоть по двум костям */
const elbow=(s,h,l1,l2,pole)=>{const S=new V3(...s),H=new V3(...h),D=H.clone().sub(S),d=Math.min(D.length(),l1+l2-.005),u=D.normalize(),a=(l1*l1-l2*l2+d*d)/(2*d),r=Math.sqrt(Math.max(0,l1*l1-a*a)),P=new V3(...pole);P.sub(u.clone().multiplyScalar(P.dot(u))).normalize();return S.add(u.multiplyScalar(a)).add(P.multiplyScalar(r)).toArray()};
/* кисти: правая на рукоятке, левая под цевьём; координаты оружия */
function gripR(b,x,y,z,G,D){loft(b,G,[[-.105,.012,.03,.012],[-.09,.017,.036,.012],[-.03,.02,.04,.006],[.012,.017,.034,.004],[.024,.01,.022,.004]],{seg:8,m:new THREE.Matrix4().makeRotationX(-.18).setPosition(x+.022,y+.012,z+.006)});for(let i=0;i<3;i++){const Y=y-.021-i*.021,Z=z-.022+i*.005;b.box(G,x+.008,Y,Z,.044,.0185,.019,.3).box(G,x-.0185,Y,Z+.014,.0145,.0185,.036,.3).box(D,x+.012,Y,Z-.0105,.02,.012,.004,.2)}b.box(G,x+.02,y+.004,z-.03,.014,.0165,.055,.3).box(G,x-.016,y+.012,z+.008,.014,.018,.05,.3,.15);return[x+.024,y-.03,z+.042]}
function gripL(b,x,y,z,G,D){loft(b,G,[[-.05,.026,.01],[-.03,.032,.0135],[.03,.031,.0135],[.05,.024,.01]],{seg:8,m:new THREE.Matrix4().makeRotationX(PI2).setPosition(x,y-.03,z)});for(let i=0;i<4;i++){const Z=z-.034+i*.0205;b.box(G,x+.0285,y-.014,Z,.0155,.032,.018,.3).box(G,x+.0265,y+.011,Z,.013,.026,.017,.3).box(D,x+.037,y-.01,Z,.004,.016,.012,.2)}b.box(G,x-.0285,y-.012,z+.018,.016,.036,.021,.3).box(G,x-.0265,y+.014,z+.008,.013,.026,.02,.3,-.3);return[x-.004,y-.036,z+.052]}
/* ===== спецназовец ===== */
const SPC=['#4c5648','#3c463b','#626a57','#2d342e'],GEAR='#6a6650',GEAR2='#565441',GD='#2b2f2b',BLK='#17191b',GLV='#3a3d38',GLV2='#22251f';
function partsSpec(){const g={},cl_=camo(SPC),s=new Mb;
 // корпус: таз, талия, грудь, плечи
 const pz=new Mb;loft(pz,cl_,[[-.135,.06,.06,.004,0,.75],[-.1,.14,.1,.004,0,.85],[-.05,.163,.118,.004],[.0,.158,.113,.002],[.03,.12,.09]],{seg:16,p:2.7});
 loft(s,cl_,[[-.05,.13,.09,.002],[-.02,.156,.111,.002],[.01,.161,.116,.002],[.08,.15,.107,0,0,.9],[.16,.158,.112],[.25,.176,.12,-.004],[.33,.184,.118,-.004],[.385,.17,.1,0],[.425,.12,.08,.004],[.46,.074,.068,.008]],{seg:16,p:2.7});
 for(const q of[-1,1])loft(s,cl_,[[-.085,.052,.058],[-.13,.05,.052],[-.03,.067,.07],[.03,.063,.068],[.058,.045,.05],[.072,.018,.02]],{seg:10,m:new THREE.Matrix4().makeRotationZ(-q*.3).setPosition(q*.183,.355,0),sd:q});
 // шея и шарф
 loft(s,'#3d423a',[[.415,.09,.085,.005,0,.8],[.44,.093,.09,.0],[.47,.08,.082,-.003],[.495,.066,.07,-.002,0,.85]],{seg:12,p:2});
 // бронежилет: плиты, лямки, бока
 loft(s,GEAR,[[.075,.112,.022,0,0,.85],[.09,.128,.028],[.2,.134,.03],[.3,.128,.029],[.36,.095,.024],[.372,.088,.016]],{seg:14,p:4,m:new THREE.Matrix4().makeRotationX(.03).setPosition(0,0,-.116)});
 loft(s,GEAR,[[.075,.112,.02,0,0,.85],[.09,.13,.026],[.3,.13,.026],[.365,.095,.022],[.378,.088,.014]],{seg:14,p:4,m:new THREE.Matrix4().setPosition(0,0,.112)});
 for(const q of[-1,1]){s.box(GEAR2,q*.158,.155,0,.03,.13,.2,.25).box(GEAR,q*.082,.402,0,.05,.028,.2,.3).box(GEAR2,q*.082,.385,-.098,.044,.07,.03,.25,-.35).box(GEAR2,q*.082,.39,.094,.044,.07,.028,.25,.35)}
 for(const y of[.255,.285,.315])s.box(GEAR2,0,y,-.1462,.2,.011,.004,.2);
 // три магазина, рация, аптечка, гранаты
 for(const x of[-.078,0,.078]){s.box(GEAR2,x,.155,-.158,.068,.12,.036,.18).box(GD,x,.222,-.158,.05,.03,.022,.15).box(GEAR,x,.196,-.166,.07,.036,.034,.2).box(BLK,x,.18,-.185,.018,.01,.004)}
 s.box(GEAR2,.142,.27,-.13,.05,.1,.045,.2,0,-.35).box(BLK,.142,.34,-.128,.038,.05,.032,.2,0,-.35).tube(BLK,[.15,.36,-.12],[.165,.6,-.1],.0045,.003,5).box('#b9502f',.13,.352,-.146,.007,.007,.006);
 s.tube(BLK,[.13,.35,-.13],[.07,.43,-.12],.004,.004,5).box(BLK,.062,.36,-.15,.032,.042,.018,.25);
 s.box('#5a2f2a',-.142,.262,-.128,.056,.075,.045,.2,0,.35).box('#d8d2c2',-.148,.262,-.153,.024,.008,.003,.1,0,.35).box('#d8d2c2',-.148,.262,-.1535,.008,.024,.003,.1,0,.35);
 // нашивки
 s.box('#c9b27a',-.055,.33,-.139,.062,.022,.006,.15).box('#7d8a70',.012,.33,-.139,.035,.024,.006,.15);
 // рюкзак
 loft(s,GEAR2,[[.09,.1,.035,0,0,.85],[.11,.118,.05],[.25,.122,.052],[.33,.11,.044],[.36,.08,.028]],{seg:12,p:3.6,m:new THREE.Matrix4().setPosition(0,0,.178)});s.box(GEAR,0,.16,.236,.15,.1,.034,.25).box(BLK,0,.205,.256,.12,.007,.006);for(const x of[-.07,.07])s.box(GD,x,.24,.231,.016,.2,.006,.2);s.tube(GEAR,[-.1,.385,.17],[.1,.385,.17],.021,.021,9);
 // ремень
 loft(pz,GD,[[-.052,.17,.126,.003],[-.045,.176,.131,.003],[-.012,.176,.131,.003],[-.005,.17,.126,.003]],{seg:16,p:2.7});pz.box('#7f8685',0,-.028,-.13,.044,.032,.012,.2).box(GEAR2,-.165,-.045,-.03,.04,.09,.085,.2).box(GEAR2,-.12,-.045,.115,.08,.085,.045,.2).box(GEAR2,.07,-.04,.128,.12,.075,.04,.2);g.torso=s.geo();g.pel=pz.geo();
 // голова
 const h=new Mb,F=(x,y,z)=>z>.022&&y>.0?'#3d2c20':y<.02?'#a87c5c':'#c0906c',HL='#4b5346',HL2='#363d34';loft(h,F,[[-.036,.026,.024,-.05],[-.022,.046,.05,-.036],[.008,.061,.076,-.014],[.05,.071,.089,-.004],[.09,.076,.093,0],[.14,.074,.09,.004],[.18,.05,.06,.006]],{seg:14,p:2.2});
 loft(h,'#b5835f',[[-.07,.05,.052,.012],[-.01,.047,.05,.01],[.03,.044,.046,.012]],{seg:10,p:2});
 // нижняя половина лица закрыта маской
 loft(h,'#2c302c',[[-.045,.034,.03,-.047],[-.024,.053,.056,-.036],[.006,.068,.083,-.014],[.04,.077,.095,-.005],[.066,.079,.1,-.002],[.072,.076,.094,-.001]],{seg:14,p:2.2});h.box('#2c302c',0,.056,-.1,.024,.034,.022,.4,.25);
 h.box('#c0906c',0,.081,-.098,.017,.028,.018,.35,.3);for(const q of[-1,1]){h.ball('#f1ece2',q*.03,.0905,-.083,.0115,1.15,.72,.7).ball('#3b2a1c',q*.03,.0903,-.0895,.0058,1,1.05,.6).box('#a87c5c',q*.03,.1005,-.0895,.031,.007,.013,.3,.2).box('#4a3425',q*.031,.108,-.0915,.034,.0075,.009,.3,0,0,q*-.1)}
 // шлем: купол, козырёк, рельсы, накладки
 loft(h,HL,[[.1,.099,.118,.012],[.112,.103,.123,.011],[.15,.102,.122,.01],[.19,.092,.11,.01],[.222,.068,.083,.012],[.24,.038,.047,.014],[.246,.01,.013,.014]],{seg:16,p:2.25});h.box(HL2,0,.117,-.112,.15,.014,.02,.3,-.12);for(const q of[-1,1]){h.box(HL2,q*.101,.128,.02,.012,.03,.12,.25).box(BLK,q*.108,.128,.02,.006,.012,.11,.2).box(HL2,q*.099,.085,.038,.014,.07,.075,.3);
  h.cyl('#3d4338',q*.094,.062,.008,.034,.036,.03,12,0,0,PI2).cyl(BLK,q*.112,.062,.008,.026,.026,.01,12,0,0,PI2);h.tube(BLK,[q*.088,.1,-.03],[q*.05,-.02,-.055],.0045,.0045,5)}
 h.tube(BLK,[-.1,.045,-.008],[-.062,.02,-.088],.0045,.004,5).box(BLK,-.05,.02,-.098,.024,.014,.014,.3);
 h.box(GEAR2,0,.205,.02,.05,.012,.09,.3).box('#8b8f82',.0,.19,.108,.05,.032,.008,.2).box(GEAR2,0,.135,.13,.07,.05,.022,.25);
 // прибор на шлеме поднят над глазами
 h.box(BLK,0,.158,-.118,.036,.045,.018,.2).box(BLK,0,.175,-.142,.022,.018,.045,.2).box(BLK,0,.163,-.168,.086,.024,.03,.25);for(const q of[-1,1]){h.cyl('#22262a',q*.031,.163,-.19,.021,.023,.07,12,PI2).cyl('#0d0f10',q*.031,.163,-.228,.024,.024,.014,12,PI2).cyl('#5ee6a0',q*.031,.163,-.2355,.0175,.0175,.002,12,PI2).cyl('#22262a',q*.031,.163,-.148,.017,.017,.025,10,PI2)}g.head=h.geo();
 // ноги отдельно: на правой кобура, на левой подсумок
 g.up2=[-1,1].map(q=>{const u=new Mb;loft(u,cl_,[[.045,.076,.088,0,0,.8],[0,.088,.1],[-.08,.09,.1],[-.16,.083,.092,-.002],[-.2,.081,.09,-.002,0,.9],[-.24,.077,.086,-.002],[-.32,.068,.076,-.003],[-.355,.068,.075,-.003,0,.88],[-.39,.062,.07,-.002],[-.44,.058,.064,.002]],{seg:12,p:2.2,sd:q*3});
  if(q>0){{loft(u,GD,[[-0.111,0.09,0.10099999999999999,0],[-0.108,0.094,0.105,0],[-0.09200000000000001,0.094,0.105,0],[-0.08900000000000001,0.09,0.10099999999999999,0]],{seg:12,p:2.2});loft(u,GD,[[-0.199,0.08199999999999999,0.091,-0.002],[-0.196,0.086,0.095,-0.002],[-0.184,0.086,0.095,-0.002],[-0.181,0.08199999999999999,0.091,-0.002]],{seg:12,p:2.2});u.box(BLK,.1,-.15,-.01,.032,.17,.085,.2).box(GD,.104,-.075,.012,.026,.075,.04,.25,.25).box(GEAR2,.118,-.15,-.01,.006,.09,.05,.2)}}else{loft(u,GD,[[-0.13,0.087,0.09799999999999999,0],[-0.127,0.091,0.102,0],[-0.113,0.091,0.102,0],[-0.11,0.087,0.09799999999999999,0]],{seg:12,p:2.2});u.box(GEAR,-.1,-.15,0,.04,.12,.1,.2).box(GEAR2,-.112,-.115,0,.03,.045,.104,.2)}return u.geo()});
 g.lo2=[-1,1].map(q=>{const l=new Mb;loft(l,cl_,[[.03,.056,.062,0],[-.02,.061,.066,.002],[-.08,.061,.071,.012],[-.14,.06,.071,.014],[-.18,.057,.066,.01,0,.9],[-.22,.058,.063,.006],[-.255,.061,.064,.004],[-.28,.052,.056,.004,0,.75]],{seg:12,p:2.1,sd:q*5});
  // наколенник
  loft(l,GEAR2,[[-.075,.04,.012],[-.06,.05,.02],[0,.054,.026],[.045,.048,.02],[.058,.036,.01]],{seg:10,p:3,m:new THREE.Matrix4().setPosition(0,.012,-.058)});l.box(BLK,0,.012,-.087,.06,.05,.008,.3);loft(l,GD,[[0.024,0.059,0.065,0.001],[0.027,0.063,0.069,0.001],[0.037,0.063,0.069,0.001],[0.04,0.059,0.065,0.001]],{seg:12,p:2.2});loft(l,GD,[[-0.053,0.06,0.06799999999999999,0.007],[-0.049999999999999996,0.064,0.072,0.007],[-0.04,0.064,0.072,0.007],[-0.037,0.06,0.06799999999999999,0.007]],{seg:12,p:2.2});
  // ботинок: голенище, носок, подошва, шнурки
  const B1='#4d4335',B2='#3b3329';loft(l,B1,[[-.41,.045,.054,.002],[-.36,.044,.052,.004],[-.31,.05,.056,.004],[-.272,.055,.06,.004],[-.262,.05,.055,.004]],{seg:12,p:2.2});g.ft2??=[];{const l=new Mb,Y=.37;loft(l,B1,[[-.075,.036,.03,0],[-.05,.045,.043,.006],[.02,.047,.04,.006],[.08,.05,.031,-.004],[.13,.044,.024,-.01],[.158,.026,.015,-.014]],{seg:12,p:2.8,m:new THREE.Matrix4().makeRotationX(-PI2).setPosition(0,-.395+Y,0)});l.box('#1b1a18',0,-.43+Y,-.035,.098,.02,.235,.3).box('#1b1a18',0,-.424+Y,.05,.094,.03,.06,.3);for(let i=3;i<4;i++)l.box(B2,0,-.295-i*.026+Y,-.052-(i>2?.012:0),.05,.006,.012,.3);l.box(B2,0,-.362+Y,-.075,.056,.02,.03,.3,-.6);g.ft2.push(l.geo())}return l.geo()});return g}

/* Материалы людей и оружия: камуфляж, ткань, нейлон, кожа, пластик, металл, дерево */
const TYP={1:'cam',2:[GEAR,GEAR2,GD,'#4d5145','#5a2f2a','#c9b27a','#7d8a70'],3:[GLV,GLV2,'#33372f','#1d201b','#3d423a','#2c302c','#3d2c20'],4:['#4d4335','#3b3329'],5:['#1b1a18','#4b5346','#363d34','#3d4338',BLK,'#22262a','#3d443c','#2c322c','#4b553c','#3a432f','#a83228','#1a1412'],6:['#7f8685','#8b8f82',BR],7:[WD,'#4c2f18'],8:['#c0906c','#a87c5c','#b5835f'],9:['#000','#dfeaf0','#b8ff9a','#ffb060','#27435a','#ff8a4a','#5ee6a0','#8ff0c0','#7fd0a8','#0c1a16','#0d0f10','#f1ece2','#3b2a1c','#d8d2c2','#4a3425','#b9502f']},TYC={};for(const k in TYP)if(k>1)for(const c of TYP[k])TYC[c]=+k;let TYD=0,SEED=0,TXO=0;const PNT=new Set([K,K2,WD,"#4b553c","#3a432f","#3d443c","#c3ccd0","#dfe6e8"]);const texd=f=>(...a)=>{const o=TXO;TXO=1;try{return f(...a)}finally{TXO=o}};
const tyOf=c=>TYC[c]??TYD;
{const P=Mb.prototype,a0=P.add,b0=P.box,g0=P.geo;P.mark=function(t,e){if(!TXO)return;this.t??=[];const n=this.p.length/3;while(this.t.length<n*2)this.t.push(t,e||0)};
 P.add=function(g,c,...r){a0.call(this,g,c,...r);this.mark(tyOf(c),TYD===6&&PNT.has(c)?2:0);return this};
 // у коробок отмечаем снятые грани: там потёртости и швы
 P.box=function(c,x,y,z,w,h,d,b,rx,ry,rz){const n=this.p.length/3;b0.call(this,c,x,y,z,w,h,d,b,rx,ry,rz);if(!TXO)return this;const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0)).invert(),v=new V3(),m=this.p.length/3;for(let i=n;i<m;i++){v.set(this.n[i*3],this.n[i*3+1],this.n[i*3+2]).applyQuaternion(q);if(Math.max(Math.abs(v.x),Math.abs(v.y),Math.abs(v.z))<.93)this.t[i*2+1]+=1}return this};
 P.geo=function(){const g=g0.call(this);if(!TXO)return g;this.mark(TYD);const sd=(SEED=(SEED+.381966)%1),n=this.p.length/3,m=new Float32Array(n*3);for(let i=0;i<n;i++){m[i*3]=this.t[i*2];m[i*3+1]=this.t[i*2+1];m[i*3+2]=sd}g.setAttribute('mt',new THREE.BufferAttribute(m,3));return g}}
camo=P=>{const f=()=>'#ffffff';f.cm=1;return f};{const l0=loft;loft=(b,c,R,o)=>{l0(b,c,R,o);b.mark(c?.cm?1:typeof c==='function'?8:tyOf(c));return b}}
function texGen(){const N=512,per=(n,f,s)=>{const L=new Float32Array(f*f);for(let i=0;i<f*f;i++)L[i]=hsh(i%f+s,(i/f|0)+s*3,s*7+1);const o=new Float32Array(n*n),S=t=>t*t*(3-2*t);for(let y=0;y<n;y++){const Y=y/n*f,j=Y|0,v=S(Y-j),a=j*f,b=(j+1)%f*f;for(let x=0;x<n;x++){const X=x/n*f,i=X|0,u=S(X-i),k=(i+1)%f;o[y*n+x]=(L[a+i]*(1-u)+L[a+k]*u)*(1-v)+(L[b+i]*(1-u)+L[b+k]*u)*v}}return o},fbm=(f,s,o=4)=>{const r=new Float32Array(N*N);let a=.5,t=0;for(let i=0;i<o;i++){const p=per(N,f<<i,s+i*5);for(let k=0;k<r.length;k++)r[k]+=p[k]*a;t+=a;a*=.5}for(let k=0;k<r.length;k++)r[k]/=t;return r};
 const n1=fbm(4,1,6),n2=fbm(8,20,5),wr=fbm(16,40,3),D=new Uint8Array(N*N*4),b8=v=>Math.max(0,Math.min(255,v*255|0));
 const scr=new Float32Array(N*N);for(let i=0;i<190;i++){let x=hsh(i,1,9)*N,y=hsh(i,2,9)*N;const a=hsh(i,3,9)*.7-.35+(i%5?0:1.3),l=20+hsh(i,4,9)*110,w=.25+hsh(i,5,9)*.75;for(let k=0;k<l;k++){const q=((y+Math.sin(a)*k)&511)*N+((x+Math.cos(a)*k)&511);scr[q]=Math.max(scr[q],w*Math.sin(k/l*Math.PI))}}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,u=x/N*TAU,v=y/N*TAU,r=hsh(x,y,3);
  // рипстоп: диагональ нитей и сетка усиления
  const tw=.5+.5*Math.sin(u*56+v*56),th=.5+.5*Math.sin(u*56-v*14),rp=Math.max(Math.pow(Math.max(0,Math.cos(u*9)),40),Math.pow(Math.max(0,Math.cos(v*9)),40));D[i*4]=b8(.36+tw*.26+th*.08+rp*.2+(r-.5)*.16);
  // кордура: полотняное переплетение
  const c=40,A=Math.sin(u*c),B=Math.sin(v*c),o=((x*c*2/N|0)+(y*c*2/N|0))&1;D[i*4+1]=b8(.28+(o?Math.abs(A):Math.abs(B))*.5+(r-.5)*.2+(n2[i]-.5)*.2);
  // кожа и шагрень
  const w=Math.abs(wr[i]-.5)*2,w2=Math.abs(n2[i]-.5)*2;D[i*4+2]=b8(.3+Math.min(1,w*2.6)*.42+Math.min(1,w2*3)*.2+(r-.5)*.08);D[i*4+3]=b8(scr[i]*.9+(r-.5)*.1+.05)}
 const dt=new THREE.DataTexture(D,N,N,THREE.RGBAFormat);
 const M=new Uint8Array(N*N*4),q1=fbm(6,60,4),q2=fbm(7,80,4),q3=fbm(9,100,4),q4=fbm(12,120,3),cs=['#59624c','#3a4536','#747a5c','#2d342b','#4f4432'].map(c=>{const k=new C3(c);return[k.r*255,k.g*255,k.b*255]});for(let i=0;i<N*N;i++){const j=hsh(i%N,i/N|0,5)*.012;let c=0;if(q1[i]+j>.53)c=1;if(q4[i]+j>.6)c=2;if(q3[i]*.6+q1[i]*.4+j>.6)c=4;if(q2[i]+j>.62)c=3;const g=.93+(n1[i]-.5)*.35,k=cs[c];M[i*4]=Math.min(255,k[0]*g);M[i*4+1]=Math.min(255,k[1]*g);M[i*4+2]=Math.min(255,k[2]*g);M[i*4+3]=b8(n1[i])}
 const cm=new THREE.DataTexture(M,N,N,THREE.RGBAFormat);for(const t of[dt,cm]){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true}return[dt,cm]}
let TXS;function mkMat(sk){const M=new THREE.MeshPhongMaterial({vertexColors:true,shininess:26,specular:0x5a5a5a});if(sk){M.color=MATP.color;M.defines={SK:sk};M.shininess=60}M.onBeforeCompile=s=>{const[dt,cm]=TXS??=texGen(),C=SKN[sk][1].map(c=>new C3(c).convertSRGBToLinear());if(sk){s.uniforms.sT=SKT;s.uniforms.sc={value:[0,1,2,3,4].map(i=>C[i]||C[0])}}s.uniforms.tD={value:dt};s.uniforms.tC={value:cm};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 mt;varying vec3 vO;varying vec3 vQ;varying vec3 vT;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;vQ=normal;vT=mt;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform sampler2D tD,tC;vec3 mE;
#ifdef SK
uniform float sT;uniform vec3 sc[5];float mR=0.,mI=0.;vec3 mC=vec3(1.);
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}vec2 h2(vec2 p){return vec2(h1(p),h1(p+17.3));}
vec4 vor(vec2 p){vec2 i=floor(p),f=fract(p),b=vec2(0.);float a=9.,c=9.,id=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(float(x),float(y)),r=g+.15+h2(i+g)*.7-f;float d=dot(r,r);if(d<a){c=a;a=d;b=r;id=h1(i+g+5.);}else if(d<c)c=d;}return vec4(sqrt(a),sqrt(c)-sqrt(a),id,atan(b.y,b.x));}
vec3 irid(float t){return .5+.5*cos(6.2832*(t+vec3(0.,.33,.67)));}
#endif
varying vec3 vO;varying vec3 vQ;varying vec3 vT;float mH;float mS;float mA;
vec2 pl(vec3 p,int a){return a==0?p.zy:a==1?p.xz:p.xy;}`).replace('#include <color_fragment>',`#include <color_fragment>
{float ty=floor(vT.x+.5),pt=step(1.5,vT.y),ed=vT.y-2.*pt;mE=vec3(0.);vec3 dx=dFdx(vO),dy=dFdy(vO),an=abs(normalize(vQ));float wob=sin(vO.x*31.+vO.y*23.)*sin(vO.y*37.-vO.z*29.)*.13;an.x+=wob;int a=an.x>an.y&&an.x>an.z?0:an.y>an.z?1:2;mA=float(a);vec2 u=pl(vO,a),ux=pl(dx,a),uy=pl(dy,a);
float k=ty==6.?4.2:ty==7.?5.:ty==4.?9.:ty==5.?11.:8.5;vec4 d=textureGrad(tD,u*k,ux*k,uy*k);vec4 c=textureGrad(tC,u*1.75+vT.z*vec2(1.,2.7),ux*1.75,uy*1.75);vec4 q=textureGrad(tC,u.yx*4.3+.37,ux.yx*4.3,uy.yx*4.3);float n=c.a,n2=q.a;vec3 b=diffuseColor.rgb;mS=.12;mH=0.;
if(ty==1.){b*=pow(c.rgb,vec3(2.2));float w=d.r;b*=mix(.62,1.34,w)*mix(.8,1.18,n2);mH=w*.0006+n2*.011;mS=.04;}
else if(ty==2.){float w=d.g;b*=mix(.6,1.36,w)*mix(.72,1.22,n2);if(ed>.5){b*=.78;float st=step(.5,fract((u.x+u.y)*95.));b*=mix(.86,1.35,st);}mH=w*.0009+n2*.005;mS=.06;}
else if(ty==3.){float w=mix(d.r,d.b,.45);b*=mix(.72,1.26,w)*mix(.75,1.2,n2);mH=w*.0005+n2*.006;mS=.05;}
else if(ty==4.){float w=d.b;b*=mix(.55,1.32,w)*mix(.7,1.25,n2);b=mix(b,vec3(.17,.135,.095),smoothstep(.5,.72,n)*.55);mH=w*.0015+n2*.004;mS=.2;}
else if(ty==5.){float w=d.b;b*=mix(.84,1.12,w)*mix(.82,1.12,n2);b=mix(b,b*1.7+.012,smoothstep(.45,.95,d.a)*.4+ed*smoothstep(.42,.62,n2)*.4);mH=w*.0004;mS=.26;}
else if(ty==6.){b*=mix(.78,1.16,n2);float s=smoothstep(.35,.95,d.a);float e=ed*smoothstep(.4,.6,n2);b=mix(b,vec3(.2,.2,.205),s*.34+e*.28);b*=mix(.95,1.05,d.b);mH=d.b*.0003-s*.0004;mS=.6+s*.5+e*.15-n2*.35;}
else if(ty==7.){float g=textureGrad(tC,vec2(u.x*1.1,u.y*17.),vec2(ux.x*1.1,ux.y*17.),vec2(uy.x*1.1,uy.y*17.)).a;float r=sin(g*34.+u.y*160.)*.5+.5;b*=mix(.5,1.28,r*.6+g*.4)*mix(.85,1.1,d.b);b=mix(b,b*1.5,ed*n2*.5);mH=r*.0004;mS=.45;}
else if(ty==8.){b*=mix(.97,1.02,d.b)*mix(.92,1.07,n2);mH=d.b*.0001;mS=.1;}else if(ty==9.){mS=1.;}

#ifdef SK
if(pt>.5){vec2 w=vec2(vO.z,vO.y+abs(vO.x)*.8),wx=dFdx(w),wy=dFdy(w);float fw=length(wx)+length(wy);vec3 s=sc[0];float gl=.35,wr=1.,hh=0.;
#define TA(p,k) textureGrad(tC,(p)*k,wx*k,wy*k).a
#define LN(x,e) (1.-smoothstep((e),(e)+aa,abs(x)))
#if SK==1
float e=(q.a-.5)*.05+(d.a-.3)*.012,a1=TA(w,2.4)+e,a2=TA(w.yx+.4,3.4)+e,a3=TA(w+.7,4.6)+e;
s=mix(s,sc[2],smoothstep(.535,.541,a2));s*=1.-.35*smoothstep(.505,.52,a1);s=mix(s,sc[1],smoothstep(.52,.525,a1));s*=1.-.3*smoothstep(.575,.59,a3);s=mix(s,sc[3],smoothstep(.59,.595,a3));gl=.14;hh=d.b*.0005;s*=mix(.85,1.12,d.b);
#elif SK==2
vec2 z=floor(w*95.)/95.+.005,z2=floor(w*190.)/190.;float a1=textureLod(tC,z*2.7,0.).a,a2=textureLod(tC,z2.yx*3.6+.4,0.).a,a3=textureLod(tC,z2*5.1+.7,0.).a;
s=mix(s,sc[1],step(.52,a1));s=mix(s,sc[2],step(.565,a2));s=mix(s,sc[3],step(.595,a3));vec2 g=abs(fract(w*190.)-.5);float aa=fw*190.;s*=1.-.16*smoothstep(.42,.5,max(g.x,g.y))*clamp(1.4-aa*2.,0.,1.);s*=mix(.9,1.1,h1(z2));gl=.3;mR=.06;
#elif SK==3
vec2 z=w*170.,c0=floor(z),f=fract(z);float m=step(mod(c0.x+c0.y,4.),1.5),fa=clamp(1.3-fw*170.*.9,0.,1.);float h=m>.5?sin(f.y*3.1416):sin(f.x*3.1416);float sh=m>.5?.95:.35;s=mix(mix(sc[1],sc[0],.42),mix(sc[1],sc[0],h*sh),fa);hh=h*.0003*fa;
float aa=fw*1.2,t=w.x+w.y*.55,k0=abs(fract(t*3.2+.18)-.5)/3.2;float r1=1.-smoothstep(.011,.011+aa,k0),r2=1.-smoothstep(.0015,.0015+aa,abs(k0-.0155));s=mix(s,sc[2],max(r1,r2));wr=.7;gl=1.6;mR=.34;
#elif SK==4
float y=w.y*9.+(TA(w,2.2)-.5)*2.2,fu=textureGrad(tC,vec2(w.x*3.,w.y*26.),wx*vec2(3.,26.),wy*vec2(3.,26.)).a;s=mix(sc[3],sc[0],smoothstep(-1.1,.0,y+.35));s=mix(s,sc[0]*1.25,smoothstep(.1,.9,y));s=mix(s,sc[1],(1.-smoothstep(-.95,-.35,y))*.85);
float wa=(TA(w+.31,1.5)-.5)*13.+(TA(w,4.)-.5)*3.,v=abs(sin(w.x*33.+w.y*13.+wa)),th=.42*smoothstep(-1.1,.3,y+.2*sin(w.x*21.))+.09;th*=.75+.6*TA(w+.13,3.1);v+=(fu-.5)*.12;s*=mix(.8,1.2,fu);s=mix(s,sc[2],1.-smoothstep(th,th+.05,v));gl=.8;mR=.13;
#elif SK==5
vec2 z=w*21.;vec4 v=vor(z);float aa=fw*21.*1.6+.02,sp=abs(sin(v.x*15.-v.w*1.+v.z*6.)),ln=(1.-smoothstep(.16,.16+aa*3.,sp))*smoothstep(.04,.12,v.y);float bd=1.-smoothstep(.02,.02+aa,abs(v.y-.05));float en=max(ln*smoothstep(.62,.5,v.x),bd*.8);float fa=clamp(1.5-aa*2.2,.25,1.);
s=mix(sc[0]*mix(.8,1.1,n),sc[1],en*.85*fa);s=mix(s,sc[2],.18*smoothstep(.3,.8,sp));hh=-en*.0011*fa;gl=2.2;mR=1.25*(1.-en*.7*fa);mC=vec3(1.,.6,.16);wr=.35;
#elif SK==6
vec2 z=w*36.,c0=floor(z),f=fract(z)-.5;float r=h1(c0),aa=fw*36.;float l=r<.4?LN(f.y,.03):r<.72?LN(f.x,.03):r<.86?LN(length(f)-.2,.03):0.;float gw=r<.4?exp(-abs(f.y)*7.):r<.72?exp(-abs(f.x)*7.):r<.86?exp(-abs(length(f)-.2)*9.):0.;
float big=LN(fract(w.y*7.+w.x*2.4)-.5,.018);float pu=.55+.45*sin(sT*2.4-w.x*26.+r*2.);vec3 nc=mix(sc[1],sc[2],smoothstep(.4,.6,TA(w,1.3)+.12*sin(w.x*9.)));s=mix(sc[0],sc[3],.5*step(.5,h1(c0+3.)));vec2 g=abs(f);s*=1.-.4*smoothstep(.46,.5,max(g.x,g.y));mE=nc*(l*(.65+.9*pu)+gw*.16*pu)+sc[2]*big*1.1;gl=.9;mR=.16;
#elif SK==7
float y=w.y-.028,x=mod(w.x+.2,.3)-.15,aa=fw*1.3;float t=clamp((y+.075)/.15,0.,1.);s=mix(sc[2],sc[1],smoothstep(.12,.5,t));s=mix(s,sc[0],smoothstep(.45,.95,t));
vec2 su=vec2(x,y-.002);float R=length(su),dk=1.-smoothstep(.041,.041+aa,R);float cut=step(.0,su.y)+step(.32,fract(su.y*105.));vec3 sn=mix(sc[1]*1.3,sc[3],smoothstep(-.035,.035,su.y));s=mix(s,s+sc[2]*.5,exp(-max(R-.041,0.)*45.));s=mix(s,sn,dk*min(cut,1.));
float mt=-.028+.022*abs(fract(w.x*9.)-.5)*2.+.013*abs(fract(w.x*21.+.3)-.5)*2.+.006*TA(vec2(w.x,.3),14.);float mo=1.-smoothstep(mt,mt+aa,y);s=mix(s,mix(sc[4],sc[0],.5),mo);float gy=-.036-y;if(gy>0.){float gd=1./(gy*30.+.12);float g1=LN(fract(gd*.9+sT*.12)-.5,.05),g2=LN(fract(w.x*24.)-.5,.045);s=mix(s,sc[1]*1.2,max(g1,g2)*clamp(1.4-aa*60.,0.2,1.)*.9);}
vec2 zs=w*90.;float st=h1(floor(zs));s+=step(.965,st)*(1.-smoothstep(.1,.32,length(fract(zs)-.5)))*smoothstep(.55,.9,t);mE=sn*dk*min(cut,1.)*.28;gl=1.2;mR=.24;
#elif SK==8
float a1=TA(w,1.6),a2=TA(w.yx+.3+a1*.15,2.6),a3=TA(w+.6,4.2);s=sc[0];s=mix(s,sc[1],smoothstep(.42,.62,a1));s=mix(s,sc[2],smoothstep(.5,.66,a2)*.85);s=mix(s,sc[3],smoothstep(.54,.68,a3)*.7);s+=sc[2]*pow(smoothstep(.45,.7,a1*.5+a2*.5),2.)*.9;s*=mix(.65,1.35,q.a);
for(int i=0;i<3;i++){float k2=55.+float(i)*48.;vec2 z=w*k2+float(i)*7.,c0=floor(z),o=h2(c0)*.6+.2,f=fract(z)-o;float r=h1(c0+9.),tw=.6+.4*sin(sT*2.+r*40.);if(r>.86){float D=length(f),aa=fw*k2;float cr=i==0?exp(-abs(f.x)*42.)*exp(-abs(f.y)*8.)+exp(-abs(f.y)*42.)*exp(-abs(f.x)*8.):0.;mE+=mix(vec3(.7,.85,1.),vec3(1.,.8,.9),fract(r*50.))*((1.-smoothstep(.05,.12+aa*.5,D))+cr*.9)*tw*.9;}}mE+=s*.12;gl=1.4;mR=.3;mI=.22;
#elif SK==9
vec2 z=w*24.+(vec2(TA(w,3.),TA(w.yx,3.3))-.5)*1.8;vec4 v=vor(z);vec4 v2=vor(z*2.7+4.);float aa=fw*24.,pu=.72+.28*sin(sT*1.5+n*18.+w.x*9.);float c1=1.-smoothstep(.02,.09+aa*.6,v.y),c2=(1.-smoothstep(.01,.08+aa,v2.y))*.45*smoothstep(.5,.62,TA(w+.2,2.)),ht=exp(-v.y*7.);float hot=max(c1,c2);
s=mix(sc[0],sc[3],v.z)*mix(.55,1.45,q.a)*mix(1.,1.3,smoothstep(.1,.5,v.y));hh=smoothstep(0.,.25,v.y)*.0018+q.a*.004;mE=mix(sc[1],sc[2],smoothstep(.5,1.,c1))*hot*1.7*pu+sc[1]*ht*.16*pu;gl=.22;wr=.3;
#elif SK==10
vec2 z=vec2(w.y*52.,w.x*44.);float hit=0.,D=1.,id=0.;vec2 lf=vec2(0.);for(int k2=0;k2<3;k2++){float ro=floor(z.y)+1.-float(k2),of=.5*mod(ro,2.),cx=floor(z.x-of)+.5+of;vec2 e=z-vec2(cx,ro);float R=length(e*vec2(1.,.82));if(hit<.5&&R<.64){hit=1.;D=R/.64;id=h1(vec2(cx,ro));lf=e;}}
float fa=clamp(1.4-fw*48.*1.2,0.,1.);float ba=smoothstep(.45,.6,TA(w,1.7));vec3 bc=mix(sc[0],sc[3],id*.8);bc=mix(bc,sc[2],smoothstep(.55,.68,TA(w+.4,1.4))*.9);vec3 sh=mix(bc*1.25,sc[1],smoothstep(.45,1.,D));sh=mix(sh,sc[2],(smoothstep(.8,.87,D)-smoothstep(.93,1.,D))*.75);sh*=1.+.35*(1.-smoothstep(.03,.1,abs(lf.x)))*(1.-D)*(1.-ba);
s=mix(bc*.6,sh,fa);hh=(1.-D*D)*.0016*fa;gl=1.5;mR=.38;mC=mix(vec3(1.),sc[3]*2.,.4);mI=.04;wr=.5;
#elif SK==11
vec2 z=w*17.;vec4 v=vor(z),v2=vor(z*2.3+8.);float aa=fw*17.;vec2 dr=vec2(cos(v.z*40.),sin(v.z*40.));float fc=.5+.5*sin(v.z*31.+dot(w,dr)*42.);s=mix(sc[2],sc[0],fc);s=mix(s,sc[3],pow(fc,3.)*.7);s=mix(s,s*1.45,v2.z*.5);s=mix(s,sc[1],(1.-smoothstep(.015,.05+aa*.6,v.y))*.9+(1.-smoothstep(.0,.03+aa,v2.y))*.3);s=mix(s,sc[1],smoothstep(.56,.72,TA(w+.5,2.3)+d.a*.06)*.75);hh=(fc-.5)*.002;mE=s*.05;gl=2.;mR=.5*(.35+v.z);mC=vec3(.75,.93,1.);wr=.4;
#else
vec2 z=w*vec2(46.,46.),hx=vec2(1.,1.732),A=mod(z,hx)-hx*.5,B=mod(z-hx*.5,hx)-hx*.5,G=dot(A,A)<dot(B,B)?A:B;vec2 id=z-G;float aa=fw*46.;G=abs(G);float he=max(dot(G,vec2(.5,.866)),G.x),ed2=smoothstep(.41-aa*.5,.45,he)*clamp(1.4-aa,0.,1.);s=mix(sc[0],sc[1],h1(floor(id*4.+.5))*.6);s=mix(s,sc[0]*.3,ed2);hh=-ed2*.0006;gl=1.8;mR=.55;mI=1.;wr=.4;
#endif
float sr=smoothstep(.45,.95,d.a)*wr,eg=ed*smoothstep(.44,.6,n2)*wr;b=s*mix(.95,1.04,d.b);b=mix(b,vec3(.24,.24,.25),sr*.16+eg*.42);mE*=1.-sr*.4;mR*=1.-sr*.4;mS=gl*.6*(1.-sr*.3);mH=hh;}
#endif
diffuseColor.rgb=b;}`).replace('#include <specularmap_fragment>','float specularStrength=mS;').replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition);vec2 dH=vec2(dFdx(mH),dFdy(mH))*(1.-step(.01,fwidth(mA)));vec3 r1=cross(sY,normal),r2=cross(normal,sX);float de=dot(sX,r1)*faceDirection;vec3 gr=sign(de)*(dH.x*r1+dH.y*r2);vec3 nn=normalize(abs(de)*normal-gr);float fd=clamp(1.-length(sX)*260.,0.,1.);normal=normalize(mix(normal,nn,.25+.75*fd));}`).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=mE;').replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
#ifdef SK
if(mR+mI>0.){vec3 V=normalize(vViewPosition),R=(vec4(reflect(-V,normal),0.)*viewMatrix).xyz;float nv=clamp(dot(normal,V),0.,1.),fr=pow(1.-nv,3.),up=R.y;float ev=mix(.03,.2,smoothstep(-.15,.25,up))+.8*smoothstep(.3,.5,up)*(1.-smoothstep(.62,.9,up))+.5*smoothstep(.93,.99,sin(R.x*3.+R.z*4.+1.)) ;vec3 al=max(diffuseColor.rgb,vec3(.015));float li=min(dot((reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/al,vec3(.333)),1.6);vec3 tc=mix(mC,diffuseColor.rgb/(max(max(diffuseColor.r,diffuseColor.g),diffuseColor.b)+.02),.45);
#if SK==8||SK==10||SK==12
vec3 ir=irid(nv*.85+vO.z*1.1+vO.y*1.6+.1);tc=mix(tc,ir*1.5,min(mI*1.4,1.));reflectedLight.directDiffuse+=ir*ir*mI*li*(.22+.55*nv);
#endif
reflectedLight.directSpecular+=ev*tc*li*mR*(.42+1.1*fr);}
#endif`)};return M}
const MATP=mkMat(0);
{const g0=gun;gun=k=>{const o=TYD;TYD=6;let r;try{r=texd(g0)(k)}finally{TYD=o}r.traverse(o=>{if(o.isMesh&&o.material===MATG)o.material=MATP});r.children[0].userData.b=1;if(r.mag)r.mag.userData.b=1;return r}}

/* Анимации людей: стопы стоят на земле, руки и ноги решаются по суставам */
const RIG={},qE=(x,y=0,z=0,o='YXZ')=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z,o)),v3=(x,y,z)=>new V3(x,y,z),sst=k=>{k=cl(k);return k*k*(3-2*k)};
// кривая по ключам [время, значения…]
const kfr=(t,K)=>{let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;const a=K[i],b=K[Math.min(i+1,K.length-1)];if(a===b||t<=a[0])return a.slice(1);const k=sst((t-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>mix(v,b[j+1],k))};
const UA=.27,FA=.262,TH=.42,SH=.37;
const specParts=()=>{const src=partsSpec(),g={head:src.head,up:src.up2,torso:src.torso,pel:src.pel,lo:src.lo2,ft:src.ft2},cl_=camo(SPC);
 g.ua=[-1,1].map(q=>{const b=new Mb;loft(b,cl_,[[-.035,.05,.05],[0,.063,.063],[.08,.061,.061],[.15,.053,.054,0,0,.92],[.215,.052,.052],[.27,.046,.046],[.295,.03,.03]],{seg:10,p:2,sd:q*7});b.box(q>0?'#7d8a70':'#c9b27a',-q*.055,.105,0,.01,.05,.05,.2);return b.geo()});
 g.fa=[-1,1].map(q=>{const b=new Mb;loft(b,cl_,[[-.03,.03,.03],[-.005,.047,.047],[.05,.052,.052],[.11,.047,.047,0,0,.92],[.162,.042,.042],[.21,.037,.037],[.225,.041,.041],[.236,.036,.036]],{seg:10,p:2,sd:q*9});loft(b,GLV,[[.22,.031,.031],[.236,.035,.035],[.267,.031,.031],[.285,.02,.02]],{seg:8,p:2});b.ball(GEAR2,0,0,.022,.043);if(q<0)b.box(BLK,0,.2,-.04,.034,.036,.014,.25).box('#7fd0a8',0,.2,-.0475,.022,.022,.002,.1);return b.geo()});
 const h=new Mb;gripR(h,0,0,0,GLV,GLV2);g.hr=h.geo();const l=new Mb;gripL(l,0,0,0,GLV,GLV2);g.hl=l.geo();return g};
const rigParts=texd((t,lq)=>{const k=t+(lq?'l':'');if(RIG[k])return RIG[k];const o=LQ,sd=SEED;LQ=lq?1:0;SEED=t*.137;try{return RIG[k]=t===3?specParts():partsLook(t)}finally{LQ=o;SEED=sd}});
function rigLod(r,l){if(r.lod===l)return;r.lod=l;const g=rigParts(r.look,l);for(const[m,k,i]of r.ml)m.geometry=i==null?g[k]:g[k][i]}
function fighterRig(k,t=3){const g=rigParts(t),r=new THREE.Group(),M=(q,p,x=0,y=0,z=0)=>{const m=new THREE.Mesh(q,MATP);for(const k in g)if(g[k]===q)r.ml.push([m,k]);else if(Array.isArray(g[k])&&g[k].includes(q))r.ml.push([m,k,g[k].indexOf(q)]);m.position.set(x,y,z);p.add(m);return m};r.ml=[];r.look=t;r.lod=0;r.hip=new THREE.Group();r.add(r.hip);M(g.pel,r.hip,0,.03,0);r.torso=M(g.torso,r.hip,0,.03,0);r.head=M(g.head,r.torso,0,.5,0);
 r.legs=[0,1].map(i=>{const u=M(g.up[i],r.hip,(i?1:-1)*.092,0,0);u.lo=M(g.lo[i],u,0,-TH,0);u.ft=M(g.ft[i],u.lo,0,-SH,0);return u});r.ua=[0,1].map(i=>M(g.ua[i],r.torso));r.fa=[0,1].map(i=>M(g.fa[i],r.torso));r.arm=new THREE.Group();r.torso.add(r.arm);r.gun=gun(k);r.arm.add(r.gun);r.hr=M(g.hr,r.arm);r.hl=M(g.hl,r.torso);r.wk=k;r.mg2=r.gun.mag?new THREE.Mesh(r.gun.mag.geometry,MATP):null;if(r.mg2){r.mg2.visible=false;r.hl.add(r.mg2);r.mg3=new THREE.Mesh(r.gun.mag.geometry,MATP);r.mg3.visible=false;r.add(r.mg3)}return r}
const _x=v3(),_y=v3(),_z=v3(),_m=new THREE.Matrix4();
const boneQ=(o,d,p)=>{_y.copy(d).normalize();_z.copy(p).addScaledVector(_y,-p.dot(_y)).normalize();_x.crossVectors(_y,_z);o.quaternion.setFromRotationMatrix(_m.makeBasis(_x,_y,_z))};
function armTo(m,i,S,w,pole){const D=w.clone().sub(S),L=Math.min(D.length(),UA+FA-.004),u=D.clone().normalize(),a=(UA*UA-FA*FA+L*L)/(2*L),h=Math.sqrt(Math.max(0,UA*UA-a*a)),P=pole.clone().addScaledVector(u,-pole.dot(u)).normalize(),E=S.clone().addScaledVector(u,a).addScaledVector(P,h),W=S.clone().addScaledVector(u,L);m.ua[i].position.copy(S);boneQ(m.ua[i],E.clone().sub(S),P);m.fa[i].position.copy(E);boneQ(m.fa[i],W.clone().sub(E),P);return W}
// нога: a лодыжка в осях бойца, наклон и разворот стопы, tw разворот колена
function legTo(m,i,a,pt,yw,tw=0,iq,iv){const u=m.legs[i],D=a.clone().applyMatrix4(iv).sub(u.position),L=cl(D.length(),.24,TH+SH-.004),l=D.length();const c=Math.acos(cl((TH*TH+L*L-SH*SH)/(2*TH*L),-1,1)),k=Math.PI-Math.acos(cl((TH*TH+SH*SH-L*L)/(2*TH*SH),-1,1)),ph=Math.atan2(D.x,Math.hypot(D.y,1e-6)*(D.y>0?-1:1)),up=Math.atan2(-D.z,Math.hypot(D.x,D.y));
 u.quaternion.setFromEuler(new THREE.Euler(up+c,0,Math.abs(D.y)<.12?ph*.3:ph,'ZXY'));if(tw)u.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(D.clone().divideScalar(l),-tw));u.lo.rotation.set(-k,0,0);const pq=iq.clone().invert().multiply(u.quaternion).multiply(u.lo.quaternion);u.ft.quaternion.copy(pq.invert()).multiply(qE(pt,yw,0))}
const herm=(a,b,m,n,t)=>{const q=t*t,c=q*t;return a*(2*c-3*q+1)+m*(c-2*q+t)+b*(-2*c+3*q)+n*(c-q)};
const spr=(A,n,v,k,d,dt)=>{const s=A[n]??={x:v,v:0};for(let i=0;i<3;i++){const h=dt/3;s.v+=((v-s.x)*k-s.v*d)*h;s.x+=s.v*h}return s.x};
// перекат стопы: точка опоры носок или пятка
const roll=(a)=>{const b=a<0?[-.062,-.115]:[-.07,.06],C=Math.cos(a),S=Math.sin(a);return[b[0]-(b[0]*C-b[1]*S),b[1]-(b[0]*S+b[1]*C)]};
/* падения: [t, таз xyz, наклон таза xyz, корпус xyz, голова xyz, левая стопа xyz+наклон, правая, левая кисть xyz, правая] */
const FALL=[
 [[0,0,.83,0,0,0,0,-.05,0,0,0,0,0,-.12,.08,-.08,0,.13,.08,.1,0,-.1,1.15,-.42,.12,1.15,-.3],
  [.13,0,.81,.07,.12,.12,0,.32,.3,.06,-.35,.2,0,-.12,.08,-.08,0,.13,.08,.1,0,-.42,1.25,-.25,.38,1.2,-.3],
  [.34,.02,.66,.24,.42,.18,.05,.2,.25,.1,.3,.1,.1,-.13,.08,-.1,.12,.16,.09,.16,0,-.55,1.2,.0,.55,1.05,-.1],
  [.56,.03,.3,.42,1.05,.2,.05,.05,.12,.08,.45,.1,.1,-.15,.09,-.2,.3,.2,.1,.0,.1,-.62,.75,.65,.62,.6,.55],
  [.7,.03,.145,.48,1.5,.2,.04,.03,.05,.05,.1,.2,.1,-.17,.13,-.27,.6,.24,.08,-.05,.0,-.6,.12,.95,.6,.09,.78],
  [.8,.03,.165,.49,1.46,.2,.04,.12,.05,.05,.38,.3,.1,-.18,.22,-.3,.7,.26,.08,-.08,.0,-.58,.2,1,.6,.12,.78],
  [.98,.03,.135,.5,1.53,.2,.04,.03,.03,.03,.02,.45,.12,-.2,.08,-.33,1.25,.27,.08,-.1,.0,-.56,.07,1.02,.58,.07,.8],
  [1.5,.03,.135,.5,1.53,.2,.04,.03,.03,.03,.0,.6,.14,-.24,.075,-.33,1.35,.3,.08,-.12,.05,-.56,.07,1.02,.58,.07,.8]],
 [[0,0,.83,0,0,0,0,-.05,0,0,0,0,0,-.12,.08,-.08,0,.13,.08,.1,0,-.1,1.15,-.42,.12,1.15,-.3],
  [.16,0,.79,-.02,-.1,-.1,0,-.42,-.15,0,-.3,0,0,-.12,.08,-.06,0,.13,.08,.12,-.2,-.05,1.02,-.25,.1,1.05,-.25],
  [.42,0,.55,-.1,.05,-.08,.02,-.4,-.1,.05,-.4,.1,.1,-.12,.13,.22,-.9,.13,.13,.3,-1,.0,.86,-.24,.08,.88,-.22],
  [.6,0,.47,-.12,.1,-.06,.02,-.28,-.08,.06,-.45,.1,.1,-.12,.13,.29,-1.3,.13,.13,.32,-1.3,.02,.72,-.28,.1,.74,-.26],
  [.95,.01,.47,-.13,.08,-.02,.04,-.42,.05,.1,-.5,.1,.15,-.12,.12,.29,-1.45,.13,.12,.32,-1.45,.0,.68,-.36,.14,.62,-.32],
  [1.3,.06,.33,-.25,-.75,.12,.02,-.3,.1,.05,-.1,.3,.1,-.12,.1,.36,-1.55,.14,.1,.4,-1.55,-.3,.3,-.85,.42,.3,-.75],
  [1.48,.07,.145,-.36,-1.46,.15,.02,-.06,.05,.03,.3,.6,.1,-.12,.09,.44,-1.6,.15,.09,.46,-1.6,-.42,.07,-1.0,.46,.07,-.86],
  [1.58,.07,.165,-.36,-1.42,.15,.02,.0,.05,.03,.25,.8,.1,-.12,.1,.44,-1.6,.15,.1,.46,-1.6,-.42,.09,-1.0,.46,.09,-.86],
  [1.75,.07,.14,-.36,-1.5,.15,.02,-.03,.03,.03,.1,1,.05,-.12,.08,.45,-1.6,.15,.08,.47,-1.6,-.42,.06,-1.0,.46,.06,-.86]]];
const FKN=.5;
/* перезарядка: ключи в долях времени */
const RLG=[[0,0,0,0,0,0,0],[.12,.005,-.03,.02,.16,-.1,-.42],[.3,.0,-.045,.025,.2,-.08,-.5],[.52,.0,-.035,.02,.2,-.06,-.45],[.585,.0,-.03,.02,.17,-.05,-.4],[.61,.0,-.006,.02,.2,-.05,-.4],[.66,.0,-.025,.02,.12,-.04,-.2],[.8,.0,-.02,.025,.08,.02,.25],[.86,.0,-.02,.05,.1,.02,.25],[1,0,0,0,0,0,0]];
function animSpec(m,e,dt){const A=m.an??={r:0,j:0,c:0,s:0,air:0,y:0,l:0,k:0,cm:0,fw:0,sd:0,ax:0,az:0,ph:0,ux:0,uz:-1,ty:e.yaw,st:1,sy:0,hy:.83,aim:1,mid:0,spn:0,rk:e.spk,hp:e.hp,gr:1,dl:e.yaw,b:Math.random()*9,rl:0},to=(n,v,q)=>A[n]+=(v-A[n])*ex(q,dt);A.b+=dt;
 const sy=Math.sin(e.yaw),cy=Math.cos(e.yaw),f0=-(e.vx*sy+e.vz*cy),s0=e.vx*cy-e.vz*sy,of=A.fw,os=A.sd;to('fw',f0,13);to('sd',s0,13);to('ax',cl((A.fw-of)/Math.max(dt,.001)*.028,-.3,.3),9);to('az',cl((A.sd-os)/Math.max(dt,.001)*.022,-.22,.22),9);
 const fw=A.fw,sd=A.sd,sp=Math.hypot(fw,sd),bk=fw<-.3&&fw<-Math.abs(sd)*.3,air=!e.gr&&!e.sl&&e.al;
 to('k',cl(sp/.7),14);to('j',cl((sp-2)/1.1)*(1-e.cr),8);to('r',cl((sp-4.3)/1)*(fw>1.5?1:0)*(1-e.cr),7);to('c',e.cr?1:0,8.5);to('cm',e.cr&&sp>.35?1:0,8);to('s',e.sl?1:0,8.5);to('air',air?1:0,air?11:16);to('l',e.ln||0,10);
 const {k,j,r,c,s:sl,cm}=A,mv=sp>.4?cl(Math.atan2(sd,Math.abs(fw)+.02)*(bk?-1:1),-.8,.8)*(1-c*.4):0;to('y',-mv,8);
 if(A.gr&&air&&e.vy>.5)A.jt=0;if(!A.gr&&!air){A.lv={x:0,v:-cl(Math.abs(A.vy||0)*.42,.6,2.6)}}A.gr=!air;A.vy=e.vy||A.vy*.9;spr(A,'lv',0,150,17,dt);if(A.hp!=null&&e.hp<A.hp-1&&e.al){A.ht={x:0,v:11*(Math.random()<.5?-1:1)}}A.hp=e.hp;spr(A,'ht',0,170,15,dt);
 // шаг
 const Ln=mix(.82+.27*sp,.95+.36*sp,j)*(1-c*.22),ds=mix(.62,mix(.43,.33,r),j);if(sp>.3){to('ux',sd/sp,9);to('uz',-fw/sp,9)}const oh=A.ph;if(e.al&&!air&&!e.sl)A.ph+=sp*dt/Ln*(1);e.stp=Math.floor(A.ph*2)!==Math.floor(oh*2)&&sp>.5;const ph=A.ph,ux=A.ux,uz=A.uz,fo=cl(-uz);
 // разворот на месте переступанием
 let dy=wrap(e.yaw-A.ty);if(k>.5||c>.6&&cm>.4||air||sl>.3){A.ty+=dy*ex(9,dt);A.st=1;dy=wrap(e.yaw-A.ty)}else if(A.st>=1&&Math.abs(dy)>.5){A.st=0;A.s0=A.ty}if(A.st<1){A.st=Math.min(1,A.st+dt/.42);if(A.st>=1)A.ty=A.s1??e.yaw;else A.s1=e.yaw}const back=wrap(e.yaw-(A.st<1?A.s0:A.ty));
 const F=[0,1].map(i=>{const s=i?1:-1,p=((ph+i*.5)%1+1)%1,S=ds*Ln*.5*(j>.5?1.0:1);let x=s*mix(mix(.145,.085,k),.15,c),z=mix((i?.13:-.11)*(1-k),i?.3:-.25,c*(1-cm)),y=.075,a=c*(1-cm)*(i?-1.05:0),yw=mix(s*-.2,A.y,k),hv=0;
  let o=0,l=0,q=0;const he=mix(.72,mix(.95,1.15,r),j)*(1-c*.4);if(p<ds){const u=p/ds;o=S-2*S*u;q=u<.2?mix(.34,.02,j)*(1-u/.2)*fo:u>.52?-Math.pow((u-.52)/.48,1.6)*he:0;hv=1}else{const w=(p-ds)/(1-ds),v=-2*S/ds*(1-ds);o=herm(-S,S,v*.75,v*.55,w);l=Math.sin(Math.PI*Math.pow(w,.75))*mix(.085,mix(.2,.36,r),j)*(1-c*.25);q=w<.72?mix(-he,-he*mix(.35,.85,j),Math.sin(w/.72*PI2))*(1-Math.pow(w/.72,3)):0;q+=sst((w-.6)/.4)*mix(.34,.02,j)*fo}
  const b=S*mix(.0,-.16,j);if(k>.01){const[ry,rz]=roll(q*k);x+=(ux*(o+b)+rz*-ux*0)*k;z+=(uz*(o+b)+rz)*k;y+=l*k+ry;a+=q*k}if(c*(1-cm)>.01&&i){y+=.055*c*(1-cm)}
  if(k<.99){let tw=back,lf=0;if(A.st<1){const w=cl(A.st*2-(back>0?1-i:i)*1);tw=back*(1-sst(w));lf=Math.sin(w*Math.PI)*.07}tw*=1-k;const C=Math.cos(-tw),Q=Math.sin(-tw),X=x*C+z*Q,Z=-x*Q+z*C;x=X;z=Z;yw-=tw;y+=lf*(1-k)}
  // воздух, подкат
  const g=A.air,up=(e.vy||0)>0?1:.55;x=mix(x,s*.11,g);y=mix(y,i?.08+.13*up:.1+.24*up,g);z=mix(z,i?.27:-.2,g);a=mix(a,i?-.95:-.35,g);x=mix(x,i?.2:-.08,sl);y=mix(y,i?.1:.12,sl);z=mix(z,i?-.12:-.78,sl);a=mix(a,i?-.1:.75,sl);yw=mix(yw,i?-.7:0,sl);return{p:v3(x,y,z),a,yw,hv:hv*k+(1-k)}});
 // таз
 const c4=Math.cos(2*TAU*(ph-(j>.5?ds/2:.06))),bob=-c4*mix(.016,mix(.036,.05,r),j)*k*(1-c*.5),br=Math.sin(A.b*1.7),ws=Math.sin(A.b*.45);let hy=mix(mix(.828,mix(.815,.79,j),k),mix(.475,.575,cm),c)+bob+br*.003*(1-k)+A.lv.x;hy=mix(hy,.82,A.air);hy=mix(hy,.27,sl);
 const hx=-Math.cos(TAU*(ph-ds/2))*.024*k*(1-j*.6)+A.l*.075+ws*.012*(1-k)*(1-c),hz=mix(0,.03,c*(1-cm))+sl*.06;
 F.forEach((f,i)=>{if(f.hv>.5&&A.air<.3&&sl<.3){const h=Math.hypot(f.p.x-hx-(i?.092:-.092),f.p.z-hz),n=f.p.y+Math.sqrt(Math.max(.2,(TH+SH-.012)**2-h*h));hy=Math.min(hy,Math.max(n,hy-.07))}});A.hy+=(hy-A.hy)*ex(32,dt);
 const wv=-Math.cos(TAU*ph)*k,hyw=A.y*.75+wv*mix(.1,.2,r)*fo+c*(1-cm)*-.2;m.hip.position.set(hx,A.hy,hz);m.hip.rotation.set(-(r*.1+j*.03)*fo+A.ax*-.25+sl*.45,hyw,Math.sin(TAU*(ph-ds/2+.25))*-.045*k*(1-r*.4)+A.l*-.08,'YXZ');
 // корпус в осях бойца
 A.aim+=((e.ads||T-e.spk<1.1||e.rl?1:0)-A.aim)*ex(e.ads||T-e.spk<.3?12:5,dt);const aim=A.aim*(1-r*(T-e.spk<.6?.3:1)),spn=r*(1-aim);
 const rc=spr(A,'rc',0,260,20,dt),ru=spr(A,'ru',0,210,17,dt),rs=spr(A,'rs',0,190,16,dt);if(e.spk!==A.rk){A.rk=e.spk;if(T-e.spk<.2){A.rc.v+=1.15;A.ru.v+=1.5;A.rs.v+=(Math.random()-.5)*1.5}}
 const vy=wrap(e.yaw-A.dl)/Math.max(dt,.001);A.dl=e.yaw;const lag=spr(A,'lg',cl(-vy*.035,-.2,.2),120,15,dt);
 const tp=-(k*.045+j*.1*fo+r*.24)-A.ax*.8-c*.17+e.pit*.35+rc*.9-A.air*.1+sl*.28+A.lv.x*1.1+br*.008-Math.abs(A.ht.x)*.45,ty=-aim*.3-wv*mix(.07,.2,r)*fo+A.y*.25-sl*.2+A.ht.x*.5,tz=-A.l*.36-A.az*.8+Math.sin(TAU*(ph-ds/2+.25))*.03*k;m.hip.updateMatrix();const hq=m.hip.quaternion,ihq=hq.clone().invert();
 const Tq=qE(tp,ty,tz);m.torso.quaternion.copy(ihq).multiply(Tq);m.torso.position.set(A.l*.02,.03,0);
 const Tp=m.torso.position.clone().applyMatrix4(m.hip.matrix),iT=Tq.clone().invert(),toT=v=>v.sub(Tp).applyQuaternion(iT);
 // голова держит цель, при прицеливании ложится к прикладу
 const lk=(1-k)*(1-aim)*(Math.sin(A.b*.37)*.35+Math.sin(A.b*.83)*.2);const Hq=qE(e.pit*.85-aim*.09+A.ht.x*.3+rc*.25+r*.04-sl*.1,lk+lag*-.6,-aim*.15-A.l*.16);m.head.quaternion.copy(iT).multiply(Hq);m.head.position.set(aim*.012,.5-aim*.008,-aim*.022-j*.01);
 // оружие
 const N=v3(0,.37,0).applyQuaternion(Tq).add(Tp),pi=m.wk==='pist'||m.wk==='qp',P2=[.06,.035,-.235],bw=Math.sin(TAU*ph*2)*.008*k*(1+j),sw=Math.sin(TAU*ph)*k;let gp=v3(mix(.1,P2[0],aim),mix(-.13,P2[1],aim),mix(-.2,P2[2],aim)),gr=[mix(-.5,0,aim),mix(.32,0,aim),mix(.1,0,aim)];
 gp.lerp(v3(.1+sw*.03,-.15+Math.abs(sw)*.02,-.215+wv*.03),spn);gr=[mix(gr[0],-.42+Math.abs(sw)*.06,spn),mix(gr[1],.95+sw*.1,spn),mix(gr[2],.28+sw*.06,spn)];
 gp.y+=bw+br*.003;gp.x+=sw*.006*(1-spn);gp.z+=rc*.75+Math.abs(lag)*.05;gr[0]+=ru*1.1+bw*.8+A.air*.08+(e.vy>0?0:0)+A.lv.x*-.6;gr[1]+=lag+rs*.35;gr[2]+=-A.l*.3-lag*.5+A.ht.x*.45;gp.y-=Math.abs(A.ht.x)*.12;
 let rl=e.rl?cl(e.rt||0):A.rl>0?1:0;A.rl=e.rl?1:0;let R=null;if(e.rl){R=kfr(rl,RLG);gp.add(v3(R[0],R[1],R[2]));gr[0]+=R[3];gr[1]+=R[4];gr[2]+=R[5]}
 const aq=qE(e.pit*mix(.6,1,aim)*(1-spn*.7)),Gq=aq.clone().multiply(qE(gr[0],gr[1],gr[2]));gp.applyQuaternion(aq).add(N).add(v3(A.l*.02,0,0));
 // стрелок не втыкает оружие в пол
 m.arm.position.copy(toT(gp));m.arm.quaternion.copy(iT).multiply(Gq);m.gun.position.set(0,0,0);const inG=v=>v.applyQuaternion(m.arm.quaternion).add(m.arm.position);
 const shR=v3(.185,.35+aim*.012+r*.008*sw,-.008+wv*.012+rc*.3),shL=v3(-.18+aim*.02,.352,-.012-aim*.045-wv*.012);armTo(m,1,shR,inG(v3(.024,-.03,.042)),v3(.62,-1,.35+spn*.4));
 // левая кисть: цевьё или работа с магазином
 const l=m.gun.d.lh||[-.02,-.05,.02],gL=v3(l[0],l[1]+.012,l[2]);let hp=inG(gL.clone()),hq2=m.arm.quaternion.clone(),mh=0;const mz=v3(0,-.13,-.085);
 if(m.gun.mag){m.gun.mag.visible=!(e.rl&&rl>.22&&rl<.585);m.mg2.visible=!!e.rl&&(rl>.4&&rl<.6);m.mg2.position.set(0,.155,.075)}
 if(e.rl){const g1=inG(mz.clone()),g2=inG(mz.clone().add(v3(-.03,-.13,.0))),po=v3(-.05,.17,-.235),bl=inG(v3(-.045,.075,-.12)),b2=inG(v3(-.045,.075,-.03)),h0=hp.clone(),qp=qE(-.5,.5,.2),qg=m.arm.quaternion,qb=qg.clone().multiply(qE(.2,-.2,-1.2));const Ks=[[0,h0,qg],[.17,g1,qg],[.21,g1,qg],[.27,g2,qg],[.4,po,qp],[.45,po,qp],[.555,g2,qg],[.6,g1,qg],[.65,g1.clone().add(v3(-.03,-.05,0)),qg],[.76,bl,qb],[.8,bl,qb],[.85,b2,qb],[1,h0,qg]];if(!m.mg3){const g3=inG(v3(-.012,-.06,-.05));Ks.length=0;Ks.push([0,h0,qg],[.12,po,qp],[.24,g3,qg],[.36,po,qp],[.48,g3,qg],[.6,po,qp],[.74,g3,qg],[1,h0,qg])}let i=0;while(i<Ks.length-2&&rl>=Ks[i+1][0])i++;const a=Ks[i],b=Ks[i+1],q=sst((rl-a[0])/(b[0]-a[0]));hp=a[1].clone().lerp(b[1],q);hq2=a[2].clone().slerp(b[2],q);hp.y-=Math.sin(q*Math.PI)*((i===4)?.0:(i===0||i===8||i===11)?.03:0);
  if(m.mg3&&rl>.22&&A.mg!==1){A.mg=1;m.updateMatrixWorld(true);m.mg3.visible=true;m.gun.mag.getWorldPosition(m.mg3.position);m.worldToLocal(m.mg3.position);m.mg3.quaternion.copy(qE(gr[0],gr[1],gr[2]));A.mv=v3(-.35,-.4,-.15)}}else if(A.mg===1&&!e.rl&&(!m.mg3||m.mg3.position.y<.05))A.mg=0;
 if(m.mg3?.visible&&A.mv){A.mv.y-=9.8*dt;m.mg3.position.addScaledVector(A.mv,dt);if(m.mg3.position.y>.03){m.mg3.rotateX(5*dt);m.mg3.rotateZ(4*dt)}else{m.mg3.position.y=.025;m.mg3.rotation.set(.35,m.mg3.rotation.y,PI2);A.mv.set(0,0,0);if(!e.rl&&(A.mt=(A.mt||0)+dt)>2.5){m.mg3.visible=false;A.mt=0}}}
 m.hl.position.copy(hp);m.hl.quaternion.copy(hq2);armTo(m,0,shL,v3(-.004,-.036,.05).applyQuaternion(hq2).add(hp),v3(-.75,-1,.2));
 if(!e.al)fallAnim(m,e,F);else{A.fl=null;if(A.gd){m.arm.add(m.gun);m.gun.quaternion.identity();m.gun.position.set(0,0,0);A.gd=0;m.arm.add(m.hr);m.hr.position.set(0,0,0);m.hr.quaternion.identity();m.hr.visible=true}m.hip.updateMatrix();const iv=m.hip.matrix.clone().invert(),iq=ihq.clone();F.forEach((f,i)=>legTo(m,i,f.p,f.a,f.yw,(i?-1:1)*(c*.12*(1-cm)+sl*(i?.9:0)+.05)*-1,iq,iv))}}
/* падение: плавно из текущей позы */
function fallAnim(m,e,F){const A=m.an,W=(o,p)=>{const v=p.clone().applyQuaternion(o.quaternion).add(o.position);return v.applyMatrix4(m.torso.matrix).applyMatrix4(m.hip.matrix)};
 if(!A.fl){m.hip.updateMatrix();m.torso.updateMatrix();const hr=new THREE.Euler().setFromQuaternion(m.hip.quaternion,'YXZ'),tr=new THREE.Euler().setFromQuaternion(m.torso.quaternion,'YXZ'),hd=new THREE.Euler().setFromQuaternion(m.head.quaternion,'YXZ'),hl=W(m.hl,v3(0,0,0)),hq=W(m.arm,v3(.02,-.03,.04));A.fl=[m.hip.position.x,m.hip.position.y,m.hip.position.z,hr.x,hr.y,hr.z,tr.x,tr.y,tr.z,hd.x,hd.y,hd.z,...F[0].p.toArray(),F[0].a,...F[1].p.toArray(),F[1].a,...hl.toArray(),...hq.toArray()];A.fk=e.fk??(Math.random()<.5?0:1);A.gd=1;m.updateMatrixWorld(true);m.attach(m.gun);A.gv=v3(.75,.7,-.55);A.gw=0;A.ft=0}
 const t=e.dt,K=kfr(t,FALL[A.fk]),b=sst(t/.16),V=K.map((v,i)=>mix(A.fl[i],v,b));m.hip.position.set(V[0],V[1],V[2]);m.hip.rotation.set(V[3],V[4],V[5],'YXZ');m.torso.quaternion.copy(qE(V[6],V[7],V[8]));m.head.quaternion.copy(qE(V[9],V[10],V[11]));m.head.position.set(0,.5,0);m.hip.updateMatrix();m.torso.updateMatrix();const iv=m.hip.matrix.clone().invert(),iq=m.hip.quaternion.clone().invert();
 [[12,0],[16,1]].forEach(([o,i])=>{legTo(m,i,v3(V[o],V[o+1],V[o+2]),V[o+3],i?-.35:.35,i?.12:-.12,iq,iv)});
 const wt=m.hip.matrix.clone().multiply(m.torso.matrix),it=wt.clone().invert(),dn=v3(0,-1,0).transformDirection(it);[[20,0],[23,1]].forEach(([o,i])=>{const w=v3(V[o],V[o+1],V[o+2]).applyMatrix4(it),S=v3((i?1:-1)*.185,.35,0),pole=dn.clone().multiplyScalar(-.15).add(v3((i?1:-1)*.8,-.4,.1)),E=armTo(m,i,S,w,pole),h=i?m.hr:m.hl;if(i&&h.parent!==m.torso)m.torso.add(h);h.position.copy(E);h.quaternion.copy(m.fa[i].quaternion).multiply(qE(PI2,0,0));h.position.add(v3(0,.05,0).applyQuaternion(m.fa[i].quaternion))});
 // оружие падает отдельно
 const d=Math.max(0,t-(A.ft||0));A.ft=t;const g=m.gun;if(A.gw<1){A.gv.y-=9.8*d;g.position.addScaledVector(A.gv,d);g.rotateZ(-2.4*d);g.rotateX(-.8*d);if(g.position.y<.06){g.position.y=.045;A.gw=1;A.gq=g.quaternion.clone();A.ge=0;const y=new THREE.Euler().setFromQuaternion(g.quaternion,'YXZ').y;A.gt=qE(0,y-.3,-PI2)}}else if(A.ge<1){A.ge=Math.min(1,A.ge+d/.16);g.quaternion.copy(A.gq).slerp(A.gt,sst(A.ge));g.position.y=.045+Math.sin(A.ge*Math.PI)*.03}}

/* ===== остальные люди: тот же скелет, своя одежда ===== */
let LQ=0;{const l0=loft,b0=Mb.prototype.box,c0=Mb.prototype.cyl,t0=Mb.prototype.tube;loft=(b,c,R,o={})=>LQ?l0(b,c,R,{...o,seg:Math.max(6,Math.round((o.seg||12)*.55))}):l0(b,c,R,o);
 Mb.prototype.box=function(c,x,y,z,w,h,d,b,...r){if(LQ){if(Math.max(w,h,d)<.03&&!this.kp)return this;const g=new THREE.BoxGeometry(w,h,d);return this.add(g,c,x,y,z,...r)}return b0.call(this,c,x,y,z,w,h,d,b,...r)};
 Mb.prototype.cyl=function(c,x,y,z,a,b,h,n,...r){return c0.call(this,c,x,y,z,a,b,h,LQ?Math.min(n||8,7):n,...r)};
 Mb.prototype.tube=function(c,a,b,r1,r2,n,...r){if(LQ&&Math.max(r1,r2||0)<.006)return this;return t0.call(this,c,a,b,r1,r2,LQ?5:n,...r)}}
const mt4=(x=0,y=0,z=0,rx=0,ry=0,rz=0)=>new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx,ry,rz)).setPosition(x,y,z);
const rgT=(t,...c)=>c.forEach(x=>TYC[x]=t);
const LK3={
0:{cl:'#2f4668',pt:'#27313f',ve:'#1b222d',v2:'#2b3646',ac:'#3d8be0',gl:'#1a1d22',g2:'#2a2f36',sk:'#c4946f',s2:'#aa7e5d',hr:'#2a1f18',b1:'#1d1f23',b2:'#2f3339',ey:'#3f6d92'},
1:{cl:'#74302a',pt:'#4b4437',ve:'#33291f',v2:'#54442f',ac:'#e0502e',gl:'#2a2420',g2:'#3d342c',sk:'#b98863',s2:'#9f7352',hr:'#17110d',b1:'#4a3a2b',b2:'#2f251c',ey:'#4a321f'},
2:{cl:'#4f3524',pt:'#3a4759',ve:'#8d8674',v2:'#3a261a',ac:'#c9a552',gl:'#c39270',g2:'#a77a5a',sk:'#c39270',s2:'#a77a5a',hr:'#33251a',b1:'#2b2624',b2:'#45403c',ey:'#4d5f3c'},
4:{cl:'#b9c6d6',pt:'#3b3e47',ve:'#ccd6e2',v2:'#7c2f3a',ac:'#7c2f3a',gl:'#cfa07c',g2:'#b48765',sk:'#cfa07c',s2:'#b48765',hr:'#4d3420',b1:'#3a2417',b2:'#24150d',ey:'#3b2a1c'},
5:{cl:'#4b4f3a',pt:'#3c3a30',ve:'#22272a',v2:'#33393c',ac:'#9aa06a',gl:'#1f2122',g2:'#303335',sk:'#bd8d69',s2:'#a27654',hr:'#1c1613',b1:'#26231f',b2:'#3a362f',ey:'#2f2419'},
6:{cl:'#2a2b33',pt:'#25262d',ve:'#e4e1da',v2:'#6e1220',ac:'#d8a83a',gl:'#191719',g2:'#2b272a',sk:'#c8977a',s2:'#ad7d62',hr:'#8d8a86',b1:'#161214',b2:'#2a2226',ey:'#5a7a8c'}};
for(const t in LK3){const c=LK3[t];rgT(3,c.cl,c.pt);rgT(+t===2||+t===4||+t===6?3:2,c.ve,c.v2);rgT(8,c.sk,c.s2);if(+t!==2&&+t!==4)rgT(3,c.gl,c.g2);rgT(4,c.b1,c.b2);rgT(9,c.ey);rgT(3,c.hr)}rgT(5,'#4f3524','#3a261a','#2d4768','#1f3048','#15181c','#161214','#2a2226');rgT(3,'#1b1d1f','#24272b','#953a29','#762c20','#1a1716','#2d2f33','#20242b');rgT(6,'#d8a83a','#c9a552','#b8bcc0');rgT(9,'#0a1420','#8fb4d8','#9b5f4f','#fbfbf6','#7e4a3e');
/* голова с лицом */
function headOf(h,c,o){const F=(x,y,z)=>z>.022&&y>.0&&o.hair?c.hr:y<.012?c.s2:c.sk,W=o.w||1;
 loft(h,F,[[-.036,.026*W,.024,-.05],[-.022,.048*W,.05,-.036],[.008,.063*W,.076,-.014],[.05,.071,.089,-.004],[.09,.076,.093,0],[.14,.074,.09,.004],[.18,.05,.06,.006],[.192,.02,.026,.008]],{seg:16,p:2.2});
 loft(h,c.s2,[[-.07,.05,.052,.012],[-.01,.047,.05,.01],[.03,.044,.046,.012]],{seg:10,p:2});
 h.kp=1;for(const q of[-1,1]){h.ball('#f1ece2',q*.03,.0905,-.083,.0115,1.15,.72,.7).ball(c.ey,q*.03,.0903,-.0895,.0062,1,1.05,.6).ball('#0d0f10',q*.03,.0903,-.0925,.003,1,1,.6).box(c.sk,q*.03,.1005,-.0895,.031,.007,.013,.3,.2).box(c.s2,q*.03,.0815,-.0885,.028,.005,.011,.3,-.2);if(!o.bal)h.box(o.brow||c.hr,q*.031,.1085,-.0918,.036,.0078,.009,.3,0,0,q*(o.ang??-.12))}
 if(o.mask!==2){loft(h,c.sk,[[-.02,.0135,.011,0,0,.85],[-.012,.0145,.0135],[.0,.0115,.012],[.022,.008,.008],[.036,.006,.005]],{seg:8,p:2.4,m:mt4(0,.077,-.0975,.2)});
  h.box(c.sk,0,.066,-.093,.05,.012,.012,.4);h.box('#9b5f4f',0,.0385,-.0925,.036,.0055,.01,.4).box('#7e4a3e',0,.0335,-.0925,.03,.0022,.011,.2).box(c.sk,0,.028,-.0905,.034,.006,.012,.4);
  for(const q of[-1,1]){loft(h,c.sk,[[-.026,.006,.011,0,0,.85],[0,.009,.017],[.022,.008,.018],[.03,.004,.01]],{seg:8,p:2,m:mt4(q*.0775,.077,.008,.1,q*.35,q*-.08)});}}h.kp=0;
 if(o.beard)loft(h,o.beard,[[-.046,.033*W,.028,-.05,0,.8],[-.026,.052*W,.053,-.038],[.004,.0665*W,.0775,-.0165],[.02,.0705,.0815,-.012],[.032,.0715,.07,.002]],{seg:16,p:2.2});
 if(o.beard&&!o.stub)h.box(o.beard,0,.052,-.0955,.056,.0125,.011,.45).box(o.beard,-.028,.038,-.0915,.011,.026,.011,.4,0,0,-.15).box(o.beard,.028,.038,-.0915,.011,.026,.011,.4,0,0,.15).box(o.beard,0,.013,-.0945,.05,.028,.014,.4,.12)}
/* туловище и таз */
function torOf(s,pz,cl,o={}){const w=o.w||0;loft(pz,o.pt||cl,[[-.135,.06,.06,.004,0,.75],[-.1,.14,.1,.004,0,.85],[-.05,.161,.116,.004],[.0,.156,.111,.002],[.03,.12,.09]],{seg:16,p:2.6});
 loft(s,cl,[[-.05,.13+w,.09+w,.002,0,.85],[-.02,.156+w,.111+w,.002],[.01,.161+w,.116+w,.002],[.05,.156+w,.111+w,.001,0,.88],[.08,.153+w,.11+w,0],[.16,.16+w*.7,.113+w*.7],[.25,.177+w*.5,.121,-.004],[.33,.184+w*.4,.119,-.004],[.385,.17,.1,0],[.425,.12,.08,.004],[.455,.076,.07,.008]],{seg:18,p:2.7});
 for(const q of[-1,1])loft(s,cl,[[-.085,.052,.058],[-.13,.05,.052],[-.03,.068,.071],[.03,.064,.069],[.058,.046,.051],[.072,.018,.02]],{seg:10,m:mt4(q*.183,.355,0,0,0,-q*.3)})}
function vestOf(s,A,B,ac,o={}){loft(s,A,[[.075,.112,.022,0,0,.85],[.09,.13,.029],[.2,.136,.031],[.3,.13,.03],[.36,.095,.024],[.372,.088,.016]],{seg:14,p:4,m:mt4(0,0,-.116,.03)});loft(s,A,[[.075,.112,.02,0,0,.85],[.09,.132,.027],[.3,.132,.027],[.365,.095,.022],[.378,.088,.014]],{seg:14,p:4,m:mt4(0,0,.112)});
 for(const q of[-1,1])s.box(B,q*.159,.155,0,.03,.13,.2,.25).box(A,q*.082,.402,0,.05,.028,.2,.3).box(B,q*.082,.385,-.098,.044,.07,.03,.25,-.35).box(B,q*.082,.39,.094,.044,.07,.028,.25,.35);for(const y of[.255,.285,.315])s.box(B,0,y,-.1475,.2,.011,.004,.2);
 for(const x of o.mg||[-.078,0,.078])s.box(B,x,.15,-.16,.068,.115,.038,.18).box('#1c1f22',x,.216,-.16,.05,.03,.022,.15).box(A,x,.19,-.168,.07,.034,.034,.2).box('#1b1a18',x,.174,-.187,.018,.01,.004);
 if(o.pack)loft(s,B,[[.09,.09,.03,0,0,.85],[.11,.105,.042],[.28,.108,.044],[.33,.07,.026]],{seg:12,p:3.6,m:mt4(0,0,.168)}),s.box(A,0,.17,.215,.13,.09,.03,.25);
 if(ac)s.box(ac,0,.332,-.143,.1,.026,.006,.15).box(ac,0,.31,.142,.15,.045,.006,.12)}
function radOf(s,q=1){s.box('#1b1a18',q*.142,.3,-.13,.042,.095,.034,.2,0,-.35*q).tube('#17191b',[q*.15,.34,-.125],[q*.165,.5,-.105],.0065,.004,5).box('#ffb060',q*.133,.335,-.149,.008,.008,.006)}
function beltOf(pz,c,b){loft(pz,c,[[-.05,.166,.122,.003],[-.044,.171,.126,.003],[-.014,.171,.126,.003],[-.008,.166,.122,.003]],{seg:16,p:2.7});pz.box(b,0,-.028,-.127,.044,.032,.01,.2)}
/* руки, ноги, обувь */
function limbsOf(g,c,o){const S=o.sl||c.cl,bare=o.bare;g.ua=[-1,1].map(q=>{const b=new Mb;loft(b,S,[[-.035,.05,.05],[0,.064,.064],[.08,.061,.061],[.15,.054,.055,0,0,.9],[.2,.054,.054],[.215,.052,.052,0,0,.9],[.27,.046,.046],[.295,.03,.03]],{seg:12,p:2});if(o.band&&(q<0||o.band2))loft(b,o.band,[[.07,.062,.062],[.074,.066,.066],[.115,.063,.063],[.119,.058,.058]],{seg:12,p:2});return b.geo()});
 g.fa=[-1,1].map(q=>{const b=new Mb,E=o.roll?.09:.2;if(o.roll){loft(b,S,[[-.03,.03,.03],[-.005,.048,.048],[.05,.053,.053],[.07,.056,.056],[.1,.056,.056,0,0,.85]],{seg:12,p:2});loft(b,c.sk,[[.08,.043,.044],[.13,.041,.042],[.2,.031,.034],[.262,.029,.031],[.285,.02,.02]],{seg:10,p:2})}else{loft(b,S,[[-.03,.03,.03],[-.005,.047,.047],[.05,.052,.052],[.11,.047,.047,0,0,.9],[.162,.043,.043],[.21,.038,.038],[.222,.042,.042],[.236,.041,.041,0,0,.8]],{seg:12,p:2});loft(b,o.cuff||c.gl,[[.22,.031,.031],[.24,.036,.036],[.256,.034,.034],[.267,.03,.03],[.285,.02,.02]],{seg:10,p:2})}
  if(o.elb)b.ball(o.elb,0,0,.022,.043);if(q<0&&o.wat){loft(b,o.wat,[[.236,.036,.036],[.24,.039,.039],[.252,.039,.039],[.256,.036,.036]],{seg:12,p:2});b.box(o.wat,0,.246,-.038,.034,.03,.012,.3).box('#0d0f10',0,.246,-.045,.024,.021,.002,.2)}if(o.free){loft(b,c.sk,[[.26,.018,.026],[.29,.019,.038],[.34,.017,.04],[.355,.014,.036]],{seg:8,p:2.6});for(let i=0;i<4;i++)b.box(c.sk,0,.378-Math.abs(i-1.4)*.004,-.03+i*.02,.016,.055,.0165,.35);b.box(c.s2,q*-.012,.325,-.045,.017,.05,.018,.35,.45)}return b.geo()});
 const h=new Mb;gripR(h,0,0,0,c.gl,c.g2);g.hr=h.geo();const l=new Mb;gripL(l,0,0,0,c.gl,c.g2);g.hl=l.geo();const k=o.lw||0;
 g.up=[-1,1].map(q=>{const u=new Mb;loft(u,c.pt,[[.045,.076,.088,0,0,.8],[0,.088+k,.099+k],[-.08,.089+k,.099+k],[-.16,.082+k,.091+k,-.002],[-.2,.08+k,.089+k,-.002,0,.92],[-.24,.076+k,.085+k,-.002],[-.32,.068+k,.076+k,-.003],[-.355,.068+k,.075+k,-.003,0,.86],[-.39,.063+k,.071+k,-.002],[-.44,.058,.064,.002]],{seg:14,p:2.2});if(o.carg)u.box(c.pt,q*(.093+k),-.19,.005,.026,.12,.1,.2).box(c.pt,q*(.099+k),-.14,.005,.024,.034,.106,.2);if(o.hol&&q>0){loft(u,o.hol,[[-.111,.09,.101,0],[-.108,.094,.105,0],[-.092,.094,.105,0],[-.089,.09,.101,0]],{seg:12,p:2.2});u.box('#1b1a18',.1,-.15,-.01,.032,.16,.08,.2).box('#22262a',.104,-.075,.012,.026,.07,.038,.25,.25)}return u.geo()});
 g.lo=[-1,1].map(q=>{const l=new Mb,f=o.fl;loft(l,c.pt,f?[[.03,.057,.063],[-.02,.062,.068,.002],[-.1,.063,.071,.008],[-.18,.062,.069,.008,0,.93],[-.26,.063,.071,.004],[-.32,.064,.076,.0,0,.88],[-.345,.062,.078,-.002],[-.352,.05,.06,0,0,.6]]:[[.03,.056,.062],[-.02,.061,.066,.002],[-.08,.061,.071,.012],[-.14,.06,.071,.014],[-.18,.057,.066,.01,0,.9],[-.22,.058,.063,.006],[-.255,.061,.064,.004],[-.28,.052,.056,.004,0,.75]],{seg:14,p:2.1});
  if(o.kn){loft(l,o.kn,[[-.075,.04,.012],[-.06,.05,.02],[0,.054,.026],[.045,.048,.02],[.058,.036,.01]],{seg:10,p:3,m:mt4(0,.012,-.058)});for(const y of[.03,-.045])loft(l,o.kn,[[y-.007,.061,.068,.003],[y-.004,.065,.072,.003],[y+.004,.065,.072,.003],[y+.007,.061,.068,.003]],{seg:12,p:2.2})}
  loft(l,c.b1,[[-.41,.045,.054,.002],[-.36,.044,.052,.004],[-.31,.049,.055,.004],[-.272,.054,.059,.004],[-.262,.05,.055,.004]],{seg:12,p:2.2});return l.geo()});
 g.ft=[-1,1].map(()=>{const l=new Mb,Y=.37;loft(l,c.b1,[[-.075,.036,.03,0],[-.05,.045,.043,.006],[.02,.047,.04,.006],[.08,.05,.031,-.004],[.13,.044,.024,-.01],[.158,.026,.015,-.014]],{seg:12,p:2.8,m:mt4(0,-.395+Y,0,-PI2)});l.box('#1b1a18',0,-.43+Y,-.035,.098,.02,.235,.3).box('#1b1a18',0,-.424+Y,.05,.094,.03,.06,.3);for(let i=3;i<4;i++)l.box(c.b2,0,-.295-i*.026+Y,-.052-(i>2?.012:0),.05,.006,.012,.3);return l.geo()})}
function partsLook(t){const c=LK3[t],g={},s=new Mb,pz=new Mb,h=new Mb,BK='#1b1a18';
 if(t===0){torOf(s,pz,c.cl,{pt:c.pt});vestOf(s,c.ve,c.v2,c.ac,{pack:1});radOf(s);beltOf(pz,c.ve,'#7f8685');pz.box(c.v2,-.16,-.045,-.02,.04,.085,.085,.2).box(c.v2,.1,-.045,.115,.1,.08,.04,.2);loft(s,'#20242b',[[.42,.088,.083,.005,0,.8],[.45,.082,.082,0],[.485,.066,.07,-.002]],{seg:12,p:2});
  headOf(h,c,{mask:2});loft(h,'#20242b',[[-.046,.034,.03,-.047],[-.024,.053,.056,-.036],[.006,.068,.083,-.014],[.04,.077,.095,-.005],[.07,.079,.099,-.002],[.077,.074,.092,-.001]],{seg:16,p:2.2});h.box('#20242b',0,.056,-.1,.024,.034,.022,.4,.25);
  // шлем с забралом
  loft(h,'#2d4768',[[.08,.1,.1,.03,0,.8],[.1,.103,.12,.012],[.13,.105,.125,.01],[.17,.098,.118,.01],[.205,.08,.097,.011],[.232,.05,.062,.013],[.246,.012,.015,.014]],{seg:18,p:2.2});h.box('#1f3048',0,.118,-.116,.16,.013,.026,.3,-.15);loft(h,'#15181c',[[-.024,.078,.018],[-.02,.086,.024],[.02,.086,.024],[.026,.076,.016]],{seg:14,p:3,m:mt4(0,.158,-.112,-.3)});loft(h,'#8fb4d8',[[-.014,.07,.012],[-.011,.074,.015],[.011,.074,.015],[.014,.068,.01]],{seg:14,p:3,m:mt4(0,.16,-.127,-.3)});loft(h,'#15181c',[[.138,.106,.126,.01],[.142,.109,.129,.01],[.162,.104,.124,.01],[.166,.1,.12,.01]],{seg:18,p:2.2});
  for(const q of[-1,1])h.cyl('#15181c',q*.099,.066,.01,.033,.035,.032,12,0,0,PI2).cyl(c.ac,q*.117,.066,.01,.02,.02,.006,10,0,0,PI2).tube(BK,[q*.088,.1,-.03],[q*.05,-.02,-.055],.0055,.0055,5);h.tube(BK,[-.1,.045,-.008],[-.062,.02,-.09],.0065,.005,5).box(BK,-.05,.02,-.1,.024,.014,.014,.3);limbsOf(g,c,{band:c.ac,band2:1,elb:c.v2,kn:c.v2,hol:c.ve,carg:1,wat:'#15181c'})}
 if(t===1){torOf(s,pz,c.cl,{pt:c.pt,w:.006});vestOf(s,c.ve,c.v2,0,{mg:[-.1,-.02,.06]});s.box('#762c20',.13,.16,-.155,.05,.07,.045,.3);radOf(s,-1);beltOf(pz,c.ve,'#c9a552');pz.box(c.v2,.16,-.05,.02,.045,.1,.1,.2).box(c.v2,-.08,-.045,.115,.12,.085,.045,.2);
  // капюшон за спиной и арафатка
  loft(s,c.cl,[[.375,.09,.035,0,0,.8],[.41,.115,.052],[.45,.105,.05],[.475,.08,.03]],{seg:12,p:2.4,m:mt4(0,0,.085)});loft(s,'#953a29',[[.405,.1,.092,-.012,0,.8],[.43,.108,.104,-.014],[.462,.094,.098,-.012],[.49,.07,.078,-.006,0,.8]],{seg:13,p:2});loft(s,'#762c20',[[-.13,.012,.008],[-.08,.05,.014],[0,.078,.016],[.04,.07,.012]],{seg:9,p:2,m:mt4(0,.4,-.125,-.18)});
  headOf(h,c,{mask:2,ang:-.2});loft(h,'#953a29',[[-.05,.045,.045,-.036],[-.026,.06,.064,-.03],[.006,.072,.088,-.014],[.04,.079,.0985,-.005],[.064,.081,.103,-.002],[.071,.076,.097,-.001]],{seg:16,p:2.2});h.box('#953a29',0,.056,-.104,.026,.036,.02,.4,.25).box('#762c20',0,.03,.1,.05,.035,.03,.4).box('#762c20',.02,-.01,.11,.03,.07,.012,.3,.2,0,.2);
  // кепка и наушники
  loft(h,'#24272b',[[.106,.083,.1,.005,0,.85],[.112,.086,.103,.005],[.14,.086,.103,.006],[.175,.076,.09,.008],[.2,.052,.062,.01],[.21,.012,.014,.01]],{seg:16,p:2.2});loft(h,'#24272b',[[0,.07,.055],[.005,.072,.058],[.01,.066,.052]],{seg:12,p:2.4,m:mt4(0,.112,-.118,.14)});h.box(c.ac,0,.145,-.1,.044,.03,.006,.2,-.22);{const P=[[-.099,.09],[-.098,.15],[-.074,.198],[-.03,.219],[.03,.219],[.074,.198],[.098,.15],[.099,.09]];for(let i=0;i<7;i++)h.tube(BK,[P[i][0],P[i][1],.005],[P[i+1][0],P[i+1][1],.005],.0085,.0085,6)}for(const q of[-1,1])h.cyl('#3d342c',q*.095,.075,.006,.034,.037,.034,12,0,0,PI2);limbsOf(g,c,{band:c.ac,band2:1,elb:c.v2,kn:c.v2,carg:1,wat:'#c9a552'})}
 if(t===2){torOf(s,pz,c.cl,{pt:c.pt,w:.01});loft(s,c.ve,[[-.03,.05,.012],[.0,.058,.016],[.2,.064,.018],[.36,.06,.016],[.4,.05,.014]],{seg:10,p:2.6,m:mt4(0,0,-.115,.02)});loft(s,c.ve,[[.41,.075,.074,-.004],[.45,.068,.07,-.004],[.485,.06,.064,-.002],[.49,.054,.058,0,0,.7]],{seg:12,p:2});
  for(const q of[-1,1]){s.box(c.v2,q*.066,.3,-.128,.034,.19,.018,.3,.05,q*.25,q*.12).box(c.cl,q*.068,.09,-.13,.03,.26,.016,.3,-.03,q*.2).box('#b8bcc0',q*.052,.11,-.139,.005,.28,.004,.2,-.02).box(c.v2,q*.112,.08,-.121,.07,.012,.012,.3,0,q*.2,q*.35).box(c.v2,q*.062,.445,-.03,.05,.05,.12,.35,0,0,q*.5)}s.box(c.v2,0,.462,.062,.13,.05,.03,.35,-.25);loft(s,c.v2,[[-.06,.168,.122,.002],[-.055,.174,.128,.002],[-.02,.174,.128,.002],[-.014,.168,.122,.002]],{seg:18,p:2.7});beltOf(pz,BK,'#c9a552');pz.box(BK,.175,-.03,.02,.035,.085,.05,.2);
  headOf(h,c,{mask:0,hair:1,beard:'#4a372b',stub:1,ang:-.2,w:1.06});loft(h,'#1b1d1f',[[.104,.081,.099,.004,0,.85],[.108,.086,.104,.004],[.135,.087,.105,.004],[.139,.083,.1,.005,0,.8],[.17,.078,.093,.008],[.2,.056,.068,.012],[.217,.014,.018,.014]],{seg:18,p:2.1});limbsOf(g,c,{fl:1,elb:0,cuff:c.sk,wat:'#c9a552'})}
 if(t===5){torOf(s,pz,c.cl,{pt:c.pt,w:.004});vestOf(s,c.ve,c.v2,0,{});radOf(s);s.tube('#b8bcc0',[-.142,.3,-.13],[-.142,.22,-.14],.013,.013,8).box(c.ac,.0,.335,-.144,.07,.022,.006,.15);beltOf(pz,c.ve,'#7f8685');pz.box(c.v2,-.165,-.045,.0,.045,.1,.09,.2);for(const q of[-1,1])loft(s,c.v2,[[-.05,.066,.072,0,0,.85],[-.045,.071,.077],[.03,.071,.077],[.062,.052,.058],[.074,.02,.022]],{seg:10,p:2.4,m:mt4(q*.187,.357,0,0,0,-q*.35)});loft(s,c.cl,[[.42,.082,.08,.0,0,.85],[.45,.074,.076,0],[.49,.06,.064,0]],{seg:12,p:2});
  headOf(h,c,{mask:2,bal:1});const M='#1a1716',R=[[-.048,.036,.032,-.046],[-.024,.054,.057,-.036],[.006,.068,.083,-.014],[.04,.076,.0945,-.005],[.07,.079,.0985,-.002],[.075,.079,.097,-.001]];loft(h,M,R,{seg:16,p:2.2});loft(h,M,[[.104,.079,.0965,.0],[.109,.0795,.098,.0],[.14,.079,.096,.004],[.178,.058,.069,.006],[.198,.022,.028,.008]],{seg:16,p:2.2});loft(h,M,[[.066,.08,.066,.034],[.09,.081,.068,.034],[.115,.08,.067,.034]],{seg:14,p:2.2});h.box(M,0,.055,-.099,.024,.034,.022,.4,.25);h.box(c.ac,0,.128,-.0985,.03,.018,.006,.2,-.1);limbsOf(g,c,{elb:c.v2,kn:c.v2,hol:c.ve,carg:1})}
 if(t===6){torOf(s,pz,c.cl,{pt:c.pt,w:.012});loft(s,c.ve,[[.12,.018,.01],[.2,.04,.016],[.3,.062,.019],[.38,.066,.018],[.41,.05,.014]],{seg:10,p:2.4,m:mt4(0,0,-.117,.04)});loft(s,c.ve,[[.42,.072,.072,-.002],[.45,.067,.07,-.004],[.475,.06,.065,-.003],[.478,.052,.056,0,0,.7]],{seg:12,p:2});loft(s,c.v2,[[.14,.006,.005],[.17,.022,.007],[.38,.013,.007],[.395,.018,.012],[.425,.016,.011]],{seg:8,p:2.8,m:mt4(0,0,-.138,.035)});
  for(const q of[-1,1])s.box(c.cl,q*.062,.3,-.134,.04,.22,.016,.3,.04,q*.2,q*.26).box(c.cl,q*.082,.385,-.115,.052,.028,.016,.3,-.2,q*.2,q*.5).box(c.cl,q*.056,.442,-.03,.04,.045,.13,.35,0,0,q*.45).box(c.ve,q*.034,.452,-.066,.035,.026,.012,.3,.3,q*.5,q*.5).box(c.pt,q*.115,.06,-.126,.075,.026,.01,.3,0,q*.2);s.box(c.cl,0,.455,.06,.12,.045,.03,.35,-.2).box(c.v2,-.108,.268,-.13,.045,.02,.008,.3,0,.25,.1);for(const y of[.1,.045])s.cyl('#d8a83a',.008,y,-.133,.008,.008,.006,10,PI2);
  loft(pz,c.cl,[[-.15,.18,.128,.006,0,.8],[-.146,.184,.133,.006],[-.06,.178,.13,.004],[.0,.172,.127,.002],[.02,.16,.115,.002]],{seg:18,p:2.7});
  headOf(h,c,{mask:0,hair:1,beard:'#77746f',ang:-.24,w:1.08,brow:'#6a6763'});loft(h,c.hr,[[.075,.0805,.05,.05,0,.85],[.1,.082,.068,.034],[.125,.081,.084,.016],[.15,.0805,.096,.006],[.18,.067,.082,.005],[.2,.042,.055,.008],[.208,.01,.014,.01]],{seg:18,p:2.2});
  // шрам и перчатки
  h.box('#7e4a3e',.047,.083,-.0815,.0035,.042,.004,.2,0,-.5,.15);limbsOf(g,c,{fl:1,cuff:c.ve,wat:'#d8a83a'})}
 if(t===4){torOf(s,pz,c.cl,{pt:c.pt,w:.002});loft(s,c.cl,[[.42,.076,.074,-.002],[.455,.071,.073,-.004],[.47,.06,.064,0,0,.8]],{seg:12,p:2});for(const q of[-1,1])s.box(c.ve,q*.036,.438,-.075,.048,.034,.014,.3,.35,q*.5,q*.45).box(c.ve,q*.085,.27,-.119,.07,.075,.008,.2,0,q*.12);loft(s,c.v2,[[.1,.006,.005],[.13,.025,.006],[.34,.014,.006],[.355,.019,.011],[.385,.016,.01]],{seg:8,p:2.8,m:mt4(.008,0,-.128,.03,0,.05)});for(let i=0;i<4;i++)s.box('#f1ece2',-.02,.06+i*.075,-.122,.008,.008,.004);beltOf(pz,'#3a2417','#c9a552');
  headOf(h,c,{mask:0,hair:1,ang:.22});loft(h,c.hr,[[.06,.079,.045,.053,0,.85],[.1,.082,.066,.036],[.13,.083,.088,.014],[.16,.081,.096,.004],[.188,.064,.08,.003],[.207,.03,.04,.006]],{seg:16,p:2.1});for(let i=0;i<9;i++)h.box(c.hr,-.056+i*.014,.158+hsh(i,1,2)*.012,-.084-hsh(i,2,2)*.008+Math.abs(i-4)*.004,.02,.032,.024,.4,.5,0,(hsh(i,3,1)-.5)*1.1);
  for(const q of[-1,1]){const n=10;for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU;h.tube('#17191b',[q*.031+Math.cos(a)*.019,.09+Math.sin(a)*.016,-.099],[q*.031+Math.cos(b)*.019,.09+Math.sin(b)*.016,-.099],.0065*.35,.0065*.35,4)}h.tube('#17191b',[q*.05,.093,-.098],[q*.08,.093,.0],.0022,.0022,4)}h.box('#17191b',0,.093,-.1,.024,.003,.003);limbsOf(g,c,{fl:1,roll:1,free:1})}
 g.torso=s.geo();g.pel=pz.geo();g.head=h.geo();return g}
/* заложник: сидит связанный или идёт рядом */
function hostAnim(m,e,free){m.arm.visible=m.hr.visible=m.hl.visible=false;const A=m.an,S=q=>v3(q*.185,.35,0);if(!free){m.hip.position.set(0,.565,0);m.hip.rotation.set(0,0,0);m.legs.forEach((l,i)=>{l.quaternion.setFromEuler(new THREE.Euler(1.5,(i?-1:1)*.14,0,'YXZ'));l.lo.rotation.set(-1.42,0,0);l.ft.quaternion.setFromEuler(new THREE.Euler(-.08,0,0))});m.torso.quaternion.setFromEuler(new THREE.Euler(-.1+Math.sin(T*1.4)*.015,0,0));m.head.quaternion.copy(qE(-.3+Math.sin(T*.6)*.08,Math.sin(T*.45)*.35,0));for(const i of[0,1])armTo(m,i,S(i?1:-1),v3((i?1:-1)*.035,-.02,.21),v3((i?1:-1)*1,-.2,.6));if(m.rp)m.rp.visible=true;return}
 if(m.rp)m.rp.visible=false;const w=Math.sin(TAU*A.ph)*A.k,b=.32+A.j*.35;for(const i of[0,1]){const q=i?1:-1,s=-q*w;armTo(m,i,S(q),v3(q*(.235-A.j*.03),-.12+A.j*.13+Math.abs(s)*.05,-.05-s*.2*b/.32-A.j*.1),v3(q*.35,-.5,1))}}
function rigHold(r,k){if(r.wk===k||r.an?.gd)return;r.wk=k;const q=gun(k);r.arm.remove(r.gun);r.gun=q;r.arm.add(q);for(const m of[r.mg2,r.mg3])if(m)m.parent.remove(m);r.mg2=r.mg3=null;if(q.mag){r.mg2=new THREE.Mesh(q.mag.geometry,MATP);r.hl.add(r.mg2);r.mg3=new THREE.Mesh(q.mag.geometry,MATP);r.add(r.mg3);r.mg2.visible=r.mg3.visible=false;r.mg2.userData.b=r.mg3.userData.b=1}}
function specNew(t=3){const r=fighterRig(t===3?'qr':'rifle',t),s=new THREE.Mesh(new THREE.CircleGeometry(.42,18),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.34,depthWrite:false}));s.rotation.x=-PI2;r.sh=s;r.rig=1;r.team=t;if(t===4){const b=new Mb;for(const y of[-.012,0,.012])b.tube('#c9b27a',[-.055,y,.0],[.055,y,.0],.03,.03,7);r.rp=new THREE.Mesh(texd(()=>b.geo())(),MATV);r.rp.position.set(0,.01,.19);r.torso.add(r.rp)}for(const m of[r.mg2,r.mg3])if(m)m.userData.b=1;return r}
function specAnim(m,e,dt){const v=m.v??={};Object.assign(v,e);v.m=null;v.vy=e.vy||0;v.gr=e.own?e.gr:Math.abs(v.vy)>1.4?0:1;if(e.dn)v.al=0;m.rT=e.rl?Math.min(1,(m.rT||0)+dt/(WP[e.w].rl||2)):0;v.rt=m.rT;v.stp=0;animSpec(m,v,dt);if(m.look===4)hostAnim(m,e,!!(G?.f&2));{const c=cam.position,d=Math.hypot(e.x-c.x,e.y-c.y,e.z-c.z)*cam.fov/70;rigLod(m,m.lod?d>10?1:0:d>11.5?1:0)}const s=Math.hypot(e.vx,e.vz);if(v.stp&&e.al&&!e.sl&&s>2.6&&Math.hypot(e.x-cam.position.x,e.z-cam.position.z)<20)SF.step([e.x,e.y,e.z],(s>4.6?.36:.2)*(e.cr?.3:1))}

/* Вид от первого лица: живые руки, магазин, затвор, помпа, нож, граната */
const FUA=.31,FFA=.3,FPG={};
const splitG=(g,f)=>{const o=[{p:[],n:[],c:[],t:[]},{p:[],n:[],c:[],t:[]}],U=g.attributes.mt.array,A=g.attributes,P=A.position.array,N=A.normal.array,C=A.color.array;for(let i=0;i<P.length;i+=9){const q=o[f((P[i]+P[i+3]+P[i+6])/3,(P[i+1]+P[i+4]+P[i+7])/3,(P[i+2]+P[i+5]+P[i+8])/3)?1:0];for(let k=i;k<i+9;k++){q.p.push(P[k]);q.n.push(N[k]);q.c.push(C[k])}for(let k=i/3;k<i/3+3;k++)q.t.push(U[k*3],U[k*3+1])}return o.map(q=>{const b=new Mb;Object.assign(b,q);return b.geo()})};
const GLA='#33372f',GLB='#1d201b',GLC='#4d5145';
const chain=(b,c,P,r0,r1)=>{for(let i=0;i<P.length-1;i++){const a=mix(r0,r1,i/(P.length-1)),q=mix(r0,r1,(i+1)/(P.length-1));b.tube(c,P[i],P[i+1],a,q,8);b.ball(c,...P[i+1],q*1.03)}b.ball(c,...P[0],r0*1.05)};
/* кисть вокруг рукоятки: s=1 правая, -1 левая; w,d полуширина и полуглубина; o запас сверху чужих пальцев */
function hGrip(s,w,d,o=0,trig=1,ys=[.021,.0,-.02]){const b=new Mb,W=[s*(w*.5+.012+o*.4),-.026,d+.064],X=x=>s*x;ys.concat(o||!trig?[.041]:[]).forEach((y,i)=>{const r=i===2?.0084:.0094;chain(b,GLA,[[X(w+.012+o),y+.002,d-.002],[X(w+.0125+o),y,-d+.006],[X(w-.004),y,-d-.0105-o],[X(-w+.001),y-.001,-d-.01-o],[X(-w-.0095-o),y-.002,-d+.013]],r,r*.86);b.box(GLB,X(w+.0215+o),y+.001,-.004,.005,.0125,.021,.3).box(GLC,X(w*.1),y,-d-.0195-o,.013,.0105,.005,.3)});
 if(!o&&trig)chain(b,GLA,[[X(w+.012),.042,d-.004],[X(w+.0115),.047,-d+.004],[X(w+.007),.046,-d-.022],[X(.0),.043,-d-.032]],.0094,.0078);
 limb(b,GLA,W,[X(w+.009+o),.009,d-.012],[[-.05,.018,.024],[.1,.02,.026],[.4,.0175,.034],[.75,.0155,.039],[1,.0135,.038],[1.12,.008,.03]],{seg:12,p:2.4});limb(b,GLB,W,[X(w+.009+o),.009,d-.012],[[-.16,.0245,.0285],[-.14,.027,.031],[.1,.027,.031],[.14,.0235,.028]],{seg:12,p:2.4});
 b.box(GLC,X(w+.0265+o),.011,d-.014,.006,.064,.014,.35);chain(b,GLA,[[X(w*.6+.004),.028,d+.016],[X(-w-.007),.04,d+.007],[X(-w-.0125-o),.042,-d+.008],[X(-w-.0115-o),.041,-d-.018]],.0122,.0085);return{g:b.geo(),w:W}}
/* левая кисть снизу под цевьём */
function hUnder(w){const b=new Mb,W=[-.026,-.044,.068];for(let i=0;i<4;i++){const z=-.037+i*.0205,r=i===3?.0085:.0095;chain(b,GLA,[[-.004,-.0155,z+.006],[w+.004,-.0125,z],[w+.0098,.009,z-.002],[w+.004,.03,z-.003]],r,r*.85);b.box(GLC,w+.0185,.006,z-.001,.005,.018,.012,.3)}limb(b,GLA,W,[-.004,-.017,-.028],[[-.05,.022,.019],[.12,.026,.02],[.4,.034,.0165],[.75,.037,.014],[1,.034,.0125],[1.1,.024,.008]],{seg:12,p:2.4});limb(b,GLB,W,[-.004,-.017,-.028],[[-.16,.0265,.025],[-.14,.029,.0275],[.08,.029,.0275],[.12,.0255,.024]],{seg:12,p:2.4});b.box(GLC,-.012,-.034,-.004,.05,.006,.03,.35,.25);chain(b,GLA,[[-.022,-.02,.03],[-w-.012,-.006,.008],[-w-.0118,.012,-.014],[-w-.0105,.025,-.034]],.0122,.0086);return{g:b.geo(),w:W}}
function fpArms(){if(FPG.a)return FPG.a;const cl_=camo(SPC,13),u=[-1,1].map(q=>{const b=new Mb;loft(b,cl_,[[-.04,.055,.055],[.1,.06,.06],[FUA,.052,.052],[FUA+.03,.03,.03]],{seg:14,p:2,sd:q*3});return b.geo()}),f=[-1,1].map(q=>{const b=new Mb;loft(b,cl_,[[-.03,.035,.035],[0,.052,.052],[.05,.055,.055],[.09,.05,.051,0,0,.9],[.12,.05,.05],[.16,.044,.045,0,0,.9],[.185,.044,.044],[.225,.038,.038,0,0,.92],[.243,.039,.039],[.262,.0405,.0405],[.27,.035,.035,0,0,.7]],{seg:16,p:2.1,sd:q*5});loft(b,GEAR2,[[.236,.0405,.0405],[.238,.0425,.0425],[.252,.0425,.0425],[.254,.0405,.0405]],{seg:16,p:2.1});b.ball(GEAR2,0,0,.026,.046);if(q<0){b.cyl(BLK,0,.205,-.047,.021,.023,.013,14,PI2).cyl('#0c1a16',0,.205,-.0542,.0175,.0175,.002,14,PI2).box('#8ff0c0',-.004,.2065,-.0555,.0035,.010,.0008,.1).box('#8ff0c0',.004,.2065,-.0555,.0035,.010,.0008,.1)}return b.geo()});return FPG.a={u,f}}
/* где держат: правая [центр рукоятки, наклон, w, d], левая [точка, w], магазин [точка, наклон, w, d] */
const HLD={rifle:{r:[[0,-.03,.05],-.32,.0145,.0215],l:[[0,.0275,-.185],.02],m:[[0,-.112,-.1],.27,.0125,.025],h:[-.0225,.068,.055]},smg:{r:[[0,-.035,.02],-.25,.0145,.021],l:[[0,.023,-.19],.0165],m:[[0,-.118,-.114],.06,.012,.017],h:[-.0225,.058,-.13]},shot:{r:[[0,-.02,.05],-.5,.0155,.024],l:[[0,.008,-.3],.0235]},snip:{r:[[0,-.045,.08],-.35,.0155,.024],l:[[0,.0,-.19],.022],m:[[0,-.052,-.06],0,.015,.044]},pist:{r:[[0,-.028,.014],-.2,.0135,.022],m:[[0,-.105,.03],-.2,.0145,.02]},knife:{r:[[0,-.0163,.0116],-.62,.0125,.016]}};HLD.qr=HLD.rifle;HLD.qp=HLD.pist;
const fpBuild=texd(()=>{const a=fpArms();VM={};piv.clear();const A=FPG.rig=[0,1].map(i=>[a.u,a.f].map(g=>{const m=new THREE.Mesh(g[i],MATP);m.frustumCulled=false;piv.add(m);return m}));for(const k in WP){const h=HLD[k],g=new THREE.Group(),w=gun(k);g.add(w);g.gun=w;g.visible=false;if(k==='knife')w.rotation.x=.95;piv.add(g);VM[k]=g;const mk=(o,p)=>{const m=new THREE.Mesh(o.g,MATP);m.w=v3(...o.w);m.frustumCulled=false;p.add(m);return m};
  g.R=mk(hGrip(1,h.r[2],h.r[3],0,k!=='knife',k==='knife'?[.021,0,-.021]:undefined),g);g.rp=v3(...h.r[0]);g.rq=qE(h.r[1]);g.L={};if(h.l)g.L.S=mk(hUnder(h.l[1]),g);else if(k!=='knife')g.L.S=mk(hGrip(-1,h.r[2]+.004,h.r[3]+.004,.012,0,[.019,-.001,-.021]),g);else g.L.S=mk(hGrip(-1,.007,.012,0,0),g);if(h.m)g.L.M=mk(hGrip(-1,h.m[2],h.m[3],0,0),g);g.L.F=mk(hGrip(-1,.009,.014,0,0),g);
  // подвижные части
  const m0=w.children[0];TYD=6;const mv=(f)=>{const[x,y]=splitG(m0.geometry,f);m0.geometry=x;const m=new THREE.Mesh(y,MATP);m.userData.b=1;w.add(m);return m};if(h===HLD.pist)w.sl=mv((x,y,z)=>y>.0412&&z>-.176);if(k==='shot'){w.pm=mv((x,y,z)=>z<-.215&&z>-.385&&y<.0525&&!(Math.abs(z+.263)<.006&&Math.abs(x)<.0145&&y>.018&&y<.046));const c=new Mb;c.cyl('#a83228',0,0,-.004,.0092,.0092,.05,12,PI2).cyl(BR,0,0,.024,.0097,.0097,.012,12,PI2);w.sh=mesh(c,MATP);g.add(w.sh)}if(k==='snip')w.bt=mv((x,y,z)=>x>.0235&&z>.045&&z<.095&&y>.02);
  if(h.h){const c=new Mb;c.box(K4,.0208,.057,k==='smg'?-.055:-.05,.0035,.014,.05,.2).box('#8b9298',.0215,.057,k==='smg'?-.055:-.05,.003,.004,.044,.2);const s=mesh(c,MATP);w.add(s);w.bc=s;const e=new Mb;e.box(K4,h.h[0]-.004,h.h[1],h.h[2],.02,.0105,.014,.3).ball(K3,h.h[0]-.013,h.h[1],h.h[2],.0055);w.ch=mesh(e,MATP);w.add(w.ch)}TYD=0}
 const n=nadeMesh();n.material=MATP;n.geometry.setAttribute('mt',new THREE.Float32BufferAttribute(new Array(n.geometry.attributes.position.count*3).fill(0).map((v,i)=>i%3?0:5),3));n.scale.setScalar(.6);FPG.n=n;piv.add(n);n.visible=false;skinsOn();setVm(me?.w||'pist')});
const HIPN={knife:[.16,-.15,-.36],pist:[.085,-.135,-.4],smg:[.115,-.165,-.31],shot:[.12,-.165,-.29],rifle:[.115,-.172,-.3],snip:[.125,-.185,-.29]};HIPN.qr=HIPN.rifle;HIPN.qp=HIPN.pist;
/* ключи оружия [t, x,y,z, наклон, поворот, крен] */
const GK={mag:[[0,0,0,0,0,0,0],[.11,-0.055,0.071,-0.020,.2,.22,-.36],[.17,-0.055,0.069,-0.020,.21,.22,-.38],[.2,-0.052,0.056,-0.020,.15,.24,-.36],[.26,-0.060,0.076,-0.015,.26,.24,-.46],[.5,-0.062,0.081,-0.015,.28,.22,-.5],[.57,-0.058,0.072,-0.020,.22,.2,-.42],[.605,-0.056,0.091,-0.020,.27,.2,-.42],[.66,-0.056,0.072,-0.020,.2,.18,-.36]],
 end:[[.8,-.01,.0,.01,.05,.05,-.1],[.9,.0,-.012,.0,-.035,0,.03],[1,0,0,0,0,0,0]],rack:[[.72,-.04,.045,-.07,.12,.0,-.4],[.77,-.04,.045,-.07,.12,.0,-.42],[.815,-.04,.043,-.05,.17,-.02,-.48],[.85,-.035,.043,-.085,.05,.0,-.34],[.93,0,-.012,0,-.035,0,.03],[1,0,0,0,0,0,0]],
 shell:[[0,0,0,0,0,0,0],[.1,-.04,.07,-.03,.3,.2,-.75],[.8,-.04,.07,-.03,.3,.2,-.75],[.88,-.01,.01,.02,.06,.03,.05],[1,0,0,0,0,0,0]],
 draw:[[0,.05,-.34,.06,-.95,.25,.5],[.45,.01,-.04,.0,.16,-.05,-.14],[.72,0,.006,0,.03,.01,.03],[1,0,0,0,0,0,0]],
 insp:[[0,0,0,0,0,0,0],[.13,-.05,.055,.02,.28,.5,.5],[.4,-.055,.06,.02,.3,.62,.62],[.55,-.045,.05,.05,.35,-.35,-.75],[.78,-.045,.052,.05,.36,-.42,-.85],[.92,0,-.01,0,-.03,0,.04],[1,0,0,0,0,0,0]],
 k1:[[0,0,0,0,0,0,0],[.2,.05,.08,.04,.3,-.5,-.6],[.42,-.17,.02,-.13,-.75,.6,.9],[.6,-.24,-.05,-.08,-.9,.8,1.15],[1,0,0,0,0,0,0]],k2:[[0,0,0,0,0,0,0],[.24,.01,-.0,.07,-.3,.1,.1],[.42,-.1,.055,-.2,-1.05,.12,.15],[.56,-.1,.05,-.19,-1.1,.12,.15],[1,0,0,0,0,0,0]]};
const Mx=(p,q)=>new THREE.Matrix4().compose(p,q,_x.set(1,1,1).clone()),dec=m=>{const p=v3(),q=new THREE.Quaternion(),s=v3();m.decompose(p,q,s);return{p,q}};
function fpArm(i,S,W,pole){const[u,f]=FPG.rig[i],D=W.clone().sub(S),L=Math.min(D.length(),FUA+FFA-.004),n=D.normalize(),a=(FUA*FUA-FFA*FFA+L*L)/(2*L),h=Math.sqrt(Math.max(0,FUA*FUA-a*a)),P=pole.clone().addScaledVector(n,-pole.dot(n)).normalize(),E=S.clone().addScaledVector(n,a).addScaledVector(P,h);/* кисть важнее плеча: если не хватает длины, плечо подтягивается */const over=W.distanceTo(S)-L;if(over>0){E.addScaledVector(n,over);S=S.clone().addScaledVector(n,over)}u.position.copy(S);boneQ(u,E.clone().sub(S),P);f.position.copy(E);boneQ(f,W.clone().sub(E),P)}
function fpView(dt,am,lx){const w=me.w,g=VM[w],G_=g.gun,d=G_.d,a=V.a,b=1-a*.85,h=HIPN[w],F=V.F??={t:{},w:'',dr:1,sh:9,ks:0,in:-1,nd:-1},ez=(n,v,k,z)=>spr(F.t,n,v,k,z,dt);E0.set(me.pit,me.yaw,0);Q0.setFromEuler(E0);piv.quaternion.copy(cam.quaternion).invert().multiply(Q0);
 const s1=ex(7,dt);V.lvx+=(lx-V.lvx)*s1;if(F.w!==w){F.w=w;F.dr=0;F.in=-1;F.sh=9}F.dr=Math.min(1,F.dr+dt/(w==='snip'||w==='shot'?.62:.52));F.sh+=dt;if(me.spk!==F.spk){if(F.spk!=null&&T-me.spk<.2){F.sh=0;F.in=-1;if(w==='knife')F.ks++}F.spk=me.spk}if(F.in>=0){F.in+=dt/2.7;if(F.in>1||me.rl||V.ads||V.run>.4)F.in=-1}if(F.nd>=0&&(F.nd+=dt/.95)>1)F.nd=-1;
 const rl=me.rl?cl(1-V.rlT/WP[w].rl):-1,amo=me.am[w],emp=rl>=0?(F.em??=amo&&amo[0]<=0?1:0):(F.em=null,0),mag=!!G_.mag;
 F.rn=(F.rn||0)+(Math.max(V.run,V.vt?.6:0)*(V.sl>0?0:1)-(F.rn||0))*ex(16,dt);const run=F.rn*(1-a),mo=mix(.55,1,V.mo)*run,ph=V.ph,sP=Math.sin(ph),cP=Math.cos(ph),s2=Math.sin(ph*2),wk=am*b*(1-run),slk=(V.slK||0)*(1-a),vk=V.vt?Math.sin(cl(V.vt.t)*Math.PI):0,ap=Math.sin(a*Math.PI);
 // дыхание, шаг восьмёркой, наклон в сторону хода
 const tn=ez('tn',V.turn,90,11),lv=ez('lv',V.lvx,70,9),fz=ez('fz',V.fw||0,60,9),ai=ez('ai',me.gr?0:cl(me.vy*.16,-1,1),90,10),br=Math.sin(T*1.55)*b,br2=Math.sin(T*.7+1);
 const x=[mix(h[0],0,a),mix(h[1],-d.sy,a),mix(h[2],ADZ[w],a),0,0,0],add=(q,k=1)=>{for(let i=0;i<6;i++)x[i]+=q[i]*k};
 add([br2*.0014,br*.0022,0,br*.0045,br2*.003,br2*.004],b);
 add([cP*.0135,-Math.abs(sP)*.0135+.005,s2*.004,s2*.012,cP*.016,cP*.03],wk);add([cP*.0022,-Math.abs(sP)*.0022,0,0,0,cP*.012],a*am);
 add([-lv*.0055,-Math.abs(lv)*.0012,fz*.0022,fz*-.004,lv*.004,-lv*.017],b);add([-tn*.006,0,0,0,-tn*.012,-tn*.02],b);add([0,-ai*.045,0,ai*.12,0,ai*.05],b);
 add([0,-ap*.016,ap*.03,ap*.05,ap*.05,-ap*.16]);
 // спринт: ствол поперёк груди, маятник от плеч
 {const pi=!mag&&w!=='shot'?0:w==='pist'||w==='qp'?1:0,K=w==='knife';if(K)add([cP*.03,-.02+s2*.02,sP*.07,-.2+sP*.3,.1,.1],run);else if(pi)add([-.03+cP*.02,-.035+s2*.012,.05+sP*.035,.45+sP*.12,.12,.1+cP*.1],run);else{add([-.05+cP*.026*mo,-.028-Math.abs(sP)*.03*mo,.055+s2*.008*mo,-.16+s2*.05*mo,.78+cP*.1*mo,.3+cP*.13*mo],run)}}
 add([.02,.02,.03,.12,.1,.5],slk);add([.06,-.05,.06,.35,-.1,-.5],vk);
 // отдача: назад, вверх, скрутка
 const rz=V.rZ.x,ru=V.rU.x;add([V.rR.x*.004,ru*.045*b+rz*.05,rz*mix(1.15,.8,a),ru*.55*b+rz*mix(.9,.12,a),V.rR.x*.02*b,V.rR.x*.1*(a>.5?.4:1)]);x[1]+=V.dp.x*-.05;x[3]+=V.dp.x*-.12*b;x[5]+=V.ln.x*.6;
 if(F.dr<1)add(kfr(F.dr,GK.draw));if(F.in>=0)add(kfr(F.in,GK.insp));if(rl>=0)add(kfr(rl,mag?[...GK.mag,...(emp?GK.rack:GK.end)]:GK.shell));
 const pt=w==='shot'?cl((F.sh-.13)/.5):1,bt=w==='snip'?cl((F.sh-.2)/.95):1;if(pt<1){const k=Math.sin(pt*Math.PI);add([0,k*.012,k*.012,k*.05,0,k*.1],b);x[2]+=Math.sin(pt*TAU)*.012}if(bt<1&&F.sh<2){const k=sst(bt*5)*sst((1-bt)*5);add([-.1,.0,-.07,.06,.26,.42],k*(1-a*.85))}
 if(w==='knife'){const t=F.sh/.5;if(t<1)add(kfr(t,F.ks%2?GK.k1:GK.k2))}
 if(F.nd>=0){const k=sst(F.nd/.2)*sst((1-F.nd)/.22);add([.05,-.1,.05,-.2,-.25,-.35],k)}
 g.position.set(x[0],x[1],x[2]);g.rotation.set(x[3],x[4],x[5]);g.updateMatrix();const gm=g.matrix,gi=gm.clone().invert();
 // подвижные части
 const cy=Math.max(0,1-F.sh/.075);if(G_.bc)G_.bc.position.z=(F.sh<.09?Math.sin(cl(F.sh/.09)*Math.PI)*.045:0);if(G_.sl){let s=F.sh<.1?Math.sin(cl(F.sh/.1)*Math.PI)*.038:0;if(amo&&amo[0]<=0&&rl<0&&F.sh>.05)s=.034;if(emp)s=rl<.815?.034:rl<.85?mix(.034,.0,(rl-.815)/.035):0;G_.sl.position.z=s}
 let pz=0;if(w==='shot'){pz=pt<1?Math.sin(sst(pt)*Math.PI)*.095:0;if(rl>.84)pz=Math.sin(sst((rl-.84)/.13)*Math.PI)*.095;G_.pm.position.z=pz}
 // правая рука
 let rp=g.rp.clone(),rq=g.rq.clone();if(bt<1&&F.sh<2&&w==='snip'){const u=sst(sst(cl((bt-.18)/.12))-sst(cl((bt-.76)/.1))),bk=sst(cl((bt-.32)/.16))-sst(cl((bt-.56)/.18)),k=sst(cl(bt/.17))-sst(cl((bt-.87)/.13));G_.bt.position.set(0,0,bk*.085);G_.bt.rotation.set(0,0,0);const c=Math.cos(u*.85),s=Math.sin(u*.85);G_.bt.rotation.z=u*.85;G_.bt.position.y=.064-(.064*c);G_.bt.position.x=.064*s;const kx=.077,ky=.04,X=kx*c-ky*s+G_.bt.position.x,Y=kx*s+ky*c+G_.bt.position.y;rp.lerp(v3(X-.012,Y-.034,.075+bk*.085+.022),k);rq.slerp(qE(-.9,.25,-.25),k)}else if(G_.bt){G_.bt.position.set(0,0,0);G_.bt.rotation.z=0}
 g.R.position.copy(rp);g.R.quaternion.copy(rq);
 // левая рука: точки в осях оружия или взгляда
 const H=HLD[w],vw=(p,r=[0,0,0])=>dec(gi.clone().multiply(Mx(v3(...p),qE(...r)))),S0=H.l?{p:v3(H.l[0][0],H.l[0][1],H.l[0][2]+pz),q:qE(.06,0,0)}:w==='knife'?vw([-.17+cP*.02*run,-.215+br*.003+sP*.03*run,-.33],[.5,-.35,.35]):{p:g.rp.clone().add(v3(0,-.004,.002)),q:qE(H.r[1])};
 let P=S0,md='S',mg=null,nv=0;const go=(Ks,t)=>{let i=0;while(i<Ks.length-2&&t>=Ks[i+1][0])i++;const A=Ks[i],B=Ks[i+1],q=sst((t-A[0])/(B[0]-A[0]));md=q<.5?A[2]:B[2];return{p:A[1].p.clone().lerp(B[1].p,q),q:A[1].q.clone().slerp(B[1].q,q)}};
 if(rl>=0&&mag){const mp=v3(...H.m[0]),mq=qE(H.m[1]),at=(y,z=0,r=0,X=0)=>{const o=v3(X,y,z).applyQuaternion(qE(H===HLD.pist?-.2:H.m[1]*.5));return{p:mp.clone().add(o),q:mq.clone().multiply(qE(r,0,0))}},po=vw([-.13,-.47,-.13],[-.5,.3,.2]),lo=H===HLD.pist?1.25:1;const Ks=[[0,S0,'S'],[.1,at(-.012,.004),'M'],[.155,at(0),'M'],[.205,at(-.075*lo,.004,.08),'M'],[.33,po,'M'],[.41,po,'M'],[.515,at(-.15,.03,.35,-.02),'M'],[.565,at(-.05*lo,.004,.06),'M'],[.6,at(0),'M'],[.645,at(0),'M']];
  if(emp){if(H.h){const q0=qE(.55,-.75,-.5),hh=z=>({p:v3(H.h[0]-.02,H.h[1]-.008,H.h[2]+.012+z),q:q0});Ks.push([.745,hh(0),'F'],[.775,hh(0),'F'],[.815,hh(.052),'F'],[.835,hh(.075),'F'],[1,S0,'S'])}else if(H===HLD.pist){const q0=qE(.5,-.8,-.55),hh=z=>({p:v3(-.026,.052,.016+z),q:q0});Ks.push([.745,hh(0),'F'],[.775,hh(0),'F'],[.815,hh(.03),'F'],[.835,hh(.055),'F'],[1,S0,'S'])}else Ks.push([.86,S0,'S'],[1,S0,'S'])}else Ks.push([.84,S0,'S'],[1,S0,'S']);P=go(Ks,rl);if(rl>.155&&rl<.6){const o=at(0);mg=Mx(P.p,P.q).multiply(Mx(o.p,o.q).invert())}if(G_.ch)G_.ch.position.z=emp&&rl>.775&&rl<.845?(rl<.815?sst((rl-.775)/.04)*.052:rl<.832?.052:mix(.052,0,(rl-.832)/.013)):0}
 if(G_.mag){G_.mag.matrixAutoUpdate=false;if(mg)G_.mag.matrix.copy(mg);else G_.mag.matrix.identity();G_.mag.matrixWorldNeedsUpdate=true}
 if(G_.sh)G_.sh.visible=false;if(rl>=0&&w==='shot'){const n=4,u=cl((rl-.08)/.7)*n,c=u%1,po=vw([-.12,-.44,-.16],[-.4,.3,.2]),l0={p:v3(-.004,-.035,-.03),q:qE(.25,.3,-.3)},l1={p:v3(-.002,-.022,-.03),q:qE(.1,.3,-.3)},l2={p:v3(-.002,-.018,-.075),q:qE(.1,.3,-.3)};if(rl<.08)P=go([[0,S0,'S'],[.08,po,'F']],rl);else if(rl<.78){P=go([[0,po,'F'],[.12,po,'F'],[.5,l0,'F'],[.6,l1,'F'],[.76,l2,'F'],[1,po,'F']],c);if(c>.1&&c<.76){G_.sh.visible=true;const q=Mx(P.p,P.q).multiply(Mx(v3(.004,.036,-.028),qE(-.1,-.3,.3)));const e=dec(q);G_.sh.position.copy(e.p);G_.sh.quaternion.copy(e.q)}}else P=go([[.78,po,'F'],[.875,{...S0},'S'],[1,S0,'S']],rl)}
 if(F.dr<1&&H.l){P=go([[0,vw([-.2,-.42,-.25],[.4,0,.3]),'S'],[.35,vw([-.14,-.33,-.33],[.4,0,.3]),'S'],[.75,S0,'S'],[1,S0,'S']],F.dr)}
 if(F.in>=0){const o=vw([-.16,-.33,-.3],[.4,0,.3]);P=go([[0,S0,'S'],[.44,S0,'S'],[.52,o,'S'],[.8,o,'S'],[.9,S0,'S'],[1,S0,'S']],F.in)}
 if(F.nd>=0){const n=F.nd,o=vw([-.16,-.45,-.2],[-.3,.2,.2]);P=go([[0,S0,'S'],[.17,o,'F'],[.32,vw([-.1,-.12,-.33],[.1,.2,.2]),'F'],[.4,vw([-.1,-.115,-.32],[.1,.25,.25]),'F'],[.52,vw([-.31,.0,-.3],[.7,.2,.45]),'F'],[.64,vw([-.1,.06,-.5],[-.7,.0,.1]),'F'],[.74,vw([-.03,-.13,-.52],[-1.3,-.1,0]),'F'],[.86,vw([-.12,-.4,-.3],[-.3,0,.2]),'F'],[1,S0,'S']],n);nv=n>.15&&n<.62}
 if(vk>.02&&F.nd<0&&rl<0){const t=cl(V.vt.t),o=vw([-.17,-.2-t*.16,-.4+t*.22],[-.5,.4,.9]);P={p:P.p.clone().lerp(o.p,sst(vk*1.6)),q:P.q.clone().slerp(o.q,sst(vk*1.6))};if(vk>.3)md='F'}
 let L;for(const k in g.L){const v=k===md;g.L[k].visible=v;if(v)L=g.L[k]}L.position.copy(P.p);L.quaternion.copy(P.q);
 if(FPG.n){FPG.n.visible=!!nv;if(nv){const m=dec(gm.clone().multiply(Mx(P.p,P.q)).multiply(Mx(v3(.006,.012,-.024),qE(.1,0,-.1))));FPG.n.position.copy(m.p);FPG.n.quaternion.copy(m.q)}}
 // плечи и локти
 const wR=g.R.w.clone().applyQuaternion(g.R.quaternion).add(g.R.position).applyMatrix4(gm),wL_=L.w.clone().applyQuaternion(L.quaternion).add(L.position).applyMatrix4(gm);fpArm(1,v3(.2,-.32,.13+run*.03),wR,v3(.75,-1,.1));fpArm(0,v3(-.2,-.34,.06),wL_,v3(-.8,-1,.05));
 V.fl=(V.fl||0)-dt;const f=V.fl>0;vmFl.visible=f;vmL.intensity=f?1.7:0;if(f){const s=(V.flz||1)*mix(.36,.2,a);vmFl.scale.set(s,s,1);vmFl.material.rotation+=1.3}const v=mix(62,WP[w].fov,a);if(Math.abs(VC.fov-v)>.02){VC.fov=v;VC.updateProjectionMatrix()}}

/* Скины оружия: рисунок считает видеокарта по форме оружия */
const SKN=[['Стандарт',['#2f3438']],
['Пустыня',['#b89d6c','#80683f','#d8c69b','#4a3b26']],
['Цифра',['#7f93a3','#3b4c5c','#d6dfe4','#17212b']],
['Карбон',['#3a4046','#07080a','#d11f2a']],
['Тигр',['#e0700f','#f6d9a4','#0d0806','#8f2c05']],
['Золото',['#b8730c','#3a1e02','#ffd98a']],
['Неон',['#0b0f18','#19dcff','#ff2790','#1c2740']],
['Закат',['#1b0f45','#e02a7a','#ff9a2e','#ffe27a','#0a0618']],
['Галактика',['#070a1e','#3a1f9c','#c42fa8','#1b8fd6']],
['Лава',['#1a1210','#ff4a0c','#ffc24a','#3a2a26']],
['Дракон',['#0a5236','#03170f','#d39a22','#0f8a52']],
['Лёд',['#2d8fd0','#c9f1ff','#0d3f7a','#7fd4f5']],
['Хамелеон',['#12151c','#30405a']]];
const SKW=['rifle','smg','shot','snip','pist','knife'],skB=k=>k==='qr'?'rifle':k==='qp'?'pist':k,skOf=k=>{const n=O.sk?.[skB(k)]|0;return SKN[n]?n:0},SMT={0:MATP};
const skMat=n=>SMT[n]??=mkMat(n),SKT={value:0},setSkin=(g,n)=>{g.traverse(o=>{if(o.userData.b)o.material=skMat(n)});g.skn=n};
function skinsOn(){for(const k in VM)setSkin(VM[k].gun,skOf(k))}
/* инвентарь */
const IV={tb:{},w:'rifle',a:.55,p:.12,v:0,g:{}};
function ivGun(){for(const k in IV.g)IV.g[k].visible=k===IV.w;let h=IV.g[IV.w];if(!h){h=IV.g[IV.w]=new THREE.Group();const g=gun(IV.w),b=new THREE.Box3().setFromObject(g),c=b.getCenter(new V3()),s=b.getSize(new V3());g.position.copy(c).negate();h.add(g);h.gn=g;h.scale.setScalar(1.8/Math.max(s.z,s.y*2.1));IV.rt.add(h)}setSkin(h.gn,skOf(IV.w))}
function ivInit(){const s=IV.s=new THREE.Scene();s.background=cvt(256,g=>{const q=g.createRadialGradient(140,120,10,140,120,190);q.addColorStop(0,'#46525a');q.addColorStop(1,'#12161a');g.fillStyle=q;g.fillRect(0,0,256,256)});s.add(new THREE.HemisphereLight(0xdfe8f2,0x4a4238,.5));for(const[c,i,x,y,z]of[[0xfff0da,.95,-2,3,3],[0x9fc4ff,.6,3,1,-2],[0xffffff,.28,1,-1,3]]){const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);s.add(l)}IV.rt=new THREE.Group();s.add(IV.rt);IV.c=new THREE.PerspectiveCamera(30,1,.1,20)}
function ivThumb(){const n=SKN.findIndex((q,i)=>!IV.tb[IV.w+i]);if(n<0)return;const h=IV.g[IV.w],c=IV.c,p=R3.getPixelRatio(),tw=112,th=56,q=document.createElement('canvas');q.width=tw*2;q.height=th*2;setSkin(h.gn,n);IV.rt.rotation.set(.1,PI2+.3,0);c.clearViewOffset();c.aspect=2;c.position.set(0,0,2.15);c.updateProjectionMatrix();R3.setViewport(0,0,tw,th);R3.setScissor(0,0,tw,th);R3.setScissorTest(true);R3.clear();R3.render(IV.s,c);R3.setScissorTest(false);R3.setViewport(0,0,W,H);q.getContext('2d').drawImage(cv,0,cv.height-th*p,tw*p,th*p,0,0,tw*2,th*2);IV.tb[IV.w+n]=q;setSkin(h.gn,skOf(IV.w));document.querySelectorAll('.ivs i')[n]?.replaceChildren(q)}
function ivDraw(dt){if(!IV.s)ivInit();if(!IV.g[IV.w]?.visible)ivGun();if(!IV.dr){IV.a+=(IV.v+.35)*dt;IV.v*=Math.exp(-3*dt);IV.p+=(.12-IV.p)*ex(1.5,dt)}IV.rt.rotation.set(IV.p,IV.a+PI2,0);const c=IV.c,e=R3.toneMappingExposure,m=MATP.color.clone();R3.toneMappingExposure=1.05;MATP.color.setScalar(1);if(IV.fr=(IV.fr|0)+1)ivThumb();IV.rt.rotation.set(IV.p,IV.a+PI2,0);c.aspect=W/H;c.position.set(0,0,3.05);c.setViewOffset(W,H,-W*.115,H*.06,W,H);R3.clear();R3.render(IV.s,c);R3.toneMappingExposure=e;MATP.color.copy(m)}
function inv(){const m=menu(0,'<div class="row"><h2>Инвентарь</h2><span id="ivn"></span></div><div class="ivw"></div><div class="ivt" aria-label="Поверните оружие пальцем"></div><div class="ivs"></div>');$('menu').classList.add('inv');const r=m.children[0],w=m.children[1],t=m.children[2],s=m.children[3];btn('На всё оружие',()=>{const n=skOf(IV.w);O.sk={};for(const k of SKW)O.sk[k]=n;saveO();skinsOn();f();set($('ivn'),'«'+SKN[n][0]+'» стоит на всём оружии')},'',r);btn('Готово',()=>show(V.ivB||'menu'),'hot',r);
 const f=()=>{ivInit.o||(IV.s||ivInit(),ivInit.o=1);ivGun();w.textContent=s.textContent='';for(const k of SKW){const b=btn('',()=>{IV.w=k;f()},k===IV.w?'on':'',w);b.innerHTML='<b></b><small></small>';b.children[0].textContent=WP[k].n;b.children[1].textContent=SKN[skOf(k)][0]}const c=skOf(IV.w);SKN.forEach((q,i)=>{const b=btn('',()=>{O.sk={...O.sk,[IV.w]:i};saveO();skinsOn();const x=s.scrollLeft;f();s.scrollLeft=x},i===c?'on':'',s);b.innerHTML='<i></i><span></span>';if(IV.tb[IV.w+i])b.children[0].append(IV.tb[IV.w+i]);b.children[1].textContent=q[0];b.setAttribute('aria-pressed',i===c)});const p=WP[IV.w];set($('ivn'),IV.w==='knife'?'':'Урон '+p.dmg+(p.pel?' × '+p.pel:'')+', магазин '+p.mag)};f();s.querySelector('.on')?.scrollIntoView({inline:'center',block:'nearest'});
 let d=null;t.onpointerdown=e=>{const[x,y]=ptr(e);d={x,y,t:now()};IV.dr=1;IV.v=0;t.setPointerCapture?.(e.pointerId)};t.onpointermove=e=>{if(!d)return;const[x,y]=ptr(e),q=now(),dx=(x-d.x)*.009;IV.a+=dx;IV.p=cl(IV.p+(y-d.y)*.006,-.9,.9);IV.v=mix(IV.v,dx/Math.max(.008,(q-d.t)/1000),.4);d={x,y,t:q}};t.onpointerup=t.onpointercancel=()=>{d=null;IV.dr=0}}
