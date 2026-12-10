const games = [
{id:"quem-sou-eu",name:"Quem sou eu?",icon:"🕵️",color:"yellow",description:"Descubra quem ou o que você é.",rules:["Escolha uma categoria e dificuldade.","Os outros participantes dão dicas.","Cada acerto vale 1 ponto."]},
{id:"palavra-com-dica",name:"Palavra com dica",icon:"💬",color:"purple",description:"Faça os outros participantes adivinharem o máximo de palavras.",rules:["Cada participante dá dicas de uma palavra na sua vez.","Cada acerto vale 1 ponto.","Palavras puladas voltam no final."]},
{id:"altura-famosos",name:"Acerte a altura",icon:"📏",color:"green",description:"Organize 10 famosos do mais alto ao mais baixo.",rules:["Pode ser jogado individualmente ou em grupo.","Organize 10 famosos do mais alto ao mais baixo.","Cada posição correta vale 1 ponto."]},
{id:"idade-famosos",name:"Acerte a idade",icon:"🎂",color:"red",description:"Organize 10 famosos do mais velho ao mais novo.",rules:["Pode ser jogado individualmente ou em grupo.","Organize 10 famosos do mais velho ao mais novo.","Cada posição correta vale 1 ponto."]},
{id:"adivinha",name:"Adivinha",icon:"🔎",color:"purple",description:"Descubra a pessoa ou personagem com pistas progressivas.",rules:["Começa valendo 10 pontos.","Cada erro tira 1 ponto e libera outra pista.","Acertou? Marca os pontos restantes."]},
{id:"chute",name:"Jogo do Chute",icon:"🎯",color:"green",description:"Aproxime-se da resposta com seu palpite numérico.",rules:["Todos registram um palpite secreto.","Os palpites aparecem juntos no final.","Quem chegar mais perto ganha 1 ponto."]},
{id:"quem-e-mais",name:"Quem é Mais?",icon:"👀",color:"yellow",description:"Votem em segredo para responder perguntas divertidas.",rules:["Precisa de pelo menos 3 participantes.","Cada pessoa vota uma vez.","Quem receber mais votos perde 1 ponto; empate penaliza todos os empatados."]},
{id:"nota",name:"Jogo da Nota",icon:"⭐",color:"red",description:"Uma pessoa recebe uma nota secreta e outra tenta adivinhar.",rules:["Uma pessoa recebe uma nota de 0 a 10.","Outra faz perguntas e tenta adivinhar.","No final, revele a nota e se acertou."]}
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
"Panqueca","Micro-ondas","Escorregador","Satélite","Labirinto","Formigueiro","Carrossel","Televisão","Teclado","Janela","Chave","Carteira",
"Passaporte","Escova","Toalha","Sabonete","Shampoo","Mala","Ônibus","Trem","Navio","Helicóptero","Foguete","Vulcão","Deserto","Floresta",
"Cachoeira","Ilha","Continente","Oceano","Arco-íris","Tempestade","Neve","Granizo","Trovão","Relâmpago","Sombra","Lanterna","Vela","Isqueiro",
"Tesoura","Martelo","Parafuso","Prego","Furadeira","Trena","Capacete","Caderno","Caneta","Borracha","Régua","Livro","Revista","Jornal",
"Museu","Teatro","Estádio","Restaurante","Padaria","Farmácia","Supermercado","Aeroporto","Rodoviária","Hotel","Piscina","Academia","Parque",
"Zoológico","Aquário","Fazenda","Celeiro","Galinheiro","Colmeia","Teia de aranha","Pinguim","Golfinho","Polvo","Tartaruga","Crocodilo",
"Rinoceronte","Hipopótamo","Avestruz","Camelo","Morcego","Coruja","Pavão","Flamingo","Cervo","Raposa","Lobo","Urso","Panda","Coala","Leão",
"Tigre","Onça","Leopardo","Zebra","Camaleão","Iguana","Salamandra","Tubarão","Baleia","Orca","Foca","Leão-marinho","Cavalo-marinho",
"Estrela-do-mar","Água-viva","Caranguejo","Lagosta","Camarão","Lula","Sardinha","Salmão","Atum","Piranha","Jacaré","Sapo","Rã","Cobra",
"Jiboia","Cascavel","Águia","Falcão","Beija-flor","Tucano","Papagaio","Arara","Pato","Ganso","Cisne","Galinha","Galo","Peru","Porco",
"Ovelha","Cabra","Vaca","Boi","Burro","Jumento","Cavalo","Gato","Hamster","Coelho","Porquinho-da-índia","Furão","Esquilo","Castor","Lontra",
"Texugo","Guaxinim","Chimpanzé","Gorila","Orangotango","Macaco-prego","Babuíno","Suricato","Lêmure","Tamanduá","Tatu","Preguiça","Capivara",
"Anta","Quati","Gambá","Coiote","Hiena","Chacal","Dromedário","Búfalo","Bisão","Alce","Rena"
];

