/* Nim: Gente Grande. Quem é quem, o que se acha e o que se fala na rua */
export const PES={
nim:{nome:'Nim',antes:'Eu',txt:()=>'Eu. Cresci para dentro. Tenho uma banca de perguntas.'},
oto:{nome:'Oto',antes:'Oto',txt:()=>'Meu irmão. Trabalha de dia e dorme de noite. Ainda acha estranho.'},
cisco:{nome:'Cisco',antes:'Um frango magrelo',txt:s=>s.d>5?'Voltou a perguntar. Agora em voz alta.':s.d>2?'Tem crachá. Tem meta. Parou de perguntar.':'Era um pintinho que olhava para cima. Agora é ele que é alto.'},
marta:{nome:'Marta',antes:'Alguém com uma lista na mão',txt:()=>'Mãe do Cisco. Compra água. Água!'},
quirino:{nome:'Seu Quirino',antes:'Uma tartaruga sem lago',txt:s=>s.d>6?'Voltou para dentro da água.':'Só quer olhar a água. Olhar custa uma moeda.'},
teo:{nome:'Téo',antes:'Um vendedor',txt:()=>'Vende sede. Diz que é o ramo do futuro.'},
alba:{nome:'Dona Alba',antes:'Uma coruja na varanda',txt:()=>'Tem uma horta que virou terra.'},
vasco:{nome:'Doutor Vasco',antes:'Um ganso de cartola',txt:()=>'Vendeu o lago. Achou que era só o nome.'},
lia:{nome:'Lia',antes:'Uma professora de laço antigo',txt:()=>'Dá aula de olhar para o lado. Usa o mesmo laço há oito anos.'},
zeca:{nome:'Zeca',antes:'Um caramujo de garagem',txt:()=>'O carro acabou de ser pago. Já não anda.'},
nair:{nome:'Nair',antes:'A moça da limpeza',txt:()=>'Oito anos de casa. Foi promovida a dois baldes.'},
rosana:{nome:'Rosana',antes:'Uma flamingo de crachá',txt:s=>s.d>5?'Também tem chefe. Nunca viu a cara dele.':'Do Gente & Gestão. Gosta muito de pessoas. No plural.'},
ramiro:{nome:'Ramiro',antes:'Um porteiro de novo',txt:()=>'Voltou para a porta. O peso do crachá fazia falta.'},
galo:{nome:'Galo',antes:'Galo',txt:()=>'Avô de alguém, talvez.'}};
export const CAPS=[['Capítulo 1','A banca de perguntas','Parte 1: a catraca','#3f8fb4'],['Capítulo 2','O currículo','Parte 1: a catraca','#3f8fb4'],['Capítulo 3','Aqui é sobre pessoas','Parte 2: a meta','#d8486e'],['Capítulo 4','Primeira semana','Parte 2: a meta','#d8486e'],['Capítulo 5','Água sem marca','Parte 2: a meta','#d8486e'],['Capítulo 6','A mesma água','Parte 3: o registro','#2f7f6a'],['Capítulo 7','Por quê?','Parte 3: o registro','#2f7f6a'],['Capítulo 8','Gente grande','Parte 3: o registro','#c23a2e']];
export const PISTA={
lagoT:['Tanque 1','Vem do lago. Cheio.','#cfeef6'],vazio:['Tanque 2','“Tratamento.” Vazio. Tem teia de aranha.','#dfe8ea'],garrT:['Tanque 3','Vai para a garrafa. Cheio da mesma água.','#cfeef6'],
contrato:['O contrato','Página 38: “O colaborador concorda em não perguntar.”','#ffd6e0'],caderno:['O caderno do Cisco','“Pergunta 1: se é tratada, por que tem o mesmo gosto?”','#fff0b0'],multa:['A multa','“Água sem marca.” Quem entregou foi o Cisco.','#ffffff']};
export const PADR={
marta:['m Quatro moedas o balde. Eu lavo a louça com o olhar.','m Ele come por três e pergunta por dez.\nn E isso é ruim?\nm É caro.'],
teo:['t Água gelada, água morna e água emocionada!\nn O que é água emocionada?\nt Lágrima. É a mais barata.','t O segredo do negócio é a pessoa ter sede.\nn E se ela não tiver?\nt Eu vendo amendoim antes.'],
alba:['a Regava com o que sobrava do banho.\nn E agora?\na Agora não sobra nem banho.','a Tomate não sabe ler contrato, menino.'],
vasco:['v Eu assinei a concessão do nome do lago.\nn Só do nome?\nv O resto estava em letra pequena. Achei elegante.','v Vendo a prefeitura. Aceito água.'],
lia:['l Hoje a lição é: olhar para o lado.\nn E o que tem do lado?\nl Quase sempre, alguém.','l O laço? É o mesmo.\nn Ficou bom.\nl Eu sei. Obrigada.'],
zeca:['z Acabei de pagar o carro!\nn Parabéns!\nz Acabou junto. O carro.','z Ando a pé agora.\nn E chega atrasado?\nz Chego. Mas vejo o caminho.'],
quirino:['q Um lago com hora marcada.\nq Eu tenho cento e quarenta anos. Não uso hora.','q Paguei uma moeda para olhar.\nn E aí?\nq Olhei devagar.'],
nair:['i Bom dia, Nim.\nn Bom dia, Nair.\ni Oito anos. Você nunca esqueceu.','i Limpo o vidro dos outros.\ni Por ele eu vejo o lago.'],
ramiro:['r Crachá.\nn Ramiro, sou eu.\nr Eu sei. É que eu estava com saudade de falar.','r Aqui eu abro para quem tem meta.\nn E quem não tem?\nr Esse eu deixo respirar um pouco na sombra.'],
cisco:['c Nim, por que a sombra da gente estica no fim do dia?\nn Por que você acha?\nc Acho que ela também quer ir para casa.','c Você sabia que eu contei os degraus do andaime?\nn Quatrocentos e doze.\nc …Você lembra.'],
rosana:['R Que bom te ver! Quem é você?']};
/* favores */
export const FAVORES=[
{id:'pinga',q:'alba',d:0,n:'Três pingos',ini:'a Tem três torneiras pingando nesta vila.\na Um pingo não enche nada. Três enchem um dedal.\nn Eu trago!',pts:[[17,-13,'Pegar o pingo'],[-15,13,'Pegar o pingo'],[-6,-18,'Pegar o pingo']],fim:'n Um dedal cheio.\na É para o pé de manjericão.\nn E a senhora não vai beber?\na Eu vou cheirar.',ganha:'O manjericão da Dona Alba ganha uma folha nova.'},
{id:'foto',q:'zeca',d:1,n:'O caminho do Zeca',ini:'z Passei oito anos correndo por aqui.\nz Nunca vi nada. Olha para mim o que tem?\nn Olho!',pts:[[-30,17,'Olhar','n Tem uma pedra com cara de gente.\nn E um banco virado para ninguém.'],[30,-21,'Olhar','n Tem flor amarela nascendo no asfalto velho.'],[21,60,'Olhar','n Daqui dá para ver a vila inteira.\nn Cabe na minha mão.']],fim:'z Uma pedra com cara de gente?\nn E você passou por ela umas mil vezes.\nz …\nz Vou lá pedir desculpa.',ganha:'O Zeca foi andar. Devagar.'},
{id:'aula',q:'lia',d:3,n:'Material de aula',ini:'l Preciso de três coisas que ninguém repara.\nl É para a aula de olhar.\nn Isso é fácil. Está cheio.',pts:[[9,18,'Pegar uma tampinha'],[-20,-8,'Pegar uma pena'],[4,48,'Pegar um botão']],fim:'l Uma tampinha, uma pena e um botão.\nn De quem era o botão?\nl Está vendo? Você já é meu melhor aluno.',ganha:'Um botão, para lembrar de olhar.'},
{id:'recado',q:'marta',d:4,n:'A lancheira',ini:'m Ele saiu sem comer. De novo.\nm Leva a lancheira? Deixa na portaria.\nm Não fala que fui eu.\nn Ele vai saber.\nm Eu sei.',pts:[[94,-33,'Deixar a lancheira','r É do Cisco?\nn É.\nr Tem bilhete. “Come.”\nr Vou entregar aberto. Para ele ler.']],fim:'n Entreguei.\nm Ele comeu?\nn O Ramiro disse que ele leu primeiro.\n…\nm Então comeu.',ganha:'A Marta riscou um item da lista. Sozinha.'}];
export const GUARDA={pinga:'uma folha de manjericão',foto:'o caminho do Zeca',aula:'um botão de ninguém',recado:'o bilhete “Come.”'};
/* páginas do caderno do Cisco, caídas pelo caminho: [missão, texto, x, z] */
export const FOLHAS=[[0,'Pergunta 4: por que a água sobe de preço se ela só desce?',-24,12],[0,'Pergunta 9: o Nim parou de crescer ou só não me avisou?',10,28],[1,'Pergunta 15: minha mãe já foi pequena? Quem cuidava dela?',14,-3],[1,'Pergunta 22: quem inventou o currículo tinha um?',40,-22],[3,'Pergunta 31: se eu bater a meta, ela dói?',70,-24],[3,'Pergunta 32: não deu tempo.',26,66],[4,'Pergunta 33: não deu tempo.',-10,-20],[4,'Pergunta 34: eu ainda pergunto se ninguém ouvir?',-33,20],[6,'Pergunta 40: dá para ser grande e não ter pressa?',-52,24],[7,'Pergunta 41: e se eu for com ele?',6,38]];
