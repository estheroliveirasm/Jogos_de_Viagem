const games = [
{id:"quem-sou-eu",name:"Quem sou eu?",icon:"🕵️",color:"yellow",description:"Descubra quem ou o que você é.",rules:["Escolha uma categoria e dificuldade.","Os outros participantes dão dicas.","Cada acerto vale 1 ponto."]},
{id:"palavra-com-dica",name:"Palavra com dica",icon:"💬",color:"purple",description:"Faça os outros participantes adivinharem o máximo de palavras.",rules:["Cada participante dá dicas de uma palavra na sua vez.","Cada acerto vale 1 ponto.","Palavras puladas voltam no final."]},
{id:"altura-famosos",name:"Acerte a altura",icon:"📏",color:"green",description:"Organize 10 famosos do mais alto ao mais baixo.",rules:["Pode ser jogado individualmente ou em grupo.","Organize 10 famosos do mais alto ao mais baixo.","Cada posição correta vale 1 ponto."]},
{id:"idade-famosos",name:"Acerte a idade",icon:"🎂",color:"red",description:"Organize 10 famosos do mais velho ao mais novo.",rules:["Pode ser jogado individualmente ou em grupo.","Organize 10 famosos do mais velho ao mais novo.","Cada posição correta vale 1 ponto."]},
{id:"adivinha",name:"Adivinha",icon:"🔎",color:"purple",description:"Descubra a pessoa ou personagem com pistas progressivas.",rules:["Começa valendo 10 pontos.","Cada erro tira 1 ponto e libera outra pista.","Acertou? Marca os pontos restantes."]},
{id:"chute",name:"Jogo do Chute",icon:"🎯",color:"green",description:"Aproxime-se da resposta com seu palpite numérico.",rules:["Aparece uma pergunta cujo resposta é um número (um ano, uma medida, uma quantidade).","Cada pessoa digita seu palpite em segredo, passando o celular.","Quem chegar mais perto da resposta ganha 1 ponto."]},
{id:"quem-e-mais",name:"Quem é Mais?",icon:"👀",color:"yellow",description:"Votem em segredo para responder perguntas divertidas.",rules:["Precisa de pelo menos 3 participantes.","Cada pessoa vota uma vez.","Quem receber mais votos perde 1 ponto; empate penaliza todos os empatados."]},
{id:"general",name:"General",icon:"🎲",color:"purple",description:"Some mais pontos com 5 dados em 11 rodadas.",rules:["De 2 a 5 participantes. São 11 rodadas: cada pessoa preenche uma linha por rodada.","Na sua vez: lance os 5 dados. Toque nos dados que quer GUARDAR e lance os outros de novo (até 3 lançamentos; no modo Difícil, 2).","Escolha uma linha da cartela. Se não tiver a combinação, a linha fica com 0.","Pontos: números 1 a 6 somam só os dados daquele número; Full House (3 iguais + 2 iguais) 25; Quadra 30; Sequência (1-2-3-4-5 ou 2-3-4-5-6) 40; General (5 iguais) 50; Aleatória soma todos os dados.","Cada linha só vale uma vez. No fim, quem tiver mais pontos vence."]},
{id:"suspeitos",name:"Suspeitos",icon:"🚨",color:"red",description:"Faça perguntas e descubra quem é o culpado.",rules:["Uma pessoa vê o culpado em segredo e dá as dicas.","A outra faz uma pergunta, ouve a resposta e toca na foto de um suspeito.","Começa valendo 10 pontos; cada erro tira 1."]},
{id:"top10",name:"Top 10",icon:"🏆",color:"green",description:"Acerte os itens do ranking, um de cada vez.",rules:["Aparece um ranking (ex.: países mais visitados) com 10 itens escondidos.","Na sua vez, digite um item. Acertou? Ganha pontos: 1º lugar vale 10, 10º vale 1.","Errou? Perde uma das 3 vidas ❤️ e a vez passa. Quem perde as 3 sai da pergunta.","Pode jogar sozinho para bater sua própria pontuação."]},
{id:"nota",name:"Jogo da Nota",icon:"⭐",color:"red",description:"Uma pessoa recebe uma nota secreta e outra tenta adivinhar.",rules:["Uma pessoa (quem recebe) vê em segredo uma nota de 0 a 10 para um tema, por exemplo “Pizza com ketchup”: 0 = odeia, 10 = ama.","A outra pessoa faz perguntas para descobrir a nota. Quem recebe responde sem dizer números.","Depois das perguntas, quem perguntou chuta a nota exata.","Acertou a nota exata? Ganha 1 ponto."]}
];

const categories=["Famosos","Música","Cinema","Personagens","Profissões","Animais","Objetos","Lugares","Esportes"];
const difficulties=["Fácil","Médio","Difícil"];
const timerOptions=[15,30,45,60,90,120];
const matchSettings={
  minPlayers:2,
  maxPlayers:5,
  minRounds:1,
  maxRounds:20,
  pointsPerCorrectAnswer:1,
  maxHistory:50,
  soloGames:["altura-famosos","idade-famosos"],
  tiebreakUsesOriginalGame:true
};

const internationalCelebrities = [
["Taylor Swift",36,180],["Beyoncé",45,169],["Rihanna",38,173],["Lady Gaga",40,155],
["Ariana Grande",33,153],["Selena Gomez",34,165],["Miley Cyrus",34,165],["Dua Lipa",31,173],
["Adele",38,175],["Billie Eilish",25,161],["Katy Perry",42,173],["Shakira",49,157],
["Jennifer Lopez",57,164],["Madonna",68,164],["Britney Spears",45,163],["Nicki Minaj",44,157],
["Cardi B",34,160],["Doja Cat",31,165],["Olivia Rodrigo",23,165],["Shawn Mendes",28,188],
["Justin Bieber",32,175],["Bruno Mars",41,165],["Ed Sheeran",35,173],["Eminem",54,173],
["Drake",40,183],["The Weeknd",36,173],["Harry Styles",32,183],["Bad Bunny",32,180],
["Ricky Martin",55,182],["Pitbull",45,170],["Post Malone",31,184],["Travis Scott",35,178],
["Justin Timberlake",45,182],["Christina Aguilera",45,157],["P!nk",47,163],["Charlie Puth",35,180],
["Robert Downey Jr.",61,174],["Brad Pitt",62,180],["Angelina Jolie",51,169],["Leonardo DiCaprio",52,183],
["Tom Cruise",64,170],["Johnny Depp",63,178],["Will Smith",58,188],["Dwayne Johnson",54,196],
["Keanu Reeves",62,186],["Julia Roberts",59,175],["Meryl Streep",77,168],["Jennifer Aniston",57,164],
["Sandra Bullock",62,171],["Anne Hathaway",44,173],["Natalie Portman",45,160],["Scarlett Johansson",42,160],
["Emma Watson",36,165],["Jennifer Lawrence",36,175],["Zendaya",30,178],["Tom Holland",30,173],
["Timothée Chalamet",31,178],["Millie Bobby Brown",22,163],["Jenna Ortega",24,155],["Florence Pugh",30,162],
["Anya Taylor-Joy",30,173],["Emma Stone",38,168],["Blake Lively",39,178],["Kristen Stewart",36,165],
["Gal Gadot",41,178],["Nicole Kidman",59,180],["Salma Hayek",60,157],["Sofía Vergara",54,170],
["Keira Knightley",41,170],["Emily Blunt",43,171],["Megan Fox",40,163],["Sydney Sweeney",29,161],
["Dakota Johnson",37,171],["Margot Robbie",36,168],["Cate Blanchett",57,174],["Jodie Foster",64,161],
["Winona Ryder",55,161],["George Clooney",65,180],["Robert Pattinson",40,185],["Chris Hemsworth",43,190],
["Chris Evans",45,183],["Chris Pratt",47,188],["Ryan Reynolds",50,188],["Ryan Gosling",46,184],
["Henry Cavill",43,185],["Jason Momoa",47,193],["Hugh Jackman",58,188],["Benedict Cumberbatch",50,183],
["Tom Hiddleston",45,188],["Orlando Bloom",49,180],["Adam Sandler",60,177],["Jim Carrey",64,188],
["Jackie Chan",72,174],["Arnold Schwarzenegger",79,188],["Sylvester Stallone",80,177],["Morgan Freeman",89,188],
["Oprah Winfrey",72,169],["Kim Kardashian",46,157],["Kylie Jenner",29,168],["Kendall Jenner",31,179],
["Paris Hilton",45,173],["Hailey Bieber",30,171],["Gigi Hadid",31,179],["Cindy Crawford",60,175],
["MrBeast",28,191],["Charli D'Amelio",22,165],["Emma Chamberlain",25,163],["Ellen DeGeneres",68,171],
["Novak Djokovic",39,188],["Rafael Nadal",40,185],["Roger Federer",45,185],["Serena Williams",45,175],
["LeBron James",41,206],["Stephen Curry",38,188],["Michael Jordan",63,198],["Chris Rock",61,178],
["Jimmy Fallon",52,183]
];

const nationalCelebrities = [
["Whindersson Nunes",31,175],["Felipe Neto",38,180],["Lucas Neto",34,173],["Enaldinho",28,182],
["Júlio Cocielo",33,193],["Camila Loures",31,165],["Virginia Fonseca",27,167],["Rezende",30,182],
["Casimiro Miguel",33,185],["Lucas Rangel",29,174],["Gkay",34,154],["Carlinhos Maia",35,181],
["Viih Tube",26,158],["T3ddy",31,180],["Christian Figueiredo",32,181],["Coringa",29,177],
["Jade Picon",25,160],["Bianca Andrade (Boca Rosa)",32,162],["Mari Maria",34,159],["Rafa Kalimann",33,173],
["Blogueirinha",32,164],["Deolane Bezerra",39,163],["Gracyanne Barbosa",43,174],["Nicole Bahls",41,176],
["Toguro",33,174],["Franciny Ehlke",27,160],["Juliette",37,163],["Arthur Aguiar",37,173],
["Gil do Vigor",35,178],["MC Daniel",28,174],["Melody",19,163],["MC Cabelinho",30,177],
["MC Livinho",32,183],["Luísa Sonza",28,160],["Anitta",33,162],["Bruna Marquezine",31,170],
["Maisa",24,161],["Larissa Manoela",25,153],["João Guilherme",24,182],["Sasha Meneghel",28,184],
["Xuxa",63,178],["Tatá Werneck",43,152],["Juliano Floss",22,171],["Belo",52,176],
["Pedro Sampaio",28,175],["Zé Felipe",28,168],["Maya Mazzafera",46,171],["Ivete Sangalo",54,177],
["Luan Santana",35,183],["Gusttavo Lima",37,183],["Wesley Safadão",38,175],["Ludmilla",31,178],
["IZA",36,176],["Simone Mendes",42,152],["Ana Castela",23,167],["Thiaguinho",43,172],
["Péricles",57,190],["Gloria Groove",31,172],["Pabllo Vittar",33,187],["Marina Sena",30,172],
["Jão",32,182],["Djavan",77,175],["Seu Jorge",56,183],["Caetano Veloso",84,170],
["Gilberto Gil",84,171],["Roberto Carlos",85,168],["Fábio Jr.",73,178],["Fiuk",36,172],
["Cleo Pires",44,160],["Gloria Pires",63,160],["Sandy",43,158],["Pitty",49,161],
["Alok",35,183],["Valesca Popozuda",48,164],["Claudia Leitte",46,168],["Daniela Mercury",61,164],
["Wanessa Camargo",43,160],["Angélica",53,165],["Luciano Huck",55,173],["Eliana",54,162],
["Ana Maria Braga",77,160],["Joelma",52,152],["Fafá de Belém",70,170],["Paula Fernandes",42,165],
["Alcione",79,160],["Alexandre Pires",50,172],["Xande de Pilares",56,177],["Armandinho",56,175],
["Emicida",41,165],["Projota",40,176],["Negra Li",47,169],["Nando Reis",63,178],
["Samuel Rosa (Skank)",60,177],["Marisa Monte",59,179],["Maria Gadú",40,170],["Maria Bethânia",80,164],
["Chico Buarque",82,172],["Ana Carolina",52,167],["Vanessa da Mata",50,180],["Alceu Valença",80,176],
["Zé Ramalho",77,180],["Ney Matogrosso",85,170],["Zeca Pagodinho",67,170],["Diogo Nogueira",45,177],
["Liniker",31,178],["Tiago Iorc",41,180],["Toquinho",80,168],["Paula Toller",64,170],
["Jorge Vercillo",58,182],["Rogério Flausino (Jota Quest)",54,172],["Arnaldo Antunes",66,171],
["Lulu Santos",73,169],["Michel Teló",45,175],["Carlinhos Brown",64,190],["Matuê",33,179],
["Xamã",37,180],["Wagner Moura",50,180],["Rodrigo Santoro",51,188],["Selton Mello",53,181],
["Cauã Reymond",46,182],["Alinne Moraes",43,173],["Paolla Oliveira",44,170],["Juliana Paes",47,170],
["Isis Valverde",39,163],["Débora Falabella",47,163],["Adriana Esteves",56,163],["Vladimir Brichta",50,182],
["Fernanda Montenegro",97,164],["Lima Duarte",96,171],["Fernanda Torres",61,170],["Giovanna Antonelli",50,168],
["Alessandra Negrini",56,163],["Marjorie Estiano",44,161],["Any Gabrielly",24,164],["Marisa Orth",63,176],
["Fernanda Souza",42,158],["Bruno Gagliasso",44,169],["Giovanna Ewbank",40,166],["Marina Ruy Barbosa",31,167],
["Camila Queiroz",33,178],["Klebber Toledo",40,180],["Agatha Moreira",34,174],["Rodrigo Simas",34,183],
["Reynaldo Gianecchini",54,186],["Murilo Benício",55,176],["Tony Ramos",78,171],["Antônio Fagundes",77,181],
["Lázaro Ramos",48,180],["Taís Araújo",48,163],["Chay Suede",34,178],["Rômulo Estrela",42,185],
["Jesuíta Barbosa",35,178],["Marco Pigossi",37,180],["Marcos Palmeira",63,177],["Fábio Assunção",55,177],
["Emílio Dantas",44,184],["Alexandre Nero",56,180],["Caio Castro",37,175],["André Lamoglia",29,178],
["Gabriel Medina",32,180],["Rebeca Andrade",27,155],["Camila Pitanga",49,171],["Leticia Colin",36,165],
["Alice Braga",43,163],["Sophie Charlotte",37,171],["Grazi Massafera",44,173],["Carolina Dieckmann",48,162],
["Claudia Raia",59,178],["Leandra Leal",44,170],["Dira Paes",57,163],["Regina Casé",72,165],
["Rafael Vitti",31,182],["Nicolas Prattes",29,182],["Sabrina Sato",45,169],["Fábio Porchat",43,182],
["Thiago Lacerda",48,193],["Marieta Severo",80,166],["Susana Vieira",84,160],["Malu Mader",60,170],
["Deborah Secco",47,164],["Heloísa Perissé",60,160],["Ingrid Guimarães",54,165],["Mônica Martelli",58,180],
["Tadeu Schmidt",52,192],["Manu Gavassi",33,153],["Neymar",34,175]
];