const categoryWords = {
"Famosos": celebrities.map(p=>p.name),
"Música": ["Evidências","Show","Violão","Bateria","Microfone","Sertanejo","Rock","Pagode","Piano","Karaokê","Festival","Cantor","Banda","Guitarra","Compositor","Djavan","Marisa Monte","Liniker","MPB","Samba","Forró","Funk","Rap","Ópera","Musical","Disco","Vinil","Fone de ouvido","Partitura","Maestro","Coral","Turnê","Palco","Refrão","Álbum","Single","Playlist"],
"Cinema": ["Titanic","Shrek","Harry Potter","Toy Story","Vingadores","Filme de terror","Comédia","Desenho animado","Cinema","Diretor","Oscar","Série","Novela","Animação","Barbie","Crepúsculo","Matrix","Avatar","Jurassic Park","Frozen","Procurando Nemo","Monstros S.A.","Jogos Vorazes","Star Wars","Piratas do Caribe","Meninas Malvadas","O Diabo Veste Prada","Diário de uma Paixão","Forrest Gump","Interestelar"],
"Personagens": characters,
"Profissões": ["Médico","Professor","Bombeiro","Advogado","Engenheiro","Dentista","Cozinheiro","Piloto","Veterinário","Policial","Arquiteto","Jornalista","Programador","Psicólogo","Enfermeiro","Ator","Atriz","Cantor","Cantora","Dançarino","Fotógrafo","Motorista","Mecânico","Eletricista","Encanador","Pedreiro","Cientista","Astronauta","Juiz","Promotor","Delegado","Influenciador","Youtuber","Atleta","Treinador","Farmacêutico","Nutricionista","Designer"],
"Animais": generalWords.filter(w=>["Cachorro","Elefante","Girafa","Borboleta","Canguru","Pinguim","Golfinho","Polvo","Tartaruga","Crocodilo","Rinoceronte","Hipopótamo","Avestruz","Camelo","Morcego","Coruja","Pavão","Flamingo","Cervo","Raposa","Lobo","Urso","Panda","Coala","Leão","Tigre","Onça","Leopardo","Zebra","Camaleão","Iguana","Salamandra","Tubarão","Baleia","Orca","Foca","Jacaré","Sapo","Rã","Cobra","Jiboia","Cascavel","Águia","Falcão","Tucano","Papagaio","Arara","Capivara","Anta","Tatu","Preguiça"].includes(w)),
"Objetos": generalWords.filter(w=>!["Cachorro","Elefante","Girafa","Borboleta","Canguru","Pinguim","Golfinho","Polvo","Tartaruga","Crocodilo","Rinoceronte","Hipopótamo","Avestruz","Camelo","Morcego","Coruja","Pavão","Flamingo","Cervo","Raposa","Lobo","Urso","Panda","Coala","Leão","Tigre","Onça","Leopardo","Zebra","Camaleão","Iguana","Salamandra","Tubarão","Baleia","Orca","Foca","Jacaré","Sapo","Rã","Cobra","Jiboia","Cascavel","Águia","Falcão","Tucano","Papagaio","Arara","Capivara","Anta","Tatu","Preguiça"].includes(w)),
"Lugares": ["Brasil","Argentina","Chile","Uruguai","Paraguai","Peru","Colômbia","México","Canadá","Estados Unidos","Portugal","Espanha","França","Itália","Alemanha","Japão","China","Coreia do Sul","Austrália","Egito","África do Sul","Torres","Florianópolis","Porto Alegre","São Paulo","Rio de Janeiro","Brasília","Curitiba","Salvador","Recife","Fortaleza","Buenos Aires","Montevidéu","Paris","Londres","Roma","Nova York","Tóquio","Lisboa","Barcelona","Madrid","Dubai","Machu Picchu","Disney","Praia","Aeroporto","Shopping","Hospital","Escola","Universidade","Museu","Estádio","Restaurante"],
"Esportes": ["Futebol","Vôlei","Tênis","Natação","Basquete","Surfe","Ginástica","Judô","Corrida","Skate","Fórmula 1","Ginástica artística","Handebol","Rugby","Golfe","Boxe","MMA","Ciclismo","Atletismo","Esgrima","Hipismo","Canoagem","Remo","Badminton","Beisebol","Futebol americano","Patinação","Escalada"]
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
{answer:"Chandler Bing (Friends)",clues:["Sou personagem de uma sitcom.","Sou conhecido pelo sarcasmo.","Meu grupo de amigos se reúne no Central Perk."]}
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
{q:"Quantos segundos tem uma hora?",a:3600,u:"segundos"}
];

