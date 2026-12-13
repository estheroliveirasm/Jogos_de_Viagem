// ===== Jogos extras, bancos de dados ampliados e efeitos =====
games.push({id:"ranking",name:"Monte o Ranking",icon:"📊",color:"yellow",description:"Monte seu top 5 em segredo e veja quem te conhece.",rules:["Uma pessoa monta o SEU top 5 de um tema (comidas, cores, lugares...), sem ninguém ver.","A outra tenta adivinhar o top 5 inteiro, na ordem.","Posição certa = 2 pontos. Item certo na posição errada = 1 ponto. Top 5 perfeito = +2 de bônus."]});

// Sorteio sem repetir até acabar
function makeDeck(items){let deck=[];return()=>{if(!deck.length)deck=shuffle(items);return deck.pop()}}
const nextQuestion=(()=>{let d;return()=>(d??=makeDeck(guessQuestions))()})();
const nextRating=(()=>{let last=-1,deck=[];return()=>{if(!deck.length)deck=shuffle([0,1,2,3,4,5,6,7,8,9,10]);if(deck.length>1&&deck[deck.length-1]===last)deck.unshift(deck.pop());last=deck.pop();return last}})();
const ratingThemes=['Pizza com ketchup','Acordar às 5 da manhã','Viajar de ônibus a noite toda','Filme de terror','Comida apimentada','Acampar sem banheiro','Cantar no karaokê','Dançar em público','Dia de chuva','Praia lotada','Funk','Sertanejo','Ficar sem celular por um dia','Estudar de madrugada','Sorvete no inverno','Montanha-russa','Surpresas','Lugares muito altos','Fazer dieta','Maratonar série','Jogar videogame','Cozinhar','Fazer faxina','Andar de bicicleta','Jogo de tabuleiro','Madrugar para viajar','Fotos em grupo','Bichos de estimação','Café sem açúcar','Reunião de família'];

// Banco do Chute: perguntas mais difíceis
guessQuestions.push(
{q:"Em que ano caiu o Muro de Berlim?",a:1989,u:""},{q:"Em que ano foi fundada Brasília?",a:1960,u:""},{q:"Em que ano foi proclamada a República no Brasil?",a:1889,u:""},
{q:"Em que ano o homem pisou na Lua pela primeira vez?",a:1969,u:""},{q:"Em que ano o Titanic naufragou?",a:1912,u:""},{q:"Em que ano começou a Revolução Francesa?",a:1789,u:""},
{q:"Em que ano terminou a Segunda Guerra Mundial?",a:1945,u:""},{q:"Em que ano foi assinada a Lei Áurea?",a:1888,u:""},{q:"Em que ano foi lançado o primeiro iPhone?",a:2007,u:""},
{q:"Em que ano aconteceu a Revolução Russa?",a:1917,u:""},{q:"Em que ano foi a primeira Copa do Mundo?",a:1930,u:""},{q:"Em que ano Edison patenteou a lâmpada elétrica prática?",a:1879,u:""},
{q:"Quantos países são membros da ONU?",a:193,u:"países"},{q:"Quantos municípios tem o Brasil?",a:5570,u:"municípios"},{q:"Qual a altura do Monte Everest?",a:8849,u:"metros"},
{q:"Qual a velocidade da luz no vácuo?",a:299792,u:"km/s"},{q:"Qual a distância média da Terra à Lua?",a:384400,u:"km"},{q:"Qual a distância média da Terra ao Sol?",a:150,u:"milhões de km"},
{q:"Quantas teclas tem um piano padrão?",a:88,u:"teclas"},{q:"Qual o número atômico do ouro?",a:79,u:""},{q:"Quantos elementos tem a tabela periódica?",a:118,u:"elementos"},
{q:"Qual a população do Brasil no Censo 2022?",a:203,u:"milhões de habitantes"},{q:"Qual a área do Brasil?",a:8.5,u:"milhões de km²"},{q:"Qual a extensão da Muralha da China (medição oficial de 2012)?",a:21196,u:"km"},
{q:"Quantos dias dura um ano em Marte?",a:687,u:"dias terrestres"},{q:"Quantos dias dura um ano em Vênus?",a:225,u:"dias terrestres"},{q:"Qual a idade da Terra?",a:4.5,u:"bilhões de anos"},
{q:"Qual o comprimento de uma maratona?",a:42.195,u:"km"},{q:"Qual a altura da rede de vôlei masculino?",a:2.43,u:"metros"},{q:"Qual a velocidade do som no ar?",a:343,u:"m/s"},
{q:"Quantos ossos tem uma mão humana?",a:27,u:"ossos"},{q:"Quantas peças tem cada jogador no início do xadrez?",a:16,u:"peças"},{q:"Qual o comprimento de um campo de futebol no padrão FIFA internacional?",a:105,u:"metros"},
{q:"Qual a altura do Cristo Redentor, incluindo o pedestal?",a:38,u:"metros"},{q:"Quantos anos durou a Guerra dos Cem Anos?",a:116,u:"anos"}
);

// Top 10: rankings mais difíceis
top10Lists.push(
["Capitais dos países mais populosos (na ordem de população do país)",["Nova Délhi|Nova Deli|Délhi","Pequim|Beijing","Washington|Washington D.C.","Jacarta","Islamabad|Islamabade","Abuja","Brasília","Daca|Dacca","Moscou","Adis Abeba"]],
["Maiores economias do mundo por PIB nominal (2024)",["Estados Unidos|EUA","China","Alemanha","Japão","Índia","Reino Unido|Inglaterra","França","Itália","Brasil","Canadá"]],
["Maiores lagos do mundo por área",["Mar Cáspio|Cáspio","Superior|Lago Superior","Vitória|Lago Vitória","Huron|Lago Huron","Michigan|Lago Michigan","Tanganica|Lago Tanganica","Baikal|Lago Baikal","Grande Lago do Urso|Lago do Urso","Niassa|Malawi|Lago Malawi","Grande Lago do Escravo|Lago do Escravo"]],
["Primeiros 10 livros da Bíblia",["Gênesis","Êxodo","Levítico","Números","Deuteronômio","Josué","Juízes","Rute","1 Samuel|Primeiro Samuel","2 Samuel|Segundo Samuel"]],
["Elementos químicos 21 a 30",["Escândio","Titânio","Vanádio","Cromo","Manganês","Ferro","Cobalto","Níquel","Cobre","Zinco"]],
["Letras gregas 11 a 20",["Lambda","Mi|Mu","Ni|Nu","Csi|Xi","Ômicron|Omicron","Pi","Rô|Rho","Sigma","Tau","Ípsilon|Upsilon"]],
["Presidentes dos EUA, do 11º ao 20º",["James Polk|Polk","Zachary Taylor|Taylor","Millard Fillmore|Fillmore","Franklin Pierce|Pierce","James Buchanan|Buchanan","Abraham Lincoln|Lincoln","Andrew Johnson","Ulysses Grant|Grant","Rutherford Hayes|Hayes","James Garfield|Garfield"]],
["Estados brasileiros em ordem alfabética, do 11º ao 20º",["Mato Grosso do Sul|MS","Minas Gerais|MG","Pará|PA","Paraíba|PB","Paraná|PR","Pernambuco|PE","Piauí|PI","Rio de Janeiro|RJ","Rio Grande do Norte|RN","Rio Grande do Sul|RS"]]
);
top10Lists.sort(()=>Math.random()-0.5);

// Músicas: mais hits
songs.international.push(...parseSongs(`
Heartbreak Hotel;Elvis Presley;1956
Hound Dog;Elvis Presley;1956
Great Balls of Fire;Jerry Lee Lewis;1957
The Twist;Chubby Checker;1960
Can't Help Falling in Love;Elvis Presley;1961
I Want to Hold Your Hand;The Beatles;1963
My Girl;The Temptations;1964
Yesterday;The Beatles;1965
Like a Rolling Stone;Bob Dylan;1965
Good Vibrations;The Beach Boys;1966
Light My Fire;The Doors;1967
Purple Haze;Jimi Hendrix;1967
Whole Lotta Love;Led Zeppelin;1969
Let It Be;The Beatles;1970
Bridge over Troubled Water;Simon & Garfunkel;1970
Stairway to Heaven;Led Zeppelin;1971
Smoke on the Water;Deep Purple;1972
Dancing Queen;ABBA;1976
Don't Stop Believin';Journey;1981
Africa;Toto;1982
Beat It;Michael Jackson;1983
Every Breath You Take;The Police;1983
Girls Just Want to Have Fun;Cyndi Lauper;1983
When Doves Cry;Prince;1984
Purple Rain;Prince;1984
Born in the U.S.A.;Bruce Springsteen;1984
Wake Me Up Before You Go-Go;Wham!;1984
Time After Time;Cyndi Lauper;1984
Money for Nothing;Dire Straits;1985
We Are the World;USA for Africa;1985
Never Gonna Give You Up;Rick Astley;1987
With or Without You;U2;1987
Faith;George Michael;1987
Smooth Criminal;Michael Jackson;1988
Nothing Compares 2 U;Sinéad O'Connor;1990
Ice Ice Baby;Vanilla Ice;1990
Losing My Religion;R.E.M.;1991
Enter Sandman;Metallica;1991
Under the Bridge;Red Hot Chili Peppers;1992
Creep;Radiohead;1992
Basket Case;Green Day;1994
Gangsta's Paradise;Coolio;1995
Waterfalls;TLC;1995
My Heart Will Go On;Celine Dion;1997
Tubthumping;Chumbawamba;1997
Bitter Sweet Symphony;The Verve;1997
No Scrubs;TLC;1999
Smooth;Santana;1999
Oops!... I Did It Again;Britney Spears;2000
Bye Bye Bye;NSYNC;2000
Lose Yourself;Eminem;2002
Crazy in Love;Beyoncé;2003
In da Club;50 Cent;2003
Seven Nation Army;The White Stripes;2003
Numb;Linkin Park;2003
American Idiot;Green Day;2004
Yeah!;Usher;2004
Since U Been Gone;Kelly Clarkson;2004
Rehab;Amy Winehouse;2006
SexyBack;Justin Timberlake;2006
Stronger;Kanye West;2007
Single Ladies;Beyoncé;2008
Viva la Vida;Coldplay;2008
Bad Romance;Lady Gaga;2009
Firework;Katy Perry;2010
Party Rock Anthem;LMFAO;2011
Somebody That I Used to Know;Gotye;2011
Call Me Maybe;Carly Rae Jepsen;2011
Radioactive;Imagine Dragons;2012
Royals;Lorde;2013
Roar;Katy Perry;2013
Shake It Off;Taylor Swift;2014
Stay with Me;Sam Smith;2014
Thinking Out Loud;Ed Sheeran;2014
Sorry;Justin Bieber;2015
Love Yourself;Justin Bieber;2015
Can't Stop the Feeling!;Justin Timberlake;2016
Closer;The Chainsmokers;2016
Old Town Road;Lil Nas X;2019
Señorita;Shawn Mendes e Camila Cabello;2019
Levitating;Dua Lipa;2020
Good 4 U;Olivia Rodrigo;2021
Butter;BTS;2021
Anti-Hero;Taylor Swift;2022
Unholy;Sam Smith e Kim Petras;2022
Kill Bill;SZA;2022
Please Please Please;Sabrina Carpenter;2024
Die with a Smile;Lady Gaga e Bruno Mars;2024
Not Like Us;Kendrick Lamar;2024
Birds of a Feather;Billie Eilish;2024
`));
songs.national.push(...parseSongs(`
Aquarela do Brasil;Francisco Alves;1939
Manhã de Carnaval;Luiz Bonfá;1959
Trem das Onze;Demônios da Garoa;1964
Travessia;Milton Nascimento;1967
Domingo no Parque;Gilberto Gil;1967
Como é Grande o Meu Amor por Você;Roberto Carlos;1967
Panis et Circenses;Os Mutantes;1968
Tropicália;Caetano Veloso;1968
Baby;Gal Costa;1969
País Tropical;Jorge Ben;1969
Azul da Cor do Mar;Tim Maia;1970
Apesar de Você;Chico Buarque;1970
Cotidiano;Chico Buarque;1971
Fio Maravilha;Jorge Ben;1972
Taj Mahal;Jorge Ben;1972
Metamorfose Ambulante;Raul Seixas;1973
Mosca na Sopa;Raul Seixas;1973
Rosa de Hiroshima;Secos & Molhados;1973
Águas de Março;Elis Regina e Tom Jobim;1974
Tente Outra Vez;Raul Seixas;1975
Flor de Lis;Djavan;1976
Alvorada;Cartola;1976
Amigo;Roberto Carlos;1977
Maria, Maria;Milton Nascimento;1978
Mania de Você;Rita Lee;1979
Emoções;Roberto Carlos;1981
Inútil;Ultraje a Rigor;1983
Pro Dia Nascer Feliz;Barão Vermelho;1984
Sonífera Ilha;Titãs;1984
Último Romântico;Lulu Santos;1984
Pintura Íntima;Kid Abelha;1984
Será;Legião Urbana;1985
Codinome Beija-Flor;Cazuza;1985
Tempo Perdido;Legião Urbana;1986
Alagados;Os Paralamas do Sucesso;1986
Primeiros Erros;Capital Inicial;1986
Comida;Titãs;1987
Ilariê;Xuxa;1988
O Tempo Não Para;Cazuza;1988
Ideologia;Cazuza;1988
Oceano;Djavan;1989
Pais e Filhos;Legião Urbana;1989
Flores;Titãs;1989
Minha Alma;O Rappa;1999
Epitáfio;Titãs;2001
Ragatanga;Rouge;2002
Velha Infância;Tribalistas;2002
Balada;Gusttavo Lima;2012
Infiel;Marília Mendonça;2016
Olha a Explosão;MC Kevinho;2016
Bum Bum Tam Tam;MC Fioti;2017
Girl from Rio;Anitta;2021
`));