const celebrities = [
...internationalCelebrities.map(([name,age,height])=>({name,age,height,origin:"international"})),
...nationalCelebrities.map(([name,age,height])=>({name,age,height,origin:"national"}))
];

// Personagens
const characters = [
"Rachel Berry (Glee)","Finn Hudson (Glee)","Kurt Hummel (Glee)","Santana Lopez (Glee)","Brittany Pierce (Glee)",
"Mercedes Jones (Glee)","Blaine Anderson (Glee)","Quinn Fabray (Glee)","Noah Puckerman (Glee)","Artie Abrams (Glee)",
"Tina Cohen-Chang (Glee)","Sam Evans (Glee)","Sue Sylvester (Glee)","Will Schuester (Glee)","Mike Chang (Glee)",
"Jesse St. James (Glee)","Unique Adams (Glee)","Kitty Wilde (Glee)","Marley Rose (Glee)","Sebastian Smythe (Glee)",
"Sheldon Beiste (Glee)","Emma Pillsbury (Glee)","Holly Holliday (Glee)","Sugar Motta (Glee)","April Rhodes (Glee)",
"Chandler Bing (Friends)","Joey Tribbiani (Friends)","Rachel Green (Friends)","Monica Geller (Friends)","Phoebe Buffay (Friends)",
"Ross Geller (Friends)","Michael Scott (The Office)","Dwight Schrute (The Office)","Jim Halpert (The Office)","Pam Beesly (The Office)",
"Sheldon Cooper (The Big Bang Theory)","Leonard Hofstadter (The Big Bang Theory)","Penny (The Big Bang Theory)","Amy Farrah Fowler (The Big Bang Theory)",
"Barney Stinson (How I Met Your Mother)","Ted Mosby (How I Met Your Mother)","Robin Scherbatsky (How I Met Your Mother)",
"Lily Aldrin (How I Met Your Mother)","Marshall Eriksen (How I Met Your Mother)","Eleven (Stranger Things)","Mike Wheeler (Stranger Things)",
"Dustin Henderson (Stranger Things)","Lucas Sinclair (Stranger Things)","Max Mayfield (Stranger Things)","Will Byers (Stranger Things)",
"Steve Harrington (Stranger Things)","Jim Hopper (Stranger Things)","Wednesday Addams (Wandinha)","Enid Sinclair (Wandinha)",
"Morticia Addams (A Família Addams)","Gomez Addams (A Família Addams)","Sabrina Spellman (O Mundo Sombrio de Sabrina)",
"Archie Andrews (Riverdale)","Betty Cooper (Riverdale)","Veronica Lodge (Riverdale)","Jughead Jones (Riverdale)",
"Blair Waldorf (Gossip Girl)","Serena van der Woodsen (Gossip Girl)","Chuck Bass (Gossip Girl)","Nate Archibald (Gossip Girl)",
"Carrie Bradshaw (Sex and the City)","Meredith Grey (Grey's Anatomy)","Cristina Yang (Grey's Anatomy)","Alex Karev (Grey's Anatomy)",
"Miranda Bailey (Grey's Anatomy)","Derek Shepherd (Grey's Anatomy)","Addison Montgomery (Grey's Anatomy)","Olivia Benson (Law & Order: SVU)",
"House (Dr. House)","Walter White (Breaking Bad)","Jesse Pinkman (Breaking Bad)","Saul Goodman (Better Call Saul)",
"Daenerys Targaryen (Game of Thrones)","Jon Snow (Game of Thrones)","Arya Stark (Game of Thrones)","Tyrion Lannister (Game of Thrones)",
"Cersei Lannister (Game of Thrones)","Sherlock Holmes (Sherlock)","Thomas Shelby (Peaky Blinders)","Tokyo (La Casa de Papel)",
"Professor (La Casa de Papel)","Berlin (La Casa de Papel)","Nairobi (La Casa de Papel)","Denver (La Casa de Papel)",
"Monica Gaztambide (La Casa de Papel)","Michael Scofield (Prison Break)","Lincoln Burrows (Prison Break)","Dexter Morgan (Dexter)",
"Rick Grimes (The Walking Dead)","Daryl Dixon (The Walking Dead)","Negan (The Walking Dead)","Carol Peletier (The Walking Dead)",
"Tony Soprano (The Sopranos)","Lucifer Morningstar (Lucifer)","Homer Simpson (Os Simpsons)","Bart Simpson (Os Simpsons)",
"Lisa Simpson (Os Simpsons)","Marge Simpson (Os Simpsons)","Stewie Griffin (Uma Família da Pesada)","Peter Griffin (Uma Família da Pesada)",
"Rick Sanchez (Rick and Morty)","Morty Smith (Rick and Morty)","Bob Esponja (Bob Esponja)","Patrick Estrela (Bob Esponja)",
"Lula Molusco (Bob Esponja)","Sandy Bochechas (Bob Esponja)","Finn (Hora de Aventura)","Jake (Hora de Aventura)",
"Princesa Jujuba (Hora de Aventura)","Marceline (Hora de Aventura)","Gumball Watterson (O Incrível Mundo de Gumball)",
"Darwin Watterson (O Incrível Mundo de Gumball)","Mordecai (Apenas um Show)","Rigby (Apenas um Show)","Scooby-Doo (Scooby-Doo)",
"Salsicha (Scooby-Doo)","Velma Dinkley (Scooby-Doo)","Daphne Blake (Scooby-Doo)","Pernalonga (Looney Tunes)",
"Patolino (Looney Tunes)","Piu-Piu (Looney Tunes)","Tom (Tom e Jerry)","Jerry (Tom e Jerry)","Pica-Pau (Pica-Pau)",
"Mickey (Disney)","Minnie (Disney)","Pato Donald (Disney)","Margarida (Disney)","Tio Patinhas (Disney)","Pateta (Disney)","Stitch (Lilo & Stitch)","Lilo (Lilo & Stitch)","Ursinho Pooh (Ursinho Pooh)",
"Elsa (Frozen)","Anna (Frozen)","Olaf (Frozen)","Rapunzel (Enrolados)","Flynn Rider (Enrolados)","Ariel (A Pequena Sereia)",
"Cinderela (Cinderela)","Bela (A Bela e a Fera)","Mulan (Mulan)","Simba (O Rei Leão)","Scar (O Rei Leão)","Timão (O Rei Leão)",
"Pumba (O Rei Leão)","Woody (Toy Story)","Buzz Lightyear (Toy Story)","Jessie (Toy Story)","Relâmpago McQueen (Carros)",
"Shrek (Shrek)","Burro (Shrek)","Fiona (Shrek)","Gato de Botas (Shrek)","Gru (Meu Malvado Favorito)",
"Minion Kevin (Meu Malvado Favorito)","Po (Kung Fu Panda)","Alex (Madagascar)","Rei Julien (Madagascar)","Marty (Madagascar)",
"Nemo (Procurando Nemo)","Dory (Procurando Nemo)","Mike Wazowski (Monstros S.A.)","Sulley (Monstros S.A.)",
"Alegria (Divertida Mente)","Tristeza (Divertida Mente)","Ansiedade (Divertida Mente 2)","Harry Potter (Harry Potter)",
"Hermione Granger (Harry Potter)","Rony Weasley (Harry Potter)","Lord Voldemort (Harry Potter)","Alvo Dumbledore (Harry Potter)",
"Katniss Everdeen (Jogos Vorazes)","Peeta Mellark (Jogos Vorazes)","Coringa (Batman)","Batman (DC)","Mulher-Maravilha (DC)",
"Superman (DC)","Homem-Aranha (Marvel)","Homem de Ferro (Marvel)","Capitão América (Marvel)","Thor (Marvel)","Loki (Marvel)",
"Hulk (Marvel)","Viúva Negra (Marvel)","Deadpool (Deadpool)","Wolverine (X-Men)","Darth Vader (Star Wars)",
"Luke Skywalker (Star Wars)","Princesa Leia (Star Wars)","Yoda (Star Wars)","Jack Sparrow (Piratas do Caribe)",
"Barbie (Barbie)","Ken (Barbie)","Edward Cullen (Crepúsculo)","Bella Swan (Crepúsculo)","Regina George (Meninas Malvadas)"
];


const generalWords = [
"Abacaxi","Bicicleta","Cachorro","Chocolate","Elefante","Futebol","Girafa","Hospital","Microfone","Montanha","Professor","Relógio","Violão",
"Avião","Praia","Escada","Sorvete","Travesseiro","Chuveiro","Borboleta","Mochila","Pipoca","Elevador","Dinossauro","Geladeira","Semáforo",
"Canguru","Picolé","Guarda-chuva","Biblioteca","Aspirador","Dentista","Fantasma","Pirata","Espelho","Cafeteira","Patinete","Almofada",
"Panqueca","Micro-ondas","Escorregador","Labirinto","Carrossel","Televisão","Teclado","Janela","Chave","Carteira",
"Passaporte","Escova","Toalha","Sabonete","Shampoo","Mala","Ônibus","Trem","Navio","Helicóptero","Foguete","Vulcão","Deserto","Floresta",
"Cachoeira","Ilha","Oceano","Arco-íris","Tempestade","Neve","Trovão","Relâmpago","Sombra","Lanterna","Vela","Isqueiro",
"Tesoura","Martelo","Parafuso","Prego","Furadeira","Capacete","Caderno","Caneta","Borracha","Régua","Livro","Revista","Jornal",
"Museu","Teatro","Estádio","Restaurante","Padaria","Farmácia","Supermercado","Aeroporto","Hotel","Piscina","Academia","Parque",
"Zoológico","Aquário","Fazenda","Galinheiro","Pinguim","Golfinho","Polvo","Tartaruga","Crocodilo",
"Rinoceronte","Hipopótamo","Avestruz","Camelo","Morcego","Coruja","Pavão","Flamingo","Cervo","Raposa","Lobo","Urso","Panda","Coala","Leão",
"Tigre","Onça","Leopardo","Zebra","Camaleão","Iguana","Tubarão","Baleia","Orca","Foca","Jacaré","Sapo","Rã","Cobra",
"Águia","Falcão","Beija-flor","Tucano","Papagaio","Arara","Pato","Ganso","Cisne","Galinha","Galo","Peru","Porco",
"Ovelha","Cabra","Vaca","Boi","Burro","Cavalo","Gato","Hamster","Coelho","Esquilo","Macaco","Gorila","Tamanduá","Tatu","Preguiça","Capivara",
"Abajur","Aliança","Anel","Ar condicionado","Balde","Batom","Bola","Boneca","Brinquedo","Cadeira","Cama","Camiseta",
"Chinelo","Colher","Computador","Controle remoto","Copo","Cortina","Dente","Escorredor","Faca","Fone de ouvido",
"Garfo","Garrafa","Gaveta","Guarda-roupa","Lápis","Liquidificador","Lixeira","Maquiagem","Mesa","Óculos","Panela",
"Prato","Sapato","Sofá","Telefone","Tênis","Vassoura","Ventilador","Violino","Batom","Bateria","Bolo","Brigadeiro",
"Cebola","Hambúrguer","Pizza","Batata frita","Cachorro-quente","Pastel","Pão","Queijo","Melancia","Banana","Uva",
"Churrasco","Sorvete","Refrigerante","Suco","Café","Leite","Macarrão","Arroz","Feijão","Pudim"
];

