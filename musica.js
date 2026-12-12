games.push({id:"musica",name:"Antes ou Depois?",icon:"🎵",color:"purple",description:"O hit veio antes ou depois do anterior?",rules:["Aparece um hit com o ano de lançamento e, embaixo, outro hit com o ano escondido.","Diga se o segundo veio ANTES ou DEPOIS do primeiro. Acertou? 1 ponto.","Sozinho: continue até errar para bater seu recorde de sequência."]});
// título;artista;ano
const parseSongs=t=>t.trim().split('\n').map(l=>{const[title,artist,year]=l.split(';');return{title,artist,year:Number(year)}});
const songs={national:parseSongs(`
Carinhoso;Orlando Silva;1937
Asa Branca;Luiz Gonzaga;1947
Chega de Saudade;João Gilberto;1958
Estúpido Cupido;Celly Campello;1959
Garota de Ipanema;Pery Ribeiro;1962
Mas Que Nada;Jorge Ben;1963
Quero Que Vá Tudo pro Inferno;Roberto Carlos;1965
A Banda;Chico Buarque;1966
Alegria, Alegria;Caetano Veloso;1967
Aquele Abraço;Gilberto Gil;1969
Detalhes;Roberto Carlos;1971
Construção;Chico Buarque;1971
Preta Pretinha;Novos Baianos;1972
O Vira;Secos & Molhados;1973
Gita;Raul Seixas;1974
Ovelha Negra;Rita Lee;1975
Como Nossos Pais;Elis Regina;1976
Sozinho;Peninha;1977
Lança Perfume;Rita Lee;1980
Você Não Soube Me Amar;Blitz;1982
Menina Veneno;Ritchie;1983
Óculos;Os Paralamas do Sucesso;1984
Exagerado;Cazuza;1985
Louras Geladas;RPM;1985
Eduardo e Mônica;Legião Urbana;1986
Brasil;Cazuza;1988
Evidências;Chitãozinho & Xororó;1990
É o Amor;Zezé Di Camargo & Luciano;1991
O Canto da Cidade;Daniela Mercury;1992
Garota Nacional;Skank;1996
Pelados em Santos;Mamonas Assassinas;1995
É o Tchan;Gera Samba;1995
Anna Júlia;Los Hermanos;1999
Mulher de Fases;Raimundos;1999
Amor I Love You;Marisa Monte;2000
Festa;Ivete Sangalo;2001
Já Sei Namorar;Tribalistas;2002
Máscara;Pitty;2003
Poeira;Ivete Sangalo;2003
Vai Lacraia;MC Serginho;2002
Ela Só Pensa em Beijar;MC Leozinho;2006
Razões e Emoções;NX Zero;2006
Chora, Me Liga;João Bosco & Vinícius;2009
Rebolation;Parangolé;2009
Meteoro;Luan Santana;2009
Ai Se Eu Te Pego;Michel Teló;2011
Camaro Amarelo;Munhoz & Mariano;2012
Show das Poderosas;Anitta;2013
Lepo Lepo;Psirico;2013
Domingo de Manhã;Marcos & Belutti;2014
Baile de Favela;MC João;2015
50 Reais;Naiara Azevedo;2016
Trem-Bala;Ana Vilela;2016
Vai Malandra;Anitta;2017
Jenifer;Gabriel Diniz;2018
Amor de Que;Pabllo Vittar;2019
Liberdade Provisória;Henrique & Juliano;2019
Batom de Cereja;Israel & Rodolffo;2021
Envolver;Anitta;2021
Malvadão 3;Xamã;2021
Leão;Marília Mendonça;2022
Zona de Perigo;Léo Santana;2022
Nosso Quadro;Ana Castela;2023
`),international:parseSongs(`
Rock Around the Clock;Bill Haley;1954
Johnny B. Goode;Chuck Berry;1958
La Bamba;Ritchie Valens;1958
Stand by Me;Ben E. King;1961
Twist and Shout;The Beatles;1963
Satisfaction;The Rolling Stones;1965
Respect;Aretha Franklin;1967
Hey Jude;The Beatles;1968
Sugar, Sugar;The Archies;1969
Imagine;John Lennon;1971
Superstition;Stevie Wonder;1972
Waterloo;ABBA;1974
Bohemian Rhapsody;Queen;1975
Hotel California;Eagles;1976
Stayin' Alive;Bee Gees;1977
I Will Survive;Gloria Gaynor;1978
Don't Stop 'Til You Get Enough;Michael Jackson;1979
Another One Bites the Dust;Queen;1980
Physical;Olivia Newton-John;1981
Billie Jean;Michael Jackson;1982
Sweet Dreams;Eurythmics;1983
Like a Virgin;Madonna;1984
Take On Me;a-ha;1985
Livin' on a Prayer;Bon Jovi;1986
Sweet Child o' Mine;Guns N' Roses;1987
Like a Prayer;Madonna;1989
Vogue;Madonna;1990
Smells Like Teen Spirit;Nirvana;1991
I Will Always Love You;Whitney Houston;1992
What Is Love;Haddaway;1993
Zombie;The Cranberries;1994
Wonderwall;Oasis;1995
Macarena (Bayside Boys Remix);Los del Río;1995
Wannabe;Spice Girls;1996
Barbie Girl;Aqua;1997
...Baby One More Time;Britney Spears;1998
Livin' la Vida Loca;Ricky Martin;1999
It's My Life;Bon Jovi;2000
Can't Get You Out of My Head;Kylie Minogue;2001
Complicated;Avril Lavigne;2002
Hey Ya!;OutKast;2003
Toxic;Britney Spears;2003
Gasolina;Daddy Yankee;2004
Hips Don't Lie;Shakira;2006
Umbrella;Rihanna;2007
Poker Face;Lady Gaga;2008
I Gotta Feeling;Black Eyed Peas;2009
Waka Waka;Shakira;2010
Rolling in the Deep;Adele;2010
Someone Like You;Adele;2011
Gangnam Style;PSY;2012
Get Lucky;Daft Punk;2013
Happy;Pharrell Williams;2013
Uptown Funk;Bruno Mars;2014
Hello;Adele;2015
One Dance;Drake;2016
Shape of You;Ed Sheeran;2017
Despacito;Luis Fonsi;2017
Shallow;Lady Gaga e Bradley Cooper;2018
Bad Guy;Billie Eilish;2019
Blinding Lights;The Weeknd;2019
Dynamite;BTS;2020
Drivers License;Olivia Rodrigo;2021
As It Was;Harry Styles;2022
Flowers;Miley Cyrus;2023
Espresso;Sabrina Carpenter;2024
`)};
let songQueue=[],lastSong=null,songMatch=null;
function music(){const player=state.players[state.turn];const type=state.settings.musicCategory;const pool=type==='all'?[...songs.national,...songs.international]:songs[type];
if(songMatch!==state.scores){songMatch=state.scores;lastSong=null}
const take=()=>{if(!songQueue.some(s=>pool.includes(s)&&s.year!==lastSong?.year))songQueue=[...pool].sort(()=>Math.random()-0.5);const i=songQueue.findIndex(s=>pool.includes(s)&&s.year!==lastSong?.year);return songQueue.splice(i,1)[0]};
if(!lastSong)lastSong=take();const previous=lastSong,next=take();
const song=(s,year)=>`<div class="song"><h3>${s.title}</h3><p>${s.artist}</p><b>${year}</b></div>`;
card(`<h2>Vez de ${esc(player)}</h2>${state.players.length===1?`<p class="hint">Modo sozinho: continue acertando para aumentar sua sequência. Recorde: ${(()=>{try{return localStorage.getItem('recordeMusica')||0}catch{return 0}})()}</p>`:''}${song(previous,previous.year)}<p>Este outro hit veio antes ou depois?</p>${song(next,'????')}<button class="primary-button" data-guess="-1">⬅ ANTES</button><button class="primary-button" data-guess="1">DEPOIS ➡</button>`);
$$('[data-guess]').forEach(b=>b.onclick=()=>{const ok=Math.sign(next.year-previous.year)===Number(b.dataset.guess);if(ok){state.scores[player]++;board()}lastSong=next;card(`<h2>${ok?'Acertou! +1':'Errou!'}</h2>${song(previous,previous.year)}${song(next,next.year)}<button id="nextSong" class="primary-button">CONTINUAR</button>`);$('#nextSong').onclick=(state.players.length===1&&!ok)?soloEnd:advance})}

function soloEnd(){const score=state.scores[state.players[0]];let rec=0;try{rec=Number(localStorage.getItem('recordeMusica')||0);if(score>rec)localStorage.setItem('recordeMusica',score)}catch{}
card(`<h2>Fim! Sequência: ${score}</h2><p>${score>rec?'🏆 NOVO RECORDE!':'Recorde: '+rec}</p><button id="soloFinish" class="primary-button">VER RESULTADO</button>`);$('#soloFinish').onclick=()=>{state.round=state.rounds+1;finishMatch()}}