// ===== Arrastar para ordenar (altura e idade) =====
function enableDrag(box,onDone,isLocked){box.querySelectorAll('.drag-handle').forEach(h=>h.addEventListener('pointerdown',e=>{if(isLocked())return;e.preventDefault();const item=h.closest('.order-item');item.classList.add('dragging');
const move=ev=>{const others=[...box.querySelectorAll('.order-item')].filter(x=>x!==item);const before=others.find(x=>{const r=x.getBoundingClientRect();return ev.clientY<r.top+r.height/2});if(before)box.insertBefore(item,before);else box.appendChild(item)};
const up=()=>{document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);item.classList.remove('dragging');onDone([...box.querySelectorAll('.order-item')].map(x=>Number(x.dataset.i)))};
document.addEventListener('pointermove',move);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)}))}

// ===== Confete na tela final =====
function confetti(){const em=['🎉','🎊','⭐','✨','🏆','🎈'];for(let i=0;i<36;i++){const s=document.createElement('span');s.className='confetti';s.textContent=em[i%em.length];s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*1.2+'s';s.style.fontSize=18+Math.random()*20+'px';document.body.appendChild(s);setTimeout(()=>s.remove(),5000)}}

// ===== Monte o Ranking =====
const rankingThemes=[
['Comidas favoritas',['Pizza','Hambúrguer','Sushi','Lasanha','Churrasco','Strogonoff','Pastel','Brigadeiro']],
['Cores favoritas',['Vermelho','Azul','Verde','Amarelo','Rosa','Roxo','Laranja','Preto']],
['Lugares para viajar',['Praia','Montanha','Campo','Cidade grande','Parque de diversões','Cruzeiro','Acampamento','Museu']],
['Animais favoritos',['Cachorro','Gato','Cavalo','Golfinho','Leão','Pinguim','Panda','Coruja']],
['Frutas favoritas',['Morango','Manga','Uva','Melancia','Abacaxi','Banana','Maçã','Laranja']],
['Sabores de sorvete',['Chocolate','Morango','Creme','Flocos','Limão','Pistache','Doce de leite','Coco']],
['Tipos de filme',['Comédia','Terror','Ação','Romance','Animação','Ficção científica','Suspense','Documentário']],
['Esportes',['Futebol','Vôlei','Natação','Basquete','Tênis','Surfe','Corrida','Judô']],
['Matérias da escola',['Matemática','Português','História','Geografia','Ciências','Educação Física','Artes','Inglês']],
['Superpoderes',['Voar','Invisibilidade','Super força','Teletransporte','Ler mentes','Parar o tempo','Falar com animais','Super velocidade']],
['Bebidas',['Suco','Refrigerante','Água de coco','Café','Chá','Milkshake','Limonada','Chocolate quente']],
['Programas de fim de semana',['Dormir até tarde','Cinema','Videogame','Churrasco','Sair com amigos','Maratonar série','Praticar esporte','Passear no parque']]];
const nextTheme=makeDeck(rankingThemes);
function rankingGame(){const guesser=state.players[state.turn],ranker=state.players[(state.turn+1)%state.players.length];const [theme,opts]=nextTheme();
const choose=(who,title,done)=>{const chosen=[];const draw=()=>{card(`<span class="eyebrow">Rodada ${state.round} de ${state.rounds}</span><h2>${esc(theme)}</h2><p><b>${esc(who)}</b>: ${title}</p><ol class="pick-slots">${[0,1,2,3,4].map(i=>`<li>${chosen[i]?`<button data-un="${i}">${esc(chosen[i])} ✕</button>`:'<span>—</span>'}</li>`).join('')}</ol><div class="opt-grid">${opts.map(o=>`<button class="opt" data-o="${esc(o)}" ${chosen.includes(o)?'disabled':''}>${esc(o)}</button>`).join('')}</div><button id="rkOk" class="primary-button" ${chosen.length<5?'disabled':''}>CONFIRMAR</button>`);
$$('[data-o]').forEach(b=>b.onclick=()=>{if(chosen.length<5){chosen.push(b.dataset.o);draw()}});$$('[data-un]').forEach(b=>b.onclick=()=>{chosen.splice(Number(b.dataset.un),1);draw()});$('#rkOk').onclick=()=>done(chosen)};draw()};
card(`<h2>Passe o celular para ${esc(ranker)}</h2><p>${esc(guesser)} não pode olhar!</p><p class="hint"><b>Como funciona:</b> ${esc(ranker)} escolhe, em segredo, o <b>seu</b> top 5 do tema (toque em 5 opções, da que mais gosta para a que menos gosta). Depois ${esc(guesser)} tenta adivinhar a ordem.</p><button id="rkStart" class="primary-button">COMEÇAR</button>`);
$('#rkStart').onclick=()=>choose(ranker,'toque nas 5 opções, da sua MAIOR favorita para a menor.',secret=>{card(`<h2>Agora é a vez de ${esc(guesser)}</h2><p>Passe o celular e tente adivinhar o top 5 de ${esc(ranker)}.</p><button id="rkGuess" class="primary-button">ADIVINHAR</button>`);
$('#rkGuess').onclick=()=>choose(guesser,`adivinhe o top 5 de ${esc(ranker)}, na ordem.`,guess=>{const exact=guess.filter((g,i)=>g===secret[i]).length;const near=guess.filter((g,i)=>g!==secret[i]&&secret.includes(g)).length;const pts=exact*2+near+(exact===5?2:0);state.scores[guesser]+=pts;board();
card(`<h2>${pts} ponto(s) para ${esc(guesser)}!</h2><div class="table-wrap"><table><tr><th></th><th>${esc(ranker)}</th><th>${esc(guesser)}</th></tr>${secret.map((s,i)=>`<tr><td>${i+1}º</td><td>${esc(s)}</td><td>${guess[i]===s?'✅':secret.includes(guess[i])?'🟡':'❌'} ${esc(guess[i])}</td></tr>`).join('')}</table></div><p>✅ posição certa (2) · 🟡 item certo, posição errada (1)</p><button id="rkNext" class="primary-button">CONTINUAR</button>`);$('#rkNext').onclick=advance})})}