const categoryWords = {
"Famosos": celebrities.map(p => p.name),

"Música": [
"Evidências","Show","Violão","Bateria","Microfone","Sertanejo","Rock","Pagode","Piano","Karaokê",
"Festival","Cantor","Banda","Guitarra","Compositor","Djavan","Marisa Monte","Liniker","MPB","Samba",
"Forró","Funk","Rap","Ópera","Musical","Disco","Vinil","Fone de ouvido","Maestro","Coral",
"Turnê","Palco","Refrão","Álbum","Playlist","Microfone","Dança","Clipe","Fã","Bailarina",
"Baile","Ritmo","Gravadora","Cantora","Dueto","Bateria","Festival de música","Rock nacional"
],

"Cinema": [
"Titanic","Shrek","Harry Potter","Toy Story","Vingadores","Filme de terror","Comédia","Desenho animado",
"Cinema","Diretor","Oscar","Série","Novela","Animação","Barbie","Crepúsculo","Matrix","Avatar",
"Jurassic Park","Frozen","Procurando Nemo","Monstros S.A.","Jogos Vorazes","Star Wars",
"Piratas do Caribe","Meninas Malvadas","O Diabo Veste Prada","Diário de uma Paixão",
"Forrest Gump","Interestelar","Homem-Aranha","Batman","Superman","Rei Leão",
"Madagascar","Meu Malvado Favorito","Divertida Mente","Enrolados","Cinderela",
"Branca de Neve","A Pequena Sereia","Mulan","Encanto","Carros","Ratatouille",
"Kung Fu Panda","Missão Impossível","Velozes e Furiosos","Esqueceram de Mim"
],

"Personagens": characters,

"Profissões": [
"Médico","Professor","Bombeiro","Advogado","Engenheiro","Dentista","Cozinheiro",
"Piloto","Veterinário","Policial","Arquiteto","Jornalista","Programador","Psicólogo",
"Enfermeiro","Ator","Atriz","Cantor","Cantora","Dançarino","Fotógrafo","Motorista",
"Mecânico","Eletricista","Encanador","Pedreiro","Cientista","Astronauta","Juiz",
"Delegado","Influenciador","Youtuber","Atleta","Treinador","Farmacêutico",
"Nutricionista","Designer","Garçom","Padeiro","Cabeleireiro","Maquiador",
"Modelo","Jogador de futebol","Pintor","Veterinário","Carteiro","Faxineiro",
"Entregador","Segurança","Professor de dança","Apresentador","Mágico"
],

"Animais": [
"Cachorro","Gato","Elefante","Girafa","Borboleta","Canguru","Pinguim","Golfinho",
"Polvo","Tartaruga","Crocodilo","Rinoceronte","Hipopótamo","Avestruz","Camelo",
"Morcego","Coruja","Pavão","Flamingo","Cervo","Raposa","Lobo","Urso","Panda",
"Coala","Leão","Tigre","Onça","Leopardo","Zebra","Camaleão","Iguana","Tubarão",
"Baleia","Orca","Foca","Jacaré","Sapo","Rã","Cobra","Águia","Falcão","Tucano",
"Papagaio","Arara","Pato","Ganso","Galinha","Galo","Porco","Ovelha","Cabra",
"Vaca","Cavalo","Burro","Coelho","Hamster","Esquilo","Macaco","Gorila",
"Capivara","Tatu","Preguiça","Tamanduá","Pavão","Abelha","Formiga","Aranha",
"Joaninha","Mosquito","Rato","Pombo","Pica-pau","Caracol","Minhoca","Lagartixa",
"Porquinho-da-índia","Lontra","Suricato","Lhama","Pônei","Cisne","Peru",
"Peixe","Cavalo-marinho","Caranguejo","Lagosta","Camarão","Água-viva"
],

"Objetos": [
"Abajur","Aliança","Anel","Aspirador","Balde","Batom","Bola","Boneca",
"Brinquedo","Cadeira","Cama","Camiseta","Chinelo","Colher","Computador",
"Controle remoto","Copo","Cortina","Escova","Espelho","Faca","Fone de ouvido",
"Garfo","Garrafa","Gaveta","Guarda-chuva","Guarda-roupa","Lápis","Liquidificador",
"Lixeira","Mala","Maquiagem","Martelo","Mesa","Microfone","Mochila","Óculos",
"Panela","Pente","Pincel","Pipoca","Prato","Relógio","Sapato","Sofá","Telefone",
"Televisão","Tênis","Tesoura","Travesseiro","Vassoura","Ventilador","Violão",
"Violino","Xícara","Chave","Carteira","Capacete","Lanterna","Bicicleta",
"Patinete","Skate","Bateria","Carregador","Ferro de passar","Impressora",
"Teclado","Mouse","Ferro de passar roupa","Toalha","Sabonete","Perfume",
"Desodorante","Escorredor","Varal","Cesto","Bandeja","Panela de pressão"
],

"Lugares": [
"Brasil","Argentina","Chile","Uruguai","Paraguai","Peru","Colômbia","México",
"Canadá","Estados Unidos","Portugal","Espanha","França","Itália","Alemanha",
"Japão","China","Coreia do Sul","Austrália","Egito","Torres","Florianópolis",
"Porto Alegre","São Paulo","Rio de Janeiro","Brasília","Curitiba","Salvador",
"Recife","Fortaleza","Buenos Aires","Montevidéu","Paris","Londres","Roma",
"Nova York","Tóquio","Lisboa","Barcelona","Madrid","Dubai","Disney","Praia",
"Aeroporto","Shopping","Hospital","Escola","Universidade","Museu","Estádio",
"Restaurante","Supermercado","Padaria","Parque","Zoológico","Fazenda",
"Piscina","Academia","Cinema","Teatro","Igreja","Praça","Montanha",
"Cachoeira","Ilha","Floresta","Deserto","Hotel","Circo","Castelo",
"Parque de diversões","Rodoviária","Estação de trem","Shopping center",
"Campo de futebol","Sala de aula","Quarto","Cozinha","Banheiro"
],

"Esportes": [
"Futebol","Vôlei","Tênis","Natação","Basquete","Surfe","Ginástica","Judô",
"Corrida","Skate","Fórmula 1","Handebol","Rugby","Golfe","Boxe","MMA",
"Ciclismo","Atletismo","Esgrima","Hipismo","Canoagem","Remo","Badminton",
"Beisebol","Futebol americano","Patinação","Escalada","Dança","Pular corda",
"Boliche","Sinuca","Tênis de mesa","Salto em altura","Salto em distância",
"Arremesso de peso","Luta livre","Polo aquático","Vôlei de praia",
"Patinação no gelo","Crossfit","Musculação","Pescaria","Caminhada",
"Maratona","Parkour","Capoeira","Ballet","Xadrez"
]
};

const adivinhaCards = [
{answer:"Neymar",clues:["Sou brasileiro.","Fiquei conhecido mundialmente pelo futebol.","Joguei no Barcelona e no Paris Saint-Germain.","Tenho uma comemoração famosa com as mãos."]},
{answer:"Anitta",clues:["Sou uma cantora brasileira.","Já lancei músicas em português, espanhol e inglês.","Meu nome artístico tem cinco letras."]},
{answer:"Djavan",clues:["Sou cantor e compositor brasileiro.","Minha música mistura MPB, samba e outros ritmos.","Uma das minhas canções famosas é Oceano."]},
{answer:"Taylor Swift",clues:["Sou uma cantora e compositora.","Meus fãs são conhecidos como Swifties.","Lancei álbuns chamados 1989 e Midnights."]},
{answer:"Beyoncé",clues:["Sou uma cantora norte-americana.","Fiz parte de um grupo feminino antes da carreira solo.","Meu álbum Renaissance marcou uma fase recente da carreira."]},
{answer:"MrBeast",clues:["Sou um criador de conteúdo dos Estados Unidos.","Fiquei famoso por desafios e grandes premiações.","Meu nome artístico começa com Mr."]},
{answer:"Rachel Berry (Glee)",clues:["Sou personagem de uma série musical.","Tenho grandes ambições artísticas.","Faço parte do clube Glee da escola McKinley."]},
{answer:"Santana Lopez (Glee)",clues:["Sou personagem de uma série musical.","Tenho personalidade afiada e sou muito talentosa.","Minha série acompanha o coral New Directions."]},
{answer:"Wednesday Addams (Wandinha)",clues:["Sou uma personagem de humor sombrio.","Estudo em uma escola para pessoas especiais.","Minha dança viralizou em uma série da Netflix."]},
{answer:"Harry Potter",clues:["Sou protagonista de uma saga de fantasia.","Tenho uma cicatriz na testa.","Estudei em Hogwarts."]},
{answer:"Barbie",clues:["Sou uma personagem ligada a brinquedos.","Já tive muitas profissões e versões.","Meu filme live-action foi lançado em 2023."]},
{answer:"Shrek",clues:["Sou protagonista de uma animação.","Moro em um pântano.","Sou um ogro verde."]},
{answer:"Darth Vader",clues:["Sou um vilão de ficção científica.","Uso uma armadura preta e uma máscara.","Sou pai de Luke Skywalker."]},
{answer:"Chandler Bing (Friends)",clues:["Sou personagem de uma sitcom.","Sou conhecido pelo sarcasmo.","Meu grupo de amigos se reúne no Central Perk."]},

{answer:"Ivete Sangalo",clues:["Sou uma cantora brasileira.","Sou muito associada ao Carnaval da Bahia.","Uma das minhas músicas famosas é Festa."]},
{answer:"Marília Mendonça",clues:["Sou uma cantora brasileira.","Fiquei conhecida como Rainha da Sofrência.","Uma das minhas músicas famosas é Infiel."]},
{answer:"Ludmilla",clues:["Sou uma cantora brasileira.","Já cantei funk, pagode e pop.","Tenho um projeto musical chamado Numanice."]},
{answer:"Marisa Monte",clues:["Sou uma cantora brasileira.","Faço parte dos Tribalistas.","Uma das minhas músicas famosas é Ainda Bem."]},
{answer:"Alceu Valença",clues:["Sou cantor e compositor brasileiro.","Tenho forte ligação com a música nordestina.","Uma das minhas músicas famosas é Anunciação."]},
{answer:"Xuxa",clues:["Sou uma apresentadora brasileira.","Fiquei muito conhecida pelo público infantil.","Meu programa tinha paquitas e nave espacial."]},
{answer:"Silvio Santos",clues:["Sou uma personalidade da televisão brasileira.","Fiquei conhecido por apresentar programas de auditório.","Minha frase famosa era 'Quem quer dinheiro?'"]},
{answer:"Whindersson Nunes",clues:["Sou um humorista brasileiro.","Comecei minha carreira fazendo vídeos na internet.","Também já fiz apresentações de stand-up."]},
{answer:"Virginia Fonseca",clues:["Sou uma influenciadora brasileira.","Tenho uma marca de cosméticos.","Sou conhecida por vídeos e transmissões ao vivo."]},
{answer:"Felipe Neto",clues:["Sou um criador de conteúdo brasileiro.","Fiquei famoso com vídeos de humor e opinião.","Tenho um irmão chamado Luccas."]},
{answer:"Sabrina Sato",clues:["Sou uma apresentadora brasileira.","Fiquei conhecida após participar de um reality show.","Sou muito lembrada por meus looks de Carnaval."]},
{answer:"Gisele Bündchen",clues:["Sou brasileira.","Trabalhei com grandes marcas internacionais.","Sou uma das modelos mais famosas do mundo."]},

{answer:"Finn Hudson (Glee)",clues:["Sou personagem de uma série musical.","Tenho uma relação complicada com o futebol e a música.","Sou interpretado por Cory Monteith."]},
{answer:"Kurt Hummel (Glee)",clues:["Sou personagem de uma série musical.","Tenho muito interesse por moda.","Sou interpretado por Chris Colfer."]},
{answer:"Blaine Anderson (Glee)",clues:["Sou personagem de uma série musical.","Fiz parte dos Dalton Warblers.","Tenho um relacionamento com Kurt."]},
{answer:"Mercedes Jones (Glee)",clues:["Sou personagem de uma série musical.","Tenho uma voz poderosa.","Sou conhecida por cantar músicas de soul e R&B."]},
{answer:"Quinn Fabray (Glee)",clues:["Sou personagem de uma série musical.","No início da série, sou líder de torcida.","Minha história envolve uma gravidez inesperada."]},
{answer:"Sue Sylvester (Glee)",clues:["Sou personagem de uma série musical.","Sou treinadora de líderes de torcida.","Tenho uma rivalidade com Will Schuester."]},
{answer:"Britney S. Pierce (Glee)",clues:["Sou personagem de uma série musical.","Sou líder de torcida.","Meu nome lembra uma famosa cantora pop."]},
{answer:"Tina Cohen-Chang (Glee)",clues:["Sou personagem de uma série musical.","Faço parte do coral da escola McKinley.","Tenho um estilo alternativo no início da série."]},

{answer:"Monica Geller (Friends)",clues:["Sou personagem de uma sitcom.","Sou muito organizada e competitiva.","Trabalho como chef de cozinha."]},
{answer:"Joey Tribbiani (Friends)",clues:["Sou personagem de uma sitcom.","Sou ator e adoro comida.","Minha frase mais conhecida é 'How you doin?'"]},
{answer:"Ross Geller (Friends)",clues:["Sou personagem de uma sitcom.","Sou paleontólogo.","Tenho um relacionamento cheio de idas e vindas com Rachel."]},
{answer:"Rachel Green (Friends)",clues:["Sou personagem de uma sitcom.","Comecei trabalhando em uma cafeteria.","Tenho um relacionamento marcante com Ross."]},
{answer:"Phoebe Buffay (Friends)",clues:["Sou personagem de uma sitcom.","Sou cantora e compositora.","Minha música mais conhecida fala de um gato fedido."]},
{answer:"Eleven (Stranger Things)",clues:["Sou uma personagem de uma série de ficção científica.","Tenho poderes especiais.","Sou conhecida por gostar de waffles."]},
{answer:"Dustin Henderson (Stranger Things)",clues:["Sou personagem de uma série.","Faço parte de um grupo de amigos que enfrenta criaturas estranhas.","Tenho um boné muito característico."]},
{answer:"Barney Stinson (How I Met Your Mother)",clues:["Sou personagem de uma sitcom.","Uso ternos com frequência.","Minha frase famosa é 'Legendary'."]},
{answer:"Michael Scott (The Office)",clues:["Sou personagem de uma série de comédia.","Sou gerente de uma empresa de papel.","Sou conhecido por minhas atitudes constrangedoras."]},
{answer:"Meredith Grey (Grey's Anatomy)",clues:["Sou protagonista de uma série médica.","Trabalho em um hospital de Seattle.","Sou filha de uma cirurgiã famosa."]},
{answer:"Cristina Yang (Grey's Anatomy)",clues:["Sou personagem de uma série médica.","Sou extremamente dedicada à cirurgia.","Tenho uma amizade muito forte com Meredith."]},
{answer:"Derek Shepherd (Grey's Anatomy)",clues:["Sou personagem de uma série médica.","Sou neurocirurgião.","Sou conhecido como McDreamy."]},
{answer:"Miranda Bailey (Grey's Anatomy)",clues:["Sou personagem de uma série médica.","Sou uma cirurgiã muito respeitada.","Os internos me chamam de Nazi no início da série."]},

{answer:"Homem-Aranha",clues:["Sou um super-herói.","Tenho habilidades relacionadas a aranhas.","Minha identidade é Peter Parker."]},
{answer:"Batman",clues:["Sou um super-herói sem poderes especiais.","Moro em Gotham City.","Tenho um mordomo chamado Alfred."]},
{answer:"Mulher-Maravilha",clues:["Sou uma super-heroína.","Tenho origem amazona.","Uso um laço da verdade."]},
{answer:"Hulk",clues:["Sou um super-herói.","Fico mais forte quando estou com raiva.","Tenho a pele verde."]},
{answer:"Elsa (Frozen)",clues:["Sou uma personagem de animação.","Tenho poderes relacionados ao gelo.","Minha música mais famosa é Livre Estou."]},
{answer:"Stitch",clues:["Sou um personagem de animação.","Sou um experimento alienígena.","Minha melhor amiga é Lilo."]},
{answer:"Mickey Mouse",clues:["Sou um personagem muito famoso.","Tenho duas orelhas redondas.","Sou o mascote mais conhecido da Disney."]},
{answer:"Bob Esponja",clues:["Sou um personagem de desenho animado.","Trabalho em um restaurante.","Moro em um abacaxi no fundo do mar."]},
{answer:"Patrick Estrela",clues:["Sou personagem de desenho animado.","Sou melhor amigo de Bob Esponja.","Sou uma estrela-do-mar rosa."]},
{answer:"Pikachu",clues:["Sou um personagem japonês.","Tenho poderes elétricos.","Sou o companheiro mais famoso de Ash."]},
{answer:"Scooby-Doo",clues:["Sou um personagem de desenho animado.","Faço parte de um grupo que resolve mistérios.","Sou um cachorro que adora biscoitos."]},
{answer:"Peppa Pig",clues:["Sou protagonista de um desenho infantil.","Tenho um irmão chamado George.","Sou uma porquinha."]},
{answer:"Coringa",clues:["Sou um vilão de histórias em quadrinhos.","Tenho uma risada característica.","Sou o principal inimigo do Batman."]},
{answer:"Cruella de Vil",clues:["Sou uma vilã da Disney.","Tenho uma paixão por casacos de pele.","Meu cabelo é metade branco e metade preto."]},

{answer:"Leonardo DiCaprio",clues:["Sou um ator norte-americano.","Já ganhei um Oscar.","Interpretei Jack no filme Titanic."]},
{answer:"Brad Pitt",clues:["Sou um ator norte-americano.","Participei de filmes como Clube da Luta e Troia.","Já fui casado com Angelina Jolie."]},
{answer:"Jennifer Aniston",clues:["Sou uma atriz norte-americana.","Fiquei famosa por uma sitcom.","Interpretei Rachel em Friends."]},
{answer:"Adam Sandler",clues:["Sou um ator e humorista.","Protagonizei várias comédias.","Atuei em Como Se Fosse a Primeira Vez."]},
{answer:"Jim Carrey",clues:["Sou um ator e comediante.","Tenho expressões faciais muito marcantes.","Atuei em O Máskara e O Grinch."]},
{answer:"Meryl Streep",clues:["Sou uma atriz muito premiada.","Atuei em O Diabo Veste Prada.","Interpretei Miranda Priestly."]},
{answer:"Margot Robbie",clues:["Sou uma atriz australiana.","Interpretei uma famosa boneca no cinema.","Também participei de Esquadrão Suicida."]},
{answer:"Ryan Reynolds",clues:["Sou um ator canadense.","Sou conhecido por meu humor e ironia.","Interpretei Deadpool."]},
{answer:"Tom Holland",clues:["Sou um ator britânico.","Interpretei um super-herói da Marvel.","Fiquei conhecido como Homem-Aranha."]},
{answer:"Zendaya",clues:["Sou uma atriz e cantora.","Atuei em Euphoria.","Também interpretei MJ nos filmes do Homem-Aranha."]},

{answer:"Cristiano Ronaldo",clues:["Sou um jogador de futebol português.","Joguei no Real Madrid e no Manchester United.","Minha comemoração famosa é o 'Siuuu'."]},
{answer:"Lionel Messi",clues:["Sou um jogador de futebol argentino.","Ganhei a Copa do Mundo de 2022.","Joguei muitos anos no Barcelona."]},
{answer:"Vini Jr.",clues:["Sou um jogador de futebol brasileiro.","Jogo no Real Madrid.","Sou conhecido por minha velocidade e dribles."]},
{answer:"Marta",clues:["Sou uma jogadora de futebol brasileira.","Sou considerada uma das maiores da história do futebol feminino.","Tenho seis prêmios de melhor jogadora do mundo."]},
{answer:"Michael Jackson",clues:["Sou um cantor norte-americano.","Sou conhecido como Rei do Pop.","Fiquei famoso por dançar o moonwalk."]},
{answer:"Madonna",clues:["Sou uma cantora norte-americana.","Sou conhecida como Rainha do Pop.","Uma das minhas músicas famosas é Like a Virgin."]},
{answer:"Lady Gaga",clues:["Sou uma cantora e atriz.","Tenho looks muito extravagantes.","Lancei músicas como Bad Romance e Poker Face."]},
{answer:"Ariana Grande",clues:["Sou uma cantora norte-americana.","Comecei minha carreira atuando em uma série da Nickelodeon.","Sou conhecida por minha voz e meu rabo de cavalo alto."]},
{answer:"Justin Bieber",clues:["Sou um cantor canadense.","Fiquei famoso ainda adolescente.","Uma das minhas primeiras músicas foi Baby."]},
{answer:"Shakira",clues:["Sou uma cantora colombiana.","Sou conhecida por minha dança e pelo movimento dos quadris.","Cantei Waka Waka na Copa do Mundo de 2010."]}
];

