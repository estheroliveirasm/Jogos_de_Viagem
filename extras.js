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

// ===== Página principal: ícones dos jogos =====
(()=>{const chips=document.getElementById('homeChips'),count=document.getElementById('homeCount');if(chips)chips.innerHTML=games.map((g,i)=>`<span style="--d:${(i*0.12).toFixed(2)}s">${g.icon}</span>`).join('');if(count)count.textContent=`${games.length} jogos para a viagem`})();

// ===== Palavra com dica: banco ampliado =====
(()=>{const novas=`Elevador,Escada,Janela,Porta,Telhado,Garagem,Varanda,Quintal,Piscina,Lareira,Sofá,Geladeira,Fogão,Microondas,Liquidificador,Panela,Garfo,Faca,Colher,Prato,Copo,Xícara,Garrafa,Toalha,Travesseiro,Cobertor,Espelho,Chuveiro,Escova de dentes,Sabonete,Shampoo,Perfume,Chaveiro,Carteira,Mochila,Guarda-chuva,Óculos de sol,Relógio,Anel,Colar,Chapéu,Boné,Luva,Cachecol,Meia,Chinelo,Tênis,Bota,Camiseta,Calça jeans,Vestido,Pijama,Biquíni,Fantasia,Gravata,Cinto,Controle remoto,Carregador,Fone de ouvido,Tomada,Lâmpada,Ventilador,Ar-condicionado,Televisão,Computador,Teclado,Mouse,Impressora,Câmera,Tripé,Drone,Satélite,Foguete,Astronauta,Planeta,Estrela,Cometa,Eclipse,Galáxia,Telescópio,Microscópio,Bússola,Mapa,Passaporte,Mala,Aeroporto,Rodoviária,Estação de trem,Metrô,Ônibus,Táxi,Caminhão,Moto,Patinete,Skate,Helicóptero,Barco,Navio,Submarino,Jangada,Balão,Paraquedas,Pedágio,Semáforo,Faixa de pedestres,Posto de gasolina,Estacionamento,Hotel,Pousada,Barraca,Saco de dormir,Fogueira,Lanterna,Canivete,Binóculos,Protetor solar,Prancha de surfe,Boia,Guarda-sol,Cadeira de praia,Sorvete,Picolé,Algodão-doce,Pipoca,Churros,Coxinha,Pão de queijo,Tapioca,Cuscuz,Feijoada,Moqueca,Acarajé,Vatapá,Farofa,Arroz,Feijão,Macarrão,Hambúrguer,Batata frita,Cachorro-quente,Sanduíche,Omelete,Panqueca,Waffle,Bolo,Torta,Pudim,Mousse,Gelatina,Chiclete,Bala,Pirulito,Pão,Manteiga,Queijo,Presunto,Iogurte,Leite,Café,Chá,Suco,Refrigerante,Limonada,Caipirinha,Água de coco,Melancia,Morango,Manga,Uva,Banana,Laranja,Limão,Abacate,Mamão,Goiaba,Caju,Cenoura,Brócolis,Tomate,Alface,Cebola,Alho,Batata,Milho,Mandioca,Girassol,Rosa,Margarida,Orquídea,Cacto,Bambu,Palmeira,Cogumelo,Montanha,Vulcão,Cachoeira,Rio,Lago,Oceano,Deserto,Floresta,Savana,Caverna,Ilha,Península,Arco-íris,Trovão,Relâmpago,Furacão,Neve,Geada,Nevoeiro,Terremoto,Maré,Onda,Areia,Concha,Estrela-do-mar,Tubarão,Baleia,Golfinho,Polvo,Água-viva,Caranguejo,Tartaruga,Foca,Pinguim,Urso polar,Camelo,Girafa,Elefante,Leão,Tigre,Zebra,Hipopótamo,Macaco,Gorila,Canguru,Coala,Panda,Lobo,Raposa,Esquilo,Coelho,Morcego,Coruja,Águia,Papagaio,Tucano,Beija-flor,Flamingo,Pavão,Pato,Galinha,Porco,Vaca,Ovelha,Cavalo,Burro,Cabra,Borboleta,Abelha,Formiga,Aranha,Joaninha,Vaga-lume,Mosquito,Escorpião,Jacaré,Cobra,Sapo,Camaleão,Dinossauro,Dragão,Unicórnio,Sereia,Fantasma,Vampiro,Bruxa,Pirata,Cavaleiro,Rei,Rainha,Princesa,Robô,Alienígena,Super-herói,Detetive,Ladrão,Policial,Bombeiro,Médico,Dentista,Professor,Padeiro,Cozinheiro,Garçom,Piloto,Motorista,Cantor,Dançarino,Palhaço,Mágico,Jornalista,Fotógrafo,Arquiteto,Engenheiro,Advogado,Juiz,Jardineiro,Pintor,Escultor,Escritor,Bibliotecário,Veterinário,Cientista,Futebol,Vôlei,Basquete,Natação,Judô,Boxe,Tênis,Surfe,Ciclismo,Corrida,Ginástica,Balé,Xadrez,Damas,Baralho,Dominó,Quebra-cabeça,Pega-pega,Esconde-esconde,Pique-bandeira,Amarelinha,Pular corda,Bola de gude,Pipa,Pião,Boneca,Carrinho,Lego,Videogame,Karaokê,Piano,Violão,Guitarra,Bateria,Flauta,Violino,Trompete,Tambor,Microfone,Palco,Plateia,Circo,Cinema,Teatro,Museu,Biblioteca,Escola,Hospital,Farmácia,Padaria,Mercado,Shopping,Banco,Igreja,Estádio,Zoológico,Aquário,Parque de diversões,Montanha-russa,Roda-gigante,Carrossel,Praça,Ponte,Túnel,Castelo,Pirâmide,Farol,Moinho,Fazenda,Celeiro,Espantalho,Aniversário,Casamento,Formatura,Natal,Páscoa,Carnaval,Réveillon,Festa junina,Fogos de artifício,Presente,Balão de festa,Confete,Cartão postal,Selfie,Álbum de fotos,Lembrancinha,Souvenir,Feriado,Férias,Segunda-feira,Domingo,Despertador,Soneca,Pesadelo,Sonho,Cócegas,Espirro,Soluço,Bocejo,Risada,Abraço,Beijo,Saudade,Ciúmes,Coragem,Medo,Surpresa,Sorte,Azar,Segredo,Mentira,Piada,Fofoca`.split(',');
const nz=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();const have=new Set(generalWords.map(w=>nz(w)));novas.forEach(w=>{const k=nz(w);if(!have.has(k)){have.add(k);generalWords.push(w)}})})();
