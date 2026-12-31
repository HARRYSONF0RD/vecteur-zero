/* Arsenal : nouveaux chasseurs, armes, missiles, peintures, primes et planètes */
'use strict';
Object.assign(SHIP,{
/* Harpon : torpilleur asymétrique bâti autour d'un canon axial */
harpon(){const b=new Bld(),G=0x5d6f86,D=0x2a2f38,O=0xd8404a,W=0xcfd6dc;
 b.loft(G,[[-7.4,.4,.3,-.1,.5,.4],[-6,.95,.7,-.05,.5,.4],[-2,1.35,1.05,0,.5,.4],[2.4,1.5,1.15,0,.5,.4],[5,1.15,.85,0,.5,.5]]).loft(W,[[-6.6,.5,.14,.42,.5,.4],[-4.4,.9,.2,.82,.5,.4],[-3,.9,.18,1,.5,.4]],{n:12}).loft(D,[[.2,.8,.4,1.05,.5,.4],[3,.95,.5,1.2,.5,.4],[5,.5,.24,.9,.5,.4]]);b.can(1.02,-1.3,.72,.7,3,D);
 b.loft(D,[[-4,.7,.62,-.35,-2.7,.4],[-2,1.05,.95,-.35,-2.7,.4],[3.4,1.1,1,-.35,-2.7,.4],[4.6,.7,.6,-.35,-2.7,.5]]).gun(-2.7,-.35,-6.6,8.6,.33);for(let i=0;i<5;i++)b.add('t',i%2?O:W,[-2.7,-.35,-4.4-i*1.1],[.86-i*.05,.86-i*.05,1.6]);b.add('b',G,[-1.5,-.2,.6],[1.7,.7,4]).add('b',O,[-2.7,.62,.6],[.5,.08,3.4]);
 b.loft(G,[[1.7,1.9,.24,-.1,1,.5],[4.4,1.4,.17,-.35,2,.5],[7.4,.7,.08,-.7,3.4,.5]],{ax:'x'}).loft(O,[[2,.22,.2,-.1,-.7,.5],[7.2,.12,.09,-.68,2.8,.5]],{ax:'x',n:8}).loft(G,[[-6.4,.7,.08,-.8,3.2,.5],[-3.6,1.3,.2,-.45,1.8,.5]],{ax:'x'});
 for(let i=0;i<4;i++){const x=3+i*.95;b.add('c',W,[x,-.62-i*.08,.8+i*.4],[.24,3.2,.24],[1.571,0,0]).add('k',O,[x,-.62-i*.08,-1.05+i*.4],[.24,.55,.24],[-1.571,0,0])}
 b.loft(G,[[2.8,.1,.2,1.2,.5,.6],[4,.12,1.2,1.9,.5,.6],[5.4,.1,.9,2.6,.5,.6]],{n:10}).add('b',O,[.5,3.35,5.2],[.24,.24,.9]).eng(.5,.05,6.2,.92,G,2,0xff8a9a).eng(-2.7,-.35,5.7,.62,D,1.5,0xff8a9a).det(-.3,1.3,1.62,1,3,16,51).det(-3.4,-2,.66,-1,2.6,14,57).add('s',0xff4030,[-6.4,-.8,3.2],.11,0,1).add('s',0x40ff90,[7.4,-.7,3.4],.11,0,1);return b},
/* Mante : deux pinces avant armées */
mante(){const b=new Bld(),G=0x434a56,D=0x1f2329,O=0x9b5cff,W=0xb9c0c8;
 b.loft(G,[[-4.6,.3,.2,0,0,.6],[-3.4,.9,.55,.02,0,.55],[-.6,1.35,.8,.05,0,.5],[2.6,1.5,.85,.05,0,.5],[4.4,1.05,.6,.02,0,.5]]).can(.62,-1.4,.6,.68,3,D).loft(O,[[1,.3,.12,.9,0,.6],[3,.36,.16,.95,0,.6],[4.4,.2,.1,.75,0,.6]],{n:12});
 S3(b,s=>{const P=[[3.6,1.6,.5,s*1.9],[2.2,2.1,.52,s*3.2],[.2,1.5,.5,s*4.5],[-2.2,1.1,.42,s*5.1],[-4.6,.75,.32,s*4.7],[-6.8,.4,.2,s*3.7],[-8,.1,.08,s*2.8]];b.loft(G,P.map(([z,w,h,x])=>[z,w*.62,h,-.08,x,.5]));b.loft(W,P.slice(1,6).map(([z,w,h,x])=>[z,w*.3,h*.4,h*.7,x,.5]),{n:10});b.loft(O,[[-7.4,.1,.1,.1,s*3.1,.6],[-5.2,.16,.12,.22,s*4.2,.6],[-3,.14,.12,.32,s*4.85,.6]],{n:8});
  b.gun(s*3.7,-.42,-6.4,4,.12).gun(s*2.2,-.4,-2.6,4,.12).add('b',D,[s*2.2,-.3,-.6],[.5,.5,1.8]);b.loft(G,[[2.6,1.3,.14,.1,3.2,.5],[5.6,.8,.1,.9,4.6,.5],[7.2,.3,.05,1.5,5.8,.5]].map(q=>[q[0]*s,...q.slice(1)]),{ax:'x'});b.eng(s*2.6,0,4.8,.6,D,1.5,0xb48aff).add('s',s>0?0x40ff90:0xff4030,[s*7.2,1.5,5.8],.1,0,1).det(s*2.2,s*3.4,.42,.2,2.4,12,s+61)});b.eng(0,.05,5.2,.66,G,1.5,0xb48aff);return b},
/* Orage : aile volante lourde, haut de gamme */
orage(){const b=new Bld(),G=0x8893a0,D=0x22272e,O=0x2aa7ff,W=0xe8edf0;
 b.loft(G,[[0,5.4,1.05,0,-.4,.6],[2.4,4.4,.92,0,.5,.55],[5,3,.55,.02,1.7,.5],[8,1.8,.26,.14,3.3,.5],[10.6,.7,.08,.4,5,.5]],{ax:'x',sym:1});b.loft(W,[[-5.4,.3,.1,.32,0,.5],[-3,.9,.24,.8,0,.5],[2,1.1,.26,1.02,0,.5],[4,.7,.16,.74,0,.5]],{n:14}).can(.86,-2.2,.66,.74,3.4,D);
 b.loft(O,[[1.4,.2,.12,.6,-3,.5],[5,.18,.14,.3,-.9,.5],[10,.1,.07,.42,4.4,.5]],{ax:'x',sym:1,n:8});b.loft(W,[[3,.5,.1,.62,2.6,.5],[7,.3,.08,.3,3.8,.5]],{ax:'x',sym:1,n:8});
 S3(b,s=>{b.loft(G,[[4,.1,.3,.6,s*10.4,.6],[5.2,.12,1.5,1.3,s*10.7,.6],[6.6,.08,1.1,2,s*10.9,.6]],{n:10}).add('b',O,[s*10.85,2.7,5.9],[.24,.3,1.1]);b.gun(s*3.1,-.55,-3.6,5,.17).gun(s*5,-.35,-1.6,4.4,.14).add('b',D,[s*3.1,-.5,-1.2],[.62,.5,2.4]);b.air(s*1.9,.55,-2.6,1.1,.42,-.2).eng(s*2,.05,5.2,.86,D,2,0x7ad0ff).eng(s*4.2,.02,5,.56,G,1.6,0x7ad0ff);b.tube(0x59626a,[[s*1.4,1,3.4],[s*1.6,1.05,1.4],[s*1.4,1,.2]],.06).det(s*2.4,s*4,.66,1.4,3.4,20,s+91).add('s',s>0?0x40ff90:0xff4030,[s*10.9,.4,5],.12,0,1)});
 b.add('b',0xbfe6ff,[0,-.1,-5.7],[.7,.08,.1],0,1).det(-1,1,1.1,2,3.6,16,97);return b},
caisse(){const b=new Bld();b.add('b',0x59626a,[0,0,0],[3.4,3.4,3.4]);for(const y of[-1,1])b.add('b',0xff6b1a,[0,y*1.1,0],[3.6,.4,3.6]);for(const s of[1,-1])b.add('b',0x8ff0c0,[0,0,s*1.75],[1.8,.8,.1],0,1).add('b',0x8ff0c0,[s*1.75,0,0],[.1,.8,1.8],0,1);return b}});
function S3(b,f){f(1);f(-1);return b}