// ===== Palavra com dica: banco ampliado =====
(()=>{const novas=`Elevador,Escada,Janela,Porta,Telhado,Garagem,Varanda,Quintal,Piscina,Lareira,Sofá,Geladeira,Fogão,Microondas,Liquidificador,Panela,Garfo,Faca,Colher,Prato,Copo,Xícara,Garrafa,Toalha,Travesseiro,Cobertor,Espelho,Chuveiro,Escova de dentes,Sabonete,Shampoo,Perfume,Chaveiro,Carteira,Mochila,Guarda-chuva,Óculos de sol,Relógio,Anel,Colar,Chapéu,Boné,Luva,Cachecol,Meia,Chinelo,Tênis,Bota,Camiseta,Calça jeans,Vestido,Pijama,Biquíni,Fantasia,Gravata,Cinto,Controle remoto,Carregador,Fone de ouvido,Tomada,Lâmpada,Ventilador,Ar-condicionado,Televisão,Computador,Teclado,Mouse,Impressora,Câmera,Tripé,Drone,Satélite,Foguete,Astronauta,Planeta,Estrela,Cometa,Eclipse,Galáxia,Telescópio,Microscópio,Bússola,Mapa,Passaporte,Mala,Aeroporto,Rodoviária,Estação de trem,Metrô,Ônibus,Táxi,Caminhão,Moto,Patinete,Skate,Helicóptero,Barco,Navio,Submarino,Jangada,Balão,Paraquedas,Pedágio,Semáforo,Faixa de pedestres,Posto de gasolina,Estacionamento,Hotel,Pousada,Barraca,Saco de dormir,Fogueira,Lanterna,Canivete,Binóculos,Protetor solar,Prancha de surfe,Boia,Guarda-sol,Cadeira de praia,Sorvete,Picolé,Algodão-doce,Pipoca,Churros,Coxinha,Pão de queijo,Tapioca,Cuscuz,Feijoada,Moqueca,Acarajé,Vatapá,Farofa,Arroz,Feijão,Macarrão,Hambúrguer,Batata frita,Cachorro-quente,Sanduíche,Omelete,Panqueca,Waffle,Bolo,Torta,Pudim,Mousse,Gelatina,Chiclete,Bala,Pirulito,Pão,Manteiga,Queijo,Presunto,Iogurte,Leite,Café,Chá,Suco,Refrigerante,Limonada,Caipirinha,Água de coco,Melancia,Morango,Manga,Uva,Banana,Laranja,Limão,Abacate,Mamão,Goiaba,Caju,Cenoura,Brócolis,Tomate,Alface,Cebola,Alho,Batata,Milho,Mandioca,Girassol,Rosa,Margarida,Orquídea,Cacto,Bambu,Palmeira,Cogumelo,Montanha,Vulcão,Cachoeira,Rio,Lago,Oceano,Deserto,Floresta,Savana,Caverna,Ilha,Península,Arco-íris,Trovão,Relâmpago,Furacão,Neve,Geada,Nevoeiro,Terremoto,Maré,Onda,Areia,Concha,Estrela-do-mar,Tubarão,Baleia,Golfinho,Polvo,Água-viva,Caranguejo,Tartaruga,Foca,Pinguim,Urso polar,Camelo,Girafa,Elefante,Leão,Tigre,Zebra,Hipopótamo,Macaco,Gorila,Canguru,Coala,Panda,Lobo,Raposa,Esquilo,Coelho,Morcego,Coruja,Águia,Papagaio,Tucano,Beija-flor,Flamingo,Pavão,Pato,Galinha,Porco,Vaca,Ovelha,Cavalo,Burro,Cabra,Borboleta,Abelha,Formiga,Aranha,Joaninha,Vaga-lume,Mosquito,Escorpião,Jacaré,Cobra,Sapo,Camaleão,Dinossauro,Dragão,Unicórnio,Sereia,Fantasma,Vampiro,Bruxa,Pirata,Cavaleiro,Rei,Rainha,Princesa,Robô,Alienígena,Super-herói,Detetive,Ladrão,Policial,Bombeiro,Médico,Dentista,Professor,Padeiro,Cozinheiro,Garçom,Piloto,Motorista,Cantor,Dançarino,Palhaço,Mágico,Jornalista,Fotógrafo,Arquiteto,Engenheiro,Advogado,Juiz,Jardineiro,Pintor,Escultor,Escritor,Bibliotecário,Veterinário,Cientista,Futebol,Vôlei,Basquete,Natação,Judô,Boxe,Tênis,Surfe,Ciclismo,Corrida,Ginástica,Balé,Xadrez,Damas,Baralho,Dominó,Quebra-cabeça,Pega-pega,Esconde-esconde,Pique-bandeira,Amarelinha,Pular corda,Bola de gude,Pipa,Pião,Boneca,Carrinho,Lego,Videogame,Karaokê,Piano,Violão,Guitarra,Bateria,Flauta,Violino,Trompete,Tambor,Microfone,Palco,Plateia,Circo,Cinema,Teatro,Museu,Biblioteca,Escola,Hospital,Farmácia,Padaria,Mercado,Shopping,Banco,Igreja,Estádio,Zoológico,Aquário,Parque de diversões,Montanha-russa,Roda-gigante,Carrossel,Praça,Ponte,Túnel,Castelo,Pirâmide,Farol,Moinho,Fazenda,Celeiro,Espantalho,Aniversário,Casamento,Formatura,Natal,Páscoa,Carnaval,Réveillon,Festa junina,Fogos de artifício,Presente,Balão de festa,Confete,Cartão postal,Selfie,Álbum de fotos,Lembrancinha,Souvenir,Feriado,Férias,Segunda-feira,Domingo,Despertador,Soneca,Pesadelo,Sonho,Cócegas,Espirro,Soluço,Bocejo,Risada,Abraço,Beijo,Saudade,Ciúmes,Coragem,Medo,Surpresa,Sorte,Azar,Segredo,Mentira,Piada,Fofoca`.split(',');
const nz=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();const have=new Set(generalWords.map(w=>nz(w)));novas.forEach(w=>{const k=nz(w);if(!have.has(k)){have.add(k);generalWords.push(w)}})})();

// ===== Metadados dos jogos (tela de escolha e banner) =====
const gameMeta={
'quem-sou-eu':{tags:['festa'],time:'10 min',c1:'#FFB703',c2:'#FB8500'},
'palavra-com-dica':{tags:['festa'],time:'10 min',c1:'#8338EC',c2:'#C77DFF',ink:'light'},
'altura-famosos':{tags:['solo','conhecimento'],time:'5 min',c1:'#06D6A0',c2:'#4CC9F0'},
'idade-famosos':{tags:['solo','conhecimento'],time:'5 min',c1:'#FF5D8F',c2:'#FF99AC'},
'adivinha':{tags:['conhecimento'],time:'10 min',c1:'#3A86FF',c2:'#5E60CE',ink:'light'},
'chute':{tags:['conhecimento'],time:'8 min',c1:'#FFD60A',c2:'#FFC300'},
'quem-e-mais':{tags:['festa'],time:'8 min',c1:'#FB5607',c2:'#FF006E',ink:'light'},
'nota':{tags:['festa'],time:'8 min',c1:'#80ED99',c2:'#38B000'},
'general':{tags:['sorte'],time:'15 min',c1:'#7209B7',c2:'#B5179E',ink:'light'},
'suspeitos':{tags:['festa'],time:'10 min',c1:'#D00000',c2:'#E85D04',ink:'light'},
'top10':{tags:['solo','conhecimento'],time:'10 min',c1:'#00B4D8',c2:'#0077B6',ink:'light'},
'musica':{tags:['solo','conhecimento'],time:'8 min',c1:'#F72585',c2:'#7209B7',ink:'light'},
'ranking':{tags:['festa'],time:'10 min',c1:'#FF9E00',c2:'#FF4D6D'},
'quiz':{tags:['solo','conhecimento'],time:'10 min',c1:'#00C9A7',c2:'#845EC2',ink:'light'}};
function updateBanner(){const el=document.getElementById('gameBanner');if(!el||typeof state==='undefined'||!state.game)return;const m=gameMeta[state.game.id]||{};const total=state.rounds>999?0:state.rounds;const pct=total?Math.min(100,Math.round((state.round-1)/total*100)):0;
el.style.background=`linear-gradient(135deg,${m.c1||'#ffd83d'},${m.c2||'#ffa751'})`;
el.innerHTML=`<span class="gb-icon">${state.game.icon}</span><div class="gb-text"><b>${esc(state.game.name)}</b><small>${state.tiebreak?'Desempate':total?`Rodada ${Math.min(state.round,total)} de ${total}`:'Modo sozinho'}</small></div>${total?`<div class="gb-bar"><i style="width:${pct}%"></i></div>`:''}`}
// Medalhas no placar final
new MutationObserver(()=>{const box=document.getElementById('resultContent');if(!box||box.dataset.medals===box.innerHTML.length+'')return;const rows=[...box.querySelectorAll('p,li,div')].filter(e=>!e.children.length&&/^.+: -?\d+ ponto\(s\)$/.test(e.textContent.trim()));const pts=rows.map(e=>Number(e.textContent.match(/(-?\d+) ponto/)[1]));const order=[...new Set(pts)];rows.forEach((e,i)=>{if(!/^[🥇🥈🥉▫]/u.test(e.textContent.trim()))e.textContent=(['🥇','🥈','🥉'][order.indexOf(pts[i])]||'▫️')+' '+e.textContent.trim()});box.dataset.medals=box.innerHTML.length+''}).observe(document.body,{childList:true,subtree:true});

// ===== Monte o Ranking: mais temas =====
rankingThemes.push(
['Desenhos e séries',['Turma da Mônica','Bob Esponja','Pokémon','Friends','Stranger Things','Chaves','Os Simpsons','Harry Potter']],
['Sabores de pizza',['Calabresa','Mussarela','Portuguesa','Frango com catupiry','Quatro queijos','Marguerita','Pepperoni','Chocolate']],
['Estilos de música',['Pop','Rock','Funk','Sertanejo','Pagode','Rap','Eletrônica','MPB']],
['Destinos de viagem',['Paris','Nova York','Rio de Janeiro','Orlando','Japão','Itália','Fernando de Noronha','Gramado']],
['Meios de transporte',['Avião','Carro','Moto','Bicicleta','Trem','Navio','Ônibus','Helicóptero']],
['Doces',['Brigadeiro','Beijinho','Pudim','Pavê','Churros','Sorvete','Bolo de cenoura','Torta de limão']],
['Lanches da escola',['Pão de queijo','Coxinha','Biscoito recheado','Suco de caixinha','Sanduíche natural','Pipoca','Bolo','Fruta']],
['Hobbies',['Ler','Desenhar','Cozinhar','Jogar videogame','Fotografar','Cantar','Dançar','Assistir séries']],
['Redes e aplicativos',['WhatsApp','Instagram','TikTok','YouTube','Spotify','Netflix','Pinterest','Discord']],
['Cômodos da casa',['Quarto','Sala','Cozinha','Banheiro','Varanda','Quintal','Garagem','Escritório']],
['Festas e datas',['Natal','Aniversário','Carnaval','Réveillon','Páscoa','Festa junina','Halloween','Dia das Crianças']],
['Instrumentos musicais',['Violão','Piano','Bateria','Guitarra','Flauta','Violino','Saxofone','Ukulele']],
['Profissões dos sonhos',['Médico','Astronauta','Professor','Jogador de futebol','Cantor','Chef de cozinha','Piloto','Cientista']],
['Frutas tropicais',['Manga','Abacaxi','Caju','Goiaba','Maracujá','Mamão','Coco','Acerola']],
['Momentos do dia',['Manhã cedo','Meio-dia','Tarde','Pôr do sol','Noite','Madrugada','Hora do almoço','Fim de semana']],
['Estações e climas',['Verão','Inverno','Primavera','Outono','Dia de chuva','Dia de sol','Dia nublado','Neve']],
['Jogos de mesa e cartas',['Uno','Xadrez','Baralho','Dominó','Banco Imobiliário','Jogo da vida','Dama','Truco']],
['Tipos de café da manhã',['Pão com manteiga','Tapioca','Cuscuz','Bolo','Panqueca','Ovos mexidos','Cereal','Frutas']],
['Cidades do Brasil',['São Paulo','Rio de Janeiro','Salvador','Florianópolis','Recife','Belo Horizonte','Fortaleza','Gramado']],
['Animais de estimação',['Cachorro','Gato','Peixe','Coelho','Hamster','Papagaio','Tartaruga','Cavalo']],
['Superpoderes de sorte',['Nunca sentir sono','Nunca ter fome','Falar todos os idiomas','Ser super rápido','Ficar invisível','Viajar no tempo','Voar','Ler pensamentos']],
['Estilos de roupa',['Esportivo','Social','Casual','Vintage','Streetwear','Fantasia','Pijama','Tudo preto']]);