const guessQuestions = [
{q:"Quantos ossos tem, em média, um adulto humano?",a:206,u:"ossos"},
{q:"Quantos dentes tem normalmente um adulto com todos os sisos?",a:32,u:"dentes"},
{q:"Quantos minutos tem um dia?",a:1440,u:"minutos"},
{q:"Quantos lados tem um hexágono?",a:6,u:"lados"},
{q:"Quantos jogadores de cada time começam uma partida de futebol?",a:11,u:"jogadores"},
{q:"Quantos países fazem fronteira com o Brasil?",a:10,u:"países"},
{q:"Qual é a altura aproximada da Torre Eiffel?",a:330,u:"metros"},
{q:"Quantos litros de sangue tem, em média, um adulto?",a:5,u:"litros"},
{q:"Quantos planetas existem no Sistema Solar?",a:8,u:"planetas"},
{q:"Quantos quilômetros tem uma maratona?",a:42.195,u:"km"},
{q:"Quantos elementos químicos são conhecidos atualmente?",a:118,u:"elementos"},
{q:"Quantas teclas tem um piano tradicional?",a:88,u:"teclas"},
{q:"Quantos anos tem um século?",a:100,u:"anos"},
{q:"Quantos metros tem uma piscina olímpica?",a:50,u:"metros"},
{q:"Quantas cartas tem um baralho comum sem coringas?",a:52,u:"cartas"},
{q:"Quantos tentáculos tem um polvo?",a:8,u:"tentáculos"},
{q:"Quantas patas tem uma aranha?",a:8,u:"patas"},
{q:"Quantos estados tem o Brasil?",a:26,u:"estados"},
{q:"Quantas casas tem um tabuleiro de xadrez?",a:64,u:"casas"},
{q:"Quantos segundos tem uma hora?",a:3600,u:"segundos"},

{q:"Quantos dias tem um ano comum?",a:365,u:"dias"},
{q:"Quantos meses tem um ano?",a:12,u:"meses"},
{q:"Quantas horas tem uma semana?",a:168,u:"horas"},
{q:"Quantos minutos tem uma hora?",a:60,u:"minutos"},
{q:"Quantos segundos tem um minuto?",a:60,u:"segundos"},
{q:"Quantos lados tem um octógono?",a:8,u:"lados"},
{q:"Quantos lados tem um triângulo?",a:3,u:"lados"},
{q:"Quantos jogadores tem um time de vôlei em quadra?",a:6,u:"jogadores"},
{q:"Quantos jogadores tem um time de basquete em quadra?",a:5,u:"jogadores"},
{q:"Quantas cores tem o arco-íris tradicionalmente?",a:7,u:"cores"},
{q:"Quantas notas musicais existem na escala tradicional?",a:7,u:"notas"},
{q:"Quantos anéis tem o símbolo das Olimpíadas?",a:5,u:"anéis"},
{q:"Quantas pernas tem uma centopeia?",a:100,u:"pernas"},
{q:"Quantos corações tem um polvo?",a:3,u:"corações"},
{q:"Quantos olhos tem uma abelha?",a:5,u:"olhos"},
{q:"Quantas vidas dizem que um gato tem?",a:7,u:"vidas"},
{q:"Quantos continentes existem no modelo de seis continentes usado no Brasil?",a:6,u:"continentes"},
{q:"Quantas regiões tem o Brasil?",a:5,u:"regiões"},
{q:"Quantos estados tem a região Sul do Brasil?",a:3,u:"estados"},
{q:"Quantas letras tem o alfabeto português?",a:26,u:"letras"},

{q:"Qual é a temperatura de congelamento da água em graus Celsius?",a:0,u:"graus"},
{q:"Qual é a temperatura de ebulição da água ao nível do mar em graus Celsius?",a:100,u:"graus"},
{q:"Quantos metros tem um quilômetro?",a:1000,u:"metros"},
{q:"Quantos centímetros tem um metro?",a:100,u:"centímetros"},
{q:"Quantos milímetros tem um centímetro?",a:10,u:"milímetros"},
{q:"Quantos litros tem um metro cúbico?",a:1000,u:"litros"},
{q:"Quantos meses tem um semestre?",a:6,u:"meses"},
{q:"Quantos anos tem uma década?",a:10,u:"anos"},
{q:"Quantos anos tem um milênio?",a:1000,u:"anos"},
{q:"Quantos dias tem uma semana?",a:7,u:"dias"},

{q:"Quantos jogadores formam uma equipe de futebol de salão em quadra?",a:5,u:"jogadores"},
{q:"Quantas casas tem um tabuleiro de damas tradicional?",a:64,u:"casas"},
{q:"Quantas peças cada jogador começa tendo no xadrez?",a:16,u:"peças"},
{q:"Quantos pontos vale uma cesta de lance livre no basquete?",a:1,u:"ponto"},
{q:"Quantos sets precisa vencer um jogador em uma partida de tênis melhor de três sets?",a:2,u:"sets"},
{q:"Quantos buracos tem um campo de golfe tradicional?",a:18,u:"buracos"},
{q:"Quantos jogadores tem um time de handebol em quadra, incluindo o goleiro?",a:7,u:"jogadores"},
{q:"Quantos minutos dura uma partida oficial de futebol, sem acréscimos?",a:90,u:"minutos"},

{q:"Quantos dentes de leite uma criança costuma ter?",a:20,u:"dentes"},
{q:"Quantos estômagos tem uma vaca?",a:4,u:"compartimentos"},
{q:"Quantas patas tem uma formiga?",a:6,u:"patas"},
{q:"Quantas asas tem uma borboleta?",a:4,u:"asas"},
{q:"Quantos braços tem um polvo?",a:8,u:"braços"},
{q:"Quantos pescoços tem uma girafa?",a:1,u:"pescoço"},
{q:"Quantos olhos tem uma aranha normalmente?",a:8,u:"olhos"},
{q:"Quantos dentes tem um tubarão em uma fileira, aproximadamente?",a:50,u:"dentes"},
{q:"Quantos dedos temos nas duas mãos?",a:10,u:"dedos"},
{q:"Quantos dedos temos nos dois pés?",a:10,u:"dedos"},

{q:"Quantos filmes compõem a trilogia original de O Senhor dos Anéis?",a:3,u:"filmes"},
{q:"Quantos filmes existem na saga original de Star Wars, episódios I a IX?",a:9,u:"filmes"},
{q:"Quantos integrantes tinha o grupo musical One Direction?",a:5,u:"integrantes"},
{q:"Quantos integrantes tinha o grupo musical Spice Girls?",a:5,u:"integrantes"},
{q:"Quantas temporadas tem Friends?",a:10,u:"temporadas"},
{q:"Quantas temporadas tem a série Breaking Bad?",a:5,u:"temporadas"},
{q:"Quantos filmes tem a franquia Toy Story até o quarto filme?",a:4,u:"filmes"},
{q:"Quantas casas de Hogwarts existem?",a:4,u:"casas"},
{q:"Quantos anões acompanham Branca de Neve?",a:7,u:"anões"},
{q:"Quantos integrantes formam o grupo principal de Scooby-Doo, contando o cachorro?",a:5,u:"integrantes"},

{q:"Quantos países existem na América do Sul?",a:12,u:"países"},
{q:"Quantos estados tem os Estados Unidos?",a:50,u:"estados"},
{q:"Quantos países formam o Reino Unido?",a:4,u:"países"},
{q:"Quantos fusos horários oficiais o Brasil possui?",a:4,u:"fusos"},
{q:"Quantas estrelas tem a bandeira do Brasil?",a:27,u:"estrelas"},
{q:"Quantas estrelas tem a bandeira dos Estados Unidos?",a:50,u:"estrelas"},
{q:"Quantas faixas tem a bandeira do Brasil?",a:0,u:"faixas"},
{q:"Quantas letras tem a palavra 'abacaxi'?",a:7,u:"letras"},
{q:"Quantas letras tem a palavra 'computador'?",a:10,u:"letras"},
{q:"Quantos lados tem um dado comum?",a:6,u:"lados"},

{q:"Quantos litros de água aproximadamente cabem em uma caixa de 1.000 litros?",a:1000,u:"litros"},
{q:"Quantos metros tem uma quadra de basquete oficial da NBA de comprimento?",a:28.65,u:"metros"},
{q:"Quantos quilômetros aproximadamente a Terra tem de circunferência na linha do Equador?",a:40075,u:"km"},
{q:"Quantos quilômetros a luz percorre em um segundo, aproximadamente?",a:300000,u:"km"},
{q:"Quantos minutos dura um episódio de sitcom tradicional, sem comerciais?",a:22,u:"minutos"},
{q:"Quantos dias tem o mês de fevereiro em um ano bissexto?",a:29,u:"dias"},
{q:"Quantos anos dura uma graduação de Medicina no Brasil?",a:6,u:"anos"},
{q:"Quantos meses dura uma gestação humana, aproximadamente?",a:9,u:"meses"},
{q:"Quantos litros tem uma garrafa de refrigerante de 2 litros?",a:2,u:"litros"},
{q:"Quantos metros tem uma pista oficial de atletismo em uma volta?",a:400,u:"metros"}
];

