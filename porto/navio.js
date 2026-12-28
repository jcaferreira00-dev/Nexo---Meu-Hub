/* O CLARIDADE. O mesmo navio serve para o cais e para o alto-mar */
import * as T from '../fora/three.module.min.js';
import {v3,mix,sorte,tubo} from './escultor.js?v=5';
import {Obra,box,cil,esf,tor} from './vila.js?v=5';
const PI=Math.PI,S=Math.sin,C=Math.cos;
export const CORC=['#c8452f','#2f6fb0','#e0992a','#2f8a6a','#7a3f8a','#d86a2a','#1f4f7a','#c23a62','#4a8a3a','#b8bcc0'];
/* contêiner: 6,1 x 2,6 x 2,44, a base em y, o lado da porta no +a */
export const CL=6.1,CA=2.6,CP=2.44;
export const cont=(o,x,y,z,g,cor,p={})=>{const es=new T.Color(cor).multiplyScalar(.72).getStyle(),cl='#'+new T.Color(cor).lerp(new T.Color('#fff'),.14).getHexString();o.em(x,y,z,g).p(box(CL-.12,CA-.10,CP-.12),cor,[0,CA/2,0]);for(const s of[-1,1]){for(let k=0;k<9;k++)o.p(box(.30,CA-.34,.07),k%2?cor:cl,[-CL/2+.62+k*.61,CA/2,s*(CP/2-.05)]);for(const h of[.07,CA-.07])o.p(box(CL,.14,.12),es,[0,h,s*(CP/2-.04)]);for(const a of[-1,1])o.p(box(.14,CA,.14),es,[a*(CL/2-.06),CA/2,s*(CP/2-.05)])}for(const h of[.07,CA-.07])for(const a of[-1,1])o.p(box(.12,.14,CP),es,[a*(CL/2-.04),h,0]);if(!p.semPorta){for(const s of[-.86,-.34,.34,.86])o.p(cil(.03,.03,CA-.3,6),'#c9cdd0',[CL/2+.02,CA/2,s]);o.p(box(.05,CA-.3,.05),es,[CL/2-.03,CA/2,0]);for(const s of[-.6,.6])o.p(box(.07,.10,.36),'#c9cdd0',[CL/2+.04,1.1,s])}return o};
/* o navio: convés em y, comprido em x, a proa em +x. Devolve os lugares */
export function navio(o,c,K,placa,X0,Y0,Z0,opt={}){const Z=K.Z,R=sorte(9),L=43,B=9.4,N={x:X0,y:Y0,z:Z0,L,B,pil:[]};
const co=(x,z,a,d,y0,y1,e={})=>Z.cx(X0+x,Z0+z,a,d,Y0+y0,Y0+y1,0,e);
const forma=(b,l)=>{const s=new T.Shape();s.moveTo(-l+2,-b);s.lineTo(l*.56,-b);s.quadraticCurveTo(l*.88,-b*.86,l,0);s.quadraticCurveTo(l*.88,b*.86,l*.56,b);s.lineTo(-l+2,b);s.quadraticCurveTo(-l,b,-l,b-2);s.lineTo(-l,-b+2);s.quadraticCurveTo(-l,-b,-l+2,-b);return s},lar=x=>{const u=x/L;if(u<.56)return B;let t=.5,a=0,b=1;for(let i=0;i<18;i++){t=(a+b)/2;const q=(1-t)*(1-t)*.56+2*(1-t)*t*.88+t*t;q<u?a=t:b=t}return(1-t)*(1-t)*B+2*(1-t)*t*B*.86};N.lar=lar;
const ext=(b,l,h,y)=>{const g=new T.ExtrudeGeometry(forma(b,l),{depth:h,bevelEnabled:false,curveSegments:14});g.rotateX(-PI/2);g.translate(0,y,0);return g};
o.em(X0,Y0,Z0).p(ext(B,L,5.2,-5.2),'#17384f').p(ext(B+.06,L+.06,.5,-1.2),'#ffd76a').p(ext(B-.05,L-.05,5,-10),'#8a2f26').p(ext(B-.3,L-.3,.06,-.02),'#7f8f8a');
for(let x=-L+4;x<L-6;x+=4)o.p(box(.06,.02,lar(x)*1.9),'#6f7f7a',[x,.05,0]);
/* amurada */for(let x=-L+1;x<L-.6;x+=1.6){const a=lar(x)-.1,b=lar(Math.min(L-.05,x+1.6))-.1,l=Math.hypot(1.6,b-a),g=Math.atan2(b-a,1.6);for(const s of[-1,1]){if(opt.porta&&s<0&&Math.abs(x+.8-opt.porta)<1.7)continue;const mz=s*(a+b)/2;o.p(box(l+.05,.95,.14),'#e8e2d0',[x+.8,.47,mz],1,[0,-s*g,0]).p(box(l+.08,.12,.26),'#17384f',[x+.8,.98,mz],1,[0,-s*g,0]);Z.cx(X0+x+.8,Z0+mz,l/2+.05,.14,Y0-3,Y0+3.4,-s*g,{fino:1})}}for(let z=-B+1;z<B;z+=1.6)o.p(box(.14,.95,1.65),'#e8e2d0',[-L+.1,.47,z]).p(box(.26,.12,1.65),'#17384f',[-L+.1,.98,z]);co(-L+.1,0,.14,B,-3,3.4,{fino:1});
co(0,0,L,B,-5.2,0,{conv:1});
/* castelo da popa e a ponte */
const tx=-L+11;o.em(X0+tx,Y0,Z0).p(box(8.4,9.6,11),'#f2ead8',[0,4.8,0]).p(box(8.6,.4,11.4),'#c8452f',[0,3.2,0]).p(box(8.6,.4,11.4),'#c8452f',[0,6.4,0]).p(box(9.4,.3,15.4),'#e8e2d0',[.4,9.7,0]).p(box(7.4,2.9,12),'#fffaf0',[.2,11.3,0]).p(box(.12,1.3,11.2),'#ffe0a0',[3.95,11.6,0],1,[0,0,0],1.6).p(box(6.6,1.2,.12),'#ffe0a0',[.2,11.6,6.0],1,[0,0,0],1.4).p(box(6.6,1.2,.12),'#ffe0a0',[.2,11.6,-6.0],1,[0,0,0],1.4).p(box(8.2,.35,12.8),'#c8452f',[.2,12.9,0]);for(let k=0;k<3;k++)for(let j=0;j<5;j++)o.p(cil(.36,.36,.1,16),R()<.6?'#ffdca0':'#8fb8cc',[4.24,1.9+k*3.1,-4+j*2],1,[0,0,PI/2],R()<.6?1.4:0);
co(tx,0,4.2,5.5,-1,9.55);co(tx+.4,0,4.7,7.7,9.5,9.85);co(tx+.2,0,3.7,6,9.8,13.1);N.asa=[X0+tx+.4,Z0+6.9,Y0+9.85];N.teto=[X0+tx,Z0,Y0+13.1];N.porta=[X0+tx+5.4,Z0+2.6];o.p(box(.14,2.3,1.4),'#8f2f22',[4.26,1.15,2.6]).p(esf(.07,8,6),'#ffd76a',[4.4,1.1,3.1]);
/* chaminé */o.p(cil(1.5,1.8,6,24),'#c8452f',[-6.4,3,0]).p(cil(1.56,1.56,1.2,24),'#ffd76a',[-6.4,5.0,0]).p(cil(1.3,1.3,.3,24),'#23303a',[-6.4,6.1,0]);Z.cil(X0+tx-6.4,Z0,1.8,Y0-1,Y0+6);
/* mastro */o.p(cil(.12,.18,6,10),'#aeb6ba',[1,15.6,0]).p(box(.1,.1,4.4),'#aeb6ba',[1,17,0]).p(esf(.24,12,8),'#ff5a3a',[1,18.7,0],1,[0,0,0],2);
/* pilhas de contêineres: quatro filas de dois corredores */
const ba=[-19.6,-10.6,-1.6,7.4,16.4];N.vaos=[-24.4,-15.1,-6.1,2.9,11.9,21];N.baias=[];ba.forEach((x,i)=>{const oo=o;if(opt.solta)o=new Obra();const cs=[];for(const z of[-6.2,-3.7,3.7,6.2]){const h=opt.alt?opt.alt(i,z):2+(R()*2|0);for(let k=0;k<h;k++)cont(o,X0+x,Y0+.05+k*(CA+.02),Z0+z,k%2?PI:0,CORC[(R()*CORC.length)|0]);if(h){cs.push(co(x,z,CL/2,CP/2,-1,h*(CA+.02)+.05));N.pil.push({x:X0+x,z:Z0+z,h,i})}
/* cruzes de peação */if(h>1)for(const s of[-1,1]){const zz=z+Math.sign(z)*(CP/2+.05)*(Math.abs(z)>5?1:-1);o.em(X0+x,Y0,Z0+zz).p(box(.05,3.0,.05),'#d8dce0',[s*1.5,1.35,0],1,[0,0,s*.62])}}if(opt.solta){const m=o.malha(c,K.M.arq);m.userData.ok=1;N.baias.push({m,cs});o=oo}});
/* proa: guincho, escotilha e cordas */o.em(X0+30,Y0,Z0).p(cil(.7,.7,2.6,18),'#5a7a88',[0,.8,0],1,[PI/2,0,0]).p(cil(1,1,.2,18),'#2f4f5c',[0,.9,1.3],1,[PI/2,0,0]).p(cil(1,1,.2,18),'#2f4f5c',[0,.9,-1.3],1,[PI/2,0,0]).p(box(1.6,.4,3.2),'#2f4f5c',[0,.2,0]);co(30,0,.9,1.6,-1,1.8);for(const s of[-1,1])o.em(X0+25,Y0,Z0+s*4).p(cil(.28,.34,.8,14),'#23303a',[0,.4,0]).p(tor(.6,.12,8,20),'#d9b57a',[1.4,.12,0],1,[PI/2,0,0]).p(tor(.5,.12,8,20),'#d9b57a',[1.4,.32,0],1,[PI/2,0,0]);
/* botes */for(const s of[-1,1])o.em(X0-L+3.6,Y0,Z0+s*6.8).p(esf(1,16,10),'#ff8a3a',[0,1.2,0],[2.1,.8,.8]).p(box(.2,1.2,.2),'#c9cdd0',[-1,.6,0]).p(box(.2,1.2,.2),'#c9cdd0',[1,.6,0]);
/* nome */for(const s of[-1,1]){const m=placa(c,{f:['#17384f','#17384f'],b:'#17384f',pf:0,ls:[['CLARIDADE',.9,'#fff3dc']]},16,2.4,{e:44,esp:.02});m.position.set(X0+8,Y0-2.9,Z0+s*(B+.06));m.rotation.y=s>0?0:PI;N['nome'+s]=m}
return N}
