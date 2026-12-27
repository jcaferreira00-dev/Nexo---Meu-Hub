/* Vale de Nim: a casa dos irmãos por dentro. Esculpida e iluminada no Blender; aqui só se mostra */
import * as T from './three.module.min.js';
import {patch,U} from './render.js?v=1';
export const ZC=1500;/* interiores moram longe do vale */
export const c=(x,y,z)=>[x*.6,y*.6,z*.6+ZC];
const ESC={madeira:.8,tabua:.55,reboco:.4,telha:.5,pedra:.6,tecido:1.2,azulejo:.75};
const VS=`attribute vec2 uvL;attribute vec3 cor;varying vec2 vU,vL;varying vec3 vC,vW,vN;uniform float uVol;
void main(){vU=uv;vL=uvL;vC=cor*cor;vN=normal;vec3 p=position;
if(uVol>0.){vec3 g=p/.6;vec2 q=vec2(g.x-4.35,g.z+1.75);float b=exp(-q.x*q.x*q.x*q.x/.16)*(1.-smoothstep(.7,1.15,q.y+.2))*smoothstep(.66,.79,g.y);p.y+=uVol*b*.6*(.47+.08*exp(-q.y*q.y*6.));}
vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`varying vec2 vU,vL;varying vec3 vC,vW,vN;uniform sampler2D uDet,uLuz;uniform float uEsc,uBri,uTem;uniform vec3 uLan,uLanC,uP;uniform float uLanI;
void main(){vec3 a=pow(vC,vec3(.86));if(uTem>.5){float d=texture2D(uDet,vU*uEsc).r;a*=mix(1.,pow(d,2.2)*1.35+.08,.8);}
vec3 l=pow(texture2D(uLuz,vL).rgb,vec3(2.2))*3.;l=mix(vec3(dot(l,vec3(.35,.45,.2))),l,.62);l=pow(l,vec3(.80))*1.12;l=max(l,vec3(.075,.066,.056));
/* a luz do rabo dele também bate nas coisas */vec3 d=uLan-vW;float q=dot(d,d);l+=uLanC*uLanI*.10*max(.15,dot(normalize(vN),normalize(d)))/(.10+q*1.6);
/* sombra macia embaixo dele */vec2 s=vW.xz-uP.xz;float h=uP.y-vW.y;l*=1.-.62*step(.5,vN.y)*exp(-dot(s,s)*16./(1.+max(h,0.)*3.))*smoothstep(-.06,.0,h+.03)*exp(-max(h,0.)*2.2);
gl_FragColor=vec4(a*l*1.55+vC*uBri,1.);}`;
export async function criaCasa(cena){
const V='?v=1',js=await(await fetch('casa/casa.json'+V)).json(),B=await(await fetch('casa/casa.bin'+V)).arrayBuffer();
const tl=new T.TextureLoader(),tx=async(n,rep)=>{const t=await tl.loadAsync('casa/'+n+'.jpg'+V);t.flipY=false;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8}else{t.generateMipmaps=false;t.minFilter=T.LinearFilter}return t};
const luz=await tx('luz'),det={};await Promise.all(Object.keys(ESC).map(async n=>{det[n]=await tx(n,1)}));
const geo=n=>{const m=js.m[n],g=new T.BufferGeometry(),f=(K,o,k)=>new K(B,o,k);g.setAttribute('position',new T.BufferAttribute(f(Float32Array,m.P,m.n*3),3));g.setAttribute('normal',new T.BufferAttribute(f(Int8Array,m.N,m.n*4),4,true));g.setAttribute('uv',new T.BufferAttribute(f(Float32Array,m.U,m.n*2),2));g.setAttribute('uvL',new T.BufferAttribute(f(Uint16Array,m.W,m.n*2),2,true));g.setAttribute('cor',new T.BufferAttribute(f(Uint8Array,m.C,m.n*4),4,true));g.setIndex(new T.BufferAttribute(f(Uint32Array,m.I,m.i),1));m.g.forEach(([a,b],i)=>g.addGroup(a,b,i));g.computeBoundingSphere();return g};
const vol={value:0},mat=(n,v)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:{uDet:{value:det[n]||det.reboco},uLuz:{value:luz},uEsc:{value:ESC[n]||1},uTem:{value:det[n]?1:0},uBri:{value:n==='luz'?1.6:0},uVol:v||{value:0},uLan:U.uLan,uLanC:U.uLanC,uLanI:U.uLanI,uP:U.uP}});
const malha=(n,v)=>{const m=new T.Mesh(geo(n),js.m[n].g.map(q=>mat(q[2],v)));m.frustumCulled=false;return m};
const g=new T.Group();g.position.z=ZC;g.add(malha('casa'),malha('colcha_nim',vol));cena.add(g);
/* peças soltas: servem dentro e fora de casa, na luz de cada lugar */
const mp={};const mPeca=n=>mp[n]||(mp[n]=patch(new T.MeshStandardMaterial({color:'#fff',roughness:n==='metal'||n==='esmalte'?.38:.9,metalness:n==='metal'?.25:0,map:det[n]||null}),{vp:'attribute vec3 cor;varying vec3 vCo;',vb:'vCo=cor*cor;',fp:'varying vec3 vCo;',fc:'diffuseColor.rgb=vCo*(diffuseColor.r*.55+.55);',semNev:1}));
const gs={};const peca=(n,e=1)=>{const q=js.m[n];const m=new T.Mesh(gs[n]||(gs[n]=geo(n)),q.g.map(k=>mPeca(k[2])));m.castShadow=m.receiveShadow=true;m.scale.setScalar(e);return m};
const col=js.col;
const poeP=(n,x,y,z,ry=0)=>{const m=peca(n);m.position.set(x*.6,y*.6,z*.6);m.rotation.y=ry;g.add(m);return m};
const X={g,vol,peca,col,rua:poeP('porta_rua',6.15,0,3.55,Math.PI/2),quintal:poeP('porta_quintal',-1.85,0,4.15),pao:poeP('porta_pao',-4.21,1.30,-3.30),marmita:poeP('marmita',-2.75,1.15,1.35),caixa:poeP('caixa',3.75,0,-1.5,Math.PI/2),tampa:poeP('tampa',3.75,.25,-1.5,Math.PI/2)};X.caixa.scale.setScalar(.85);X.tampa.scale.setScalar(.85);
/* bilhetes presos na geladeira */
const pq=document.createElement('canvas');pq.width=pq.height=128;{const x=pq.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,128,128);x.strokeStyle='#5a4a48';x.lineWidth=4;x.lineCap='round';for(let i=0;i<5;i++){x.beginPath();const y=34+i*17,f=i===4?52:92-i%2*14;x.moveTo(18,y);for(let k=18;k<=f+8;k+=5)x.lineTo(k,y+Math.sin(k*1.1+i*2)*3.2);x.stroke()}}const pt=new T.CanvasTexture(pq);pt.colorSpace=T.SRGBColorSpace;
let sd=8;const R=(a,b)=>a+(b-a)*((sd=(sd*16807)%2147483647)/2147483647),imG=new T.SphereGeometry(.016,10,6);
X.papel=(p,r,s,cor,ima)=>{const n=new T.Group();n.position.set(p[0]*.6,p[1]*.6,p[2]*.6);n.rotation.set(...r);const m=new T.Mesh(new T.PlaneGeometry(s[0]*.6,s[1]*.6),new T.MeshBasicMaterial({map:pt,color:new T.Color(cor).multiplyScalar(.62),side:T.DoubleSide}));n.add(m);if(ima){const b=new T.Mesh(imG,new T.MeshBasicMaterial({color:new T.Color(ima).multiplyScalar(.8)}));b.scale.z=.7;b.position.set(0,s[1]*.24,.007);n.add(b)}g.add(n);return n};
X.papeis=[];{const cs=['#f7ecd6','#f3dfae','#cfe3dc','#f2cdb8','#f7f2e4'],im=['#e8694f','#3f7f86','#ffc93c','#8f558a'];for(let i=0;i<30;i++)X.papeis.push(X.papel([-4.405+i*.0012,i%3===0?R(2.35,2.95):R(.95,2.02),-1.55+R(-.42,.62)],[0,Math.PI/2,R(-.2,.2)],[R(.20,.28),R(.20,.30)],cs[i%5],im[i%4]))}
X.papeis.push(X.bilhete=X.papel([-4.35,1.62,-1.50],[0,Math.PI/2,-.06],[.36,.30],'#fffaf0','#e8694f'));
/* o que se vê pela janela é o vale de verdade, fotografado na entrada do jogo */
X.vista=new T.WebGLRenderTarget(640,400,{type:T.HalfFloatType,samples:4});const vj=new T.Mesh(new T.PlaneGeometry(9,5.4),new T.MeshBasicMaterial({map:X.vista.texture}));vj.position.set(6.6,.9,.05);vj.rotation.y=-Math.PI/2;g.add(vj);X.janela=vj;
X.solidos=Z=>{for(const[t,x,z,a,d,y0,y1,r]of col)t==='b'?Z.cx(x,z+ZC,a,d,y0,y1,r):Z.cil(x,z+ZC,a,y0,y1)};
return X}