const moreQuestions = [
"Quem é mais provável de rir em um momento sério?",
"Quem é mais dramático?",
"Quem é mais provável de ficar famoso?",
"Quem é mais organizado?",
"Quem é mais atrasado?",
"Quem é mais provável de dormir durante um filme?",
"Quem é mais competitivo?",
"Quem é mais provável de esquecer o próprio aniversário?",
"Quem é mais engraçado?",
"Quem é mais teimoso?",
"Quem é mais provável de gastar todo o dinheiro em uma viagem?",
"Quem é mais corajoso?",
"Quem é mais provável de mandar mensagem para a pessoa errada?",
"Quem é mais vaidoso?",
"Quem é mais provável de sobreviver em uma ilha deserta?",
"Quem é mais fofoqueiro?",
"Quem é mais provável de virar influencer?",
"Quem é mais indeciso?",
"Quem é mais provável de adotar vários animais?",
"Quem é mais aventureiro?",
"Quem é mais provável de se perder usando GPS?",
"Quem é mais paciente?",
"Quem é mais provável de chorar em um filme?",
"Quem é mais pão-duro?",
"Quem é mais provável de começar uma dança do nada?",
"Quem é mais sincero?",
"Quem é mais provável de esquecer onde estacionou?",
"Quem é mais sortudo?",
"Quem é mais provável de falar dormindo?",
"Quem é mais festeiro?",

"Quem é mais provável de ficar rico?",
"Quem é mais provável de participar de um reality show?",
"Quem é mais provável de casar primeiro?",
"Quem é mais provável de ficar solteiro para sempre?",
"Quem é mais provável de viajar sem planejar nada?",
"Quem é mais provável de esquecer o celular em algum lugar?",
"Quem é mais provável de gastar horas escolhendo uma roupa?",
"Quem é mais provável de chegar atrasado até no próprio casamento?",
"Quem é mais provável de virar meme?",
"Quem é mais provável de fazer amizade com um desconhecido?",
"Quem é mais provável de falar demais e se arrepender?",
"Quem é mais provável de inventar uma desculpa para não sair?",
"Quem é mais provável de dormir em qualquer lugar?",
"Quem é mais provável de passar vergonha em público?",
"Quem é mais provável de conhecer uma celebridade?",
"Quem é mais provável de ganhar na loteria e sumir?",
"Quem é mais provável de esquecer uma conversa inteira?",
"Quem é mais provável de comprar algo que não precisa?",
"Quem é mais provável de fazer uma tatuagem por impulso?",
"Quem é mais provável de mudar completamente de visual?",

"Quem é mais provável de stalkear alguém nas redes sociais?",
"Quem é mais provável de voltar com o ex?",
"Quem é mais provável de se apaixonar à primeira vista?",
"Quem é mais provável de mandar indireta?",
"Quem é mais provável de ter um crush secreto?",
"Quem é mais provável de demorar para responder mensagens?",
"Quem é mais provável de mandar mensagem depois de beber?",
"Quem é mais provável de se apaixonar por um personagem fictício?",
"Quem é mais provável de ter dois relacionamentos ao mesmo tempo?",
"Quem é mais provável de se casar com alguém famoso?",

"Quem é mais provável de sobreviver em um apocalipse zumbi?",
"Quem é mais provável de ser preso por uma confusão boba?",
"Quem é mais provável de esquecer o caminho de casa?",
"Quem é mais provável de comer a comida de outra pessoa?",
"Quem é mais provável de contar um segredo sem querer?",
"Quem é mais provável de rir até passar mal?",
"Quem é mais provável de discutir com um desconhecido?",
"Quem é mais provável de fazer uma loucura por diversão?",
"Quem é mais provável de virar chefe de uma empresa?",
"Quem é mais provável de ficar famoso por um motivo absurdo?",
"Quem é mais provável de passar um dia inteiro sem sair da cama?",
"Quem é mais provável de cantar alto sem saber a letra?",
"Quem é mais provável de gastar todo o salário na primeira semana?",
"Quem é mais provável de esquecer o nome de alguém logo depois de conhecer?",
"Quem é mais provável de fazer uma viagem de última hora?",
"Quem é mais provável de começar uma discussão por causa de um jogo?",
"Quem é mais provável de ter uma coleção estranha?",
"Quem é mais provável de fazer amizade com um animal?",
"Quem é mais provável de virar detetive por causa de uma fofoca?",
"Quem é mais provável de ser o primeiro a ir embora de uma festa?"
];


generalWords.push(
  "Abajur","Aquecedor","Binóculo","Bússola","Calculadora","Câmera",
  "Carregador","Churrasqueira","Cofre","Concha","Controle remoto",
  "Cortina","Despertador","Dominó","Drone","Enxada","Espantalho",
  "Estetoscópio","Extintor","Ferro de passar","Fliperama","Flauta",
  "Fone de ouvido","Frigideira","Funil","Gaiola","Gangorra","Gaveta",
  "Guindaste","Impressora","Jangada","Jarra","Lareira","Liquidificador",
  "Lousa","Mangueira","Megafone","Moinho","Mola","Navalha","Paraquedas",
  "Pedágio","Peneira","Peteca","Pião","Pincel","Pipa","Pistola de água",
  "Prancha","Projetor","Quebra-cabeça","Raquete","Rede","Sanfona",
  "Serrote","Skate","Tambor","Termômetro","Trampolim","Triciclo",
  "Trompete","Urna","Varal","Vitrola","Xilofone","Zíper",
  "Ametista","Diamante","Esmeralda","Safira","Âncora","Bandeira",
  "Balança","Bule","Castiçal","Catraca","Dicionário","Escultura",
  "Fóssil","Globo terrestre","Harpa","Incenso","Jaqueta","Kimono",
  "Lupa","Máscara","Medalha","Panela de pressão","Patins","Pêndulo",
  "Pochete","Robô","Roda-gigante","Sino","Troféu","Veleiro",
  "Violoncelo","Bumerangue","Ímã","Engrenagem","Telescópio",
  "Aeroporto","Acampamento","Cemitério","Castelo","Caverna","Farol",
  "Observatório","Planetário","Porto","Ponte","Túnel","Estação de trem",
  "Estação espacial","Vulcão","Pântano","Oásis","Praça","Circo",
  "Floresta tropical","Cachoeira","Deserto","Cachoeira congelada",
  "Montanha-russa","Campo de futebol","Parque aquático","Ilha deserta",
  "Cabana","Mina de ouro","Navio pirata","Pista de corrida",
  "Posto de gasolina","Delegacia","Quartel","Salão de beleza",
  "Loja de brinquedos","Restaurante","Sorveteria","Hospital veterinário",
  "Elevador panorâmico","Casa na árvore","Pista de skate",
  "Estúdio de gravação","Parque de diversões"
);

