/* Segunda-feira: o que cada um sabe e o que cada um quer em troca. (João: pare aqui e vá jogar.) */
import * as T from '../lume/three.module.min.js';
const S_=Math.sin,C_=Math.cos,PI=Math.PI;
/* quando ele está igualzinho a quem está na frente */
export const IGUAL={
quirino:['q Ora. Até o chapéu.\nq Gente como a gente. Fala, fala.','q Olha eu aí de novo.'],
cisco:['c Por que você tá de mim?\nn Achei que você ia gostar.\nc Eu gosto. Mas eu já tenho eu.','c Fala com a sua cara. Eu escuto melhor.'],
vasco:['v Excelência! Que porte. Que cartola.\nv Com o senhor dá para conversar.','v Caríssimo colega!'],
alba:['a Engraçado. Parece que estou falando com o espelho.\na E ele responde melhor do que eu.','a Você é de casa.'],
teo:['t Epa. Um profissional do ramo.\nt Para colega eu faço por fora.','t Fala, sócio.'],
lia:['l AMIGA. Essas orelhas!\nl Finalmente alguém que me entende.','l Amiga!'],
ramiro:['r …\nr Bom porte. Você é dos nossos.','r Colega.'],
marta:['m Nossa. Por um segundo eu achei que tinha ido descansar.','m Cansado também, né?'],
zeca:['z Você também é do corre! Eu sabia, eu sabia!','z Fala, parceiro, fala rápido!'],
nair:['i …\ni Ninguém nunca quis parecer comigo.','i Oi, eu.']};
/* sexta-feira: concordam com quem é igual */
export const APOIO={marta:'m Que absurdo! Eu vou. Claro que eu vou.\nm …Amanhã é sábado, né? Eu vejo.',alba:'a Coitadinho! Conta comigo, viu? Para tudo.',teo:'t Colega ajuda colega! Me procura segunda.',lia:'l Amiga, eu tô ARRASADA. Vou falar disso com todo mundo.',ramiro:'r Errado isso. Muito errado. Nós somos contra.',vasco:'v O senhor tem o meu total apoio. Total!',cisco:'c Tá.',quirino:'q É uma vergonha. Eu assino embaixo. Cadê o papel?',zeca:'z Tamo junto! Tamo junto tamo junto tamo junto!',nair:'i Eu queria poder ajudar.'};
/* quem já é amigo de verdade não cobra */
const AMIGO={teo:'n Quanto é?\nt Quanto é o quê?\nt Ah. Nada.\nt …Que sensação esquisita.',lia:'n Quer que eu fale alguma coisa boa antes?\nl Não precisa. Fica aí.',ramiro:'n O que você quer em troca?\nr Nada.\nr Não tem campo para isso no formulário.',alba:'n Quer que eu faça alguma coisa antes?\na Quero que você sente. Eu conto.',zeca:'n Tem alguma entrega?\nz Não. Tô sentado. Pergunta.',quirino:'n Quer que eu sente antes?\nq Você já andou comigo. Vale para sempre.',nair:'n E o que você quer em troca?\ni Você perguntou o meu nome. Tá pago faz tempo.'};
/* k: chave · d/ate: dias · ig: jeito de contar para o igual · pede/ops/nao: o preço · tipo e onde do favor · info: o que sabe · t: como fica no caderno */
export const FAV={
vasco:[{k:'v0',d:1,ate:5,se:(s,na)=>na&&!s.fl.sanf&&(s.d>1||s.p>=3),ig:'v Entre nós, de cartola para cartola:',
pede:'n O senhor conhece bem as pessoas daqui?\nv Conheço todas. É um trunfo.\nv Mas informação passa pelo protocolo. E o protocolo passa por mim.\nv Perdi a tesoura da fita. Deve estar no píer. Eu inaugurei o píer três vezes.',ops:['Eu busco.','Deixa para lá.'],nao:'v Então o assunto está em análise.',
f:{t:'pega',obj:'tesoura',q:'A tesoura do Doutor Vasco, no píer',acha:'n Uma tesoura enorme. Nunca cortou nada além de fita.'},lembra:'v A tesoura, meu filho. Sem tesoura não há progresso.',
volta:'n A tesoura.\nv A TESOURA! O vale agradece. Eu agradeço, que é a mesma coisa.\nv O que era mesmo que o senhor queria?\nn Saber das pessoas.',
info:'v O Ramiro tocava sanfona nos meus comícios. Era lindo. Ninguém ouvia o discurso.\nv Um dia a sanfona foi parar no lago, perto da ilhota.\nv Pergunte da música. Ele vai negar.',t:'O Ramiro tocava sanfona. Ela está no lago, perto da ilhota. Perguntar da música.'},
{k:'v1',d:3,ate:5,se:(s,na)=>na,ig:'v Uma cartola dessas merece saber.',
pede:'n O senhor viu cair alguma coisa do céu?\nv Vi. Mas não posso declarar assim, a seco. Um pronunciamento pede aplauso.',ops:['Aplaudir.','Não, obrigado.'],nao:'v Então nada consta.',
f:{t:'ja',faz:'aplauso'},info:'v Caiu um objeto azul atrás da Fornalha. Já mandei cercar.\nn Cercaram?\nv Mandei.',c:[5],t:'Um caco do céu atrás da Fornalha.'}],
teo:[{k:'t0',d:2,ate:5,se:s=>s.d>2||s.p>=1,ig:'t Sapo não cobra de sapo. Encosta aqui.',
pede:'n Você sabe onde caíram os outros pedaços?\nt Sei. É o meu outro negócio.\nt A sombra é uma ficha. A informação são duas.',ops:['Pagar (2 fichas)','Não, obrigado.'],nao:'t Curiosidade não paga aluguel.',
f:{t:'ja',faz:'paga'},info:'t Tem um na beira do lago, para o lado do campo das flores. E outro no meio do caminho entre o campo e a Fornalha.\nt Eu ia buscar. Mas aí, quem cuida da falta?',c:[0,1],t:'Dois cacos do céu: um entre o lago e o campo das flores, outro entre o campo e a Fornalha.'},
{k:'t1',d:3,ate:5,se:s=>!s.la.lia,ig:'t De sapo para sapo.',
pede:'n E de gente, você sabe alguma coisa?\nt Gente é mais caro.\nt Meu gelo virou água. Água eu não vendo: tem um lago inteiro de concorrência.',ops:['Eu gelo.','Que pena.'],nao:'t Que pena mesmo. Pena eu tenho para vender.',
f:{t:'gelo',q:'Magia azul no balde do Téo'},lembra:'t O balde tá ali. Derretido. Igual ao meu lucro.',
volta:'t Gelo! Com esse sol! Você sabe o que é isso?\nn Frio?\nt Falta!',
info:'t A Lia. De noite ela vai para o píer, sozinha. Sem lenço.\nt Nunca vendi nada para ela lá. Nem tentei.',t:'De noite, a Lia fica sozinha no píer, sem lenço.'}],
lia:[{k:'l0',d:1,ate:5,se:s=>!s.la.alba&&(s.d>1||s.p>=2),ig:'l Com quem tem orelha a gente fala de verdade.',
pede:'n Você sabe de todo mundo, né?\nl Só o que combina com o quê.\nl Faz uma coisa por mim? Diz para a Dona Alba que roxo vem aí. Vai com aquele vestido dela.',ops:['Eu digo.','Agora não.'],nao:'l Tá. Mas é urgente. Mais ou menos.',
f:{t:'recado',para:'alba',q:'Um recado da Lia para a Dona Alba'},entrega:'n A Lia mandou dizer que roxo vem aí. Que combina com o vestido.\na Esse vestido é roxo há quarenta anos, meu filho.\na Diz para ela que uma hora tudo combina.',
lembra:'l Já falou com a Dona Alba?',volta:'n Ela disse que o vestido é roxo há quarenta anos.\nl Quarenta! Ela tá tão na frente que deu a volta.',
info:'l Ela tem vergonha de usar à toa. Mas se tocar música numa sexta, eu aposto.\nl Só não elogia. Todo mundo elogia. Pergunta.',t:'Dona Alba talvez use o vestido numa sexta com música. Não elogiar: perguntar.'},
{k:'l1',d:3,ate:5,ig:'l Amiga, chega mais.',
pede:'n Você viu alguma coisa diferente por aí?\nl Vi. Mas antes fala uma coisa boa de mim. Rápido.',ops:['Você lembra o nome de todo mundo.','Essa cor ficou ótima.'],sim:['l …\nl Ninguém nunca falou essa.','l Eu sei! Obrigada! Todo mundo falou!'],
f:{t:'ja'},info:'l Tem uma coisa azul brilhando depois do campo das flores. Bem no fim, depois de tudo.\nl Azul! Fora da semana do azul! Um absurdo. Lindo.',c:[7],t:'Um caco do céu depois do campo das flores.'}],
ramiro:[{k:'r0',d:1,ate:4,se:s=>(s.pes.marta||0)>=2&&!s.la.marta&&!s.fl.marta,ig:'r Vou falar uma vez. Porque é você.',
pede:'n Você conhece a Marta?\nr Aqui a gente não conhece. Aqui a gente confere.\nr Meu braseiro apagou. Sem café eu não converso.',ops:['Eu acendo.','Fica para depois.'],nao:'r Fica.',
f:{t:'fogo',q:'Magia vermelha no braseiro do Ramiro'},lembra:'r Braseiro.',volta:'r Quente.\n…\nr Tá bom. Conversa.',
info:'r A Marta pede a mesma coisa toda semana. Sair às quatro na quinta. Por causa de uma pipa.\nr Eu nego. É a norma.\nr Se alguém ficasse no lugar dela, eu não ia reparar. Eu confiro lenço, não cara.',t:'Quinta, às quatro, o Cisco solta pipa. Se alguém cobrir o turno da Marta, o Ramiro não repara.'},
{k:'r1',d:4,ate:5,ig:'r Entre encarregados.',
pede:'n Caiu alguma coisa do céu por aqui?\nr Caiu. E sumiu o meu apito. Um pelo outro.',ops:['Eu acho o apito.','Agora não.'],nao:'r Então não vi nada.',
f:{t:'pega',obj:'apito',q:'O apito do Ramiro, perto da cerca da Fornalha',acha:'n Um apito. Cabe a minha mão dentro.'},lembra:'r O apito. Sem ele ninguém sabe a hora de parar.\nn E com ele?\nr Também não.',
volta:'r Esse.\n…\nr Tava mais quieto sem ele.',info:'r Um pedaço azul. Descendo da Fornalha, do lado do campo.\nr Fora da cerca. Fora da cerca não é comigo.',c:[8],t:'Um caco do céu descendo da Fornalha, para o lado do campo.'}],
alba:[{k:'a0',d:1,ate:5,se:s=>!s.la.quirino&&s.fl.qui!==1,ig:'a Que bom conversar com alguém da minha idade.',
pede:'n A senhora conhece todo mundo aqui?\na De janela, conheço.\na Eu conto. Mas me ajuda com o tapete? Meu braço não bate mais como antes.',ops:['Eu bato.','Depois.'],nao:'a Depois. Tudo aqui é depois.',
f:{t:'tapete',q:'Bater o tapete da Dona Alba com o rabo'},lembra:'a O tapete, meu filho. Três batidas boas.',volta:'a Olha a cor dele! Eu jurava que era cinza.',
info:'a O Quirino fala desse lago há quarenta anos. Nunca foi.\na Não é preguiça. É que ninguém anda no passo dele.',t:'O Seu Quirino só chega ao lago se alguém for no passo dele.'},
{k:'a1',d:3,ate:5,se:s=>s.d>3||s.p>=1,ig:'a De espelho para espelho.',
pede:'n O seu marido olhava para cima, né?\na Todo dia. Eu conto. Mas me traz uma flor do campo? A do vaso é de pano.',ops:['Eu trago.','Outro dia.'],nao:'a Outro dia. A de pano espera.',
f:{t:'pega',obj:'flor',q:'Uma flor do campo para a Dona Alba',acha:'n Essa aqui tava olhando para mim.'},lembra:'a Uma flor só. De verdade.',volta:'a De verdade. Vai murchar.\nn E isso é ruim?\na Não. Eu tinha esquecido.',
info:'a Ele acordava antes do sol, só para ouvir. Dizia que fazia barulho.\nn Que barulho?\na De móvel arrastando.\na Todo mundo ria dele. Eu também ri.',t:'O marido da Dona Alba dizia que o sol faz barulho antes de nascer. De móvel arrastando.'}],
quirino:[{k:'q0',d:1,ate:4,se:s=>!s.la.nair,ig:'q Gente da minha idade não tem pressa de me ouvir acabar.',
pede:'n O senhor sabe de alguma coisa?\nq De quarenta anos para cá, de tudo.\nq Mas hoje todo mundo pergunta em pé. Senta.',ops:['Sentar um pouco.','Estou com pressa.'],nao:'q É. Tá todo mundo.',
f:{t:'ja',faz:'senta'},info:'q De noite, nos fundos da Fornalha, tem uma moça que varre. Nove anos.\nq Ela dá boa-noite para a vassoura.\nq Pergunta o nome dela. Eu só fui perceber que não perguntei quando já tava em casa.',t:'Tem uma moça que limpa os fundos da Fornalha. Ninguém nunca perguntou o nome dela.'},
{k:'q1',d:4,ate:5,ig:'q Velho com velho não precisa de assunto.',
pede:'n O senhor viu algum pedaço do céu por aí?\nq Vi. Mas me responde uma coisa antes. Do que você gosta?',ops:['De pular.','Do meu irmão.','Não sei.'],sim:['q Boa. Dá para fazer sozinho e é de graça.','q Então vai atrás.','q Eu também respondi isso. Com setenta anos.'],
f:{t:'ja'},info:'q Dois. Um na ilha do lago, outro na margem de lá.\nq Pedra que cai na água quase não faz barulho. A gente que repara.',c:[3,9],t:'Dois cacos do céu no lago: um na ilha, outro na margem de lá.'}],
cisco:[{k:'c0',d:1,ate:5,se:s=>!s.la.teo&&(s.d<4||s.la.cisco),livre:'n Você sabe de mais alguma coisa?\nc Sei um monte.\nn E o que você quer para contar?\nc Como assim?\n…\nc Você perguntou, ué. Eu conto.',
info:'c O Téo conta lâmpada de noite. Eu vejo da janela. Ele conta duas mil e começa de novo.\nc Acho que é medo.',t:'O Téo conta duas mil lâmpadas toda noite. O Cisco acha que é medo.'},
{k:'c1',d:3,ate:5,se:s=>s.d===3?s.p>=5:s.la.cisco,livre:'c Adivinha o que eu vi no bosque.\nn O que você quer em troca?\nc Você ficou estranho.',
info:'c Um pedaço de céu! Bem no fundo, depois do balanço. Tava cochichando.',c:[6],t:'Um caco do céu no fundo do bosque, depois do balanço.'}],
zeca:[{k:'z0',d:2,ate:5,se:s=>(s.d>2||s.p>=3)&&s.fl.zeca!==1,ig:'z Do corre para o corre: presta atenção que eu falo uma vez só.',
pede:'n Você passa por todo canto. Viu alguma coisa caída?\nz Vi vi vi. Mas perdi a minha roda reserva na estrada da Fornalha. Se você acha a roda, eu acho tempo.',ops:['Eu procuro.','Não posso.'],nao:'z Ninguém pode! Tudo bem! Tchau!',
f:{t:'pega',obj:'roda',q:'A roda do Zeca, na estrada da Fornalha',acha:'n Rolou até aqui sozinha. Devia estar cansada também.'},lembra:'z A roda! Estrada da Fornalha! É redonda!',volta:'z Minha roda! Você é cinco estrelas. Quer dizer, quatro e nove.',
info:'z Um pedaço azul perto do caminho do bosque. E outro logo que sai da vila, antes da subida.\nz Não parei para ver. Eu não paro.',c:[2,4],t:'Dois cacos do céu: um no caminho do bosque, outro na saída da vila, antes da subida.'}],
nair:[{k:'n0',d:5,ate:5,se:s=>s.p===0,ig:'i Lá do alto da chaminé dá para ver tudo.',amigo:1,
pede:'n Você viu algum pedaço do céu, lá do alto da chaminé?\ni Vi dois.\nn E o que você quer para me contar?\n…\ni Pode pedir?\nn Acho que pode.\ni Um bom-dia.',ops:['Bom dia, Nair.'],sim:['i …\ni Bom dia.'],
f:{t:'ja'},info:'i Um de cada lado do campo das flores. Brilham quando apagam a Fornalha.',c:[10,11],t:'Dois cacos do céu, um de cada lado do campo das flores.'}]};
export function favores(A,X){const{G,V,P,J,H,INT,ALV,U,cena,som,nota,esco,ficha,salva,espera,bark,poeira,v3,Z,hal,Mg,ladoFix}=A,{f,igual,na,naoMexe}=X,S=()=>A.S(),fv=()=>S().fv||(S().fv={});
const lam=c=>new T.MeshLambertMaterial({color:c}),grupo=(...l)=>{const g=new T.Group();for(const[ge,c,p=[0,0,0],r=[0,0,0]]of l){const m=new T.Mesh(ge,typeof c==='string'?lam(c):c);m.position.set(...p);m.rotation.set(...r);m.castShadow=true;g.add(m)}g.visible=false;cena.add(g);return g},bx=(a,b,c)=>new T.BoxGeometry(a,b,c),ci=(a,b,h,n=14)=>new T.CylinderGeometry(a,b,h,n),to=(a,b,n=22)=>new T.TorusGeometry(a,b,8,n);
/* coisas de pegar */const O={tesoura:grupo([bx(.09,.9,.05),'#e6ecef',[.10,.32,0],[0,0,-.22]],[bx(.09,.9,.05),'#cfd8dd',[-.10,.32,.03],[0,0,.22]],[to(.15,.045),'#e9b44c',[.17,-.24,0]],[to(.15,.045),'#e9b44c',[-.17,-.24,.03]]),apito:grupo([ci(.17,.17,.20),'#e9b44c',[0,0,0],[PI/2,0,0]],[bx(.34,.12,.18),'#e9b44c',[.22,.11,0]],[to(.08,.02),'#c23a2a',[-.18,.12,0]]),roda:grupo([to(.24,.09),'#3a4048'],[ci(.12,.12,.12),'#e9b44c',[0,0,0],[PI/2,0,0]]),flor:grupo([ci(.025,.03,.62),'#4f9a44',[0,0,0]],[new T.SphereGeometry(.10,12,8),'#ffd24a',[0,.36,0]],...[...Array(7)].map((_,i)=>[new T.SphereGeometry(.11,10,6),'#7a6af0',[C_(i*PI/3.5)*.18,.36,S_(i*PI/3.5)*.18]]))};for(const k in O)O[k].add(hal('#ffd27a',2.0));
/* balde, braseiro e tapete */const agua=lam('#4fa6d8'),gel=new T.Group(),balde=grupo([ci(.36,.27,.52,18),'#c9d3d8',[0,.26,0]],[to(.36,.025,24),'#8a98a0',[0,.52,0],[PI/2,0,0]],[ci(.32,.32,.02,18),agua,[0,.47,0]]);for(let i=0;i<6;i++){const m=new T.Mesh(bx(.22,.22,.22),new T.MeshLambertMaterial({color:'#dff4ff',emissive:'#3f86b4',emissiveIntensity:.35}));m.position.set(C_(i*1.9)*.15,.52+(i%3)*.09,S_(i*1.9)*.15);m.rotation.set(i,i*2,i*.7);m.castShadow=true;gel.add(m)}gel.visible=false;balde.add(gel);
const bras=new T.MeshBasicMaterial({color:'#3a2c26'}),brase=grupo([ci(.44,.30,.42,16),'#4a4048',[0,.52,0]],[to(.44,.035,24),'#6a5a60',[0,.73,0],[PI/2,0,0]],[ci(.39,.39,.05,16),bras,[0,.70,0]],...[0,1,2].map(i=>[ci(.03,.03,.5,6),'#4a4048',[C_(i*2.1)*.26,.2,S_(i*2.1)*.26]]),[ci(.13,.15,.24,14),'#d8604a',[0,.88,0]]),brH=hal('#ff8a3a',2.6);brH.position.y=.9;brH.visible=false;brase.add(brH);
const tapC=[new T.Color('#8a8078'),new T.Color('#d8405e')],tapM=lam('#8a8078'),tap=grupo([ci(.05,.05,2.3,8),'#8a5a3a',[0,1.72,0],[PI/2,0,0]],[ci(.06,.07,1.9,8),'#8a5a3a',[0,.82,1.12]],[ci(.06,.07,1.9,8),'#8a5a3a',[0,.82,-1.12]]),pano=new T.Mesh(new T.PlaneGeometry(1.75,1.35,10,8).rotateY(PI/2).translate(0,-.67,0),tapM);tapM.side=T.DoubleSide;pano.position.y=1.72;pano.castShadow=true;tap.add(pano);for(const k of[-1,1]){const m=new T.Mesh(new T.PlaneGeometry(1.75,.10).rotateY(PI/2),new T.MeshLambertMaterial({color:'#e9b44c',side:T.DoubleSide}));m.position.set(k*.012,-1.15,0);pano.add(m)}
let bt=0,sac=0;const at=(a,b)=>V.noForn(a,b),r=V.rede,ON={tesoura:()=>[V.pier.x-C_(V.pier.g)*3.4+S_(V.pier.g)*.35,V.pier.z+S_(V.pier.g)*3.4+C_(V.pier.g)*.35],apito:()=>at(24.5,-9.5),roda:()=>[45,-25.5],flor:()=>[21,82],gelo:()=>[V.teo.x+C_(V.teo.g)*.75-S_(V.teo.g)*2.75,V.teo.z-S_(V.teo.g)*.75-C_(V.teo.g)*2.75],fogo:()=>at(21.9,4.7),tapete:()=>[r.x+C_(r.g)*3.6-S_(r.g)*2.2,r.z-S_(r.g)*3.6-C_(r.g)*2.2]};
const cada=function*(){for(const id in FAV)for(const q of FAV[id])yield[id,q]},ativo=t=>{for(const[id,q]of cada())if(fv()[q.k]===1&&(q.f.t===t||q.f.obj===t))return[id,q];return null};
const pronto=(id,q)=>{fv()[q.k]=2;salva();som.pega();som.nota(523,.5,.05,'sine',.05,784)};
/* o que esta pessoa tem para dizer agora */
const tem=id=>{const s=S();if(s.d<1||s.d>5||!FAV[id]||(s.pes[id]||0)<2&&id!=='nair'||J.alvo===id||J.esc||J.vig)return null;const n=na()||igual(id);for(const q of FAV[id]){const e=fv()[q.k]||0;if(e===2)return q;if(e<3&&s.d>=q.d&&s.d<=q.ate&&(!q.se||q.se(s,n)))return q}return null};
/* recado para esta pessoa */const recado=id=>{for(const[de,q]of cada())if(q.f&&q.f.para===id&&fv()[q.k]===1)return[de,q];return null};
async function sabe(id,q,como){const s=S();await f(q.info);fv()[q.k]=3;s.inf=(s.inf||[]).filter(i=>i.k!==q.k);s.inf.push({k:q.k,q:id,t:q.t,como});if(q.c)s.pis=[...new Set([...(s.pis||[]),...q.c])];s['n_'+como]=(s['n_'+como]||0)+1;if(como==='igual'){s.bra=Math.min(1,s.bra+.16);if(!s.fl.igu){s.fl.igu=1;await f('n Era só isso?\nn Era só parecer?')}}else if(como==='nada'&&id!=='cisco')s.bra=Math.max(0,s.bra-.2);som.nota(660,.5,.04,'sine',0,880);nota(q.c?'Anotado no caderno e no mapa':'Anotado no caderno',null,2.4);salva()}
const FAZ={async aplauso(){for(let i=0;i<3;i++){P.golpe={u:0,n:0,h:new Set()};for(let k=0;k<6;k++){await espera(.05);if(P.golpe)P.golpe.u=(k+1)/6}P.golpe=null;som.ruido(1500,.12,.3,'bandpass',900,2);if(i===1)await f('v Obrigado. Obrigado. Ainda não acabei.')}await f('v Muito obrigado.');return 1},
async paga(){if(S().fi<2){await f('n Não tenho duas.\nt Então você já sabe o bastante.');return 0}ficha(-2);return 1},
async senta(){P.senta=1;await espera(2.4);await f('…\n…\nq Tá vendo? Passou um tempo e não aconteceu nada.\nq Faz anos que ninguém fica até essa parte.');P.senta=0;return 1}};
async function pergunta(id,q){const s=S(),e=fv()[q.k]||0,ig=igual(id);if(e===2){await f(q.volta);return sabe(id,q,'troca')}if(q.livre){await f(q.livre);return sabe(id,q,'nada')}if(s.la[id]&&AMIGO[id]&&!ig){await f(AMIGO[id]);return sabe(id,q,'nada')}if(ig){await f(q.ig);return sabe(id,q,'igual')}if(e===1){await f(q.lembra);return}
await f(q.pede);const i=await esco(q.ops);if(!q.sim&&i===q.ops.length-1){await f(q.nao);dica();return}if(q.sim)await f(q.sim[i]);if(q.f.t==='ja'){if(q.f.faz&&!await FAZ[q.f.faz]()){dica();return}return sabe(id,q,'troca')}fv()[q.k]=1;salva();monta();nota(q.f.q,null,4);espera(5).then(()=>J.modo==='jogo'&&dica())}
const dica=()=>{const s=S();if(s.fl.dicaI)return;s.fl.dicaI=1;nota(`Perto de alguém, ${A.toque?'a pedrinha':'a tecla C'} deixa você igual a essa pessoa`,null,5)};
/* põe no mundo só os favores aceitos */
function limpaF(){for(const k in O)O[k].visible=false;balde.visible=brase.visible=tap.visible=false}
function monta(){const s=S();if(J.dentro||s.d<1||s.d>5)return;limpaF();for(let i=INT.length-1;i>=0;i--)if(INT[i].fav)INT.splice(i,1);for(let i=ALV.length-1;i>=0;i--)if(ALV[i].fav)ALV.splice(i,1);
for(const k in O){const q=ativo(k);if(!q)continue;const[x,z]=ON[k](),y=Z.chao(x,z,Math.max(H(x,z),0)+1.6)[0];O[k].visible=true;O[k].position.set(x,y+.55,z);INT.push({fav:1,x,z,r:1.8,rot:'Pegar',f:()=>A.conversa(null,async()=>{O[k].visible=false;som.pega();await f(q[1].f.acha);pronto(...q);monta();nota('Leve para quem pediu',null,2.6)})})}
{const v=fv().t1;if(v===1||v===2||v===3&&s.fl.gelo===s.d){const[x,z]=ON.gelo();balde.visible=true;balde.position.set(x,H(x,z)-.03,z);gel.visible=v!==1;agua.color.set(v===1?'#4fa6d8':'#bfe6f8');if(v===1)ALV.push({fav:1,x,y:H(x,z)+.5,z,r:1.5,cor:'azul',on:()=>fv().t1===1,f:()=>{s.fl.gelo=s.d;pronto('teo',FAV.teo[1]);monta();bark('teo','Opa. OPA!')}})}}
{const v=fv().r0;if(v===1||v===2||v===3&&s.fl.bras===s.d){const[x,z]=ON.fogo();brase.visible=true;brase.position.set(x,H(x,z)-.03,z);brH.visible=v!==1;bras.color.setRGB(...(v===1?[.05,.035,.03]:[3.2,1.1,.25]));if(v===1)ALV.push({fav:1,x,y:H(x,z)+.8,z,r:1.6,cor:'vermelha',on:()=>fv().r0===1,f:()=>{s.fl.bras=s.d;pronto('ramiro',FAV.ramiro[0]);monta();bark('ramiro','Hum.')}})}}
{const v=fv().a0;if(v===1||v===2||v===3&&s.fl.tapd===s.d){const[x,z]=ON.tapete();tap.visible=true;tap.position.set(x,H(x,z),z);tap.rotation.y=r.g;tapM.color.copy(tapC[0]).lerp(tapC[1],v===1?bt/3:1);if(v===1)J.bate=()=>{if(fv().a0!==1||Math.hypot(P.x-x,P.z-z)>2)return 0;bt++;sac=1;som.ruido(240,.25,.5,'lowpass',90);poeira(v3(x,H(x,z)+1.1,z),34,'#b9aa94',2.2);tapM.color.copy(tapC[0]).lerp(tapC[1],bt/3);if(bt>=3){bt=0;s.fl.tapd=s.d;J.bate=null;pronto('alba',FAV.alba[0]);bark('alba','Olha só! É vermelho!')}return 1}}}}
function passo(dt){sac=Math.max(0,sac-dt*1.6);pano.rotation.z=S_(J.t*1.3)*.04+S_(sac*16)*sac*.45;for(const k in O)if(O[k].visible){O[k].rotation.y=J.t*.9;O[k].position.y+=S_(J.t*2)*.0016}}
/* para onde aponta o marcador pequeno */
function alvo(){if(J.dentro)return null;let m=null,b=1e9;for(const[id,q]of cada()){const e=fv()[q.k];if(e!==1&&e!==2||!q.f)continue;let a;if(e===2||q.f.para){const g=G[e===2?id:q.f.para];if(!g||!g.vis)continue;a=[g.x,g.z,g.y+g.alt+.5]}else{const[x,z]=ON[q.f.obj||q.f.t]();a=[x,z,H(x,z)+1.7]}const d=Math.hypot(a[0]-P.x,a[1]-P.z);if(d<b){b=d;m=a}}return m}
const lista=()=>{const l=[];for(const[id,q]of cada()){const e=fv()[q.k];if(e===1)l.push(q.f.q+'.');else if(e===2)l.push('Voltar a falar com '+({vasco:'o Doutor Vasco',alba:'a Dona Alba',teo:'o Téo',lia:'a Lia',ramiro:'o Ramiro',zeca:'o Zeca'})[id]+'.')}return l};
return{tem,recado,pergunta,pronto,monta,limpaF,passo,alvo,lista,estado:id=>{const q=tem(id);return q?(fv()[q.k]||0)+1:0}}}
