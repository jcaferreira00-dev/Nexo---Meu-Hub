/* Ilha: geração do mundo. Tudo sai de uma semente: relevo, erosão pela chuva, praias, locais e floresta. */
export const TAM=1024,N=512,CEL=TAM/N,M=N+1;
const lim=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{x=lim((x-a)/(b-a),0,1);return x*x*(3-2*x)};
export const sorte=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* ruído de gradiente; com período, ele se repete sem emenda */
function ruido(R){const p=new Uint8Array(512),q=[...Array(256).keys()];for(let i=255;i>0;i--){const j=R()*(i+1)|0;[q[i],q[j]]=[q[j],q[i]]}for(let i=0;i<512;i++)p[i]=q[i&255];const g=(h,x,y)=>{const a=h/256*6.28318;return Math.cos(a)*x+Math.sin(a)*y},f=t=>t*t*t*(t*(t*6-15)+10);return(x,y,per=256)=>{let i=Math.floor(x),j=Math.floor(y);const u=x-i,v=y-j,m=k=>((k%per)+per)%per&255,a=m(i),b=m(i+1),c=m(j),d=m(j+1),U=f(u);return mix(mix(g(p[p[a]+c],u,v),g(p[p[b]+c],u-1,v),U),mix(g(p[p[a]+d],u,v-1),g(p[p[b]+d],u-1,v-1),U),f(v))*1.5}}
export async function gera(sem,prog=async()=>{}){const R=sorte(sem),n=ruido(R),fb=(x,y,o)=>{let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*n(x*f+i*17.3,y*f-i*9.1);a*=.5;f*=2.03}return s},cr=(x,y,o)=>{let s=0,a=.55,f=1,w=1;for(let i=0;i<o;i++){let v=1-Math.abs(n(x*f+i*31.7,y*f+i*11.9))*1.25;v=lim(v,0,1);v*=v*w;w=lim(v*1.7,0,1);s+=v*a;a*=.5;f*=2.07}return s};
const H=new Float32Array(M*M),an=R()*6.28,mx=Math.cos(an)*95,mz=Math.sin(an)*95,sx=-Math.cos(an+.7)*190,sz=-Math.sin(an+.7)*190;
/* ilhotas ao largo */
const ilh=[0,1,2].map(i=>{const a=an+2+i*1.9;return{x:Math.cos(a)*(405+i*12),z:Math.sin(a)*(405+i*12),r:46-i*6,h:15+i*7}});
await prog('Erguendo as montanhas');
for(let j=0;j<M;j++)for(let i=0;i<M;i++){const x=i*CEL-TAM/2,z=j*CEL-TAM/2,wx=x+fb(x*.006,z*.006,4)*95,wz=z+fb(x*.006+40,z*.006+7,4)*95,r=Math.hypot(wx,wz)/335,ma=ss(1.05,.42,r);let h=ma*(15+fb(x*.0075,z*.0075,5)*30)-ss(.86,1.42,r)*36;
const d1=Math.hypot(wx-mx,wz-mz),d2=Math.hypot(wx-sx,wz-sz);h+=Math.exp(-((d1/118)**2))*(62+cr(x*.0085,z*.0085,6)*112)*ma;h+=Math.exp(-((d2/74)**2))*(20+cr(x*.012+9,z*.012,5)*62)*ma;h+=cr(x*.006+3,z*.006+5,5)*24*ss(.95,.5,r)*ss(.12,.6,r);
/* costa de penhascos de um lado */
const la=ss(.1,.75,Math.cos(Math.atan2(z,x)-an));h+=la*ss(1.02,.93,r)*ss(.5,.86,r)*26;
for(const q of ilh){const d=Math.hypot(x-q.x+n(x*.03,z*.03)*14,z-q.z+n(x*.03+5,z*.03)*14)/q.r;h=Math.max(h,q.h*(1-d*d)*1.15+n(x*.05,z*.05)*3-1)}
H[j*M+i]=h}
await prog('Deixando a chuva esculpir os vales');
/* erosão hidráulica: gotas descem, arrancam e depositam terra */
const gr=(x,y)=>{const i=x|0,j=y|0,u=x-i,v=y-j,k=j*M+i,a=H[k],b=H[k+1],c=H[k+M],d=H[k+M+1];return[(b-a)*(1-v)+(d-c)*v,(c-a)*(1-u)+(d-b)*u,a*(1-u)*(1-v)+b*u*(1-v)+c*(1-u)*v+d*u*v]};
for(let q=0;q<95000;q++){let x=8+R()*(N-16),y=8+R()*(N-16);if(H[(y|0)*M+(x|0)]<3)continue;let dx=0,dy=0,v=1,ag=1,se=0;for(let t=0;t<44;t++){const i=x|0,j=y|0,u=x-i,w=y-j,[gx,gy,h]=gr(x,y);dx=dx*.08-gx*.92;dy=dy*.08-gy*.92;const l=Math.hypot(dx,dy);if(l<1e-5)break;dx/=l;dy/=l;const X=x+dx,Y=y+dy;if(X<3||Y<3||X>N-4||Y>N-4)break;const dh=gr(X,Y)[2]-h,cap=Math.max(-dh,.012)*v*ag*5.5,k=j*M+i;if(se>cap||dh>0){const d=dh>0?Math.min(dh,se):(se-cap)*.28;se-=d;H[k]+=d*(1-u)*(1-w);H[k+1]+=d*u*(1-w);H[k+M]+=d*(1-u)*w;H[k+M+1]+=d*u*w}else{const e=Math.min((cap-se)*.28,-dh)*.9;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)H[k+b*M+a]-=e*(a===0&&b===0?.28:a===0||b===0?.11:.07);se+=e}v=Math.sqrt(Math.max(0,v*v-dh*2.2));ag*=.972;x=X;y=Y;if(h<.5)break}if(q%24000===0)await prog('Deixando a chuva esculpir os vales')}
/* suaviza um pouco e assenta as praias */
const B=H.slice();for(let j=1;j<N;j++)for(let i=1;i<N;i++){const k=j*M+i,md=(H[k-1]+H[k+1]+H[k-M]+H[k+M])/4;let h=mix(H[k],md,.35);if(h>0&&h<5.5)h=5.5*Math.pow(h/5.5,1.75);else if(h<=0&&h>-6)h=-6*Math.pow(-h/6,1.25);B[k]=h}H.set(B);
const altura=(x,z)=>{const g=lim((x+TAM/2)/CEL,0,N-.001),f=lim((z+TAM/2)/CEL,0,N-.001),i=g|0,j=f|0,u=g-i,v=f-j,k=j*M+i;return H[k]*(1-u)*(1-v)+H[k+1]*u*(1-v)+H[k+M]*(1-u)*v+H[k+M+1]*u*v},incl=(x,z,e=3)=>Math.hypot(altura(x+e,z)-altura(x-e,z),altura(x,z+e)-altura(x,z-e))/(2*e);
/* locais: procura os melhores pontos e aplaina o chão deles */
await prog('Escondendo segredos');
const terra=new Uint8Array(M*M),locais=[],longe=(x,z,d)=>locais.every(l=>Math.hypot(l.x-x,l.z-z)>d);
const aplana=(x,z,r,barro=1,yy)=>{const h=yy??altura(x,z);for(let j=0;j<M;j++)for(let i=0;i<M;i++){const d=Math.hypot(i*CEL-TAM/2-x,j*CEL-TAM/2-z);if(d<r*2){const k=j*M+i,f=ss(r*2,r*.8,d);H[k]=mix(H[k],h,f);if(barro)terra[k]=Math.max(terra[k],ss(r*1.25,r*.55,d+n(i*.35,j*.35)*4)*255*barro)}}return h};
const acha=(f,q=6000)=>{let b=null,m=-1e9;for(let i=0;i<q;i++){const x=(R()-.5)*860,z=(R()-.5)*860,v=f(x,z,altura(x,z));if(v>m){m=v;b=[x,z]}}return b};
let pico=[0,0],ph=-1;for(let j=0;j<M;j+=2)for(let i=0;i<M;i+=2)if(H[j*M+i]>ph){ph=H[j*M+i];pico=[i*CEL-TAM/2,j*CEL-TAM/2]}
{const y=ph-5;aplana(...pico,15,.35,y);locais.push({t:'templo',n:'Templo do Pico',x:pico[0],z:pico[1],y,r:18})}
{const q=ilh[0];const y=Math.max(4,altura(q.x,q.z));aplana(q.x,q.z,9,.2,y);locais.push({t:'farol',n:'Farol Esquecido',x:q.x,z:q.z,y,r:10})}
for(let i=0;i<3;i++){const[x,z]=acha((x,z,h)=>h<5||h>62||!longe(x,z,135)?-1e6-Math.abs(h-20)-(longe(x,z,135)?0:1e5):-incl(x,z,9)*60-Math.abs(h-[14,24,38][i])*.35);const y=aplana(x,z,19);locais.push({t:'campo',n:['Acampamento da Mata','Acampamento do Vale','Acampamento da Serra'][i],x,z,y,r:21,i})}
for(let i=0;i<2;i++){const[x,z]=acha((x,z,h)=>h<14||!longe(x,z,120)?-1e6:h*.5-Math.abs(incl(x,z,8)-.25)*30);const y=aplana(x,z,8,.4);locais.push({t:'torre',n:['Vigia do Leste','Vigia do Oeste'][i],x,z,y,r:8,i})}
{const[x,z]=acha((x,z,h)=>h<6||h>40||!longe(x,z,95)?-1e6:-incl(x,z,8)*50+R()*4);const y=aplana(x,z,13,.3);locais.push({t:'pedras',n:'Círculo de Pedras',x,z,y,r:14})}
let ini=null;{const[x,z]=acha((x,z,h)=>{if(h<1.2||h>2.6||Math.hypot(x,z)>395||!longe(x,z,90))return-1e6;const c=locais[2];return-incl(x,z,6)*200-Math.hypot(x-c.x,z-c.z)*.12},16000);ini=[x,z]}
/* barco: água funda mais perto do começo */
let bar=null,bm=1e9;for(let a=0;a<6.28;a+=.1)for(let d=4;d<90;d+=2){const x=ini[0]+Math.cos(a)*d,z=ini[1]+Math.sin(a)*d,h=altura(x,z);if(h<-1.1&&h>-2.6&&d<bm){bm=d;bar=[x,z]}}bar=bar||[ini[0]+20,ini[1]];
/* normais + barro num mapa só */
const NO=new Uint8Array(M*M*4);for(let j=0;j<M;j++)for(let i=0;i<M;i++){const k=j*M+i,a=H[j*M+Math.max(0,i-1)],b=H[j*M+Math.min(N,i+1)],c=H[Math.max(0,j-1)*M+i],d=H[Math.min(N,j+1)*M+i];let x=a-b,y=CEL*2,z=c-d;const l=Math.hypot(x,y,z);NO[k*4]=(x/l*.5+.5)*255;NO[k*4+1]=(y/l*.5+.5)*255;NO[k*4+2]=(z/l*.5+.5)*255;NO[k*4+3]=terra[k]}
/* floresta */
await prog('Plantando a floresta');
const arv=[],ped=[],gd=new Map(),perto=(x,z,d)=>{const c=x>>3,r=z>>3;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)for(const q of gd.get((c+a)+','+(r+b))||[])if(Math.hypot(q[0]-x,q[1]-z)<d)return true;return false},reg=(x,z)=>{const k=(x>>3)+','+(z>>3);(gd.get(k)||gd.set(k,[]).get(k)).push([x,z])};
for(let q=0;q<46000&&arv.length<5200;q++){const x=(R()-.5)*900,z=(R()-.5)*900,h=altura(x,z);if(h<1.6||h>112)continue;const s=incl(x,z,2.5);if(s>.85)continue;if(locais.some(l=>Math.hypot(l.x-x,l.z-z)<l.r*1.05)||Math.hypot(ini[0]-x,ini[1]-z)<9)continue;const dn=fb(x*.0105+70,z*.0105,3);let t;if(h<4.6){if(R()>.16)continue;t=2}else{const mata=dn*3.1+.22;if(R()>lim(mata+.05,.018,.9))continue;t=h+n(x*.02,z*.02)*26>52?1:0;if(t===0&&R()<.1)t=3}if(perto(x,z,t===1?3:3.7))continue;reg(x,z);arv.push({x,y:h,z,t,e:.75+R()*.65,a:R()*6.283,c:R()})}
for(let q=0;q<9000&&ped.length<900;q++){const x=(R()-.5)*900,z=(R()-.5)*900,h=altura(x,z),s=incl(x,z,2.5);if(h<-3||R()>.12+s*.9+(h>70?.3:0))continue;if(locais.some(l=>Math.hypot(l.x-x,l.z-z)<l.r)||perto(x,z,2.4))continue;const e=.35+R()*R()*2.6;ped.push({x,y:h-e*.25,z,e,a:R()*6.283,b:R()*.6,t:R()*3|0,c:R()});if(e>1)reg(x,z)}
/* textura de ruído que se repete */
const RT=256,rt=new Uint8Array(RT*RT*4),r2=ruido(R);for(let j=0;j<RT;j++)for(let i=0;i<RT;i++){const u=i/RT,v=j/RT,f=(p,o)=>{let s=0,a=.5;for(let k=0;k<o;k++){s+=a*r2(u*p+k*0,v*p,p);p*=2;a*=.5}return s};const k=(j*RT+i)*4;let a=f(4,5)*.95+.5,b=f(16,4)*1.05+.5,c=1-Math.abs(f(8,4))*2.4;rt[k]=lim(a,0,1)*255;rt[k+1]=lim(b,0,1)*255;rt[k+2]=lim(c,0,1)*255;rt[k+3]=R()*255}
return{H,NO,altura,incl,locais,ini,bar,arv,ped,rt,RT,ilh,pico,R}}