adivinhaCards.push(
  {
    answer:"Adele",
    clues:[
      "Sou uma cantora britânica.",
      "Tenho uma voz marcante e ganhei vários prêmios.",
      "Lancei músicas como Hello e Rolling in the Deep.",
      "Um dos meus álbuns se chama 21."
    ]
  },
  {
    answer:"Rihanna",
    clues:[
      "Sou uma cantora de Barbados.",
      "Também tenho uma marca de maquiagem famosa.",
      "Cantei sucessos como Umbrella e Diamonds.",
      "Minha marca se chama Fenty Beauty."
    ]
  },
  {
    answer:"Lady Gaga",
    clues:[
      "Sou uma cantora e atriz norte-americana.",
      "Já usei roupas bastante extravagantes.",
      "Cantei Bad Romance e Poker Face.",
      "Atuei no filme Nasce uma Estrela."
    ]
  },
  {
    answer:"Justin Bieber",
    clues:[
      "Sou um cantor canadense.",
      "Fiquei famoso ainda adolescente.",
      "Cantei Baby e Sorry.",
      "Sou casado com Hailey Bieber."
    ]
  },
  {
    answer:"Bruno Mars",
    clues:[
      "Sou um cantor norte-americano.",
      "Tenho ascendência filipina.",
      "Cantei Uptown Funk e Just the Way You Are.",
      "Também faço parte da dupla Silk Sonic."
    ]
  },
  {
    answer:"Shakira",
    clues:[
      "Sou uma cantora colombiana.",
      "Sou conhecida por dançar e cantar em espanhol e inglês.",
      "Cantei Hips Don't Lie e Waka Waka.",
      "Minha música também ficou famosa na Copa do Mundo de 2010."
    ]
  },
  {
    answer:"Katy Perry",
    clues:[
      "Sou uma cantora norte-americana.",
      "Já fui jurada de um famoso programa musical.",
      "Cantei Firework e Roar.",
      "Um dos meus maiores sucessos é Teenage Dream."
    ]
  },
  {
    answer:"Harry Styles",
    clues:[
      "Sou um cantor britânico.",
      "Comecei minha carreira em um grupo musical.",
      "Cantei As It Was e Watermelon Sugar.",
      "Fiz parte da banda One Direction."
    ]
  },
  {
    answer:"Jennifer Lopez",
    clues:[
      "Sou cantora, atriz e dançarina.",
      "Sou conhecida como J.Lo.",
      "Cantei On the Floor e Let's Get Loud.",
      "Também atuei no filme As Golpistas."
    ]
  },
  {
    answer:"Leonardo DiCaprio",
    clues:[
      "Sou um ator norte-americano.",
      "Já trabalhei com o diretor Martin Scorsese.",
      "Atuei em Titanic e O Lobo de Wall Street.",
      "Ganhei um Oscar por O Regresso."
    ]
  },
  {
    answer:"Brad Pitt",
    clues:[
      "Sou um ator norte-americano.",
      "Já fui casado com Angelina Jolie.",
      "Atuei em Clube da Luta e Era Uma Vez em... Hollywood.",
      "Também participei da franquia Onze Homens e um Segredo."
    ]
  },
  {
    answer:"Tom Holland",
    clues:[
      "Sou um ator britânico.",
      "Comecei minha carreira artística no teatro.",
      "Interpretei um super-herói da Marvel.",
      "Sou conhecido por viver o Homem-Aranha."
    ]
  },
  {
    answer:"Zendaya",
    clues:[
      "Sou uma atriz e cantora norte-americana.",
      "Comecei a carreira em produções do Disney Channel.",
      "Atuei em Euphoria e Duna.",
      "Também interpretei MJ nos filmes do Homem-Aranha."
    ]
  },
  {
    answer:"Jim Carrey",
    clues:[
      "Sou um ator e comediante canadense.",
      "Sou conhecido pelas minhas expressões faciais.",
      "Atuei em O Máskara e O Todo Poderoso.",
      "Também interpretei Ace Ventura."
    ]
  },
  {
    answer:"Dwayne Johnson",
    clues:[
      "Sou ator e ex-lutador profissional.",
      "Sou conhecido pelo apelido The Rock.",
      "Atuei em Velozes e Furiosos e Jumanji.",
      "Também dublei Maui em Moana."
    ]
  },
  {
    answer:"Michael Jackson",
    clues:[
      "Fui um cantor norte-americano.",
      "Sou conhecido como Rei do Pop.",
      "Lancei o álbum Thriller.",
      "Meu passo de dança mais famoso é o moonwalk."
    ]
  },
  {
    answer:"Madonna",
    clues:[
      "Sou uma cantora norte-americana.",
      "Sou conhecida como Rainha do Pop.",
      "Cantei Like a Virgin e Vogue.",
      "Minha carreira começou nos anos 1980."
    ]
  },
  {
    answer:"Elvis Presley",
    clues:[
      "Fui um cantor e ator norte-americano.",
      "Sou conhecido como Rei do Rock.",
      "Uma das minhas músicas famosas é Jailhouse Rock.",
      "Minha residência mais conhecida foi Graceland."
    ]
  },
  {
    answer:"Meryl Streep",
    clues:[
      "Sou uma atriz norte-americana.",
      "Tenho uma carreira marcada por muitos prêmios.",
      "Atuei em O Diabo Veste Prada.",
      "Interpretei Miranda Priestly."
    ]
  },
  {
    answer:"Oprah Winfrey",
    clues:[
      "Sou uma apresentadora norte-americana.",
      "Fiquei famosa por meu programa de entrevistas.",
      "Também sou empresária e produtora.",
      "Meu programa se chamava The Oprah Winfrey Show."
    ]
  },
  {
    answer:"Rachel Green (Friends)",
    clues:[
      "Sou uma personagem de uma sitcom famosa.",
      "Comecei a história fugindo de um casamento.",
      "Trabalhei com moda.",
      "Sou interpretada por Jennifer Aniston."
    ]
  },
  {
    answer:"Monica Geller (Friends)",
    clues:[
      "Sou uma personagem de uma sitcom.",
      "Sou muito competitiva e organizada.",
      "Trabalho como chef de cozinha.",
      "Sou irmã de Ross Geller."
    ]
  },
  {
    answer:"Sheldon Cooper (The Big Bang Theory)",
    clues:[
      "Sou um personagem de uma série de comédia.",
      "Sou extremamente inteligente e tenho dificuldade com situações sociais.",
      "Tenho uma frase famosa: Bazinga!",
      "Sou um físico teórico."
    ]
  },
  {
    answer:"Michael Scott (The Office)",
    clues:[
      "Sou personagem de uma série de comédia.",
      "Sou chefe de um escritório de vendas de papel.",
      "Gosto de fazer piadas, mesmo quando ninguém ri.",
      "Trabalho na empresa Dunder Mifflin."
    ]
  },
  {
    answer:"Eleven (Stranger Things)",
    clues:[
      "Sou uma personagem de uma série de ficção científica.",
      "Tenho habilidades especiais.",
      "Gosto muito de waffles.",
      "Sou interpretada por Millie Bobby Brown."
    ]
  },
  {
    answer:"Barney Stinson (How I Met Your Mother)",
    clues:[
      "Sou um personagem de uma sitcom.",
      "Uso ternos quase o tempo todo.",
      "Tenho várias estratégias para conquistar pessoas.",
      "Minha frase famosa é 'Legendary!'."
    ]
  },
  {
    answer:"Meredith Grey (Grey's Anatomy)",
    clues:[
      "Sou protagonista de uma série médica.",
      "Trabalho em um hospital de Seattle.",
      "Minha mãe também era uma médica famosa.",
      "Sou interpretada por Ellen Pompeo."
    ]
  },
  {
    answer:"Daenerys Targaryen (Game of Thrones)",
    clues:[
      "Sou uma personagem de fantasia.",
      "Tenho ligação com uma família de cabelos claros.",
      "Tenho três dragões.",
      "Sou conhecida como Mãe dos Dragões."
    ]
  },
  {
    answer:"Walter White (Breaking Bad)",
    clues:[
      "Sou um personagem de uma série dramática.",
      "Minha profissão original é professor.",
      "Começo a fabricar uma droga ilegal.",
      "Também sou conhecido como Heisenberg."
    ]
  },
  {
    answer:"Coringa (Batman)",
    clues:[
      "Sou um dos vilões mais conhecidos dos quadrinhos.",
      "Tenho uma aparência bastante característica.",
      "Sou inimigo de Batman.",
      "Meu visual costuma incluir cabelo verde e um sorriso assustador."
    ]
  },
  {
    answer:"Homem de Ferro (Marvel)",
    clues:[
      "Sou um super-herói da Marvel.",
      "Sou um inventor e empresário.",
      "Uso uma armadura tecnológica.",
      "Meu nome verdadeiro é Tony Stark."
    ]
  },
  {
    answer:"Hermione Granger (Harry Potter)",
    clues:[
      "Sou uma personagem de uma saga de fantasia.",
      "Sou muito estudiosa e inteligente.",
      "Sou amiga de Harry e Rony.",
      "Minha frase famosa envolve o fato de saber muitas coisas."
    ]
  },
  {
    answer:"Elsa (Frozen)",
    clues:[
      "Sou uma personagem de animação.",
      "Tenho poderes mágicos.",
      "Consigo criar gelo e neve.",
      "Canto a música Livre Estou."
    ]
  },
  {
    answer:"Shrek",
    clues:[
      "Sou protagonista de uma franquia de animação.",
      "Gosto de ficar sozinho no meu pântano.",
      "Tenho um amigo muito falante.",
      "Sou um ogro verde casado com Fiona."
    ]
  },
  {
    answer:"Bob Esponja",
    clues:[
      "Sou personagem de um desenho animado.",
      "Moro no fundo do mar.",
      "Trabalho em um restaurante de hambúrgueres.",
      "Meu melhor amigo é Patrick."
    ]
  },
  {
    answer:"Scooby-Doo",
    clues:[
      "Sou um personagem de desenho animado.",
      "Sou um cachorro medroso.",
      "Gosto muito de biscoitos.",
      "Resolvo mistérios com meus amigos."
    ]
  },
  {
    answer:"Barbie",
    clues:[
      "Sou uma personagem muito conhecida no mundo dos brinquedos.",
      "Já tive muitas profissões diferentes.",
      "Tenho um namorado chamado Ken.",
      "Ganhei um filme live-action em 2023."
    ]
  },
  {
    answer:"Jack Sparrow (Piratas do Caribe)",
    clues:[
      "Sou um personagem de uma franquia de aventura.",
      "Sou um pirata bastante atrapalhado.",
      "Tenho um navio chamado Pérola Negra.",
      "Sou interpretado por Johnny Depp."
    ]
  },
  {
    answer:"Darth Vader (Star Wars)",
    clues:[
      "Sou um personagem de ficção científica.",
      "Uso uma máscara e uma armadura preta.",
      "Tenho uma respiração bastante característica.",
      "Sou pai de Luke Skywalker."
    ]
  },
  {
    answer:"Vandinha Addams (Vandinha)",
    clues:[
      "Sou uma personagem de uma família bastante peculiar.",
      "Tenho uma personalidade sombria e sarcástica.",
      "Estudo na Escola Nunca Mais.",
      "Sou interpretada por Jenna Ortega."
    ]
  },
{answer:"Ivete Sangalo",clues:["Sou uma cantora brasileira.","Sou muito associada ao Carnaval.","Já fui vocalista de uma banda de axé.","Uma das minhas músicas famosas é Festa."]},
{answer:"Marília Mendonça",clues:["Sou uma cantora brasileira.","Fiquei conhecida como Rainha da Sofrência.","Minhas músicas falam muito sobre relacionamentos.","Uma das minhas músicas mais famosas é Infiel."]},
{answer:"Ludmilla",clues:["Sou uma cantora brasileira.","Já usei outro nome artístico no início da carreira.","Tenho um projeto musical chamado Numanice.","Uma das minhas músicas famosas é Maldivas."]},
{answer:"Sandy",clues:["Sou uma cantora e atriz brasileira.","Comecei minha carreira ainda criança.","Fiz dupla musical com meu irmão.","Meu irmão se chama Junior Lima."]},
{answer:"Fátima Bernardes",clues:["Sou uma jornalista e apresentadora brasileira.","Trabalhei durante muitos anos em um telejornal.","Apresentei o programa Encontro.","Fui casada com William Bonner."]},
{answer:"Maisa",clues:["Sou uma atriz e apresentadora brasileira.","Comecei minha carreira ainda criança.","Trabalhei no SBT.","Já atuei em novelas e filmes."]},
{answer:"Paulo Gustavo",clues:["Fui um humorista e ator brasileiro.","Fiquei muito conhecido por interpretar uma mãe.","Minha personagem mais famosa se chama Dona Hermínia.","Protagonizei Minha Mãe é uma Peça."]},
{answer:"Tatá Werneck",clues:["Sou uma atriz e humorista brasileira.","Sou conhecida pelo improviso e pelas entrevistas engraçadas.","Apresento um programa de entrevistas.","Meu programa se chama Lady Night."]},
{answer:"Alok",clues:["Sou um DJ brasileiro.","Trabalho principalmente com música eletrônica.","Já me apresentei em grandes festivais internacionais.","Uma das minhas músicas famosas é Hear Me Now."]},
{answer:"Pabllo Vittar",clues:["Sou uma cantora brasileira.","Fiquei conhecida por minha carreira musical e performances.","Já lancei músicas com artistas internacionais.","Uma das minhas músicas famosas é K.O."]},
{answer:"Harvey Specter (Suits)",clues:["Sou personagem de uma série sobre advogados.","Sou conhecido pela confiança e elegância.","Trabalho em um escritório de advocacia em Nova York.","Sou um dos principais advogados de Suits."]},
{answer:"Rachel Zane (Suits)",clues:["Sou personagem de uma série sobre advogados.","Trabalho em um escritório de advocacia.","Tenho um relacionamento com Mike Ross.","Sou interpretada por Meghan Markle."]},
{answer:"Arya Stark (Game of Thrones)",clues:["Sou uma personagem de fantasia.","Faço parte de uma família importante do Norte.","Aprendi a lutar e a usar uma espada.","Minha espada se chama Agulha."]},
{answer:"Penelope Featherington (Bridgerton)",clues:["Sou personagem de uma série de época.","Minha família tem várias filhas.","Tenho um grande segredo sobre minha identidade.","Sou a responsável por escrever Lady Whistledown."]},
{answer:"Lorelai Gilmore (Gilmore Girls)",clues:["Sou personagem de uma série de televisão.","Tenho uma relação muito próxima com minha filha.","Adoro café e conversas rápidas.","Minha filha se chama Rory."]},
{answer:"Rory Gilmore (Gilmore Girls)",clues:["Sou personagem de uma série de televisão.","Sou muito estudiosa e gosto de livros.","Estudei em Chilton e depois em Yale.","Sou filha de Lorelai Gilmore."]},
{answer:"Olivia Pope (Scandal)",clues:["Sou protagonista de uma série dramática.","Trabalho resolvendo crises e escândalos.","Tenho uma empresa especializada em resolver problemas.","Sou interpretada por Kerry Washington."]},
{answer:"Carrie Bradshaw (Sex and the City)",clues:["Sou personagem de uma série sobre relacionamentos.","Adoro moda e sapatos.","Escrevo sobre amor e vida em Nova York.","Sou interpretada por Sarah Jessica Parker."]},
{answer:"Joe Goldberg (You)",clues:["Sou protagonista de uma série de suspense.","Trabalho em uma livraria em parte da história.","Tenho uma obsessão por algumas mulheres.","Sou interpretado por Penn Badgley."]},
{answer:"Mulan",clues:["Sou uma personagem de animação da Disney.","Fingi ser um homem para entrar no exército.","Tenho um pequeno dragão como companheiro.","Meu companheiro se chama Mushu."]},
{answer:"Rapunzel (Enrolados)",clues:["Sou uma princesa de uma animação.","Passei muitos anos vivendo isolada.","Tenho cabelos mágicos muito compridos.","Meu cabelo é dourado."]},
{answer:"Po (Kung Fu Panda)",clues:["Sou protagonista de uma franquia de animação.","Adoro comida e artes marciais.","Treino com os Cinco Furiosos.","Sou um panda que se torna o Dragão Guerreiro."]},
{answer:"Gru (Meu Malvado Favorito)",clues:["Sou protagonista de uma animação.","Comecei minha história como um vilão.","Adotei três meninas.","Sou acompanhado por vários Minions."]},
{answer:"Woody (Toy Story)",clues:["Sou personagem de uma animação.","Sou um brinquedo que ganha vida.","Tenho uma amizade e rivalidade com Buzz Lightyear.","Sou um boneco de cowboy."]},
{answer:"Dory (Procurando Nemo)",clues:["Sou personagem de uma animação.","Tenho dificuldade para lembrar das coisas.","Ajudo a procurar um peixe desaparecido.","Sou um peixe azul."]},
{answer:"Simba (O Rei Leão)",clues:["Sou protagonista de uma animação.","Meu pai é um rei muito respeitado.","Fugi de casa depois de uma tragédia.","Sou um leão."]},
{answer:"Lily Aldrin (How I Met Your Mother)",clues:["Sou personagem de uma sitcom.","Sou professora e artista.","Sou casada com Marshall.","Faço parte de um grupo de cinco amigos."]},
{answer:"Marshall Eriksen (How I Met Your Mother)",clues:["Sou personagem de uma sitcom.","Estudei Direito.","Sou casado com Lily.","Sou conhecido por minha altura e meu jeito gentil."]},
{answer:"April Kepner (Grey's Anatomy)",clues:["Sou personagem de uma série médica.","Sou médica e cirurgiã.","Tenho uma personalidade religiosa e muito determinada.","Trabalho no Grey Sloan Memorial."]},
{answer:"Miranda Bailey (Grey's Anatomy)",clues:["Sou personagem de uma série médica.","Sou uma cirurgiã muito respeitada.","Já fui chefe de cirurgia.","Sou conhecida pelo apelido Nazi no início da série."]}
);

guessQuestions.push(
  {q:"Quantos dias tem um ano bissexto?",a:366,u:"dias"},
  {q:"Quantas horas tem uma semana?",a:168,u:"horas"},
  {q:"Quantos meses têm 5 anos?",a:60,u:"meses"},
  {q:"Quantos minutos tem uma semana?",a:10080,u:"minutos"},
  {q:"Quantos centímetros tem um metro?",a:100,u:"centímetros"},
  {q:"Quantos milímetros tem um metro?",a:1000,u:"milímetros"},
  {q:"Quantos metros tem um quilômetro?",a:1000,u:"metros"},
  {q:"Quantos gramas tem um quilograma?",a:1000,u:"gramas"},
  {q:"Quantos mililitros tem um litro?",a:1000,u:"mililitros"},
  {q:"Quantos lados tem um octógono?",a:8,u:"lados"},
  {q:"Quantos lados tem um dodecágono?",a:12,u:"lados"},
  {q:"Quantos graus tem um círculo completo?",a:360,u:"graus"},
  {q:"Quantos jogadores formam uma equipe de vôlei em quadra?",a:6,u:"jogadores"},
  {q:"Quantos jogadores formam uma equipe de basquete em quadra?",a:5,u:"jogadores"},
  {q:"Quantos jogadores formam uma equipe de handebol em quadra, incluindo o goleiro?",a:7,u:"jogadores"},
  {q:"Quantas casas tem um tabuleiro de xadrez?",a:64,u:"casas"},
  {q:"Quantas peças cada jogador recebe no início de uma partida de xadrez?",a:16,u:"peças"},
  {q:"Quantos anéis existem no símbolo dos Jogos Olímpicos?",a:5,u:"anéis"},
  {q:"Quantas cores tem o arco-íris na divisão tradicional?",a:7,u:"cores"},
  {q:"Quantos continentes existem no modelo de seis continentes usado no Brasil?",a:6,u:"continentes"},
  {q:"Quantos planetas do Sistema Solar são classificados como gigantes gasosos ou gelados?",a:4,u:"planetas"},
  {q:"Quantos dentes de leite uma criança costuma ter?",a:20,u:"dentes"},
  {q:"Quantas câmaras tem o coração humano?",a:4,u:"câmaras"},
  {q:"Quantos cromossomos tem normalmente uma célula humana somática?",a:46,u:"cromossomos"},
  {q:"Quantos pares de costelas o ser humano normalmente tem?",a:12,u:"pares"},
  {q:"Quantos segundos tem um minuto?",a:60,u:"segundos"},
  {q:"Quantos dias tem uma década de anos comuns?",a:3650,u:"dias"},
  {q:"Quantos anos tem um milênio?",a:1000,u:"anos"},
  {q:"Quantos estados tem os Estados Unidos?",a:50,u:"estados"},
  {q:"Quantas unidades federativas o Brasil possui, contando o Distrito Federal?",a:27,u:"unidades federativas"},
  {q:"Quantos países existem na América do Sul?",a:12,u:"países"},
  {q:"Quantos países fazem parte da União Europeia?",a:27,u:"países"},
  {q:"Quantos lados tem um pentágono?",a:5,u:"lados"},
  {q:"Quantos lados tem um decágono?",a:10,u:"lados"},
  {q:"Quantos jogadores há em campo no início de uma partida de futebol, somando os dois times?",a:22,u:"jogadores"},
  {q:"Quantas casas há em cada lado de um tabuleiro de xadrez?",a:8,u:"casas"},
  {q:"Quantos jogadores há em uma equipe de beisebol em campo?",a:9,u:"jogadores"},
  {q:"Quantos buracos tem um campo de golfe padrão?",a:18,u:"buracos"},
  {q:"Quantas medalhas diferentes são tradicionalmente disputadas em cada prova olímpica individual: ouro, prata e bronze?",a:3,u:"medalhas"},
  {q:"Quantas notas musicais existem na escala diatônica básica?",a:7,u:"notas"},
  {q:"Quantas cordas tem um violão tradicional?",a:6,u:"cordas"},
  {q:"Quantas teclas brancas tem um piano tradicional?",a:52,u:"teclas"},
  {q:"Quantas letras tem o alfabeto português atual?",a:26,u:"letras"},
  {q:"Quantas vogais existem no alfabeto português?",a:5,u:"vogais"},
  {q:"Quantos meses do ano têm 31 dias?",a:7,u:"meses"},
  {q:"Quantos dias tem fevereiro em um ano comum?",a:28,u:"dias"},
  {q:"Quantos minutos dura uma partida de futebol profissional, sem acréscimos?",a:90,u:"minutos"},
  {q:"Quantos sets uma equipe precisa vencer para ganhar uma partida de vôlei em melhor de cinco sets?",a:3,u:"sets"},
  {q:"Quantas cartas cada jogador recebe no início de uma partida de Uno clássica?",a:7,u:"cartas"},
  {q:"Quantas casas tem um tabuleiro tradicional de damas?",a:64,u:"casas"}
);