// ===== Adivinha: mais cartas (animais, objetos, lugares, personagens e pessoas) =====
(()=>{const C=(a,s)=>({answer:a,clues:s.split('|')});const nz=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const novas=[
C("Leão","Sou um mamífero.|Vivo em grupos familiares.|Meu rugido pode ser ouvido de muito longe.|Os machos têm uma juba.|Sou chamado de rei da selva."),
C("Elefante","Sou um mamífero.|Sou o maior animal terrestre.|Tenho uma memória famosa.|Uso minha tromba para beber e pegar coisas.|Tenho presas de marfim."),
C("Girafa","Sou um mamífero herbívoro.|Vivo na África.|Como folhas de árvores altas.|Tenho manchas pelo corpo.|Sou o animal mais alto do mundo."),
C("Pinguim","Sou uma ave, mas não voo.|Nado muito bem.|Vivo principalmente no hemisfério sul.|Ando meio desengonçado em terra.|Pareço estar sempre de smoking."),
C("Golfinho","Sou um mamífero marinho.|Sou muito inteligente.|Me comunico com cliques e assobios.|Vivo em grupos chamados de cardumes ou bandos.|Costumo pular fora d'água."),
C("Camaleão","Sou um réptil.|Tenho olhos que giram de forma independente.|Minha língua é muito longa e rápida.|Vivo em árvores.|Mudo de cor."),
C("Polvo","Vivo no mar.|Não tenho ossos.|Sou muito esperto.|Tenho três corações.|Tenho oito braços com ventosas."),
C("Canguru","Sou um mamífero.|Vivo principalmente na Austrália.|Me movo dando grandes saltos.|Tenho uma cauda forte.|Carrego meu filhote em uma bolsa."),
C("Panda","Sou um mamífero.|Tenho pelagem preta e branca.|Vivo em florestas de montanha na China.|Passo boa parte do dia comendo.|Minha comida favorita é bambu."),
C("Tubarão","Vivo no mar.|Não tenho ossos, meu esqueleto é de cartilagem.|Perco e troco dentes ao longo da vida.|Tenho uma nadadeira dorsal famosa.|Sou um grande predador dos oceanos."),
C("Coruja","Sou uma ave.|Tenho hábitos noturnos.|Giro a cabeça quase por completo.|Tenho olhos grandes e voo silencioso.|Sou símbolo de sabedoria."),
C("Beija-flor","Sou uma ave muito pequena.|Me alimento de néctar.|Bato as asas muito rápido.|Consigo ficar parado no ar.|Posso até voar de ré."),
C("Tartaruga","Sou um réptil.|Posso viver muitos anos.|Ando devagar.|Tenho um casco que me protege.|Posso me esconder dentro dele."),
C("Morcego","Sou um mamífero.|Sou ativo à noite.|Uso o eco para me orientar.|Muitos de nós dormem de cabeça para baixo.|Sou o único mamífero que voa de verdade."),
C("Urso polar","Sou um mamífero.|Vivo no Ártico.|Sou um excelente nadador.|Tenho uma pelagem que parece branca.|Caço focas no gelo."),
C("Águia","Sou uma ave de rapina.|Tenho visão incrível.|Faço ninhos em lugares altos.|Sou símbolo de países e times.|Sou considerada rainha dos céus."),
C("Zebra","Sou um mamífero herbívoro.|Vivo na savana africana.|Pareço um cavalo.|Vivo em manadas.|Tenho listras pretas e brancas."),
C("Borboleta","Sou um inseto.|Passei por uma transformação completa.|Já fui lagarta.|Fiquei dentro de um casulo.|Tenho asas coloridas."),
C("Cavalo-marinho","Vivo no mar.|Sou um peixe, mesmo não parecendo.|Tenho a cabeça parecida com a de um cavalo.|Nado em pé.|O macho é quem carrega os filhotes."),
C("Preguiça","Sou um mamífero.|Vivo em árvores nas florestas tropicais.|Passo muito tempo parada.|Me movo muito devagar.|Meu nome é também sinônimo de moleza."),
C("Guarda-chuva","Sou um objeto.|Costumo ser portátil.|Você me leva quando o tempo fecha.|Posso abrir e fechar.|Protejo você da chuva."),
C("Relógio","Sou um objeto.|Posso ser de pulso ou de parede.|Tenho números.|Tenho ponteiros ou visor digital.|Marco as horas."),
C("Espelho","Sou um objeto.|Costumo ficar em banheiros e quartos.|Sou feito de vidro.|Você olha para mim para se arrumar.|Mostro seu reflexo."),
C("Bússola","Sou um objeto.|Ajudo exploradores e viajantes.|Tenho uma agulha magnética.|Funciono sem bateria.|Sempre aponto para o norte."),
C("Violão","Sou um instrumento musical.|Sou feito de madeira.|Tenho cordas.|Sou muito comum em rodas de amigos.|Tenho seis cordas e um buraco no meio."),
C("Câmera fotográfica","Sou um objeto.|Registro momentos.|Tenho uma lente.|Posso ter flash.|Faço fotos."),
C("Telescópio","Sou um instrumento.|Tenho lentes ou espelhos.|Astrônomos me usam.|Funciono melhor em noites escuras.|Mostro objetos distantes no céu."),
C("Ampulheta","Sou um objeto antigo.|Sou feita de vidro.|Tenho dois compartimentos.|Dentro de mim passa areia.|Meço o tempo."),
C("Mochila","Sou um objeto.|Alunos e viajantes me usam.|Tenho alças.|Tenho zíperes e bolsos.|Levo suas coisas nas costas."),
C("Bicicleta","Sou um meio de transporte.|Não uso combustível.|Tenho duas rodas.|Tenho pedais e guidão.|Você me equilibra enquanto pedala."),
C("Lanterna","Sou um objeto.|Uso pilhas ou bateria.|Ajudo em acampamentos.|Tenho um botão para ligar.|Ilumino no escuro."),
C("Torre Eiffel","Sou um monumento.|Fico na Europa.|Sou feita de ferro.|Fui construída para uma exposição universal.|Sou o símbolo de Paris."),
C("Cristo Redentor","Sou um monumento.|Fico no Brasil.|Estou no alto de uma montanha.|Fui inaugurado em 1931.|Abro os braços sobre o Rio de Janeiro."),
C("Pirâmides do Egito","Sou uma construção muito antiga.|Fico na África.|Fui feita com enormes blocos de pedra.|Serviram de túmulos.|A maior de mim é a de Gizé."),
C("Muralha da China","Sou uma construção gigantesca.|Fico na Ásia.|Fui construída por muitos séculos.|Servi para proteger fronteiras.|Sou uma das maiores obras humanas."),
C("Machu Picchu","Sou uma cidade antiga.|Fico na América do Sul.|Estou no alto dos Andes.|Fui construída pelos incas.|Fico no Peru."),
C("Coliseu","Sou uma construção antiga.|Fico na Europa.|Tenho formato de arena.|Aqui aconteciam lutas de gladiadores.|Fico em Roma."),
C("Estátua da Liberdade","Sou um monumento.|Fico na América do Norte.|Fui presente da França.|Seguro uma tocha.|Recebo quem chega a Nova York pelo mar."),
C("Cataratas do Iguaçu","Sou uma maravilha natural.|Fico na fronteira de países.|Sou feita de muitas quedas d'água.|Fico entre Brasil e Argentina.|Tenho a Garganta do Diabo."),
C("Pão de Açúcar","Sou um ponto turístico.|Fico no Brasil.|Posso ser visitado de bondinho.|Sou um morro de pedra.|Fico no Rio de Janeiro."),
C("Big Ben","Sou um símbolo de uma capital.|Fico na Europa.|Sou uma torre com relógio.|Tenho um sino famoso.|Fico em Londres."),
C("Taj Mahal","Sou uma construção famosa.|Fico na Ásia.|Sou feito de mármore branco.|Fui construído como um mausoléu por amor.|Fico na Índia."),
C("Fernando de Noronha","Sou um arquipélago.|Fico no Brasil.|Tenho praias e golfinhos.|Fico no Oceano Atlântico.|Pertenço a Pernambuco."),
C("Amazônia","Sou uma floresta.|Sou a maior floresta tropical do mundo.|Abrigo milhões de espécies.|Tenho um rio gigante.|Cubro boa parte do norte do Brasil."),
C("Deserto do Saara","Sou um lugar muito quente.|Fico na África.|Tenho dunas de areia.|Chove pouquíssimo.|Sou o maior deserto quente do mundo."),
C("Monte Everest","Sou uma montanha.|Fico na Ásia.|Escaladores sonham em me alcançar.|Meu topo tem neve o ano todo.|Sou a montanha mais alta do mundo."),
C("Harry Potter","Sou um personagem de livros.|Sou um bruxo.|Estudo em uma escola de magia.|Tenho uma cicatriz em forma de raio.|Meus melhores amigos são Rony e Hermione."),
C("Homem-Aranha","Sou um super-herói.|Meu alter ego é um jovem fotógrafo.|Fui picado por uma aranha.|Lanço teias.|Meu nome verdadeiro é Peter Parker."),
C("Pikachu","Sou um personagem de jogos e desenhos.|Sou amarelo.|Tenho orelhas pontudas.|Solto eletricidade.|Sou um Pokémon."),
C("Sherlock Holmes","Sou um personagem de livros.|Sou um detetive.|Fumo cachimbo e uso um chapéu característico.|Moro em Londres.|Meu parceiro é o Dr. Watson."),
C("Cinderela","Sou uma princesa de contos de fadas.|Tenho uma madrasta e meias-irmãs.|Uma fada me ajuda.|Fujo do baile à meia-noite.|Perco um sapatinho de cristal."),
C("Branca de Neve","Sou uma princesa de contos de fadas.|Tenho uma madrasta malvada.|Moro numa casa na floresta.|Como uma maçã envenenada.|Moro com sete anões."),
C("Pinóquio","Sou um personagem de um conto italiano.|Fui feito de madeira.|Ganhei vida.|Sou criação de Gepeto.|Meu nariz cresce quando minto."),
C("Peter Pan","Sou um personagem de livros.|Não quero crescer.|Moro numa terra mágica.|Tenho uma fadinha amiga.|Meu inimigo é o Capitão Gancho."),
C("Super-Homem","Sou um super-herói.|Vim de outro planeta.|Uso uma capa.|Meu alter ego é jornalista.|Sou o Homem de Aço."),
C("Mario","Sou um personagem de videogame.|Uso um boné vermelho.|Tenho um bigode.|Sou encanador.|Salvo a Princesa Peach."),
C("Mônica","Sou uma personagem de quadrinhos brasileiros.|Sou uma menina.|Tenho um coelhinho de pelúcia.|Sou a dona da rua.|Meus amigos são Cebolinha, Magali e Cascão."),
C("Saci-Pererê","Sou uma figura do folclore brasileiro.|Gosto de fazer travessuras.|Uso um gorro vermelho.|Fumo um cachimbo.|Tenho uma perna só."),
C("Curupira","Sou uma figura do folclore brasileiro.|Protejo as florestas.|Tenho cabelos de fogo.|Engano caçadores.|Meus pés são virados para trás."),
C("Chapeuzinho Vermelho","Sou uma personagem de contos de fadas.|Visito alguém na floresta.|Levo uma cesta de doces.|Encontro um animal que finge ser outra pessoa.|Falo do tamanho dos olhos e dentes do lobo."),
C("Shrek","Sou um personagem de filmes de animação.|Sou verde.|Moro num pântano.|Tenho um amigo burro falante.|Sou um ogro."),
C("Albert Einstein","Sou uma pessoa real.|Nasci na Alemanha.|Fui um cientista.|Ganhei o Nobel de Física.|Criei a teoria da relatividade."),
C("Santos Dumont","Sou uma pessoa real.|Sou brasileiro.|Nasci em Minas Gerais.|Fui um inventor.|Sou chamado de Pai da Aviação."),
C("Pelé","Sou uma pessoa real.|Sou brasileiro.|Joguei no Santos.|Ganhei três Copas do Mundo.|Meu apelido é Rei do Futebol."),
C("Leonardo da Vinci","Sou uma pessoa real.|Nasci na Itália.|Fui artista, inventor e cientista.|Pintei uma obra com um sorriso famoso.|Pintei a Mona Lisa."),
C("Michael Jackson","Sou uma pessoa real.|Fui cantor e dançarino.|Comecei a carreira ainda criança.|Usava uma luva brilhante.|Sou chamado de Rei do Pop."),
C("Marta","Sou uma pessoa real.|Sou brasileira.|Sou jogadora de futebol.|Fui eleita várias vezes a melhor do mundo.|Sou a rainha do futebol feminino."),
C("Ayrton Senna","Sou uma pessoa real.|Sou brasileiro.|Fui piloto.|Ganhei três títulos mundiais.|Corria de Fórmula 1."),
C("Machado de Assis","Sou uma pessoa real.|Sou brasileiro.|Fui escritor.|Fundei a Academia Brasileira de Letras.|Escrevi Dom Casmurro."),
C("Frida Kahlo","Sou uma pessoa real.|Nasci no México.|Fui pintora.|Pintei muitos autorretratos.|Tinha sobrancelhas marcantes e usava flores no cabelo."),
C("Mozart","Sou uma pessoa real.|Nasci na Áustria.|Fui compositor.|Compus desde criança.|Sou conhecido como um gênio da música clássica."),
C("Marie Curie","Sou uma pessoa real.|Nasci na Polônia.|Fui cientista.|Ganhei dois prêmios Nobel.|Estudei a radioatividade."),
C("Charles Chaplin","Sou uma pessoa real.|Fui ator e diretor.|Fiz cinema mudo.|Usava bigode pequeno e chapéu-coco.|Criei o personagem Carlitos."),
C("Oscar Niemeyer","Sou uma pessoa real.|Sou brasileiro.|Fui arquiteto.|Gostava de curvas.|Projetei os prédios principais de Brasília."),
C("Clarice Lispector","Sou uma pessoa real.|Nasci na Ucrânia, mas me tornei brasileira.|Fui escritora.|Escrevi A Hora da Estrela.|Escrevi Perto do Coração Selvagem."),
C("Cristiano Ronaldo","Sou uma pessoa real.|Sou português.|Sou jogador de futebol.|Joguei no Real Madrid e na Juventus.|Meu apelido é CR7."),
C("Lionel Messi","Sou uma pessoa real.|Sou argentino.|Sou jogador de futebol.|Passei muitos anos no Barcelona.|Ganhei a Copa do Mundo de 2022.")
];
const have=new Set(adivinhaCards.map(c=>nz(c.answer)));novas.forEach(c=>{if(!have.has(nz(c.answer))){have.add(nz(c.answer));adivinhaCards.push(c)}})})();