const ARS={
 /* p prix ; d dégâts, c cadence, v vitesse, n projectiles, e écart, t durée, s taille, k couleur */
 can:{std:{n:'Laser',x:'Polyvalent et précis.',p:0,d:1,c:1,v:520,t:1.5,k:[.35,1,.75]},raf:{n:'Rafale',x:'Cadence énorme, un peu dispersée.',p:350,d:.66,c:.52,v:560,t:1.3,e:.012,s:[.8,.8,.8],k:[1,.85,.3]},lou:{n:'Obusier',x:'Lent, mais chaque coup fait mal.',p:550,d:2.9,c:2.1,v:600,t:1.6,s:[2,2,1.3],k:[1,.55,.25]},dis:{n:'Dispersion',x:'Gerbe de 6 tirs, terrible de près.',p:700,d:.5,c:2,v:460,t:.85,nb:6,e:.045,s:[.9,.9,.6],k:[1,.7,.45]},pla:{n:'Plasma',x:'Explose et touche tout autour.',p:1100,d:2.1,c:1.9,v:380,t:2.1,s:[3.2,3.2,.7],r:30,k:[.55,1,.35]},per:{n:'Perforant',x:'Très rapide, traverse les ennemis.',p:1500,d:4.6,c:3.4,v:1300,t:.8,s:[1.1,1.1,4.5],pi:1,k:[.55,.8,1]},fou:{n:'Foudre',x:'L\'arc saute sur deux ennemis proches.',p:2000,d:1.15,c:1,v:640,t:1.3,s:[1.2,1.2,1],ch:2,k:[.75,.55,1]}},
 /* q part de la soute */
 mis:{std:{n:'Guidé',x:'Un missile rapide, 95 de dégâts.',p:0,d:95,v:270,q:1},ess:{n:'Essaim',x:'4 petits missiles sur 4 cibles.',p:700,d:42,v:300,q:.8,nb:4},iem:{n:'IEM',x:'Coupe tout pendant 5 s à 160 m.',p:1000,d:30,v:280,q:.6,em:5,r:160},tor:{n:'Torpille',x:'330 de dégâts et grosse explosion, lente.',p:1300,d:330,v:190,q:.5,r:50}},
 /* couleurs [coque, clair, accent, sombre], motif t, second ton m, reflet r, flamme f */
 pei:{usi:{n:'D\'usine',p:0},dun:{n:'Dunes',p:250,c:[0xb08a5c,0xd9bc8c,0x5a4630,0x3a3128],t:1,m:0x7a5a38},nui:{n:'Nuit polaire',p:300,c:[0x1c222b,0x39434f,0x9fe8ff,0x101318],f:0x7ae0ff},jun:{n:'Pixel',p:400,c:[0x55663f,0x7c8a5a,0xc9d05a,0x272d20],t:3,m:0x2c3826},tig:{n:'Tigre',p:500,c:[0xe8791e,0xf4a04a,0xffffff,0x1a1714],t:2,m:0x17130f},cor:{n:'Aurore',p:650,c:[0xff5f7e,0xff9a8a,0xfff0d0,0x2c2440],t:4,m:0x4a3fb0,f:0xff7ab0},ban:{n:'Banquise',p:700,c:[0xeaf3f6,0xffffff,0x1d7fd0,0x2a3a48],t:1,m:0x9fc4d8},chr:{n:'Chrome',p:1000,c:[0xb8c0c8,0xdfe6ea,0x4a525a,0x2a2e33],r:.72},neo:{n:'Néon',p:1400,c:[0x14141c,0x22222e,0xff2fa8,0x0c0c12],t:5,m:0x20f0ff,f:0xff4fc0},or_:{n:'Or massif',p:1800,c:[0xd9a028,0xffd873,0xfff4c8,0x5a3f10],r:.5},lib:{n:'Libérateur',p:-1,x:'Libère les 5 planètes pour l\'obtenir.',c:[0x0f6b52,0xeafff4,0x8ff0c0,0x10231d],t:5,m:0x8ff0c0,r:.3,f:0x8ff0c0}},
 pal:{javelot:[0x747e86,0xe4e7e1,0xff6b1a,0x33393e],rempart:[0x8a886c,0xc9c5ab,0xffc21a,0x36362f],velite:[0xe9ecea,0xe9ecea,0x18b08a,0x2a3034],harpon:[0x5d6f86,0xcfd6dc,0xd8404a,0x2a2f38],mante:[0x434a56,0xb9c0c8,0x9b5cff,0x1f2329],orage:[0x8893a0,0xe8edf0,0x2aa7ff,0x22272e]},
 /* ce que donne chaque lieu une fois libéré, tant qu'il reste à nous */
 eff:{canon:['Canon','Il tire sur les gros vaisseaux ennemis au-dessus.'],raff:['Carburant','Ton turbo se recharge deux fois plus vite.'],ville:['Impôts','+40 crédits à chaque mission réussie, partout.'],radar:['Guidage','Tes missiles verrouillent deux fois plus vite.'],convoi:['Munitions','Un missile rechargé toutes les 20 secondes.'],chantier:['Renfort','Un ailier de plus à chaque mission.'],base:['Bouclier','Ton bouclier se recharge deux fois plus vite.']},
 pla:[[3,0,0],[21,2,0],[33,3,1],[47,4,2],[58,5,3]],
 /* temps à battre par mission, en secondes */
 par:[130,95,170,130,190,130,150,160,110,120,200,230,240,260]};