// QUEM É MAIS?
moreQuestions.push(
  "Quem é mais provável de esquecer o celular em algum lugar?",
  "Quem é mais provável de chegar atrasado até no próprio casamento?",
  "Quem é mais provável de rir até passar mal?",
  "Quem é mais provável de ficar rico primeiro?",
  "Quem é mais provável de gastar dinheiro com algo inútil?",
  "Quem é mais provável de virar meme na internet?",
  "Quem é mais provável de dormir em uma festa?",
  "Quem é mais provável de fazer amizade com um desconhecido?",
  "Quem é mais provável de discutir com um atendente?",
  "Quem é mais provável de esquecer o que estava falando?",
  "Quem é mais provável de contar um segredo sem querer?",
  "Quem é mais provável de stalkear alguém nas redes sociais?",
  "Quem é mais provável de mandar indireta?",
  "Quem é mais provável de voltar com um ex?",
  "Quem é mais provável de se apaixonar primeiro?",
  "Quem é mais provável de casar primeiro?",
  "Quem é mais provável de ter um relacionamento escondido?",
  "Quem é mais provável de mandar mensagem depois de beber?",
  "Quem é mais provável de dar o primeiro beijo?",
  "Quem é mais provável de ter um crush em alguém famoso?",
  "Quem é mais provável de esquecer uma data importante?",
  "Quem é mais provável de fazer uma viagem sem planejamento?",
  "Quem é mais provável de perder o voo?",
  "Quem é mais provável de gastar todo o dinheiro nas férias?",
  "Quem é mais provável de levar uma mala enorme para uma viagem curta?",
  "Quem é mais provável de se perder em uma cidade conhecida?",
  "Quem é mais provável de sobreviver melhor em um apocalipse zumbi?",
  "Quem é mais provável de participar de um reality show?",
  "Quem é mais provável de ganhar um programa de televisão?",
  "Quem é mais provável de ficar famoso por um motivo estranho?",
  "Quem é mais provável de abrir uma empresa?",
  "Quem é mais provável de largar tudo e morar fora?",
  "Quem é mais provável de virar uma celebridade?",
  "Quem é mais provável de ser reconhecido na rua?",
  "Quem é mais provável de gastar uma fortuna em roupas?",
  "Quem é mais provável de comprar algo só porque estava em promoção?",
  "Quem é mais provável de esquecer a senha de tudo?",
  "Quem é mais provável de ter 50 abas abertas no navegador?",
  "Quem é mais provável de responder uma mensagem três dias depois?",
  "Quem é mais provável de visualizar e não responder?",
  "Quem é mais provável de mandar áudio de cinco minutos?",
  "Quem é mais provável de falar sozinho?",
  "Quem é mais provável de cantar no banho?",
  "Quem é mais provável de dançar em público?",
  "Quem é mais provável de fazer uma tatuagem por impulso?",
  "Quem é mais provável de mudar completamente o visual?",
  "Quem é mais provável de chorar com uma propaganda?",
  "Quem é mais provável de assistir à mesma série várias vezes?",
  "Quem é mais provável de dormir durante uma conversa?",
  "Quem é mais provável de esquecer o nome de alguém logo depois de conhecer?",
  "Quem é mais provável de inventar uma desculpa para não sair?",
  "Quem é mais provável de cancelar os planos na última hora?",
  "Quem é mais provável de querer ir embora primeiro da festa?",
  "Quem é mais provável de ser o último a ir embora?",
  "Quem é mais provável de pedir comida mesmo tendo comida em casa?",
  "Quem é mais provável de pedir sempre a mesma coisa no restaurante?",
  "Quem é mais provável de experimentar uma comida estranha?",
  "Quem é mais provável de queimar até miojo?",
  "Quem é mais provável de comer a sobremesa antes do almoço?",
  "Quem é mais provável de roubar comida do prato dos outros?",
  "Quem é mais provável de ter uma coleção esquisita?",
  "Quem é mais provável de conversar com animais?",
  "Quem é mais provável de adotar um animal sem avisar ninguém?",
  "Quem é mais provável de ter mais de cinco animais de estimação?",
  "Quem é mais provável de esquecer onde estacionou o carro?",
  "Quem é mais provável de quebrar alguma coisa e fingir que não foi?",
  "Quem é mais provável de rir em uma situação inadequada?",
  "Quem é mais provável de fazer uma piada ruim e rir sozinho?",
  "Quem é mais provável de discutir por causa de um jogo?",
  "Quem é mais provável de trapacear em um jogo de tabuleiro?",
  "Quem é mais provável de não aceitar perder?",
  "Quem é mais provável de inventar uma regra durante o jogo?",
  "Quem é mais provável de ganhar na sorte?",
  "Quem é mais provável de esquecer as regras de um jogo?",
  "Quem é mais provável de dormir até tarde no fim de semana?",
  "Quem é mais provável de acordar cedo sem precisar?",
  "Quem é mais provável de começar uma dieta na segunda e desistir na terça?",
  "Quem é mais provável de comprar algo e nunca usar?",
  "Quem é mais provável de deixar tudo para a última hora?",
  "Quem é mais provável de fazer uma lista e não seguir nada?",
  "Quem é mais provável de ficar famoso por um talento inesperado?",
  "Quem é mais provável de ser confundido com outra pessoa?",
  "Quem é mais provável de esquecer o próprio aniversário?",
  "Quem é mais provável de fazer amizade com o motorista do aplicativo?",
  "Quem é mais provável de contar a mesma história várias vezes?",
  "Quem é mais provável de falar demais quando está nervoso?",
  "Quem é mais provável de guardar rancor por anos?",
  "Quem é mais provável de perdoar muito rápido?",
  "Quem é mais provável de organizar uma festa surpresa?",
  "Quem é mais provável de estragar uma surpresa sem querer?",
  "Quem é mais provável de fazer compras por impulso?",
  "Quem é mais provável de perder a carteira?",
  "Quem é mais provável de esquecer a própria idade?",
  "Quem é mais provável de virar chef de cozinha?",
  "Quem é mais provável de participar de uma competição esportiva?",
  "Quem é mais provável de fazer uma loucura por aposta?",
  "Quem é mais provável de passar vergonha e não perceber?",
  "Quem é mais provável de conhecer uma pessoa famosa?",
  "Quem é mais provável de virar amigo de alguém em uma fila?",
  "Quem é mais provável de sobreviver sem internet por uma semana?"
);

const answerAliases = {
  "Jack Sparrow (Piratas do Caribe)": ["Jack Sparrow","Jack"],
  "Wednesday Addams (Wandinha)": ["Wandinha","Wednesday","Wednesday Addams"],
  "Wandinha Addams (Wandinha)": ["Wandinha","Wednesday","Wednesday Addams"],
  "Donald Duck (Disney)": ["Pato Donald","Donald"],
  "Pato Donald (Disney)": ["Donald Duck","Donald"],
  "Mickey Mouse (Disney)": ["Mickey","Mickey Mouse"],
  "Mickey (Disney)": ["Mickey Mouse"],
  "Daisy Duck (Disney)": ["Margarida","Daisy"],
  "Margarida (Disney)": ["Daisy Duck","Daisy"],
  "Scrooge McDuck (Disney)": ["Tio Patinhas","Scrooge"],
  "Tio Patinhas (Disney)": ["Scrooge McDuck","Scrooge"],
  "Bugs Bunny (Looney Tunes)": ["Pernalonga","Bugs"],
  "Pernalonga (Looney Tunes)": ["Bugs Bunny","Bugs"],
  "Daffy Duck (Looney Tunes)": ["Patolino","Daffy"],
  "Patolino (Looney Tunes)": ["Daffy Duck","Daffy"],
  "Winnie the Pooh (Disney)": ["Ursinho Pooh","Pooh"],
  "Ursinho Pooh (Ursinho Pooh)": ["Winnie the Pooh","Pooh"]
};

characters.push(
  "Bugs Bunny (Looney Tunes)",
  "Daffy Duck (Looney Tunes)",
  "Daisy Duck (Disney)",
  "Scrooge McDuck (Disney)",
  "Winnie the Pooh (Disney)",
  "Tio Patinhas (Disney)"
);
categoryWords["Personagens"] = characters;
categoryWords["Famosos"] = celebrities.map(p=>p.name);

adivinhaCards.push(
  {answer:"Ariana Grande",clues:["Sou uma cantora norte-americana.","Comecei a carreira atuando em uma série juvenil.","Tenho um alcance vocal bastante conhecido.","Lancei sucessos como Thank U, Next e 7 Rings."]},
  {answer:"Miley Cyrus",clues:["Sou uma cantora e atriz norte-americana.","Fiquei famosa ainda adolescente em uma série do Disney Channel.","Interpretei Hannah Montana.","Cantei Flowers e Wrecking Ball."]},
  {answer:"Selena Gomez",clues:["Sou cantora e atriz.","Comecei a carreira em produções da Disney.","Atuei em Os Feiticeiros de Waverly Place.","Também protagonizo a série Only Murders in the Building."]},
  {answer:"Dua Lipa",clues:["Sou uma cantora britânica.","Tenho origem albanesa.","Cantei New Rules e Levitating.","Lancei o álbum Future Nostalgia."]},
  {answer:"Ed Sheeran",clues:["Sou um cantor e compositor britânico.","Costumo tocar violão nas apresentações.","Cantei Shape of You e Perfect.","Meu cabelo ruivo é uma característica marcante."]},
  {answer:"The Weeknd",clues:["Sou um cantor canadense.","Meu nome artístico começa com artigo em inglês.","Cantei Blinding Lights e Starboy.","Meu nome verdadeiro é Abel Tesfaye."]},
  {answer:"Rihanna",clues:["Sou uma cantora de Barbados.","Também sou empresária no ramo de beleza.","Cantei Umbrella e Diamonds.","Minha marca de maquiagem é a Fenty Beauty."]},
  {answer:"Robert Downey Jr.",clues:["Sou um ator norte-americano.","Interpretei um super-herói bilionário.","Atuei em Oppenheimer.","Fiquei muito conhecido como Tony Stark."]},
  {answer:"Angelina Jolie",clues:["Sou uma atriz norte-americana.","Também trabalho como diretora e ativista humanitária.","Interpretei Lara Croft no cinema.","Atuei em Malévola."]},
  {answer:"Ryan Reynolds",clues:["Sou um ator canadense.","Tenho fama de fazer humor e improvisar.","Atuei em Free Guy.","Interpretei Deadpool."]},
  {answer:"Anne Hathaway",clues:["Sou uma atriz norte-americana.","Interpretei uma princesa em um filme dos anos 2000.","Atuei em O Diabo Veste Prada.","Também participei de Interestelar."]},
  {answer:"Chris Hemsworth",clues:["Sou um ator australiano.","Interpretei um herói da Marvel.","Meu personagem usa um martelo.","Sou conhecido como Thor."]},
  {answer:"Kurt Hummel (Glee)",clues:["Sou personagem de uma série musical.","Tenho interesse por moda e teatro.","Faço parte do coral New Directions.","Minha história faz parte da série Glee."]},
  {answer:"Brittany Pierce (Glee)",clues:["Sou personagem de uma série musical.","Sou conhecida por comentários inesperados.","Tenho uma relação importante com Santana.","Estudo na escola McKinley em Glee."]},
  {answer:"Finn Hudson (Glee)",clues:["Sou personagem de uma série musical.","Jogo futebol americano no começo da história.","Viro integrante do coral da escola.","Sou interpretado por Cory Monteith."]},
  {answer:"Phoebe Buffay (Friends)",clues:["Sou personagem de uma sitcom.","Trabalho como massagista e cantora.","Tenho uma música chamada Smelly Cat.","Sou uma das seis amigas e amigos de Friends."]},
  {answer:"Joey Tribbiani (Friends)",clues:["Sou personagem de uma sitcom.","Sou ator e adoro comida.","Tenho uma frase famosa sobre não dividir comida.","Meu melhor amigo é Chandler."]},
  {answer:"Dwight Schrute (The Office)",clues:["Sou personagem de uma série de comédia.","Trabalho em uma empresa de papel.","Sou extremamente competitivo e leal ao chefe.","Tenho uma fazenda de beterrabas."]},
  {answer:"Penny (The Big Bang Theory)",clues:["Sou personagem de uma sitcom.","Moro no mesmo prédio que dois físicos.","Trabalho inicialmente como garçonete.","Sou vizinha e amiga de Sheldon e Leonard."]},
  {answer:"Steve Harrington (Stranger Things)",clues:["Sou personagem de uma série de ficção científica.","Começo como um adolescente popular.","Acabo protegendo as crianças da cidade.","Sou conhecido pelo cabelo muito bem arrumado."]},
  {answer:"Enid Sinclair (Wandinha)",clues:["Sou personagem de uma série de mistério.","Sou colega de quarto da protagonista.","Tenho personalidade colorida e alegre.","Sou uma lobisomem em Wandinha."]},
  {answer:"Berlin (La Casa de Papel)",clues:["Sou personagem de uma série espanhola.","Participo de um grande assalto.","Tenho uma relação familiar com o Professor.","Sou conhecido pelo nome de uma capital europeia."]},
  {answer:"Daryl Dixon (The Walking Dead)",clues:["Sou personagem de uma série pós-apocalíptica.","Sou habilidoso em sobreviver e rastrear.","Tenho uma relação próxima com Carol.","Uso uma besta como marca registrada."]},
  {answer:"Loki (Marvel)",clues:["Sou personagem da Marvel.","Tenho ligação com a mitologia nórdica.","Sou conhecido por minhas trapaças.","Sou irmão de Thor."]},
  {answer:"Homem-Aranha (Marvel)",clues:["Sou um super-herói da Marvel.","Ganhei poderes depois da picada de um animal.","Solto teias e escalo paredes.","Meu nome verdadeiro mais conhecido é Peter Parker."]},
  {answer:"Mulan (Mulan)",clues:["Sou protagonista de uma animação da Disney.","Entro no exército disfarçada.","Quero proteger minha família.","Minha história é inspirada em uma lenda chinesa."]},
  {answer:"Stitch (Lilo & Stitch)",clues:["Sou um personagem azul de animação.","Fui criado em um experimento científico.","Vivo no Havaí com uma menina.","Aprendo o significado de família."]},
  {answer:"Relâmpago McQueen (Carros)",clues:["Sou protagonista de uma animação.","Sou um carro de corrida vermelho.","Tenho o número 95.","Minha frase marcante é ligada à velocidade."]},
  {answer:"Ansiedade (Divertida Mente 2)",clues:["Sou uma emoção de uma animação.","Tenho cor alaranjada e muita energia.","Quero planejar o futuro da protagonista.","Apareço em Divertida Mente 2."]},
  {answer:"Regina George (Meninas Malvadas)",clues:["Sou personagem de uma comédia adolescente.","Faço parte de um grupo popular da escola.","Sou conhecida por controlar as relações sociais.","Meu grupo é chamado As Poderosas."]}
);

