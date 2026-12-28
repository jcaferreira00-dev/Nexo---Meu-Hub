/* Nim: Duzentos. Quem é quem e o que se acha */
export const PES={
nim:{nome:'Nim',antes:'Eu',txt:()=>'Eu. Clandestino. Capacete de escorredor.'},
cisco:{nome:'Cisco',antes:'Cisco',txt:s=>s.d>4?'Segurou a outra ponta da corda.':'Enjoado. Descobriu que o mar também não fica parado.'},
rumo:{nome:'Capitão Rumo',antes:'Um pelicano de quepe',txt:s=>s.d>4?'Virou o timão. Com a mão mesmo.':'Capitão de um navio que dirige sozinho.'},
mi:{nome:'Ela',antes:'Alguém do outro lado',txt:s=>s.d>5?'Viu o céu. Perguntou quem acendeu.':'Bate três vezes. Aprendeu a falar ouvindo o rádio da caixa.'},
oto:{nome:'Oto',antes:'Oto',txt:()=>'Deixou a luz da varanda acesa.'},
marta:{nome:'Marta',antes:'Marta',txt:()=>'Perguntou “está tudo bem?” todo dia, às oito.'},
quirino:{nome:'Seu Quirino',antes:'Seu Quirino',txt:()=>'Chegou na hora. Para ele, foi correndo.'},
alba:{nome:'Dona Alba',antes:'Dona Alba',txt:()=>'A corda era dela. O varal também.'},
teo:{nome:'Téo',antes:'Téo',txt:()=>'Hoje é por conta dele. Ele está suando.'},
lia:{nome:'Lia',antes:'Lia',txt:()=>'Trouxe a aula inteira para olhar.'},
zeca:{nome:'Zeca',antes:'Zeca',txt:()=>'Veio a pé. Viu tudo no caminho.'},
vasco:{nome:'Doutor Vasco',antes:'Doutor Vasco',txt:()=>'Inaugurou o silêncio. Durou pouco.'}};
export const CAPS=[['Capítulo 1','Clandestinos','Parte 1: dia','#2f7f9a'],['Capítulo 2','A vaga júnior','Parte 1: dia','#2f7f9a'],['Capítulo 3','Quem dirige?','Parte 1: dia','#2f7f9a'],['Capítulo 4','Peação','Parte 2: noite','#3a3f7a'],['Capítulo 5','A Meta','Parte 2: noite','#c23a2e'],['Capítulo 6','3h12','Parte 2: noite','#c23a2e'],['Capítulo 7','Um não afundou','Parte 3: manhã','#e08a2a'],['Capítulo 8','Segunda-feira','Parte 3: manhã','#e08a2a']];
export const PISTA={};
export const PADR={
cisco:['c Nim, o mar acaba?\nn Acaba na praia.\nc E a praia acaba no mar.\nn …\nc Alguém está mentindo.','c Eu contei as ondas até mil.\nn E aí?\nc Aí veio outra.'],
rumo:['U O navio sabe o caminho.\nn E o senhor?\nU Eu sei o navio.'],
marta:['m Vocês almoçaram?\nn Que dia é hoje?\nm Então não.'],alba:['a A corda voltou com mais nós do que foi.\na É assim que a gente sabe que serviu.'],quirino:['q Eu vim devagar.\nn O senhor chegou primeiro.\nq Pois é.'],teo:['t Limonada de graça!\nn De graça?\nt Não me faz repetir. Dói.'],lia:['l Hoje a lição é para cima.'],zeca:['z Sabia que tem uma pedra com cara de gente no caminho?'],vasco:['v Declaro aberta a segunda-feira!\nn Ela abre sozinha.\nv Que alívio.'],oto:['O Você cresceu.\nn Você notou?\nO Eu tive que olhar menos para baixo.']};
export const FAVORES=[];export const GUARDA={};
/* bilhetes do Cisco em garrafas: [capítulo, texto, x, z, y] */
export const FOLHAS=[[0,'Pergunta 43: se eu bocejar no meio do mar, alguém boceja na praia?',40,3200,9],[0,'Pergunta 44: quem enjoou primeiro, o mar ou eu?',-6.1,3207.6,9],[1,'Pergunta 45: ela sabe que é de dia?',16.4,3196.3,14.35],[2,'Pergunta 46: se o navio dirige sozinho, de quem é a culpa?',-32,3200,22.1],[2,'Pergunta 47: o capitão sente falta de errar?',-38.6,3194,9]];