// ===== Quiz: mais de 300 perguntas =====
games.push({id:"quiz",name:"Quiz",icon:"❓",color:"blue",description:"Perguntas de múltipla escolha sobre tudo um pouco.",rules:["Cada pessoa responde uma pergunta por vez, com 4 opções.","Acertou? Ganha 1 ponto. Errou? Aparece a resposta certa.","Escolha todas as categorias ou só uma: Geografia, História, Ciências, Brasil, Entretenimento, Esportes, Natureza, Corpo humano, Tecnologia, Gastronomia ou Arte e Literatura.","Pode jogar sozinho para treinar."]});
const quizNames={GEO:'Geografia',HIS:'História',CIE:'Ciências',BRA:'Brasil',POP:'Entretenimento',ESP:'Esportes',NAT:'Natureza',COR:'Corpo humano',TEC:'Tecnologia',GAS:'Gastronomia',ART:'Arte e Literatura'};
const quizBank=`GEO;Qual é a capital da Austrália?;Camberra;Sydney;Melbourne;Perth
GEO;Qual é o maior país da América do Sul em área?;Brasil;Argentina;Peru;Colômbia
GEO;Qual é o rio mais extenso do Brasil?;Amazonas;São Francisco;Paraná;Tocantins
GEO;Em que continente fica o Egito?;África;Ásia;Europa;Oceania
GEO;Qual é a capital do Canadá?;Ottawa;Toronto;Vancouver;Montreal
GEO;Qual é o menor país do mundo?;Vaticano;Mônaco;San Marino;Malta
GEO;Qual oceano banha a costa leste do Brasil?;Atlântico;Pacífico;Índico;Ártico
GEO;Qual é a capital da Argentina?;Buenos Aires;Córdoba;Rosário;Mendoza
GEO;Qual país tem a maior população do mundo atualmente?;Índia;China;Estados Unidos;Indonésia
GEO;Qual é o maior deserto quente do mundo?;Saara;Gobi;Kalahari;Atacama
GEO;Qual é a capital da Itália?;Roma;Milão;Veneza;Nápoles
GEO;Quantos estados tem o Brasil, sem contar o Distrito Federal?;26;27;25;24
GEO;Qual é a capital do Japão?;Tóquio;Quioto;Osaka;Nagoia
GEO;Qual cordilheira fica na costa oeste da América do Sul?;Andes;Alpes;Himalaia;Apalaches
GEO;Qual é o maior país do mundo em área?;Rússia;Canadá;China;Estados Unidos
GEO;Qual é a capital de Portugal?;Lisboa;Porto;Coimbra;Braga
GEO;Qual país é conhecido como Terra do Sol Nascente?;Japão;China;Coreia do Sul;Tailândia
GEO;Em qual país fica o Monte Fuji?;Japão;China;Nepal;Coreia do Sul
GEO;Qual é o maior oceano do planeta?;Pacífico;Atlântico;Índico;Ártico
GEO;Qual é a capital da França?;Paris;Lyon;Marselha;Nice
GEO;Qual país tem formato parecido com uma bota?;Itália;Grécia;Espanha;Portugal
GEO;Qual cidade é conhecida como Cidade Maravilhosa?;Rio de Janeiro;Salvador;São Paulo;Recife
GEO;Qual é o ponto mais alto do Brasil?;Pico da Neblina;Pico da Bandeira;Monte Roraima;Pedra Azul
GEO;Qual é a capital do Chile?;Santiago;Valparaíso;Lima;Quito
GEO;Em qual país fica a cidade de Marrakech?;Marrocos;Egito;Tunísia;Argélia
GEO;Qual é a capital da Espanha?;Madri;Barcelona;Sevilha;Valência
GEO;Qual rio passa por Paris?;Sena;Tâmisa;Reno;Danúbio
GEO;Qual mar fica entre a Europa e a África?;Mediterrâneo;Báltico;Negro;Vermelho
GEO;Qual é a capital da Alemanha?;Berlim;Munique;Hamburgo;Frankfurt
GEO;Em qual país fica Machu Picchu?;Peru;Bolívia;Equador;Colômbia
GEO;Qual é a capital do México?;Cidade do México;Guadalajara;Cancún;Monterrey
GEO;Qual é o país mais populoso da América do Sul?;Brasil;Argentina;Colômbia;Peru
HIS;Quem comandou a frota que chegou ao Brasil em 1500?;Pedro Álvares Cabral;Cristóvão Colombo;Vasco da Gama;Américo Vespúcio
HIS;Em que ano foi proclamada a Independência do Brasil?;1822;1500;1889;1808
HIS;Quem foi o primeiro presidente do Brasil?;Deodoro da Fonseca;Getúlio Vargas;Dom Pedro II;Floriano Peixoto
HIS;Qual civilização construiu Machu Picchu?;Inca;Asteca;Maia;Olmeca
HIS;Em que ano caiu o Muro de Berlim?;1989;1961;1991;1975
HIS;Qual rainha governou o Reino Unido por 70 anos?;Elizabeth II;Vitória;Elizabeth I;Maria Stuart
HIS;Qual guerra terminou em 1945?;Segunda Guerra Mundial;Primeira Guerra Mundial;Guerra Fria;Guerra do Vietnã
HIS;Quem pintou a Mona Lisa?;Leonardo da Vinci;Michelangelo;Rafael;Van Gogh
HIS;Qual povo construiu as pirâmides de Gizé?;Egípcios;Gregos;Romanos;Persas
HIS;Quem liderou a independência da Índia com a não violência?;Mahatma Gandhi;Nehru;Buda;Indira Gandhi
HIS;Em que ano o homem pisou na Lua pela primeira vez?;1969;1959;1972;1965
HIS;Quem foi Dom Pedro I?;Primeiro imperador do Brasil;Primeiro presidente do Brasil;Líder da Inconfidência Mineira;Rei da Espanha
HIS;Em que data foi proclamada a República no Brasil?;15 de novembro de 1889;7 de setembro de 1822;13 de maio de 1888;21 de abril de 1960
HIS;Qual lei aboliu a escravidão no Brasil?;Lei Áurea;Lei do Ventre Livre;Lei Eusébio de Queirós;Lei dos Sexagenários
HIS;Quem liderou o Quilombo dos Palmares?;Zumbi;Dandara;Tiradentes;Antônio Conselheiro
HIS;Quem foi condenado à forca na Inconfidência Mineira?;Tiradentes;Zumbi;Dom Pedro II;Frei Caneca
HIS;Qual império era governado por Júlio César?;Romano;Grego;Persa;Otomano
HIS;Qual cidade foi soterrada pelo Vesúvio em 79 d.C.?;Pompeia;Atenas;Cartago;Esparta
HIS;Qual navio naufragou em 1912 após atingir um iceberg?;Titanic;Britannic;Lusitânia;Bismarck
HIS;Quem foi o primeiro ser humano a viajar ao espaço?;Yuri Gagarin;Neil Armstrong;Buzz Aldrin;Alan Shepard
HIS;Qual país lançou a bomba atômica sobre Hiroshima?;Estados Unidos;União Soviética;Alemanha;Reino Unido
HIS;Qual revolução tem o lema Liberdade, Igualdade, Fraternidade?;Revolução Francesa;Revolução Russa;Revolução Industrial;Revolução Americana
HIS;Quem liderou a Alemanha nazista?;Adolf Hitler;Benito Mussolini;Otto von Bismarck;Joseph Stalin
HIS;Quem foi o primeiro presidente dos Estados Unidos?;George Washington;Abraham Lincoln;Thomas Jefferson;John Adams
HIS;Qual presidente brasileiro mandou construir Brasília?;Juscelino Kubitschek;Getúlio Vargas;Jânio Quadros;Eurico Dutra
HIS;Em que ano Brasília foi inaugurada?;1960;1950;1970;1956
HIS;Qual povo criou a escrita cuneiforme na Mesopotâmia?;Sumérios;Romanos;Vikings;Fenícios
HIS;Quem foi Cleópatra?;Rainha do Egito;Imperatriz de Roma;Deusa grega;Rainha da Pérsia
HIS;Qual foi a primeira capital do Brasil?;Salvador;Rio de Janeiro;Brasília;Recife
HIS;Qual evento marcou o início da Primeira Guerra Mundial?;Assassinato do arquiduque Francisco Ferdinando;Queda da Bastilha;Invasão da Polônia;Ataque a Pearl Harbor
HIS;Qual era a profissão de Santos Dumont?;Aviador e inventor;Médico;Político;Navegador
CIE;Qual é o planeta mais próximo do Sol?;Mercúrio;Vênus;Marte;Terra
CIE;Qual é o maior planeta do sistema solar?;Júpiter;Saturno;Netuno;Terra
CIE;Qual gás as plantas absorvem na fotossíntese?;Gás carbônico;Oxigênio;Nitrogênio;Hidrogênio
CIE;Qual é a fórmula química da água?;H2O;CO2;O2;NaCl
CIE;Quantos planetas tem o sistema solar?;8;9;7;10
CIE;Qual elemento químico tem símbolo O?;Oxigênio;Ouro;Osmio;Hidrogênio
CIE;Qual elemento químico tem símbolo Fe?;Ferro;Flúor;Fósforo;Frâncio
CIE;Qual é aproximadamente a velocidade da luz?;300 mil km/s;300 km/s;30 mil km/s;3 milhões km/s
CIE;Qual planeta é conhecido como planeta vermelho?;Marte;Vênus;Júpiter;Mercúrio
CIE;Qual é o satélite natural da Terra?;Lua;Fobos;Europa;Titã
CIE;Quem formulou a lei da gravitação universal?;Isaac Newton;Albert Einstein;Galileu Galilei;Nikola Tesla
CIE;Quem propôs a teoria da relatividade?;Albert Einstein;Isaac Newton;Stephen Hawking;Marie Curie
CIE;Em que temperatura a água ferve ao nível do mar?;100 °C;90 °C;120 °C;80 °C
CIE;Qual é a unidade de força no Sistema Internacional?;Newton;Joule;Watt;Pascal
CIE;Qual planeta é famoso por seus anéis?;Saturno;Marte;Vênus;Mercúrio
CIE;Qual camada da atmosfera protege contra os raios ultravioleta?;Camada de ozônio;Troposfera;Ionosfera;Exosfera
CIE;Qual metal é líquido à temperatura ambiente?;Mercúrio;Ferro;Cobre;Alumínio
CIE;Qual é o elemento mais abundante no universo?;Hidrogênio;Oxigênio;Hélio;Carbono
CIE;A Terra leva cerca de 365 dias para completar o quê?;Uma volta ao redor do Sol;Uma rotação sobre o eixo;Uma volta em torno da Lua;Um eclipse
CIE;Qual instrumento mede a temperatura?;Termômetro;Barômetro;Anemômetro;Higrômetro
CIE;Qual instrumento mede a pressão atmosférica?;Barômetro;Termômetro;Anemômetro;Sismógrafo
CIE;Quem descobriu a penicilina?;Alexander Fleming;Louis Pasteur;Marie Curie;Charles Darwin
CIE;Quem propôs a evolução por seleção natural?;Charles Darwin;Gregor Mendel;Louis Pasteur;Isaac Newton
CIE;Como se chama a passagem da água do estado líquido para o gasoso?;Evaporação;Condensação;Solidificação;Fusão
CIE;Qual gás forma a maior parte da atmosfera terrestre?;Nitrogênio;Oxigênio;Gás carbônico;Hidrogênio
CIE;Qual é a estrela mais próxima da Terra?;Sol;Sirius;Alfa Centauri;Polaris
CIE;O que a astronomia estuda?;Os astros e o universo;Os animais;Os terremotos;As plantas
CIE;Qual é o planeta mais quente do sistema solar?;Vênus;Mercúrio;Marte;Júpiter
CIE;Qual cor resulta da mistura de tinta azul com amarela?;Verde;Roxo;Laranja;Marrom
BRA;Qual é a capital do Brasil?;Brasília;Rio de Janeiro;São Paulo;Salvador
BRA;Qual é a cidade mais populosa do Brasil?;São Paulo;Rio de Janeiro;Brasília;Salvador
BRA;Qual é o maior estado do Brasil em área?;Amazonas;Pará;Mato Grosso;Minas Gerais
BRA;Qual bioma predomina no sertão nordestino?;Caatinga;Pampa;Pantanal;Mata Atlântica
BRA;Qual bioma ocupa o sul do Rio Grande do Sul?;Pampa;Caatinga;Cerrado;Pantanal
BRA;Qual é a maior planície alagável do mundo, localizada no Brasil?;Pantanal;Amazônia;Cerrado;Pampa
BRA;Qual é a moeda do Brasil?;Real;Peso;Cruzeiro;Dólar
BRA;Qual bebida típica gaúcha é feita com erva-mate?;Chimarrão;Quentão;Caldo de cana;Guaraná
BRA;Qual festa popular acontece entre fevereiro e março?;Carnaval;Festa Junina;Natal;Páscoa
BRA;Qual prato típico leva feijão preto e carnes?;Feijoada;Moqueca;Acarajé;Baião de dois
BRA;Qual estado é famoso pelo acarajé?;Bahia;Rio Grande do Sul;Paraná;Mato Grosso
BRA;Qual rio forma as Cataratas do Iguaçu?;Rio Iguaçu;Rio Paraná;Rio Uruguai;Rio São Francisco
BRA;Qual cidade tem o Pelourinho?;Salvador;Recife;Olinda;São Luís
BRA;Qual cidade abriga o Cristo Redentor?;Rio de Janeiro;São Paulo;Brasília;Belo Horizonte
BRA;Qual é o esporte mais popular do Brasil?;Futebol;Vôlei;Basquete;Tênis
BRA;Quem escreveu Dom Casmurro?;Machado de Assis;José de Alencar;Monteiro Lobato;Graciliano Ramos
BRA;Quem criou o Sítio do Picapau Amarelo?;Monteiro Lobato;Ziraldo;Maurício de Sousa;Ruth Rocha
BRA;Quem criou a Turma da Mônica?;Maurício de Sousa;Ziraldo;Monteiro Lobato;Ruth Rocha
BRA;Quem criou O Menino Maluquinho?;Ziraldo;Maurício de Sousa;Monteiro Lobato;Ruth Rocha
BRA;Qual cantor é conhecido como Rei da música brasileira?;Roberto Carlos;Tim Maia;Caetano Veloso;Jorge Ben
BRA;Qual rio nasce em Minas Gerais e atravessa o Nordeste?;São Francisco;Amazonas;Tocantins;Paraná
BRA;Qual usina é binacional, entre Brasil e Paraguai?;Itaipu;Belo Monte;Tucuruí;Furnas
BRA;Qual cidade é conhecida como Terra da Garoa?;São Paulo;Curitiba;Porto Alegre;Florianópolis
BRA;Qual ritmo é típico de Pernambuco e do Carnaval de Recife?;Frevo;Samba de roda;Axé;Carimbó
BRA;Qual ritmo é típico do Pará?;Carimbó;Frevo;Maracatu;Forró
BRA;Qual ritmo nordestino usa sanfona, zabumba e triângulo?;Forró;Samba;Funk;Bossa nova
BRA;Qual é o maior felino das Américas, encontrado no Brasil?;Onça-pintada;Puma;Jaguatirica;Gato-do-mato
BRA;Em que data se comemora a Independência do Brasil?;7 de setembro;15 de novembro;21 de abril;12 de outubro
BRA;Qual parque nacional brasileiro fica na fronteira com a Argentina?;Iguaçu;Chapada Diamantina;Lençóis Maranhenses;Fernando de Noronha
BRA;Em qual estado ficam os Lençóis Maranhenses?;Maranhão;Piauí;Ceará;Bahia
POP;Qual é o nome do bruxo criado por J. K. Rowling?;Harry Potter;Percy Jackson;Gandalf;Merlin
POP;Quem diz Eu sou seu pai em Star Wars?;Darth Vader;Luke Skywalker;Han Solo;Yoda
POP;Qual boneco de madeira ganha vida e tem o nariz que cresce?;Pinóquio;Woody;Chucky;Gepeto
POP;Qual animação mostra um peixe-palhaço que se perde no mar?;Procurando Nemo;Moana;Shrek;Carros
POP;Qual banda britânica cantou Hey Jude?;The Beatles;Queen;The Rolling Stones;Pink Floyd
POP;Quem canta Shake It Off?;Taylor Swift;Beyoncé;Rihanna;Adele
POP;Qual cantora é conhecida como Rainha do Pop?;Madonna;Beyoncé;Lady Gaga;Britney Spears
POP;Qual empresa criou o personagem Mario?;Nintendo;Sega;Sony;Atari
POP;Qual jogo é feito de blocos e tem criaturas chamadas Creepers?;Minecraft;Roblox;Fortnite;Terraria
POP;Qual é o ratinho mais famoso da Disney?;Mickey Mouse;Speedy Gonzales;Stuart Little;Jerry
POP;Qual é a cor do Pikachu?;Amarelo;Azul;Vermelho;Verde
POP;Qual série tem Eleven e a cidade de Hawkins?;Stranger Things;Dark;Riverdale;Wandinha
POP;Qual filme conta a história de Jack e Rose em um navio?;Titanic;Avatar;Gladiador;Poseidon
POP;Quem vive em um abacaxi no fundo do mar?;Bob Esponja;Patrick;Lula Molusco;Sr. Siriguejo
POP;Quem é o melhor amigo do Bob Esponja?;Patrick Estrela;Lula Molusco;Sandy;Plâncton
POP;Quem é o pai do Simba em O Rei Leão?;Mufasa;Scar;Rafiki;Zazu
POP;Qual princesa de Frozen tem poderes de gelo?;Elsa;Anna;Rapunzel;Ariel
POP;Qual robô da Pixar limpa a Terra abandonada?;WALL-E;R2-D2;C-3PO;Baymax
POP;Qual super-herói é chamado de Cavaleiro das Trevas?;Batman;Super-Homem;Homem de Ferro;Flash
POP;Qual é a identidade secreta do Super-Homem?;Clark Kent;Bruce Wayne;Peter Parker;Tony Stark
POP;Qual é o nome do martelo do Thor?;Mjolnir;Excalibur;Gungnir;Stormbreaker
POP;Qual grupo sul-coreano canta Dynamite?;BTS;Blackpink;EXO;Twice
POP;Qual dupla canta Evidências?;Chitãozinho & Xororó;Zezé Di Camargo & Luciano;Leandro & Leonardo;Bruno & Marrone
POP;Quem canta Ai Se Eu Te Pego?;Michel Teló;Gusttavo Lima;Luan Santana;Wesley Safadão
POP;Em qual cidade vivem Os Simpsons?;Springfield;Quahog;South Park;Bedrock
POP;Quem é o pai da família Simpson?;Homer;Bart;Ned;Moe
POP;Qual é o nome do cachorro do Mickey?;Pluto;Pateta;Scooby;Snoopy
POP;Qual filme tem o pirata Jack Sparrow?;Piratas do Caribe;Peter Pan;A Ilha do Tesouro;Capitão Gancho
POP;Qual é o nome do bruxo mau de Harry Potter?;Voldemort;Dumbledore;Snape;Sirius
POP;Qual é a casa de Hogwarts do Harry Potter?;Grifinória;Sonserina;Corvinal;Lufa-Lufa
POP;Quem cantou Billie Jean e Thriller?;Michael Jackson;Prince;Elvis Presley;Stevie Wonder
POP;Qual cantor é chamado de Rei do Rock?;Elvis Presley;Mick Jagger;Chuck Berry;Jimi Hendrix
POP;Qual banda lançou Bohemian Rhapsody?;Queen;Led Zeppelin;The Who;Pink Floyd
POP;Qual é o protagonista de The Legend of Zelda?;Link;Zelda;Ganon;Mario
POP;Qual robô dourado acompanha Luke em Star Wars?;C-3PO;R2-D2;BB-8;WALL-E
POP;Qual é a cidade do Super-Homem?;Metrópolis;Gotham;Central City;Star City
POP;Qual é a cidade do Batman?;Gotham;Metrópolis;Springfield;Atlântida
ESP;Quantos jogadores de um time ficam em campo no futebol?;11;10;9;12
ESP;Qual país venceu a Copa do Mundo de 2022?;Argentina;França;Brasil;Croácia
ESP;Quantas Copas do Mundo o Brasil já ganhou?;5;4;6;3
ESP;Qual país sediou a Copa do Mundo de 2014?;Brasil;África do Sul;Alemanha;Rússia
ESP;Qual país venceu a Copa do Mundo de 2018?;França;Croácia;Bélgica;Brasil
ESP;Qual esporte é jogado em Wimbledon?;Tênis;Golfe;Rúgbi;Críquete
ESP;Qual esporte dá pontos por cestas?;Basquete;Vôlei;Handebol;Futebol
ESP;Quantos jogadores de um time ficam em quadra no vôlei?;6;5;7;11
ESP;Quantos anéis tem a bandeira olímpica?;5;4;6;7
ESP;Em qual cidade foram as Olimpíadas de 2016?;Rio de Janeiro;Londres;Pequim;Tóquio
ESP;Qual é a distância de uma maratona?;42,195 km;21 km;10 km;50 km
ESP;Qual é o apelido da seleção francesa de futebol?;Les Bleus;La Roja;Azzurra;Os Leões
ESP;Quem é o maior artilheiro da história das Copas do Mundo?;Miroslav Klose;Pelé;Ronaldo;Cristiano Ronaldo
ESP;Qual jogador brasileiro é conhecido como Fenômeno?;Ronaldo;Romário;Ronaldinho Gaúcho;Neymar
ESP;Quem é o maior medalhista olímpico da história?;Michael Phelps;Usain Bolt;Carl Lewis;Simone Biles
ESP;Quem tem o recorde mundial dos 100 metros rasos?;Usain Bolt;Carl Lewis;Tyson Gay;Justin Gatlin
ESP;Qual esporte usa tacos e um buraco no gramado?;Golfe;Beisebol;Hóquei;Críquete
ESP;Quem foi o primeiro brasileiro campeão mundial de Fórmula 1?;Emerson Fittipaldi;Ayrton Senna;Nelson Piquet;Felipe Massa
ESP;Qual esporte é praticado no tatame?;Judô;Boxe;Natação;Esgrima
ESP;Qual esporte combina natação, ciclismo e corrida?;Triatlo;Pentatlo;Decatlo;Biatlo
ESP;Quantos pontos vale a cesta de longa distância no basquete?;3;2;4;1
ESP;Quantos sets são necessários para vencer uma partida de vôlei, no melhor de cinco?;3;2;4;5
ESP;Quem é chamado de Rei do Futebol?;Pelé;Maradona;Zico;Garrincha
ESP;Qual seleção venceu a Copa do Mundo de 1998?;França;Brasil;Itália;Alemanha
ESP;Qual país é conhecido pelo rúgbi e pela dança Haka?;Nova Zelândia;Austrália;África do Sul;Irlanda
ESP;Qual jogador argentino era chamado de El Pibe de Oro?;Maradona;Messi;Batistuta;Riquelme
ESP;Quanto dura uma partida de futebol sem prorrogação?;90 minutos;60 minutos;120 minutos;80 minutos
ESP;Qual é o maior torneio de clubes da Europa?;Liga dos Campeões;Copa Libertadores;Copa América;Eurocopa
ESP;Qual torneio reúne os melhores clubes da América do Sul?;Copa Libertadores;Liga dos Campeões;Copa do Brasil;Mundial de Clubes
ESP;Qual cartão expulsa um jogador no futebol?;Vermelho;Amarelo;Azul;Verde
NAT;Qual é o maior animal do planeta?;Baleia-azul;Elefante;Tubarão-baleia;Girafa
NAT;Qual é o animal terrestre mais rápido?;Guepardo;Leão;Cavalo;Antílope
NAT;Qual ave não voa e vive na Antártida?;Pinguim;Avestruz;Emu;Kiwi
NAT;Qual animal é chamado de rei da selva?;Leão;Tigre;Onça;Urso
NAT;Quantas patas tem uma aranha?;8;6;10;4
NAT;Quantas patas tem um inseto?;6;8;4;10
NAT;Qual é o maior mamífero terrestre?;Elefante-africano;Rinoceronte;Hipopótamo;Girafa
NAT;Qual animal produz mel?;Abelha;Vespa;Formiga;Borboleta
NAT;Qual animal é símbolo da Austrália?;Canguru;Coala;Ornitorrinco;Dingo
NAT;Qual é o único mamífero capaz de voar de verdade?;Morcego;Esquilo-voador;Gambá;Ornitorrinco
NAT;Qual é o maior réptil do mundo?;Crocodilo-de-água-salgada;Anaconda;Dragão-de-komodo;Jacaré-açu
NAT;Qual é a maior cobra do Brasil?;Sucuri;Jiboia;Surucucu;Jararaca
NAT;Qual planta é a base do chocolate?;Cacau;Café;Baunilha;Cana-de-açúcar
NAT;Qual é o maior bioma do Brasil?;Amazônia;Cerrado;Mata Atlântica;Caatinga
NAT;Qual árvore deu nome ao Brasil?;Pau-brasil;Ipê;Araucária;Jacarandá
NAT;Qual árvore do sul do Brasil produz o pinhão?;Araucária;Ipê;Pau-brasil;Jatobá
NAT;Qual animal é o símbolo do WWF?;Panda;Tigre;Baleia;Elefante
NAT;Qual mamífero vive pendurado em árvores e se move bem devagar?;Preguiça;Macaco;Coala;Tamanduá
NAT;Qual animal tem tromba?;Elefante;Rinoceronte;Hipopótamo;Girafa
NAT;Quantos corações tem um polvo?;3;1;2;8
NAT;Qual ave é símbolo da paz?;Pomba;Águia;Coruja;Cegonha
NAT;Qual é o maior felino do mundo?;Tigre;Leão;Onça;Leopardo
NAT;Em qual ambiente vivem os corais?;Mares tropicais;Rios de montanha;Desertos;Florestas
NAT;Qual fenômeno natural é medido pela escala Richter?;Terremoto;Furacão;Tsunami;Erupção
NAT;Qual é o maior rio do mundo em volume de água?;Amazonas;Nilo;Mississippi;Yangtzé
NAT;Qual é a montanha mais alta do mundo?;Everest;K2;Kilimanjaro;Aconcágua
NAT;Qual é a maior ilha do mundo?;Groenlândia;Madagascar;Bornéu;Sumatra
NAT;Qual animal é famoso por mudar de cor para se camuflar?;Camaleão;Iguana;Jacaré;Salamandra
NAT;Qual animal marinho tem oito braços e é muito inteligente?;Polvo;Lula;Água-viva;Baiacu
COR;Quantos ossos tem o corpo humano adulto?;206;300;180;250
COR;Qual órgão bombeia o sangue?;Coração;Pulmão;Fígado;Rim
COR;Qual é o maior órgão do corpo humano?;Pele;Fígado;Intestino;Pulmão
COR;Qual órgão é responsável pela respiração?;Pulmão;Coração;Estômago;Rim
COR;Quantos dentes tem um adulto com os sisos?;32;28;30;36
COR;Qual é o menor osso do corpo humano?;Estribo;Fêmur;Úmero;Rádio
COR;Qual é o maior osso do corpo humano?;Fêmur;Tíbia;Úmero;Fíbula
COR;Qual vitamina o corpo produz com a luz do sol?;Vitamina D;Vitamina C;Vitamina A;Vitamina B12
COR;Qual tipo sanguíneo é considerado doador universal?;O negativo;AB positivo;A positivo;B negativo
COR;Qual órgão filtra o sangue e produz a urina?;Rim;Fígado;Pâncreas;Bexiga
COR;Qual glândula produz a insulina?;Pâncreas;Fígado;Tireoide;Hipófise
COR;Quantos sentidos clássicos tem o ser humano?;5;4;6;7
COR;Qual parte do olho regula a entrada de luz?;Íris;Retina;Córnea;Cristalino
COR;Qual tecido liga os músculos aos ossos?;Tendão;Ligamento;Cartilagem;Nervo
COR;Qual órgão produz a bile?;Fígado;Pâncreas;Estômago;Baço
COR;Quantos litros de sangue tem um adulto, em média?;Cerca de 5 litros;Cerca de 2 litros;Cerca de 10 litros;Cerca de 15 litros
COR;Qual proteína do sangue transporta o oxigênio?;Hemoglobina;Plaquetas;Plasma;Insulina
COR;Qual é a função das plaquetas?;Coagulação do sangue;Transportar oxigênio;Combater infecções;Digerir alimentos
COR;Qual órgão é o centro do sistema nervoso?;Cérebro;Coração;Estômago;Pulmão
COR;Como se chama a camada dura que cobre os dentes?;Esmalte;Dentina;Cemento;Polpa
COR;Qual sentido está ligado à língua?;Paladar;Olfato;Tato;Audição
COR;Qual doença é causada pela falta de vitamina C?;Escorbuto;Raquitismo;Anemia;Beribéri
COR;Quantas câmaras tem o coração humano?;4;2;3;5
TEC;Quem fundou a Microsoft ao lado de Paul Allen?;Bill Gates;Steve Jobs;Mark Zuckerberg;Elon Musk
TEC;Quem fundou a Apple?;Steve Jobs;Bill Gates;Jeff Bezos;Larry Page
TEC;O que significa a sigla PC?;Computador pessoal;Processador central;Programa de computador;Placa de captura
TEC;Qual empresa mantém o sistema Android?;Google;Apple;Microsoft;Samsung
TEC;Qual rede social foi criada por Mark Zuckerberg?;Facebook;Twitter;TikTok;LinkedIn
TEC;Qual linguagem de programação tem nome de cobra?;Python;Java;Ruby;Swift
TEC;A linguagem HTML serve para criar o quê?;Páginas da web;Planilhas;Jogos de console;Bancos de dados
TEC;Qual é o buscador mais usado do mundo?;Google;Bing;Yahoo;DuckDuckGo
TEC;Qual empresa criou o PlayStation?;Sony;Nintendo;Sega;Microsoft
TEC;Qual é o nome da assistente virtual da Apple?;Siri;Alexa;Cortana;Bixby
TEC;Qual é o nome da assistente virtual da Amazon?;Alexa;Siri;Cortana;Google Assistente
TEC;O que é um bit?;A menor unidade de informação digital;Um tipo de vírus;Uma rede social;Um antivírus
TEC;Quantos bits tem um byte?;8;4;16;10
TEC;Qual aparelho distribui o sinal de internet na casa?;Roteador;Monitor;Teclado;Impressora
TEC;O que significa a sigla USB?;Universal Serial Bus;Ultra Speed Board;United System Bridge;Unique Serial Block
TEC;Qual tecla, junto com Ctrl, serve para copiar?;C;V;X;Z
TEC;Qual tecla, junto com Ctrl, serve para colar?;V;C;X;P
TEC;Em que ano foi lançado o primeiro iPhone?;2007;2003;2010;2012
TEC;Qual empresa criou o ChatGPT?;OpenAI;Google;Meta;Microsoft
TEC;Qual rede social é famosa pelos vídeos curtos de dança?;TikTok;LinkedIn;Pinterest;Telegram
TEC;Qual animal é o mascote do Linux?;Pinguim;Gato;Raposa;Coruja
TEC;Qual plataforma de vídeos pertence ao Google?;YouTube;Vimeo;Twitch;TikTok
TEC;Qual cabo liga TVs e monitores com imagem e som digitais?;HDMI;VGA;USB;Ethernet
GAS;De qual país vem o sushi?;Japão;China;Coreia do Sul;Tailândia
GAS;De qual país vem a pizza?;Itália;França;Espanha;Grécia
GAS;Qual é o principal ingrediente do guacamole?;Abacate;Tomate;Pepino;Ervilha
GAS;De qual fruta é feito o vinho?;Uva;Maçã;Pera;Cereja
GAS;Qual é o ingrediente principal do pão?;Farinha de trigo;Arroz;Milho;Aveia
GAS;Qual prato paraense leva tucupi e jambu?;Pato no tucupi;Moqueca;Vatapá;Barreado
GAS;Qual queijo é tradicional de Minas Gerais?;Queijo Minas;Parmesão;Brie;Gorgonzola
GAS;Qual doce é feito com leite condensado e chocolate em pó?;Brigadeiro;Beijinho;Cajuzinho;Quindim
GAS;Quais são os ingredientes do quindim?;Gema, açúcar e coco;Chocolate e leite;Amendoim e açúcar;Mandioca e queijo
GAS;De qual país vem a paella?;Espanha;Portugal;Itália;México
GAS;De qual país vem o taco?;México;Espanha;Argentina;Peru
GAS;Qual é o principal ingrediente do tofu?;Soja;Arroz;Trigo;Milho
GAS;Qual é o ingrediente principal da farofa tradicional?;Farinha de mandioca;Farinha de trigo;Fubá;Aveia
GAS;Qual bebida é feita de cana-de-açúcar destilada?;Cachaça;Vodca;Tequila;Uísque
GAS;Qual bebida mexicana é feita de agave?;Tequila;Rum;Gim;Saquê
GAS;De qual país vem a baguete?;França;Itália;Alemanha;Bélgica
GAS;Qual é o principal ingrediente do hummus?;Grão-de-bico;Lentilha;Feijão;Ervilha
GAS;Qual país é famoso pelo fondue de queijo?;Suíça;Itália;Holanda;Alemanha
GAS;Qual prato japonês leva arroz temperado e peixe cru?;Sushi;Tempurá;Lámen;Yakisoba
ART;Quem pintou A Noite Estrelada?;Vincent van Gogh;Claude Monet;Pablo Picasso;Salvador Dalí
ART;Quem pintou Guernica?;Pablo Picasso;Salvador Dalí;Joan Miró;Frida Kahlo
ART;Quem escreveu Romeu e Julieta?;William Shakespeare;Machado de Assis;Charles Dickens;Victor Hugo
ART;Quem escreveu O Pequeno Príncipe?;Antoine de Saint-Exupéry;Júlio Verne;Monteiro Lobato;Hans Christian Andersen
ART;Quem escreveu Dom Quixote?;Miguel de Cervantes;Camões;Eça de Queirós;Lope de Vega
ART;Qual escultor criou O Pensador?;Auguste Rodin;Michelangelo;Donatello;Bernini
ART;Quem esculpiu o Davi em mármore?;Michelangelo;Rodin;Bernini;Donatello
ART;Qual pintor é famoso pelos relógios derretidos?;Salvador Dalí;Picasso;Monet;Van Gogh
ART;Quem compôs As Quatro Estações?;Antonio Vivaldi;Mozart;Beethoven;Bach
ART;Quem compôs a Nona Sinfonia com a Ode à Alegria?;Beethoven;Mozart;Bach;Chopin
ART;Quem escreveu A Divina Comédia?;Dante Alighieri;Petrarca;Boccaccio;Virgílio
ART;Qual escritor criou Sherlock Holmes?;Arthur Conan Doyle;Agatha Christie;Edgar Allan Poe;Charles Dickens
ART;Quem escreveu Os Lusíadas?;Luís de Camões;Fernando Pessoa;Eça de Queirós;José Saramago
ART;Qual poeta português criou heterônimos como Álvaro de Campos?;Fernando Pessoa;Camões;Saramago;Eça de Queirós
ART;Quem escreveu Vidas Secas?;Graciliano Ramos;Jorge Amado;Guimarães Rosa;Clarice Lispector
ART;Quem escreveu Capitães da Areia?;Jorge Amado;Graciliano Ramos;Érico Veríssimo;Machado de Assis
ART;Quem escreveu O Tempo e o Vento?;Érico Veríssimo;Jorge Amado;Mário Quintana;Moacyr Scliar
ART;Quem escreveu Grande Sertão: Veredas?;Guimarães Rosa;Graciliano Ramos;Jorge Amado;José de Alencar
ART;Quem escreveu O Guarani?;José de Alencar;Machado de Assis;Aluísio Azevedo;Castro Alves
ART;Quem escreveu A Metamorfose?;Franz Kafka;Dostoiévski;Tolstói;Camus
ART;Quem escreveu 1984?;George Orwell;Aldous Huxley;Ray Bradbury;H. G. Wells
ART;Quem escreveu Harry Potter?;J. K. Rowling;Suzanne Collins;Stephenie Meyer;J. R. R. Tolkien
ART;Quem escreveu O Senhor dos Anéis?;J. R. R. Tolkien;C. S. Lewis;George R. R. Martin;J. K. Rowling
ART;Quem projetou os principais prédios de Brasília?;Oscar Niemeyer;Burle Marx;Aleijadinho;Tarsila do Amaral
ART;Quem pintou o Abaporu?;Tarsila do Amaral;Anita Malfatti;Candido Portinari;Frida Kahlo
ART;Qual escultor mineiro fez os Profetas de Congonhas?;Aleijadinho;Mestre Vitalino;Portinari;Niemeyer
ART;Em qual cidade fica o Museu do Louvre?;Paris;Londres;Roma;Madri
ART;Qual museu guarda a Mona Lisa?;Louvre;Prado;MoMA;Uffizi`.split('\n').map(l=>{const[c,q,ok,...bad]=l.split(';');return{cat:quizNames[c],q,ok,bad}});
const quizCategories=[...new Set(quizBank.map(q=>q.cat))];
const quizDecks={};
function nextQuiz(cat){const d=quizDecks[cat]??=[];if(!d.length)d.push(...shuffle(cat==='Todas'?quizBank:quizBank.filter(q=>q.cat===cat)));return d.pop()}
function quiz(){const player=state.players[state.turn];const q=nextQuiz(state.settings.quizCategory||'Todas');const opts=shuffle([q.ok,...q.bad]);
card(`<span class="eyebrow">${esc(q.cat)} · Rodada ${state.round} de ${state.rounds}</span><h2>${esc(player)}</h2><p class="quiz-q">${esc(q.q)}</p><div class="quiz-opts">${opts.map((o,i)=>`<button class="quiz-opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`);
$$('.quiz-opt').forEach(b=>b.onclick=()=>{const ok=opts[b.dataset.i]===q.ok;$$('.quiz-opt').forEach(x=>{x.disabled=true;if(opts[x.dataset.i]===q.ok)x.classList.add('right');else if(x===b)x.classList.add('wrong')});if(ok){state.scores[player]++;board()}
$('#matchContent .match-card').insertAdjacentHTML('beforeend',`<p class="quiz-fb">${ok?'✅ Acertou! +1 ponto':'❌ A resposta certa era: <b>'+esc(q.ok)+'</b>'}</p><button id="quizNext" class="primary-button">CONTINUAR</button>`);$('#quizNext').onclick=advance})}

// ===== Página principal: ícones dos jogos =====
(()=>{const chips=document.getElementById('homeChips'),count=document.getElementById('homeCount');if(chips)chips.innerHTML=games.map((g,i)=>`<span style="--d:${(i*0.12).toFixed(2)}s">${g.icon}</span>`).join('');if(count)count.textContent=`${games.length} jogos para a viagem`})();