guessQuestions.push(
  {q:"Quantos minutos dura uma hora e meia?",a:90,u:"minutos"},
  {q:"Quantos dias tem uma semana?",a:7,u:"dias"},
  {q:"Quantas semanas completas aproximadamente tem um ano?",a:52,u:"semanas"},
  {q:"Quantos meses tem um trimestre?",a:3,u:"meses"},
  {q:"Quantos centímetros tem uma polegada, aproximadamente?",a:2.54,u:"centímetros"},
  {q:"Quantos litros cabem em um metro cúbico?",a:1000,u:"litros"},
  {q:"Quantos vértices tem um cubo?",a:8,u:"vértices"},
  {q:"Quantas faces tem um cubo?",a:6,u:"faces"},
  {q:"Quantos lados tem um heptágono?",a:7,u:"lados"},
  {q:"Quantos jogadores de cada equipe ficam em quadra no futsal?",a:5,u:"jogadores"},
  {q:"Quantos jogadores de cada equipe ficam em quadra no handebol?",a:7,u:"jogadores"},
  {q:"Quantos jogadores de cada equipe ficam em quadra no basquete?",a:5,u:"jogadores"},
  {q:"Quantos minutos tem uma partida de basquete da NBA, sem prorrogação?",a:48,u:"minutos"},
  {q:"Quantos quilômetros aproximadamente há entre a Terra e a Lua?",a:384400,u:"quilômetros"},
  {q:"Qual é a temperatura de congelamento da água em graus Celsius?",a:0,u:"graus Celsius"},
  {q:"Qual é a temperatura de ebulição da água ao nível do mar em graus Celsius?",a:100,u:"graus Celsius"},
  {q:"Quantos litros de água cabem em uma caixa de 1.000 litros?",a:1000,u:"litros"},
  {q:"Quantos países existem na América do Sul?",a:12,u:"países"},
  {q:"Quantos municípios existem no Brasil?",a:5570,u:"municípios"},
  {q:"Quantas unidades federativas existem no Brasil?",a:27,u:"unidades federativas"},
  {q:"Quantos anos dura uma década?",a:10,u:"anos"},
  {q:"Quantos anos dura meio século?",a:50,u:"anos"},
  {q:"Quantos segundos existem em meia hora?",a:1800,u:"segundos"},
  {q:"Quantos metros tem uma quadra oficial de vôlei de comprimento?",a:18,u:"metros"},
  {q:"Quantos metros tem uma quadra oficial de vôlei de largura?",a:9,u:"metros"},
  {q:"Quantos jogadores formam um time de futebol de campo em jogo?",a:11,u:"jogadores"},
  {q:"Quantos títulos de Grand Slam existem no tênis em uma temporada?",a:4,u:"torneios"},
  {q:"Quantas casas tem um tabuleiro de xadrez?",a:64,u:"casas"},
  {q:"Quantos graus tem a soma dos ângulos internos de um triângulo?",a:180,u:"graus"},
  {q:"Quantos graus tem um ângulo reto?",a:90,u:"graus"}
);

moreQuestions.push(
  "Quem é mais provável de esquecer por que entrou em um cômodo?",
  "Quem é mais provável de comprar passagem sem avisar ninguém?",
  "Quem é mais provável de virar a noite conversando?",
  "Quem é mais provável de mandar mensagem para o grupo errado?",
  "Quem é mais provável de começar uma discussão por causa de uma série?",
  "Quem é mais provável de decorar falas de filmes?",
  "Quem é mais provável de saber todos os memes do momento?",
  "Quem é mais provável de gastar mais no delivery do que no mercado?",
  "Quem é mais provável de fazer amizade com um desconhecido durante uma viagem?",
  "Quem é mais provável de esquecer o carregador em casa?",
  "Quem é mais provável de levar jogos para qualquer encontro?",
  "Quem é mais provável de transformar uma história simples em uma novela?",
  "Quem é mais provável de rir antes de terminar a própria piada?",
  "Quem é mais provável de se atrasar mesmo morando perto?",
  "Quem é mais provável de pesquisar tudo antes de tomar uma decisão?",
  "Quem é mais provável de mudar de ideia cinco vezes?",
  "Quem é mais provável de cantar a música inteira com a letra errada?",
  "Quem é mais provável de fazer uma compra só por causa da embalagem?",
  "Quem é mais provável de esquecer o que foi buscar no mercado?",
  "Quem é mais provável de passar horas escolhendo um filme?",
  "Quem é mais provável de dormir no transporte público e perder o ponto?",
  "Quem é mais provável de fazer uma viagem só para comer?",
  "Quem é mais provável de virar guia turístico do grupo?",
  "Quem é mais provável de perder a chave dentro da própria bolsa?",
  "Quem é mais provável de ficar conhecido por um apelido estranho?",
  "Quem é mais provável de tentar resolver tudo sozinho?",
  "Quem é mais provável de pedir ajuda para uma tarefa simples?",
  "Quem é mais provável de ganhar uma discussão só no cansaço?",
  "Quem é mais provável de começar um hobby e comprar todos os equipamentos?",
  "Quem é mais provável de lembrar detalhes de uma conversa de anos atrás?"
);

// Categorias extras e parâmetros para o restante do aplicativo.
const celebrityCategories = [
  {id:"international",name:"Famosos internacionais"},
  {id:"national",name:"Famosos nacionais"},
  {id:"all",name:"Todos os famosos"}
];

const celebrityGameSettings = {
  itemsPerRound:10,
  heightOrder:"descending",
  ageOrder:"descending",
  pointsPerCorrectPosition:1,
  avoidDuplicateValuesInRound:true,
  avoidRepeatingCelebrityInMatch:true,
  allowSolo:true
};

const wordGameSettings = {
  quantityOptions:[5,6,7,8,10,12,15],
  timerOptions:[15,30,45,60,90,120],
  warningAtSeconds:10,
  correctPoints:1,
  skippedWordsReturnToQueue:true
};

console.log("Banco de dados atualizado e ampliado!");

const top10Lists=[
["Países mais visitados por turistas estrangeiros (2024)",["França","Espanha","Estados Unidos|EUA","Turquia","Itália","México","Reino Unido|Inglaterra","Alemanha","Japão","Grécia"]],
["Maiores países do mundo em área",["Rússia","Canadá","Estados Unidos|EUA","China","Brasil","Austrália","Índia","Argentina","Cazaquistão","Argélia"]],
["Países mais populosos do mundo",["Índia","China","Estados Unidos|EUA","Indonésia","Paquistão","Nigéria","Brasil","Bangladesh","Rússia","Etiópia"]],
["Estados brasileiros mais populosos (Censo 2022)",["São Paulo|SP","Minas Gerais|MG","Rio de Janeiro|RJ","Bahia|BA","Paraná|PR","Rio Grande do Sul|RS","Pernambuco|PE","Ceará|CE","Pará|PA","Santa Catarina|SC"]],
["Maiores estados brasileiros em área",["Amazonas|AM","Pará|PA","Mato Grosso|MT","Minas Gerais|MG","Bahia|BA","Mato Grosso do Sul|MS","Goiás|GO","Maranhão|MA","Rio Grande do Sul|RS","Tocantins|TO"]],
["Cidades brasileiras mais populosas (Censo 2022)",["São Paulo|SP","Rio de Janeiro|Rio","Brasília","Fortaleza","Salvador","Belo Horizonte|BH","Manaus","Curitiba","Recife","Goiânia"]],
["Maiores países da América do Sul em área",["Brasil","Argentina","Peru","Colômbia","Bolívia","Venezuela","Chile","Paraguai","Equador","Guiana"]],
["Países mais populosos da América do Sul",["Brasil","Colômbia","Argentina","Peru","Venezuela","Chile","Equador","Bolívia","Paraguai","Uruguai"]],
["Maiores países da África em área",["Argélia","República Democrática do Congo|RD Congo|Congo","Sudão","Líbia","Chade","Níger","Angola","Mali","África do Sul","Etiópia"]],
["Montanhas mais altas do mundo",["Everest|Monte Everest","K2","Kangchenjunga","Lhotse","Makalu","Cho Oyu","Dhaulagiri","Manaslu","Nanga Parbat","Annapurna"]],
["Maiores ilhas do mundo",["Groenlândia","Nova Guiné","Bornéu","Madagascar","Baffin|Ilha de Baffin","Sumatra","Honshu","Victoria|Ilha Vitória","Grã-Bretanha","Ellesmere"]],
["Primeiros 10 elementos da tabela periódica",["Hidrogênio","Hélio","Lítio","Berílio","Boro","Carbono","Nitrogênio","Oxigênio","Flúor","Neônio"]],
["Primeiras 10 letras do alfabeto grego",["Alfa|Alpha","Beta","Gama|Gamma","Delta","Épsilon","Zeta|Dzeta","Eta","Teta|Theta","Iota","Capa|Kappa"]],
["Primeiros 10 presidentes do Brasil",["Deodoro da Fonseca|Deodoro","Floriano Peixoto|Floriano","Prudente de Morais","Campos Sales","Rodrigues Alves","Afonso Pena","Nilo Peçanha","Hermes da Fonseca|Hermes","Venceslau Brás","Delfim Moreira"]],
["Primeiros 10 presidentes dos Estados Unidos",["George Washington|Washington","John Adams","Thomas Jefferson|Jefferson","James Madison|Madison","James Monroe|Monroe","John Quincy Adams|Quincy Adams","Andrew Jackson|Jackson","Martin Van Buren|Van Buren","William Henry Harrison|Harrison","John Tyler|Tyler"]],
["Menores países do mundo em área",["Vaticano","Mônaco","Nauru","Tuvalu","San Marino","Liechtenstein","Ilhas Marshall","São Cristóvão e Névis","Maldivas","Malta"]],
["Menores estados brasileiros em área",["Sergipe|SE","Alagoas|AL","Rio de Janeiro|RJ","Espírito Santo|ES","Rio Grande do Norte|RN","Paraíba|PB","Santa Catarina|SC","Pernambuco|PE","Amapá|AP","Ceará|CE"]],
["Estados brasileiros menos populosos (Censo 2022)",["Roraima|RR","Amapá|AP","Acre|AC","Tocantins|TO","Rondônia|RO","Sergipe|SE","Mato Grosso do Sul|MS","Alagoas|AL","Piauí|PI","Rio Grande do Norte|RN"]],
["Elementos 11 a 20 da tabela periódica",["Sódio","Magnésio","Alumínio","Silício","Fósforo","Enxofre","Cloro","Argônio","Potássio","Cálcio"]],
["Primeiros 10 signos do zodíaco",["Áries","Touro","Gêmeos","Câncer","Leão","Virgem","Libra","Escorpião","Sagitário","Capricórnio"]],
["Primeiras 10 sedes da Copa do Mundo masculina",["Uruguai","Itália","França","Brasil","Suíça","Suécia","Chile","Inglaterra","México","Alemanha|Alemanha Ocidental"]],
["Escala de dureza de Mohs, do mais mole ao mais duro",["Talco","Gipsita|Gesso","Calcita","Fluorita","Apatita","Ortoclásio|Feldspato","Quartzo","Topázio","Coríndon","Diamante"]],
["Primeiros 10 imperadores romanos",["Augusto","Tibério","Calígula","Cláudio","Nero","Galba","Otão|Oto","Vitélio","Vespasiano","Tito"]],
["Primeiras 10 palavras do alfabeto da aviação (A a J)",["Alfa|Alpha","Bravo","Charlie","Delta","Echo|Eco","Foxtrot","Golf","Hotel","India","Juliett|Juliet"]],
["Primeiros 10 estados brasileiros em ordem alfabética",["Acre","Alagoas","Amapá","Amazonas","Bahia","Ceará","Espírito Santo","Goiás","Maranhão","Mato Grosso"]],
["Primeiros 10 números primos",["2|dois","3|três","5|cinco","7|sete","11|onze","13|treze","17|dezessete","19|dezenove","23|vinte e três","29|vinte e nove"]],
["Primeiros 10 meses do ano",["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro"]]
];

top10Lists.sort(() => Math.random() - 0.5);