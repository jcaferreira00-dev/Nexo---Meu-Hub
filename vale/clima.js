/* Vale de Nim: a hora do dia pinta tudo */
import * as T from './three.module.min.js';
import {v3,lim,mix,ss} from './escultor.js?v=1';
import {U} from './render.js?v=1';
const K=[/* altura do sol, horizonte, lado do sol, luz, força, céu ambiente, chão ambiente, força amb, exposição, névoa, noite */
[-.30,[.030,.055,.125],[.040,.065,.14],[.42,.58,1],.85,[.15,.24,.50],[.05,.07,.12],1.25,1.30,.0046,1],
[-.10,[.16,.13,.24],[.62,.24,.20],[.50,.50,.90],.45,[.28,.27,.50],[.12,.10,.14],1.25,1.22,.0038,.72],
[.02,[.52,.36,.44],[1.10,.50,.28],[1,.46,.22],1.3,[.55,.46,.62],[.30,.22,.20],1.35,1.08,.0040,.12],
[.18,[.86,.72,.60],[1.25,.86,.48],[1,.72,.42],2.9,[.66,.68,.84],[.42,.36,.24],1.35,.98,.0046,0],
[.50,[.60,.80,.96],[1.02,.96,.80],[1,.92,.76],3.5,[.60,.76,1],[.44,.46,.27],1.45,.92,.0040,0],
[1.0,[.52,.77,.98],[.95,.96,.90],[1,.96,.86],3.7,[.60,.78,1],[.46,.48,.28],1.45,.90,.0038,0]];
const mx=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>mix(v,b[i],k)):mix(a,b,k);
export function criaClima(cena,Q){const sol=new T.DirectionalLight('#fff',3);sol.castShadow=true;sol.shadow.mapSize.set(Q.som,Q.som);const w=Q.somA,c=sol.shadow.camera;c.left=c.bottom=-w;c.right=c.top=w;c.near=1;c.far=170;sol.shadow.bias=-.0006;sol.shadow.normalBias=.05;sol.shadow.radius=2.2;const amb=new T.HemisphereLight('#fff','#888',1.4);cena.add(sol,sol.target,amb);
const est={sol,amb,ex:1,dir:v3(0,1,0),nub:0,dentro:0,torto:0,passo(h,f,p){const a=(h-6)/12*Math.PI,el=Math.sin(a),d=est.dir.set(.42*Math.sin(a)+.10+est.torto*Math.cos(a)*.5,el,-Math.cos(a)*.95).normalize();let i=0;while(i<K.length-2&&el>K[i+1][0])i++;const k=lim((el-K[i][0])/(K[i+1][0]-K[i][0]),0,1),V=K[i].map((v,n)=>mx(v,K[i+1][n],k));const nb=est.nub;const cin=(c,q)=>{const m=(c[0]+c[1]+c[2])/3;return c.map(v=>mix(v,m*.62,nb*q))};U.uNe0.value.setRGB(...cin(V[1],.85));U.uNe1.value.setRGB(...cin(V[2],.95));U.uNoite.value=V[10];U.uNev.value=V[9]*(1+nb*1.3)*(est.nev||1);
const lua=el<-.06,L=lua?v3(-.35,.8,.30).normalize():v3(d.x,Math.max(d.y,.10),d.z).normalize();U.uSol.value.copy(d);const br=ss(-.12,.06,el);U.uSolC.value.setRGB(V[3][0]*mix(.12,1,br),V[3][1]*mix(.14,1,br),V[3][2]*mix(.22,1,br)).multiplyScalar(1-nb*.6);
let int=V[4]*(1-nb*.75);if(!lua)int*=ss(-.06,.05,el);else int*=ss(-.06,-.16,el);let ai=V[7]*(1+nb*.1);est.ex=V[8];if(est.dentro){int=est.dentro.s||0;L.set(.75,.62,.12).normalize();U.uSol.value.copy(L);ai=est.dentro.f;amb.color.setRGB(...est.dentro.c);amb.groundColor.setRGB(...est.dentro.b);U.uNe0.value.setRGB(...est.dentro.n);U.uNe1.value.copy(U.uNe0.value);U.uNev.value=.012;U.uSolC.value.setRGB(...(est.dentro.k||[0,0,0])).multiplyScalar(.5);est.ex=est.dentro.ex||1.05}else{amb.color.setRGB(...cin(V[5],.5));amb.groundColor.setRGB(...cin(V[6],.4))}sol.color.setRGB(...(est.dentro&&est.dentro.k||V[3]));sol.intensity=int;amb.intensity=ai;sol.castShadow=int>.02||!!window.__semTroca;const g=w*2/Q.som*2,q=v3(Math.round(f.x/g)*g,Math.round(f.y/g)*g,Math.round(f.z/g)*g);sol.target.position.copy(q);sol.position.copy(q).addScaledVector(L,80);return V}};return est}
