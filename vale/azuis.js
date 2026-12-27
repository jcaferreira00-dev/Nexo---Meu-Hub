/* Vale de Nim: os favores. Nenhum trava a história. Todos contam no domingo. */
import * as T from './three.module.min.js';
import {PES} from './historia.js?v=7';
const C_=Math.cos,S_=Math.sin,R=Math.random;
export function azuis(A,X){const{J,P,G,V,H,Z,INT,FALA,ALV,som,Mg,cena,esco,nota,obj,cartao,poe,plano,camLivre,espera,leva,conversa,v3,hal,cron,bark,giro,toque,LUG}=A,{f,I,IC,tiraI,setT,LR,casa,S}=X;
const az=()=>S().az||(S().az={}),ACH=[];
const item=(x,z,cor,rot,fn,y)=>{const h=y??Z.chao(x,z,H(x,z)+1.5)[0],m=new T.Mesh(new T.OctahedronGeometry(.22,0),new T.MeshLambertMaterial({color:cor})),a=hal('#7cc8ff',1.7);m.add(a);m.position.set(x,h+.55,z);m.castShadow=true;cena.add(m);ACH.push(m);const i=I(x,z,1.7,rot,()=>{tiraI(i);cena.remove(m);som.pega();Mg.solta2(v3(x,h+.6,z),16,'#bfe8ff',2);fn()});i.marca=[x,z,h+1.6];return i};
/* a pessoa escreve um vale para o Nim */
const vale=async(id,t)=>{az()[id]=9;som.sino(.35);await cartaoVale(t);A.salva();nota(`Vales da vila: ${feitos()}`,null,3)};
const cartaoVale=t=>f('o “'+t+'”');
const L=[
{id:'fila',q:'ramiro',d:1,n:'A fila da praça',
ini:async()=>{await f('r Tem uma fila na praça. Dá a volta.\nn Fila de quê?\nr Ninguém soube informar. Descobre.')},
monta(){const p=[[-14.6,-1],[-15.2,1.2],[-15.4,3.6]];['x7','x8','x9'].forEach((k,i)=>{poe(k,...p[i],[p[Math.max(0,i-1)][0],p[Math.max(0,i-1)][1]-1],'cansado');G[k].semOlhar=1});const a=az();const T_=['x Eu? Eu vi a fila e entrei.','x Estou aqui desde ontem. Deve ser bom.','x Fila? Que fila? Eu parei para amarrar o sapato.\n…\nx Eles estão aqui desde então?'];const k=['x9','x8','x7'][a.fila_||0];if(!k)return;FALA[k]=async()=>{J.quemX=k;await f('n Essa fila é de quê?\n'+T_[a.fila_||0]);J.quemX=null;a.fila_=(a.fila_||0)+1;if(a.fila_>=3)a.fila=2;re()}},
alvo:()=>{const k=['x9','x8','x7'][az().fila_||0];return k&&G[k].vis?[G[k].x,G[k].z,G[k].y+1.9]:null},
fim:async()=>{await f('r E então?\nn Não é de nada. O primeiro parou para amarrar o sapato.\nr …\nr Eu ia entrar nela na folga.');await vale('fila','Vale 1 porta aberta. Ramiro.')}},
{id:'agua',q:'teo',d:1,n:'Água tratada',
ini:async()=>{await f('t Quer um favor bem pago? Não é bem pago.\nt Enche três garrafas no lago. Eu faço o resto.\nn Que resto?\nt O rótulo.')},
monta(){const a=az(),p=[[-55,35.1],[-58,36.2],[-61,37.3]][a.agua_||0];if(p)this.i=item(...p,'#7cc8f0','Encher a garrafa',()=>{a.agua_=(a.agua_||0)+1;nota(`Garrafas: ${a.agua_} de 3`);if(a.agua_>=3)a.agua=2;re()},.7)},
alvo(){return this.i&&this.i.marca},
fim:async()=>{const r0=['Pura','Do lago, com carinho','Edição limitada'];await f('t Agora o rótulo. O que a gente escreve?');const r=await esco(r0);J.quemX='x4';await f(`o “${r0[r]}.”\nx Qual a diferença para a do lago?\nt Esta tem rótulo.\nx Me vê duas.`);J.quemX=null;await vale('agua','Vale 1 desconto de verdade. Téo.')}},
{id:'nair',q:'nair',d:2,n:'Bom dia, Nair',
ini:async()=>{await f('n Bom dia, Nair.\ni Bom dia.\ni …\ni Você é o primeiro este ano.\nn Mas já é o fim do ano.\ni É.\no Nim resolve arrumar mais cinco.')},
quem:['lia','teo','marta','alba','vasco'],
fala:{lia:'n A Nair limpa a sua calçada. Dá bom-dia para ela?\nl Nair? Que nome lindo! É novo?\nl BOM DIA, NAIR!',teo:'n Dá bom-dia para a Nair?\nt De graça?\n…\nt Bom dia, Nair.\nt Que sensação estranha.',marta:'n Dá bom-dia para a Nair?\nm Bom dia, Nair! Desculpa a pressa, Nair!',alba:'n Dá bom-dia para a Nair?\na Bom dia, minha filha! Entra para tomar um café!',vasco:'n Dá bom-dia para a Nair?\nv Declaro bom o dia da senhora Nair!'},
monta(){const a=az();for(const k of this.quem)if(!a['bd_'+k]&&G[k].vis&&FALA[k]&&FALA[k].pad){const v=async()=>{await f(this.fala[k]);a['bd_'+k]=1;const n=this.quem.filter(k=>a['bd_'+k]).length;nota(`Bons-dias: ${n} de 5`);if(n>=5)a.nair=2;re()};FALA[k]=v}},
alvo(){const a=az(),k=this.quem.filter(k=>!a['bd_'+k]&&G[k].vis).sort((x,y)=>dq(x)-dq(y))[0];return k?[G[k].x,G[k].z,G[k].y+G[k].alt+.6]:null},
fim:async()=>{await f('i Hoje cinco pessoas me deram bom-dia.\n…\ni Na quinta eu não soube o que responder.\nn Você respondeu o quê?\ni “Igualmente.” Foi horrível. Foi ótimo.');await vale('nair','Vale 1 chave qualquer. Nair.')}},
{id:'radio',q:'alba',d:2,n:'Quase novo',
ini:async()=>{await f('a Jogaram este rádio fora porque era do mês passado.\na Faltam três peças. Devem estar por aí. Jogam tudo por aí.')},
monta(){const a=az(),p=[[-26,-26],[34,-15],[-38,23]][a.radio_||0];if(p)this.i=item(...p,'#e9b44c','Pegar a peça',()=>{a.radio_=(a.radio_||0)+1;nota(`Peças do rádio: ${a.radio_} de 3`);if(a.radio_>=3)a.radio=2;re()})},
alvo(){return this.i&&this.i.marca},
fim:async()=>{som.ruido(1800,1.6,.12,'bandpass',900);await f('a Agora sim. Ouve.\n…');[523,659,784,659,880].forEach((n,i)=>som.nota(n,.5,.05,'sine',i*.35));await espera(2);await f('o Uma música que ninguém conhece. Uma voz fala de trânsito.\nn Que estação é essa?\na Não tem no mapa. Deve ser de longe.\nn Longe onde?\na …\na Não tem longe, aqui.');await vale('radio','Vale 1 conserto, do que for. Alba.')}},
{id:'brinq',q:'cisco',d:3,n:'Vinte e seis brinquedos',
ini:async()=>{await f('c Este é o ioiô que canta. Este é o robô que dorme. Este eu não sei.\nn Qual é o seu preferido?\nc Adivinha.');const o=['O robô que dorme','O ioiô que canta','A caixa'];for(;;){const r=await esco(o);if(r===2)break;await f(['c Ele dorme. É só isso que ele faz.','c Ele canta sempre a mesma parte.'][r])}await f('c Como você sabia?\nn A caixa cabe a gente dentro.\nc Cabe dois.');await vale('brinq','Vale 1 lugar na caixa. Cisco.');return 1},monta(){},alvo:()=>null},
{id:'botao',q:'lia',d:3,n:'Pular anúncio',
ini:async()=>{await f('l Tem um anúncio na minha parede que não desliga.\nl Tem um botão de fechar. Só que ele foge.')},
monta(){const c=casa('lia'),a=hal('#ff6aa0',1.5),b=new T.Mesh(new T.CylinderGeometry(.34,.34,.12,20).rotateX(Math.PI/2),new T.MeshLambertMaterial({color:'#e8588a'}));b.add(a);cena.add(b);ACH.push(b);this.b=b;this.t=0;b.position.set(c.px+2,H(c.px,c.pz)+1.1,c.pz+2);this.d=0},
passo(dt){const b=this.b;if(!b||J.modo!=='jogo')return;const p=b.position,D=Math.hypot(p.x-P.x,p.z-P.z),c=casa('lia');b.rotation.y+=dt*2;p.y=H(p.x,p.z)+1.1+S_(J.t*3)*.1;if(D<6&&P.v<.4){this.t+=dt;if((this.t*1|0)!==this.d){this.d=this.t|0;const m=['“Você sabia que…”','“…noventa por cento das pessoas…”','“…não chegam até aqui?”','“Fique até o fim.”','“Quase lá.”','“Obrigado por ouvir.”'];if(this.d%2===1&&m[this.d>>1])nota(m[this.d>>1],null,1.8)}if(this.t>11){this.b=null;az().botao=2;cena.remove(b);som.acende();re()}}else if(D<2.6){const a=Math.atan2(p.z-P.z,p.x-P.x)+(R()-.5)*1.6;p.x=c.px+Math.max(-7,Math.min(7,p.x+C_(a)*3.4-c.px));p.z=c.pz+Math.max(-7,Math.min(7,p.z+S_(a)*3.4-c.pz));som.nota(700,.12,.05,'sine',0,1100);this.t=0;this.d=0;if(!this.av){this.av=1;nota('O botão foge de quem corre',null,2.6)}}else if(D>6)this.t=0},
alvo(){return this.b?[this.b.position.x,this.b.position.z,this.b.position.y+.7]:null},
fim:async()=>{await f('l Parou! Como você fez?\nn Fiquei parado e ouvi até o fim.\nl Até o FIM?\n…\nl O que tinha no fim?\nn “Obrigado por ouvir.”\nl Que educado.');await vale('botao','Vale 1 segredo. Lia.')}},
{id:'fita',q:'vasco',d:4,n:'Inauguração',
ini:async()=>{await f('v Preciso da sua ajuda, cidadão. Ontem eu inaugurei uma coisa.\nn O quê?\nv É esse o problema. Procure no píer. Eu sempre passo no píer.')},
monta(){this.i=item(V.pier.x+2.4,V.pier.z-.8,'#e8506a','Pegar',()=>{az().fita=2;re()},.7)},alvo(){return this.i&&this.i.marca},
fim:async()=>{await f('n Achei isto.\nv A fita!\nn E o que estava atrás dela?\nv Atrás?\n…\nv Era a fita. Eu inaugurei a fita.\nn Ficou bonita.\nv Ficou, não ficou?');await vale('fita','Vale 1 discurso curto. Vasco.')}},
{id:'nota',q:'zeca',d:4,n:'Nota máxima',
ini:async()=>{await f('z Três pacotes! Três! Você corre?\nn Corro.\nz Então corre! Eu dou nota!');az().nota_=0},
casas:['x1','x4','quirino'],
monta(){const a=az(),n=this.casas[a.nota_||0];if(!n)return;const c=casa(n);this.i=I(c.px,c.pz,2.4,'Entregar o pacote',()=>{tiraI(this.i);som.pega();a.nota_=(a.nota_||0)+1;nota(['“Eu pedi isso?”','“Chegou! …O que é?”','“Pode deixar no monte.”'][a.nota_-1],null,2);if(a.nota_>=3)a.nota=2;re()});this.i.marca=[c.px,c.pz,H(c.px,c.pz)+2.6]},alvo(){return this.i&&this.i.marca},
fim:async()=>{await f('z Quatro.\nn De cinco? Eu entreguei tudo.\nz Cinco eu não dou para ninguém.\nn Quem te deu quatro?\nz …\nz Ninguém nunca me deu quatro.');await vale('nota','Vale 5 estrelas. Zeca.')}},
{id:'subst',q:'teo',d:5,n:'O substituto',
ini:async()=>{await f('n Quem gelava as garrafas antes?\nt Um rapaz. Grande. Mão boa.\nn O que aconteceu?\nt Um dia não veio.\nn E você foi atrás?\nt Fui.\nn Dele?\nt De uma geladeira.\n…\nt Falando assim, fica feio.\nn Fica.\nt O nome dele era Oto. Se encontrar, diz que sobrou uma garrafa dele aqui.');await vale('subst','Vale 1 pedido de desculpa. Téo.');return 1},monta(){},alvo:()=>null},
{id:'cor',q:'quirino',d:6,n:'Dezoito azuis',
ini:async()=>{await f('q Tenho dezoito azuis. Todo mundo elogia o do meio-dia.\nn E qual é o seu?\nq Adivinha. São três chances.');for(;;){const r=await esco(['O azul das nove','O do fim da tarde','O da noite']);if(r===1)break;await f(['q Esse é o do escritório.','q Esse eu faço no escuro. Nem sei se é azul.'][+(r===2)])}const h=J.h;J.hv=2;J.hA=17.7;plano(...camLivre([P.x-3,P.y+1.5,P.z+4],[P.x,P.y+1,P.z],[P.x,P.y+.9,P.z]),44);await espera(3.4);await f('q O do fim da tarde. Nem é azul.\nn Por que esse?\nq É o único que eu pinto sozinho. Ninguém pediu.\n…\nn Está bonito hoje.\nq Hoje eu caprichei. Tinha gente olhando.');J.hA=h;await vale('cor','Vale 1 fim de tarde. Quirino.');return 1},monta(){},alvo:()=>null},
{id:'gelo',q:'teo',d:9,n:'Garrafas geladas',
ini:async()=>{await f('t Essa mão… você também gela?\nn Aprendi com o meu irmão.\nt Quatro garrafas. Por favor.\n…\nt Eu falei “por favor”?')},
monta(){const t=V.teo,g=t.g,a=az();for(let i=0;i<4;i++){const x=t.x+C_(g)*2.6+S_(g)*(i-1.5)*1.1,z=t.z-S_(g)*2.6+C_(g)*(i-1.5)*1.1,y=H(x,z),m=new T.Mesh(new T.CylinderGeometry(.13,.16,.6,14),new T.MeshLambertMaterial({color:'#7ac08a'}));m.position.set(x,y+.32,z);m.castShadow=true;cena.add(m);ACH.push(m);let on=1;ALV.push({x,y:y+.4,z,r:1,cor:'azul',on:()=>on,f:()=>{on=0;m.material.color.set('#cfeeff');m.scale.setScalar(1.1);this.n=(this.n||0)+1;nota(`Geladas: ${this.n} de 4`);if(this.n>=4){this.n=0;a.gelo=2;setT(.6,re)}}})}this.n=0},
alvo:()=>[V.teo.x+C_(V.teo.g)*2.6,V.teo.z-S_(V.teo.g)*2.6,H(V.teo.x,V.teo.z)+1.8],
fim:async()=>{await f('t Quanto eu te devo?\nn Nada.\nt …\nt Nada quanto?\nn Leva uma para o Oto.\no Téo separa a garrafa mais gelada. Não cola rótulo.');await vale('gelo','Vale 1 garrafa, sem rótulo. Téo.')}}];
const dq=k=>Math.hypot(G[k].x-P.x,G[k].z-P.z),feitos=()=>L.filter(q=>az()[q.id]===9).length,nomes=()=>[...new Set(L.filter(q=>az()[q.id]===9).map(q=>q.q))],ativos=()=>L.filter(q=>{const v=az()[q.id];return v===1||v===2}),livre=()=>{const v=new Set(ativos().map(q=>q.q)),l=[];if(ativos().length<3)for(const q of L)if(!az()[q.id]&&q.d<=S().d&&!v.has(q.q)&&G[q.q].vis){v.add(q.q);l.push(q)}return l};
const limpa=()=>{for(const m of ACH)cena.remove(m);ACH.length=0;for(const q of L){q.i=null;q.b=null}};
const re=()=>setT(.05,()=>{if(J.modo==='jogo')J.reAz=1;else J.reAz=1});
function monta(){limpa();if(J.dentro||J.pararam)return;for(const q of ativos()){if(az()[q.id]===1)q.monta()}for(const q of[...ativos().filter(q=>az()[q.id]===2),...livre()]){const g=FALA[q.q];if(g&&!g.pad)continue;const id=q.id;FALA[q.q]=async()=>{if(az()[id]===9||az()[id]===1){const p=X.pad(q.q);return p&&p()}if(az()[id]===2){await q.fim();re();return}const fim=await q.ini();if(!fim){az()[id]=1;nota('Favor: '+q.n,null,2.6);A.salva()}re()};FALA[q.q].az=q}}
const FV={passo(){},lista:()=>ativos().map(q=>q.n+(az()[q.id]===2?' (volte e conte)':'')),estado:k=>FALA[k]&&FALA[k].az?1:0,alvo(){if(J.dentro)return null;const l=[];for(const q of ativos()){const a=az()[q.id]===2?(G[q.q].vis?[G[q.q].x,G[q.q].z,G[q.q].y+G[q.q].alt+.6]:null):q.alvo();if(a)l.push(a)}return l.sort((a,b)=>Math.hypot(a[0]-P.x,a[1]-P.z)-Math.hypot(b[0]-P.x,b[1]-P.z))[0]||null}};
return{FV,monta,feitos,nomes,total:L.length,L,az,passo(dt){for(const q of ativos())q.passo&&az()[q.id]===1&&q.passo(dt);if(J.reAz&&J.modo==='jogo'){J.reAz=0;/* refaz só as falas e os pontos azuis */for(const q of L)if(q.i)tiraI(q.i);for(const k in FALA)if(FALA[k].az||!FALA[k].pad&&nairV(k))FALA[k]=X.pad(k);monta()}},abertos:()=>{const l=L.filter(q=>az()[q.id]===9);return l.length?l.map(q=>`Vale guardado: ${q.n}, de ${PES[q.q].nome}.`):[]}};
function nairV(k){return L[2].quem.includes(k)&&!FALA[k].hist}}
