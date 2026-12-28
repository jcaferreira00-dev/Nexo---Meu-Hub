/* Nim: O Porto. Quem é quem e o que se acha */
export const PES={
nim:{nome:'Nim',antes:'Eu',txt:()=>'Eu. Vim atrás de três batidas.'},
cisco:{nome:'Cisco',antes:'Cisco',txt:s=>s.d>9?'Cansado. Perguntando mesmo assim.':'Está na pergunta quarenta e dois.'},
tonho:{nome:'Tonho',antes:'Um caranguejo de colete',txt:s=>s.d>8?'Amarra tudo duas vezes. A segunda é por carinho.':'Anda de lado há trinta anos. Chega.'},
jurema:{nome:'Dona Jurema',antes:'Uma capivara com uma concha',txt:()=>'Trocou a calçada pelo cais. A panela é a mesma.'},
gil:{nome:'Gil',antes:'Um urubu com um saco nas costas',txt:()=>'Cata do mar o que o mar não pediu.'},
rosana:{nome:'Rosana',antes:'Rosana',txt:s=>s.d>9?'Desligou o rádio. Por dez minutos.':'Agora também cuida das pessoas do porto. No plural.'},
rumo:{nome:'Capitão Rumo',antes:'Um pelicano de quepe',txt:()=>'Quarenta anos de mar. Nunca escolheu a hora de sair.'},
bento:{nome:'Bento',antes:'Um papagaio de broche',txt:()=>'Vendeu o broche. Agora é gerente de atrasos.'},
vivi:{nome:'Vivi',antes:'Uma mariposa sem luz',txt:()=>'Já teve dois milhões. Hoje tem uma lanterna. Diz que ilumina mais.'},
teo:{nome:'Téo',antes:'Um vendedor',txt:()=>'Vende cachorro-quente. É a primeira coisa quente que ele vende.'},
tito:{nome:'Tito',antes:'Um menino de boné',txt:s=>s.d>1?'Fez carinho em onze pombos. Está invicto.':'Quer ser o melhor do mundo. Falta escolher em quê.'},
nonato:{nome:'Seu Nonato',antes:'Um cachorro velho olhando o mar',txt:()=>'O filho embarcou. Manda joinha quando tem sinal.'}};
export const CAPS=[['Capítulo 1','A ponte quase dourada','Parte 1: Nova Pressa','#c23a2a'],['Capítulo 2','Avenida Quinta','Parte 1: Nova Pressa','#c23a2a'],['Capítulo 3','Por cima','Parte 1: Nova Pressa','#c23a2a'],['Capítulo 4','Fim da linha','Parte 2: o que chega','#c8642f'],['Capítulo 5','Etiqueta','Parte 2: o que chega','#c8642f'],['Capítulo 6','Devolução','Parte 2: o que chega','#c8642f'],['Capítulo 7','A rede','Parte 3: o que afunda','#2f7f9a'],['Capítulo 8','Turno da noite','Parte 3: o que afunda','#2f7f9a'],['Capítulo 9','Peso','Parte 4: o que sai','#c23a2e'],['Capítulo 10','Lançamento é segunda','Parte 4: o que sai','#c23a2e'],['Capítulo 11','Clandestino','Parte 4: o que sai','#c23a2e']];
export const PISTA={
novo:['Etiqueta “NOVO”','Colada por cima de outra. A de baixo diz “NOVO”.','#ffd6e0'],
usado:['O Espelhinho 22','Devolvido com a película ainda na tela.','#cfeef6'],
esteira:['A esteira','Entra na parede “USADO”. Sai na parede “NOVO”.','#fff0b0'],
carta:['O bilhete da devolução','“Não preencheu.” Assinado: cliente satisfeito.','#ffffff'],
manif:['O manifesto','200 volumes. 199 de novidade. O nº 200 está em branco.','#dfe8ea'],
batida:['Três batidas','Do lado de dentro. Eu bati de volta. Alguém respondeu.','#ffd9a0']};
export const PADR={
teo:['t Com ou sem pressa?\nn Sem.\nt Esse demora.','t O segredo é a mostarda.\nn O que tem nela?\nt Mostarda. Por isso é segredo. Ninguém acredita.'],
tito:['T Já fiz carinho em três!\nn E como foi?\nT Um me mordeu. Foi super eficaz.'],
tonho:['H Peguei na sexta, larguei na terça.\nn Descansou quando?\nH Na pergunta.','H Nó bom é o que a gente desfaz sozinho.\nH Os outros são contrato.'],
jurema:['J Come. A fome não lê crachá.','J A sopa hoje é de ontem.\nn E está boa?\nJ Ontem estava melhor. Amanhã vai estar mais.'],
gil:['G Achei doze sapatos hoje.\nn Algum par?\nG No mar ninguém anda em par, menino.','G Rede boa é a que volta vazia.'],
bento:['B Eu concordo plenamente com o seu atraso!\nn Eu não estou atrasado.\nB Vai ficar. Eu sinto essas coisas.','B Aqui o tempo é dinheiro.\nn E o dinheiro?\nB O dinheiro não aparece.'],
vivi:['V Sabe o que é bom no escuro?\nn O quê?\nV Ninguém pede foto.','V Eu tinha dois milhões de seguidores.\nn E agora?\nV Agora eu sigo o Gil. Ele sabe onde tem sopa.'],
nonato:['N Meu filho está ali.\nn No navio?\nN Num navio. Eu olho todos, por garantia.','N Ele mandou joinha ontem.\nn E o que o senhor respondeu?\nN Fiquei com o dedo no ar um tempão. Aí acabou o sinal.'],
rumo:['U O mar não tem pressa.\nn E o senhor?\nU Eu tenho patrão.'],
rosana:['R Está tudo sob controle.\nn De quem?\nR …'],
cisco:['c Nim, navio boia porque quer?\nn Boia porque o mar deixa.\nc E se o mar mudar de ideia?\nn …\nc Essa eu vou anotar.','c Aqui ninguém pergunta “para onde”. Só “até quando”.']};
export const FAVORES=[
{id:'par',q:'gil',d:4,n:'Um par',ini:'G Doze sapatos, nenhum par.\nG Se eu achasse o irmão deste, eu dava para o Seu Nonato.\nn Eu procuro!',pts:[[47,111.4,'Pegar um sapato','n Este é esquerdo. O do Gil também.'],[71,130,'Pegar um sapato','n Este é direito! Mas é de patins.'],[28,160.6,'Pegar um sapato','n Direito. Marrom. Com furo no mesmo lugar!']],fim:'G Olha só. Andaram o mundo inteiro separados.\nn E voltaram.\nG Trinta e nove de cada um. Setenta e oito de estrada.',ganha:'O Seu Nonato tem sapatos. Um par.'},
{id:'joinha',q:'nonato',d:5,n:'Três riscos de sinal',ini:'N Aqui só pega sinal em três lugares.\nN Eu não subo mais em caixa.\nN Você levanta o Espelhinho para mim?',pts:[[53,158.6,'Procurar sinal','n Um risco.\nn Chegou um joinha.'],[88,146,'Procurar sinal','n Dois riscos.\nn “Pai, tá aí?”'],[62,103,'Procurar sinal','n Três riscos!\nn “Pai. Eu volto na segunda. Dessa vez eu mesmo escolhi.”']],fim:'N Lê de novo.\nn “Eu mesmo escolhi.”\nN …\nN Isso não é joinha.\nn Não.\nN Isso é o meu menino.',ganha:'O Seu Nonato parou de olhar todos os navios. Olha um.'},
{id:'lanterna',q:'vivi',d:6,n:'Uma lanterna',ini:'V Eu quero uma luz que não olhe para mim.\nn Como assim?\nV Que olhe para a frente. Uma lanterna.',pts:[[96,146,'Pegar uma pilha'],[19,150,'Pegar uma lâmpada'],[74,157,'Pegar um vidro']],fim:'V Funciona!\nn O que você vai iluminar?\nV O caminho da Jurema. Ela volta tarde.\n…\nV Ninguém curtiu. Que alívio.',ganha:'O caminho da vila tem luz.'},
{id:'sal',q:'jurema',d:7,n:'O sal da sopa',ini:'J Acabou o sal.\nn Tem um mar inteiro ali!\nJ Então vai buscar. Três potes. Do limpo.\nn Tem limpo?\nJ Procura.',pts:[[24,174,'Encher o pote'],[52,163,'Encher o pote'],[97,163,'Encher o pote']],fim:'J Provou?\nn Tem gosto de choro.\nJ É por isso que cura.',ganha:'A sopa ficou boa. Sobrou para o turno da noite.'}];
export const GUARDA={par:'o sapato direito',joinha:'“Eu mesmo escolhi.”',lanterna:'uma lanterna de olhar para a frente',sal:'um pote de sal'};
/* sete bolinhas laranja: [capítulo, o que ele pensa, x, z, y] */
export const FOLHAS=[[0,'★ Uma estrela. Parece uma bolinha de gude que engoliu o sol.',0,3062,60.45],[1,'★★ Duas estrelas. Estava no meio do cruzamento. Ninguém olhou para baixo.',0,3350,14.05],[2,'★★★ Três estrelas. Alguém jogou fora com a caixa.',-13.4,3282,50.2],[3,'★★★★ Quatro. Esta parece que era do avô de alguém.',36.7,108,11.95],[5,'★★★★★ Cinco. “Devolvida: não rolava reto.”',90,113.6,4.05],[6,'★★★★★★ Seis. O mar trouxe. O mar tem bom gosto.',24,174.6,2.1],[8,'★★★★★★★ Sete. E agora?',44,160,24.1]];
