/* Nim: Lado de Fora. A história inteira. (João: pare aqui e vá jogar.) */
import * as T from '../fora/three.module.min.js';
import {maquinas} from './maquinas.js?v=4';
import {casinhos} from './casinhos.js?v=4';
import {casos} from './casos.js?v=4';
import {Z0} from './lugares.js?v=4';
import {Zs} from './cidade.js?v=4';
import {PES,PADR,PISTA,CAPS} from './textos.js?v=4';
export {PES};
const S_=Math.sin,C_=Math.cos,R=Math.random,PI=Math.PI;
export function roteiro(A){const{J,P,G,V,W,Z,H,OE,N,Cm,INT,FALA,ALV,LUG,giro,som,Mg,U,cena,toque,diz,esco,conversa,nota,conhece,obj,cartao,capa,bark,salva,poe,tiraG,vai,plano,camLivre,fade,espera,nimVai,leva,cron,empurra,v3,lim,mix,ss,poeira,hal}=A,S=()=>A.S(),$=A.sel;
const MQ=maquinas(A);J.MQ=MQ;const CI=V.cid,SL=V.salas,zC=Z0.casa;
const K={n:'nim',q:'quirino',c:'cisco',v:'vasco',a:'alba',t:'teo',l:'lia',r:'ramiro',m:'marta',i:'nair',z:'zeca',b:'isabel',O:'oto',o:null,g:'galo',A:'aureo',J:'jurema',P:'prazo',B:'bento',S:'sol',V:'vivi',T:'tito',L:'lurdes',N:'nonato',G:'gil',R:'rosana',U:'rumo',H:'tonho',M:'mi',W:'x1',X:'x2',Y:'x3'};
/* "n texto" fala do Nim; "o texto" narra; "…" é silêncio; "x" é quem passa */
const f=async(t,fim)=>{const ls=t.trim().split('\n').map(l=>l.trim()).filter(l=>l);for(let li=0;li<ls.length;li++){const l=ls[li];if(l==='…'){await espera(1.1);continue}const k=l[0],x=l.slice(2);if(G[K[k]]&&PES[K[k]]&&(S().pes[K[k]]||0)<2)conhece(K[k],2);await diz(k==='x'?J.quemX||'x0':k==='o'?null:K[k],x,{fim:li===ls.length-1&&(fim||ls.length===1)})}};
const setT=(t,fn)=>{const k=J.tok;espera(t).then(()=>k===J.tok&&fn())};
const X_=[...Array(10)].map((_,i)=>'x'+i),casa=n=>V.casas[n],porta=(id,n,h='normal',dx=0)=>{const c=casa(n);return poe(id,c.px+S_(c.g)*dx,c.pz+C_(c.g)*dx,c.g,h)},at=(a,b)=>V.noForn(a,b),gF=()=>V.forn.g,LR=V.lars,qt=(a,b,y=0)=>{const[x,z]=LR.f(a,b);return[x,LR.y+y,z]};
const LUZ={casa:{f:1.75,c:[1,.92,.78],b:[.62,.48,.34],n:[.55,.42,.28]},noite:{f:1.25,c:[.52,.62,.95],b:[.30,.28,.38],n:[.10,.12,.22]},templo:{f:1.75,c:[1,.90,.66],b:[.66,.50,.30],n:[.55,.42,.22]},setor:{f:1.8,c:[.86,.96,.98],b:[.46,.50,.50],n:[.40,.46,.48]},stand:{f:1.9,c:[1,.95,.82],b:[.70,.58,.42],n:[.55,.60,.55]},lia:{f:1.8,c:[1,.90,.90],b:[.66,.48,.50],n:[.60,.42,.46]},cofre:{f:1.3,c:[.80,.86,.92],b:[.36,.34,.34],n:[.14,.16,.20]}};
const sala=(n,luz=n)=>{J.dentro=true;J.sala=n;J.luzD=LUZ[luz]},fora=()=>{J.dentro=false;J.sala=null;J.lamF=null};
/* ---------- bilhete em papel ---------- */
const nE=$('#nota'),nP=nE.querySelector('.pa'),[nT,nD,nR]=nP.children,nB=nE.querySelector('.tr');
const toca1=()=>new Promise(r=>{const t0=J.t,k=()=>{if(J.t-t0<.35)return;J.cup=null;nE.onclick=null;r()};J.cup=k;nE.onclick=k});
async function bilhete(l,ops){let r=0;for(let i=0;i<l.length;i++){const b=l[i];som.ruido(2600,.16,.10,'bandpass',900);nP.style.cssText=`--p:${b.papel||'#f7ecd6'};--g:${b.giro||-.02}rad;--i:${b.ima||'#e8694f'};--c:${b.cor||'#3a2c2a'}`;nP.className='pa'+(b.flor?' flo':'')+(b.imp?' imp':'');nT.textContent='';if(b.treme)for(const[wi,w]of b.txt.split(' ').entries()){const q=document.createElement('span');q.style.cssText='display:inline-block;white-space:nowrap';[...w].forEach((ch,k)=>{const s=document.createElement('span');s.textContent=ch;s.style.cssText=`display:inline-block;transform:translateY(${(S_(wi*5+k*2.3)*.055).toFixed(3)}em) rotate(${(S_(wi*3+k*1.7)*5).toFixed(1)}deg)`;q.appendChild(s)});nT.append(q,' ')}else nT.textContent=b.txt;nD.textContent=b.de||'';nR.textContent=b.resp||'';nB.innerHTML='';nE.classList.remove('off');nP.animate&&nP.animate([{transform:'translateY(40px) rotate(6deg)',opacity:0},{transform:'rotate(var(--g))',opacity:1}],{duration:240,easing:'ease-out'});if(ops&&i===l.length-1){await espera(.5);r=await esco(ops)}else await toca1()}nE.classList.add('off');return r}
const OP=(t,o={})=>({txt:t,de:'Oto',...o});
/* ---------- coisas na mão ---------- */
const cxM=new T.Mesh(W.K_.caixaGeo,W.M.arq);cxM.scale.setScalar(.55);cxM.visible=false;cxM.castShadow=true;cena.add(cxM);
/* Espelhinhos: uma luzinha na cara de cada um */
const eG=new T.BoxGeometry(.035,.26,.15),eM=new T.MeshBasicMaterial({color:new T.Color(.75,1.35,1.6)}),eC=new T.MeshLambertMaterial({color:'#1c1c24'}),ESP=[...Array(16)].map(()=>{const g=new T.Group(),a=new T.Mesh(eG,eC),b=new T.Mesh(new T.PlaneGeometry(.125,.225),eM);b.rotation.y=-PI/2;b.position.x=-.020;const h=hal('#9fe0f4',.8);h.material.opacity=.45;h.position.x=-.06;g.add(a,b,h);g.visible=false;cena.add(g);return g});
/* pegadas de gelo */
const pgM=new T.MeshPhysicalMaterial({color:'#bfe8ff',emissive:'#5ab8e8',emissiveIntensity:.5,roughness:.15,clearcoat:1,transparent:true,opacity:.85}),pgG=new T.CylinderGeometry(.20,.23,.05,12),PG=[...Array(14)].map(()=>{const m=new T.Mesh(pgG,pgM);m.scale.z=.7;m.visible=false;cena.add(m);return m});
const pegadas=l=>PG.forEach((m,i)=>{const p=l&&l[i];m.visible=!!p;if(p)m.position.set(p[0],Z.chao(p[0],p[1],H(p[0],p[1])+1.2)[0]+.03,p[1])});
/* a moeda queimada */
const moM=new T.Group();{const a=new T.Mesh(new T.CylinderGeometry(.12,.12,.03,20).rotateX(PI/2),new T.MeshStandardMaterial({color:'#e9b44c',metalness:.6,roughness:.3,emissive:'#ff6a1a',emissiveIntensity:.7})),h=hal('#ff8a3a',1.6);moM.add(a,h);moM.visible=false;cena.add(moM)}
/* água suja */
const sujo=new T.Mesh(new T.CircleGeometry(42,40).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#3a2c1c',transparent:true,opacity:0,depthWrite:false}));sujo.position.set(LUG.lago[0],.05,LUG.lago[1]);sujo.renderOrder=3;cena.add(sujo);
/* chuva */
const cv_=new T.InstancedMesh(new T.BoxGeometry(.018,.7,.018),new T.MeshBasicMaterial({color:'#cfe8f6',transparent:true,opacity:.55}),420);cv_.frustumCulled=false;cv_.visible=false;cena.add(cv_);const cvP=[...Array(420)].map(()=>[R()*26-13,R()*14,R()*26-13]),mt=new T.Matrix4();
const LT=[];let caiu=0;const lata=p=>{const m=V.lata();m.position.set(...p);const l={m,ok:1,v:v3(),w:v3()};LT.push(l);ALV.push({x:p[0],y:p[1]+.15,z:p[2],r:1,cor:'vermelha',on:()=>!!l.ok,f:()=>derruba(l,v3((R()-.5)*2,4.2,(R()-.5)*2).add(v3(p[0]-P.x,0,p[2]-P.z).normalize().multiplyScalar(3)))});return l},derruba=(l,v)=>{if(!l.ok)return;l.ok=0;caiu++;l.v.copy(v);l.w.set((R()-.5)*16,(R()-.5)*7,(R()-.5)*16);som.nota(900+R()*300,.25,.10,'square',0,300);som.ruido(3200,.18,.12,'bandpass',1400);Mg.solta2(l.m.position.clone(),12,'#ffe6a8',2)},tiraLatas=()=>{for(const l of LT)cena.remove(l.m);LT.length=0};
const bo={v:v3(),r:.20},poeBola=()=>{V.bola.position.set(...qt(1,6.6,.2));bo.v.set(0,0,0)};
/* ---------- limpar e montar ---------- */
let MUR=[],mt_=4,SG=null;const G0=()=>Object.keys(G);
const limpa=()=>{J.tok=(J.tok||0)+1;J.passoF=null;J.bate2=null;J.pedeBate=null;J.sgE=0;J.quin=0;MQ.limpa();J.preso_=null;J.some_=0;J.freio=1;J.vmax=0;J.quemX=null;J.perde=perde;J.aoCair=null;SG=null;tiraLatas();tiraG(...G0());for(const k in G){const g=G[k];g.semOlhar=0;g.semLenco=k[0]==='x'?1:1;g.mudo=0;g.y1=undefined;g.passa=0;g.fixo=0;g.braco=0;g.senta=0;g.esp=0;g.segue=0;g.muda=0}INT.length=0;for(const k in FALA)delete FALA[k];ALV.length=0;MUR=[];J.nub=0;J.ven=1;J.vig=false;J.bate=golpe;J.quente=0;J.nev=.85;J.sat=1.12;J.fumaca=1;J.cine=null;J.exM=1;J.imita=null;J.chuva=0;J.leva=null;P.preso=0;P.senta=0;P.dorme=0;P.cara=null;P.olha=null;P.oc=0;OE.vis=false;OE.solo=()=>OE.y;OE.magia=undefined;OE.sobe=0;P.empu=false;V.solO.visible=false;V.band.visible=false;V.trLuz.visible=false;V.marmita.visible=false;V.bola.visible=false;cxM.visible=moM.visible=false;pegadas(null);V.salas.casa.caixa.visible=false;cron(0);J.alvo=null;V.porSo.on=true;V.den.porta.m.visible=true;dica('');J.rac=0;J.sujo=0;J.mar=0;A.MI.vis=false;V.redeM.visible=true;A.mostraCacos();M.limpa&&M.limpa()};
function golpe(){let r=0;for(const l of LT)if(l.ok&&P.golpe.u>.2){const p=l.m.position,dx=p.x-P.x,dz=p.z-P.z,d=Math.hypot(dx,dz);if(d<1.5&&Math.abs(p.y-P.y-.4)<.95)derruba(l,v3(dx/d*3,2.8+R(),dz/d*3))}if(V.bola.visible&&!P.golpe.bl){const p=V.bola.position,dx=p.x-P.x,dz=p.z-P.z,d=Math.hypot(dx,dz);if(d<1.35){P.golpe.bl=1;bo.v.set(dx/d*7.5,2.8,dz/d*7.5);som.tum(.3)}}J.bate2&&J.bate2();return MQ.golpe()||0}
async function perde(){J.falhou();J.modo='cena';J.preso_=null;som.apito();await fade(1,.5);await cartao(M.perde||'De novo.',1.4);monta();if(J.chk)leva(...J.chk);J.modo='jogo';fade(0,.5)}
const banco=()=>{W.bancos.forEach(b=>INT.push({x:b.x+C_(b.g)*.5,z:b.z-S_(b.g)*.5,r:1.25,rot:'Sentar',f:()=>senta(b)}))};
async function senta(b){J.modo='conversa';P.vx=P.vz=0;P.yaw=b.g;P.x=b.x+C_(b.g)*.02;P.z=b.z-S_(b.g)*.02;P.y=b.y+.40;P.preso=1;P.senta=1;const c=[b.x+C_(b.g)*4.6+S_(b.g)*3.2,P.y+1.35,b.z-S_(b.g)*4.6+C_(b.g)*3.2];plano(...camLivre([c[0],Math.max(c[1],H(c[0],c[2])+1),c[2]],[P.x-C_(b.g)*1.5,P.y+.9,P.z+S_(b.g)*1.5],[P.x+C_(b.g)*.35,P.y+.8,P.z-S_(b.g)*.35]),44,{corta:0,vel:1.6});await espera(1);J.sent=1;J.lev=0;while(!J.lev)await espera(.1);J.sent=0;J.vida=5;P.preso=0;P.senta=0;P.x=b.x+C_(b.g)*.62;P.z=b.z-S_(b.g)*.62;P.y=Z.chao(P.x,P.z,b.y)[0];J.cine=null;J.modo='jogo';Cm.y=P.yaw}
const chk=(x,z,y=0,h)=>{J.chk=[x,z,y,h]};
const I=(x,z,r,rot,fn,o={})=>{const i={x,z,r,rot,f:()=>fn(i),...o};INT.push(i);return i},IC=(x,z,r,rot,fn,o)=>I(x,z,r,rot,i=>conversa(null,()=>fn(i)),o),tiraI=i=>{const k=INT.indexOf(i);if(k>=0)INT.splice(k,1)};
const passa=(p,q)=>{A.fotografa();const s=S();s.p=p;if(q)s.fl[q]=1;monta();if(!J.dentro)salva();else A.salvaJa()};
const alvo=(t,p=null)=>obj(t,p);
const dica=t=>{const d=$('#dica');d.innerHTML=t||'';d.classList.toggle('off',!t);J.dicT=t?7:0},tecla=(k,t)=>toque?t:`<kbd>${k}</kbd>${t}`;
const onda=(l,o={})=>new Promise(r=>{for(const[t,x,z,e]of l)MQ.solta(t,x,z,{raio:30,...e});J.aoCair=()=>{if(!MQ.vivos()){J.aoCair=null;setT(.7,r)}}});
async function fecha(){const s=S();J.modo='cena';dica('');await espera(.5);await fade(1,1);s.d++;s.p=0;s.pos=null;J.chk=null;salva();abre()}
const titulo=async(t=2.8)=>{const[a,b,c]=CAPS[S().d];som.sino(.4);await capa(b,t,a,c)};
/* entrar e sair de um lugar com a porta fazendo barulho */
const passaPorta=async(p,q)=>{J.modo='cena';som.ruido(500,.35,.2,'bandpass',220);await fade(1,.35);passa(p,q);if(J.chk)leva(...J.chk);J.cine=null;J.modo='jogo';fade(0,.4)};
/* ---------- pistas ---------- */
const pis=()=>S().pi||(S().pi={}),pista=id=>{if(pis()[id])return;pis()[id]=1;som.pega();nota('Pista: '+PISTA[id][0],null,2.8)},temP=(...l)=>l.every(k=>pis()[k]);
/* mostrar uma pista para alguém: devolve qual */
const mostra=async(l,certa)=>{const p=esco(l.map(k=>PISTA[k][0]));if(certa){const b=$('#op').children[l.indexOf(certa)];b&&b.classList.add('pulsa')}return l[await p]};
/* a porta da geladeira: ligar com barbante as duas que combinam */
const qE=$('#qd'),qP=qE.querySelector('.qp'),qS=qE.querySelector('svg'),qT=qE.querySelector('h3');
const quadro=(ids,pares,tit='Ligue as duas que combinam')=>new Promise(res=>{if(J.gu)/* criança: só as cartas que têm par */ids=ids.filter(k=>pares.some(p=>p.slice(0,2).includes(k)));const el={},ok=[],falta=pares.map(p=>p.slice(0,2).sort().join());let a=null,fo=0;qP.innerHTML='';qS.innerHTML='';qT.textContent=tit;ids.forEach((id,i)=>{const b=document.createElement('button'),[n,t,c]=PISTA[id];b.style.cssText=`--c:${c||'#f7ecd6'};--g:${((i*7)%5-2)*.018}rad;--m:${['#e8694f','#3f7f86','#ffc93c','#8f558a','#5fae4e'][i%5]}`;b.innerHTML='<b></b><span></span>';b.firstChild.textContent=n;b.lastChild.textContent=t;b.onclick=e=>{e.stopPropagation();toca(id)};el[id]=b;qP.appendChild(b)});
const fio=(p,q,cl)=>{const A_=el[p],B=el[q],c=e=>[e.offsetLeft+e.offsetWidth/2,e.offsetTop+10],[x,y]=c(A_),[u,v]=c(B),l=document.createElementNS('http://www.w3.org/2000/svg','path');l.setAttribute('d',`M${x} ${y}Q${(x+u)/2} ${(y+v)/2+34} ${u} ${v}`);l.setAttribute('class',cl);qS.appendChild(l);return l};
const foco=()=>ids.forEach((k,i)=>el[k].classList.toggle('fo',i===fo&&!!J.qd.tec));
async function toca(id){if(!J.qd||J.qd.esp)return;som.nota(500,.08,.05,'triangle');if(a===id){el[a].classList.remove('s');a=null;return}A.le_(PISTA[id][0]+'. '+PISTA[id][1]);if(!a){a=id;el[a].classList.add('s');return}const k=[a,id].sort().join(),p=a;el[p].classList.remove('s');a=null;const i=falta.indexOf(k);if(i>=0&&!ok.includes(k)){ok.push(k);if(J.gu)J.qd.er=0;for(const q of ids)el[q].classList.remove('pulsa');fio(p,id,'ok');el[p].classList.add('k');el[id].classList.add('k');som.acende();J.qd.esp=1;if(ok.length===pares.length){await espera(.9);qE.classList.add('off');J.qd=null;res(ok.length)}else{qT.textContent='Falta '+(pares.length-ok.length)+' ligação';J.qd.esp=0}}else if(!ok.includes(k)){const l=fio(p,id,'no');som.nao();J.qd.er=(J.qd.er||0)+1;if(J.gu)J.qd.er=3;qT.textContent=J.gu?'Experimente as duas que balançam':J.qd.er>1?'Não liga. Leia de novo o que está escrito':'Não liga';if(J.gu){const p=pares.find(p=>!ok.includes(p.slice(0,2).sort().join()));for(const k of ids)el[k].classList.toggle('pulsa',p.slice(0,2).includes(k))}J.qd.esp=1;await espera(.6);l.remove();if(J.qd)J.qd.esp=0}}
J.qd={toca,n:ids.length,anda:q=>{J.qd.tec=1;fo=(fo+q+ids.length)%ids.length;foco()},ok:()=>toca(ids[fo]),auto:()=>{const p=pares.find(p=>!ok.includes(p.slice(0,2).sort().join()));if(p&&!J.qd.esp){toca(p[0]);toca(p[1])}}};qE.classList.remove('off')});
const pensa=(t,ids,pares,fn)=>{alvo(t,null);const b=()=>{if(J.modo!=='jogo'||J.t-(J.fimC||-9)<.5){setT(.3,b);return}conversa(null,async()=>{plano(...camLivre([P.x+C_(P.yaw)*2.3+S_(P.yaw)*.9,P.y+1.2,P.z-S_(P.yaw)*2.3+C_(P.yaw)*.9],[P.x,P.y+.8,P.z],[P.x,P.y+.8,P.z]),40);P.cara='curioso';await espera(.5);await quadro(ids,pares);P.cara=null;await fn()})};setT(.8,b)};
/* ---------- seguir alguém sem ser visto ---------- */
const segue=(id,pts,o={})=>new Promise(r=>{const g=G[id];g.x=pts[0][0];g.z=pts[0][1];g.y=Z.chao(g.x,g.z,H(g.x,g.z)+1.5)[0];g.semOlhar=1;g.mudo=1;SG={id,pts,i:1,par:0,su:0,lo:0,o:{vel:2.5,min:3.0,max:26,...o},r};alvo(o.t||'Siga sem ser visto',id);if(!S().fl.seg){S().fl.seg=1;dica('Nem perto demais, nem longe demais')}});
async function perdeu(t){J.falhou();SG=null;J.modo='cena';som.nao();nota(t,null,2.2);await espera(1.4);await fade(1,.4);monta();if(J.chk)leva(...J.chk);J.modo='jogo';fade(0,.4)}
function seguindo(dt){const q=SG,g=G[q.id],fo=Math.min(4,J.falhas()),o=fo?{...q.o,min:q.o.min*(1-fo*.12),max:q.o.max*(1+fo*.25)}:q.o;if(J.modo!=='jogo'){g.v=0;return}const D=Math.hypot(P.x-g.x,P.z-g.z),dis=P.forma&&!P.forma.sai;J.sgE=D<o.min+1.1&&!dis?1:D>o.max*.72?2:0;if(D<o.min&&!dis){q.su+=dt;if(q.su>.25&&!q.av){q.av=1;bark(q.id,o.ei||'Hã?',1.2);g.olhaPara(P.x,P.z)}if(q.su>1.5+fo*.8)return perdeu('Viram você')}else{q.su=Math.max(0,q.su-dt);if(q.su<=0)q.av=0}if(D>o.max){q.lo+=dt;if(q.lo>1&&!q.al){q.al=1;nota('Está ficando longe',null,1.6)}if(q.lo>6)return perdeu('Perdeu de vista')}else{q.lo=0;q.al=0}
if(q.par>0){q.par-=dt;g.v=0;return}const[a,b,pa,ba]=q.pts[q.i],dx=a-g.x,dz=b-g.z,d=Math.hypot(dx,dz);if(d<.35){if(ba)bark(q.id,ba,2.4);q.par=pa||0;q.i++;if(q.i>=q.pts.length){SG=null;J.sgE=0;g.v=0;q.r()}return}const v=o.vel*(D>14?.55:1);g.v=o.car?0:v;g.yaw=giro(dx,dz);g.x+=dx/d*v*dt;g.z+=dz/d*v*dt;g.y=Z.chao(g.x,g.z,g.y+.6)[0]}
/* ---------- quem mora onde ---------- */
const pads=()=>{for(const k in PADRAO)if(!FALA[k]||FALA[k].pad)FALA[k]=PADRAO[k]};
const vila=()=>{},cidade=()=>{},rua=()=>{};
const PADRAO={};for(const k in PADR){let i=0;PADRAO[k]=()=>f(PADR[k][i++%PADR[k].length],1);PADRAO[k].pad=1}
const M=[],X={pads,mur:l=>{MUR=l},PADR,f,I,IC,tiraI,setT,LR,qt,at,porta,casa,bilhete,OP,X:X_,chk,S,pad:k=>PADRAO[k],MQ,CI,SL,Zs,zC,LUZ,sala,fora,pista,temP,mostra,quadro,pensa,segue,rua,vila,cidade,pads,alvo,dica,tecla,onda,fecha,titulo,passa,passaPorta,banco,pegadas,moM,PISTA,poeBola,bo,limpa,M,cxM,giro,abre:()=>abre()};
const AZ=casinhos(A,X);X.AZ=AZ;casos(A,X);
function monta(){const s=S(),m=M[s.d];limpa();fora();J.h=J.hA=m.h?.[Math.min(s.p,m.h.length-1)]??9.4;J.clima='dia';m.p[s.p]();banco();if(!m.semAz)AZ.monta();M.pos&&M.pos();
/* mudou de lugar e o Nim ficou no antigo (dentro de uma sala que já não está lá): vai para o começo do passo */
if(J.chk&&(!J.dentro&&!J.mar&&P.z>500||J.mar&&P.z<2700||J.dentro&&Math.abs(P.z-J.chk[1])>60)){J.con=null;J.cine=null;leva(...J.chk);J.escuro=1;fade(0,.5)}}
let tk=0;
function passo(dt){const s=S();
if(J.levF){const K_=A.K,l=Math.hypot((K_.d||0)-(K_.e||0)+A.joy.x+(K_.gx||0),(K_.f||0)-(K_.t||0)-A.joy.y-(K_.gy||0));if(l>.3||A.A_.pula||A.A_.usa)lev()}
if(J.dicT>0&&!J.levF&&(J.modo!=='jogo'||(J.dicT-=dt)<=0))dica('');J.exM=(J.exM||1)+((J.exA||1)-(J.exM||1))*Math.min(1,dt*3);
s.bra=0;s.fl.gelo=1;if((J.enT=(J.enT||0)+dt)>.8){J.enT=0;if(s.fo<5)s.fo=Math.min(5,s.fo+1);if(s.ge<5)s.ge=Math.min(5,s.ge+1);s.ch=s.fo+s.ge}
MQ.passo(dt);AZ.passo(dt);M.passo&&M.passo(dt);J.passoF&&J.passoF(dt);SG&&seguindo(dt);
{let i=0;for(const k in G){const g=G[k];if(i>=ESP.length)break;if(!g.vis||!g.esp||!g.g.visible)continue;const m=ESP[i++],a=g.ya,r=.42+g.alt*.10;m.visible=true;m.position.set(g.x+C_(a)*r,g.y+g.alt*.66+S_(J.t*1.7+i)*.012,g.z-S_(a)*r);m.rotation.set(0,a,-.35)}for(;i<ESP.length;i++)ESP[i].visible=false}
{const on=J.leva==='caixa'&&!P.oc&&!P.forma;cxM.visible=on;if(on){cxM.position.set(P.x+C_(P.yaw)*.42,P.y+.34,P.z-S_(P.yaw)*.42);cxM.rotation.y=P.yaw}}
sujo.material.opacity+=((J.sujo||0)-sujo.material.opacity)*Math.min(1,dt*.8);sujo.visible=false;A.U.uSuj.value=Math.min(1,sujo.material.opacity*1.6);
/* latas e bola */for(const l of LT){if(l.ok)continue;const p=l.m.position;l.v.y-=11*dt;p.addScaledVector(l.v,dt);l.m.rotation.x+=l.w.x*dt;l.m.rotation.z+=l.w.z*dt;const g=H(p.x,p.z)+.06;if(p.y<g){p.y=g;l.v.y*=l.v.y<-1.2?-.38:0;l.v.x*=1-dt*7;l.v.z*=1-dt*7;l.w.multiplyScalar(1-Math.min(1,dt*7))}}
if(V.bola.visible){const p=V.bola.position,v=bo.v;v.y-=11*dt;p.addScaledVector(v,dt);const g=H(p.x,p.z)+bo.r;if(p.y<g){p.y=g;v.y*=v.y<-1?-.55:0;v.x*=1-dt*.9;v.z*=1-dt*.9}const q={x:p.x,y:p.y-.14,z:p.z},o=Z.sai(q,bo.r,.3,.02);if(o){const n=v3(q.x-p.x,0,q.z-p.z);if(n.lengthSq()>1e-9){n.normalize();const k=v.dot(n);if(k<0)v.addScaledVector(n,-1.6*k)}p.x=q.x;p.z=q.z}V.bola.rotation.x+=v.z*dt/bo.r;V.bola.rotation.z-=v.x*dt/bo.r;const dx=p.x-P.x,dz=p.z-P.z,d=Math.hypot(dx,dz);if(d<.46&&d>.01&&Math.abs(P.y+.2-p.y)<.6){const k=Math.max(1.2,P.v*1.2);v.x=dx/d*k;v.z=dz/d*k;p.x=P.x+dx/d*.47;p.z=P.z+dz/d*.47;if(P.v>3.5&&v.y<.5)v.y=1.3}const[a,b]=LR.loc(p.x,p.z);if(b>13||Math.abs(a)>6.2||b<2.2)poeBola();}
cv_.visible=J.chuva>0;if(J.chuva){const cx=A.cam.position;cvP.forEach((q,i)=>{q[1]-=dt*15;if(q[1]<-2)q[1]+=14;cv_.setMatrixAt(i,mt.makeTranslation(cx.x+q[0],cx.y+q[1]-3,cx.z+q[2]-6))});cv_.instanceMatrix.needsUpdate=true}
/* câmera que acompanha */if(J.segue){const k=J.segue,F=[C_(P.yaw),-S_(P.yaw)],q=v3(P.x-F[0]*k.d-F[1]*k.l,P.y+k.h,P.z-F[1]*k.d+F[0]*k.l);q.y=Math.max(q.y,H(q.x,q.z)+.5);const a=v3(P.x+F[0]*1.5,P.y+.9,P.z+F[1]*1.5);if(!k.on){k.on=1;J.cine={p:q,a,f:50,corta:1,vel:5}}else{J.cine.p.copy(q);J.cine.a.copy(a)}}
/* redes: o vento balança a da Alba; o corpo, a dele */{const q=P.naRede?(P.dorme?.080:.055):.018;J.balA=(J.balA||0)+(q-(J.balA||0))*Math.min(1,dt*.9);J.bal=S_(J.t*1.32)*J.balA;V.redeM.rotation.x=J.sala?0:J.bal;V.redeNM.rotation.x=J.sala==='casa'?J.bal:0}
/* conversa solta de quem passa */if(J.modo==='jogo'&&!J.dentro&&(mt_-=dt)<=0){mt_=3.0+R()*3;const l=MUR.filter(([k])=>G[k]&&G[k].vis&&Math.hypot(G[k].x-P.x,G[k].z-P.z)<11);if(l.length){const[k,t]=l[R()*l.length|0];bark(k,t)}}}
async function abre(){const s=S(),m=M[s.d];J.escuro=1;J.escA=1;J.vida=5;J.quin=0;s.fl.velhos=s.fl.velhos||0;$('#dica').classList.add('off');if(!s.fl['i'+s.d]){A.guardaCap();if(CHEG[s.d+'.0'])await cartao(CHEG[s.d+'.0'],1.9);limpa();fora();J.h=J.hA=m.h[0];await m.ini();s.fl['i'+s.d]=1;const q=[P.x,P.z,P.yaw,P.y];monta();if(s.d)leva(...q);J.cine=null;J.modo='jogo';if(J.escuro>.3)fade(0,.6);A.salvaJa();if(!s.d)nota(toque?'Lado esquerdo anda, lado direito olha':'WASD anda, o mouse olha',null,5);return}J.modo='cena';J.chk=null;monta();if(J.chk)leva(...J.chk);else leva(5,22,PI/2);J.cine=null;J.modo='jogo';return fade(0,.8)}
const lev=()=>{if(J.levF){const g=J.levF;J.levF=null;g()}};for(const n of['touchstart','pointerdown'])addEventListener(n,lev,{passive:true,capture:true});

const onde=()=>M.onde?M.onde():'',CHEG=M.CHEG||{};
return{onde,CHEG,FV:AZ.FV,CAPS,abre,passo,abertos:()=>AZ.abertos(),nomeDia:()=>CAPS[S().d][0]+': '+CAPS[S().d][1],menu(){limpa();fora();J.h=J.hA=9.2;for(const k in G)G[k].vis=false},monta,M,MQ,AZ,passa,fecha,limpa,LT,X}}