const moreQuestions = [
"Quem é mais provável de rir em um momento sério?","Quem é mais dramático?","Quem é mais provável de ficar famoso?",
"Quem é mais organizado?","Quem é mais atrasado?","Quem é mais provável de dormir durante um filme?",
"Quem é mais competitivo?","Quem é mais provável de esquecer o próprio aniversário?","Quem é mais engraçado?",
"Quem é mais teimoso?","Quem é mais provável de gastar todo o dinheiro em uma viagem?","Quem é mais corajoso?",
"Quem é mais provável de mandar mensagem para a pessoa errada?","Quem é mais vaidoso?","Quem é mais provável de sobreviver em uma ilha deserta?",
"Quem é mais fofoqueiro?","Quem é mais provável de virar influencer?","Quem é mais indeciso?",
"Quem é mais provável de adotar vários animais?","Quem é mais aventureiro?","Quem é mais provável de se perder usando GPS?",
"Quem é mais paciente?","Quem é mais provável de chorar em um filme?","Quem é mais pão-duro?",
"Quem é mais provável de começar uma dança do nada?","Quem é mais sincero?","Quem é mais provável de esquecer onde estacionou?",
"Quem é mais sortudo?","Quem é mais provável de falar dormindo?","Quem é mais festeiro?"
];

generalWords.push(
  "Abajur","Aquecedor","Binóculo","Bússola","Calculadora","Câmera","Canguru",
  "Carregador","Churrasqueira","Cofre","Concha","Controle remoto","Cortina",
  "Despertador","Dominó","Drone","Enxada","Escafandro","Espantalho","Estetoscópio",
  "Extintor","Ferro de passar","Fliperama","Flauta","Fone de ouvido","Frigideira",
  "Funil","Gaiola","Gangorra","Gaveta","Gramofone","Guindaste","Impressora",
  "Jangada","Jarra","Lareira","Liquidificador","Lousa","Luneta","Mangueira",
  "Megafone","Moinho","Mola","Navalha","Óculos","Paraquedas","Parquímetro",
  "Pedágio","Peneira","Periscópio","Peteca","Pião","Pincel","Pipa","Pistola de água",
  "Prancha","Projetor","Quebra-cabeça","Raquete","Rede","Sanfona","Serrote",
  "Skate","Soprador","Tambor","Termômetro","Trampolim","Triciclo","Trilho",
  "Trompete","Ukelele","Urna","Varal","Vassoura","Ventilador","Vitrola",
  "Xilofone","Zíper","Ametista","Diamante","Esmeralda","Safira","Âncora",
  "Bandeira","Balança","Binóculo","Bule","Castiçal","Catraca","Cúpula",
  "Dicionário","Escultura","Fóssil","Globo terrestre","Harpa","Incenso",
  "Jaqueta","Kimono","Lupa","Máscara","Medalha","Mochila escolar",
  "Panela de pressão","Patins","Pêndulo","Pochete","Robô","Roda-gigante",
  "Sino","Troféu","Veleiro","Violoncelo","Zabumba","Bumerangue",
  "Caleidoscópio","Catapulta","Dinamite","Engrenagem","Foguete espacial",
  "Ímã","Lança","Mastro","Parafuso","Roldana","Telescópio","Turbina",
  "Aeroporto","Acampamento","Biblioteca","Cemitério","Castelo","Caverna",
  "Farol","Mosteiro","Observatório","Planetário","Porto","Ponte","Túnel",
  "Estação de trem","Estação espacial","Desfiladeiro","Glaciar","Vulcão",
  "Pântano","Oásis","Arquipélago","Península","Baía","Geleira"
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
    answer:"Wandinha Addams (Wandinha)",
    clues:[
      "Sou uma personagem de uma família bastante peculiar.",
      "Tenho uma personalidade sombria e sarcástica.",
      "Estudo na Escola Nunca Mais.",
      "Sou interpretada por Jenna Ortega."
    ]
  }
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



// AJUSTES E CONTEÚDO EXTRA
// Variações aceitas para respostas digitadas no jogo Adivinha.
// O app.js pode consultar este objeto para aceitar nomes curtos e traduções.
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

// Complementa personagens clássicos que também podem aparecer no sorteio.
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

// Mais cartas para Adivinha, mantendo quatro pistas progressivas.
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

// Mais perguntas numéricas variadas para o Jogo do Chute.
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

// Perguntas extras para Quem é Mais?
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