/* peinture du joueur : couleurs recalculées dans le modèle, motifs dessinés par la carte graphique */
{const U={skT:{value:0},skM:{value:new THREE.Color()}};
hullM.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='attribute float sk;varying float vSk;varying vec3 vOp;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSk=sk;vOp=position;');
 s.fragmentShader='uniform float skT;uniform vec3 skM;varying float vSk;varying vec3 vOp;\nfloat kh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float kn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(kh(i),kh(i+vec3(1,0,0)),f.x),mix(kh(i+vec3(0,1,0)),kh(i+vec3(1,1,0)),f.x),f.y),mix(mix(kh(i+vec3(0,0,1)),kh(i+vec3(1,0,1)),f.x),mix(kh(i+vec3(0,1,1)),kh(i+vec3(1,1,1)),f.x),f.y),f.z);}\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 if(vSk>.5&&skT>.5){vec3 q=vOp+40.;q.x=abs(vOp.x)+40.;float m=0.;
  if(skT<1.5)m=smoothstep(.5,.54,kn(q*.62)*.65+kn(q*1.5+7.)*.35);
  else if(skT<2.5)m=smoothstep(.1,.3,sin(vOp.z*2.1+abs(vOp.x)*1.1+kn(q*1.2)*3.4)-.25);
  else if(skT<3.5){vec3 c=floor(q*2.4)/2.4;m=step(.5,kn(c*.8)*.6+kn(c*2.1)*.4);}
  else if(skT<4.5)m=smoothstep(-5.,5.5,vOp.z);
  else m=smoothstep(.07,.03,abs(fract(vOp.z*.34+abs(vOp.x)*.3)-.5));
  vec3 g=diffuseColor.rgb/max(vColor,vec3(.02));diffuseColor.rgb=mix(diffuseColor.rgb,skM*g,m);if(skT>4.5)totalEmissiveRadiance+=skM*m*.75;}`)};
const near=(a,i,c)=>Math.abs(a[i]-c.r)+Math.abs(a[i+1]-c.g)+Math.abs(a[i+2]-c.b)<.012;let old=null;
/* renvoie la géométrie repeinte pour un vaisseau et une peinture */
window.peindre=(k,id)=>{const S=ARS.pei[id]||ARS.pei.usi,P=ARS.pal[k].map(c=>new THREE.Color(c)),C=(S.c||ARS.pal[k]).map(c=>new THREE.Color(c)),g=geos(k,0)[0].clone(),a=g.attributes.color.array,n=a.length/3,m=new Float32Array(n);
 for(let i=0;i<n;i++)for(let j=0;j<4;j++)if(near(a,i*3,P[j])){a[i*3]=C[j].r;a[i*3+1]=C[j].g;a[i*3+2]=C[j].b;m[i]=j<2?1:0;break}g.setAttribute('sk',new THREE.BufferAttribute(m,1));U.skT.value=S.t||0;U.skM.value.set(S.m||0);hullM.reflectivity=S.r||.2;old?.dispose();return old=g};
const TIP={};window.bouts=k=>{if(TIP[k])return TIP[k];const p=geos(k,0)[0].attributes.position,r=[null,null];for(let i=0;i<p.count;i++)for(let s=0;s<2;s++){const X=p.getX(i)*(s?1:-1);if(!r[s]||X>r[s][3]+.01||X>r[s][3]-.05&&p.getZ(i)>r[s][2])r[s]=[p.getX(i),p.getY(i),p.getZ(i),X]}return TIP[k]=r.map(q=>V(q[0],q[1],q[2]))}}
