
const STORAGE_KEY = "jogosDeViagemHistorico";

const state = {
  selectedGame: null,
  settings: {},
  teams: [],
  players: [],
  currentTeam: 0,
  round: 1,
  rounds: 3,
  scores: [0, 0],
  usedWords: [],
  matchHistory: [],
  timer: null
};

const categoryWords = {
  "Famosos": () => celebrities.map(person => person.name),
  "Música": [
    "Evidências", "Show", "Violão", "Bateria", "Microfone",
    "Sertanejo", "Rock", "Pagode", "Piano", "Karaokê",
    "Festival", "Cantor", "Banda", "Guitarra", "Compositor"
  ],
  "Cinema": [
    "Titanic", "Shrek", "Harry Potter", "Toy Story", "Vingadores",
    "Filme de terror", "Comédia", "Desenho animado", "Cinema",
    "Diretor", "Oscar", "Série", "Novela", "Animação"
  ],
  "Personagens": [
    "Homem-Aranha", "Batman", "Cinderela", "Mickey Mouse",
    "Barbie", "Homer Simpson", "Darth Vader", "Elsa",
    "Chaves", "Superman", "Bob Esponja", "Mulher-Maravilha"
  ],
  "Profissões": [
    "Médico", "Professor", "Bombeiro", "Advogado",
    "Engenheiro", "Dentista", "Cozinheiro", "Piloto",
    "Veterinário", "Policial", "Arquiteto", "Jornalista"
  ],
  "Animais": [
    "Elefante", "Girafa", "Cachorro", "Gato", "Leão",
    "Tubarão", "Pinguim", "Canguru", "Golfinho", "Macaco",
    "Jacaré", "Borboleta", "Cavalo", "Tartaruga"
  ],
  "Objetos": [
    "Celular", "Geladeira", "Escova de dentes", "Guarda-chuva",
    "Mala", "Óculos", "Controle remoto", "Travesseiro",
    "Ventilador", "Tesoura", "Relógio", "Panela"
  ],
  "Lugares": [
    "Brasil", "Argentina", "Paris", "Rio de Janeiro",
    "Florianópolis", "Torres", "Nova York", "Japão",
    "Praia", "Aeroporto", "Shopping", "Disney"
  ],
  "Esportes": [
    "Futebol", "Vôlei", "Tênis", "Natação", "Basquete",
    "Surfe", "Ginástica", "Judô", "Corrida", "Skate",
    "Fórmula 1", "Ginástica artística"
  ]
};

const generalWords = [
  "Abacaxi", "Bicicleta", "Cachorro", "Chocolate", "Elefante",
  "Futebol", "Girafa", "Hospital", "Microfone", "Montanha",
  "Professor", "Relógio", "Violão", "Avião", "Praia",
  "Escada", "Sorvete", "Travesseiro", "Chuveiro", "Borboleta",
  "Mochila", "Pipoca", "Elevador", "Dinossauro", "Geladeira",
  "Semáforo", "Canguru", "Picolé", "Guarda-chuva", "Biblioteca",
  "Aspirador", "Dentista", "Fantasma", "Pirata", "Espelho",
  "Cafeteira", "Patinete", "Almofada", "Panqueca", "Micro-ondas",
  "Escorregador", "Satélite", "Labirinto", "Formigueiro", "Carrossel"
];

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}

function loadHistory() {
  try {
    state.matchHistory = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );
  } catch {
    state.matchHistory = [];
  }
}

function saveHistory() {
  state.matchHistory = state.matchHistory.slice(-50);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.matchHistory));
}

function renderGames() {
  const container = document.getElementById("gamesList");

  container.innerHTML = games.map(game => `
    <button class="game-card ${game.color}" data-game="${game.id}">
      <span class="game-icon">${game.icon}</span>
      <h3>${escapeHTML(game.name)}</h3>
      <p>${escapeHTML(game.description)}</p>
    </button>
  `).join("");

  container.querySelectorAll("[data-game]").forEach(button => {
    button.addEventListener("click", () => {
      selectGame(button.dataset.game);
    });
  });
}

function selectGame(id) {
  state.selectedGame = games.find(game => game.id === id);

  if (!state.selectedGame) return;

  const game = state.selectedGame;

  document.getElementById("gameInfo").innerHTML = `
    <div class="info-card">
      <span class="game-icon">${game.icon}</span>
      <h2>${escapeHTML(game.name)}</h2>
      <p>${escapeHTML(game.description)}</p>
      <h3>Como jogar</h3>
      <ul>
        ${game.rules.map(rule => `<li>${escapeHTML(rule)}</li>`).join("")}
      </ul>
      <button id="startSetup" class="primary-button">COMEÇAR</button>
    </div>
  `;

  document.getElementById("startSetup").addEventListener("click", renderSetup);
  showScreen("gameInfoScreen");
}

function renderSetup() {
  const gameId = state.selectedGame.id;
  const isWho = gameId === "quem-sou-eu";
  const isClue = gameId === "palavra-com-dica";

  document.getElementById("setupContent").innerHTML = `
    <div class="setup-card">
      <h3>Participantes</h3>
      <p>Cadastre de 2 a 4 pessoas e escolha a equipe de cada uma.</p>

      ${[1, 2, 3, 4].map(number => `
        <div class="player-row">
          <input id="player${number}"
            placeholder="Nome do participante ${number}">
          <select id="team${number}">
            <option value="0">Equipe 1</option>
            <option value="1" ${number === 2 || number === 4 ? "selected" : ""}>
              Equipe 2
            </option>
          </select>
        </div>
      `).join("")}

      <div class="form-group">
        <label>Quantidade de rodadas</label>
        <select id="roundCount">
          ${Array.from({ length: 18 }, (_, i) =>
            `<option value="${i + 3}" ${i === 0 ? "selected" : ""}>
              ${i + 3}
            </option>`
          ).join("")}
        </select>
      </div>

      ${isWho ? `
        <div class="form-group">
          <label>Categoria</label>
          <select id="category">
            ${categories.map(category =>
              `<option value="${escapeHTML(category)}">
                ${escapeHTML(category)}
              </option>`
            ).join("")}
          </select>
        </div>

        <div class="form-group">
          <label>Dificuldade</label>
          <select id="difficulty">
            ${difficulties.map(level =>
              `<option value="${level}">${level}</option>`
            ).join("")}
          </select>
        </div>
      ` : ""}

      ${isClue ? `
        <div class="form-group">
          <label>Tempo por rodada</label>
          <select id="timerDuration">
            ${timerOptions.map(time =>
              `<option value="${time}">${time} segundos</option>`
            ).join("")}
          </select>
        </div>

        <div class="form-group">
          <label>Quantidade de palavras por rodada</label>
          <select id="wordCount">
            ${[5, 6, 7, 8, 10, 12, 15].map(count =>
              `<option value="${count}">${count} palavras</option>`
            ).join("")}
          </select>
        </div>
      ` : ""}

      <button id="confirmSetup" class="primary-button">CONTINUAR</button>
    </div>
  `;

  document.getElementById("confirmSetup").addEventListener("click", confirmSetup);
  showScreen("setupScreen");
}

function confirmSetup() {
  const players = [];

  for (let i = 1; i <= 4; i++) {
    const name = document.getElementById(`player${i}`).value.trim();

    if (name) {
      players.push({
        name,
        team: Number(document.getElementById(`team${i}`).value)
      });
    }
  }

  if (players.length < 2 || players.length > 4) {
    alert("Cadastre pelo menos 2 e no máximo 4 participantes.");
    return;
  }

  const team1 = players.filter(player => player.team === 0);
  const team2 = players.filter(player => player.team === 1);

  if (!team1.length || !team2.length) {
    alert("As duas equipes precisam ter pelo menos um participante.");
    return;
  }

  if (team1.length > 2 || team2.length > 2) {
    alert("Cada equipe pode ter no máximo 2 participantes.");
    return;
  }

  state.players = players;

  state.teams = [
    { name: "Equipe 1", players: team1.map(player => player.name) },
    { name: "Equipe 2", players: team2.map(player => player.name) }
  ];

  state.rounds = Number(document.getElementById("roundCount").value);
  state.settings = {};

  if (document.getElementById("category")) {
    state.settings.category = document.getElementById("category").value;
    state.settings.difficulty = document.getElementById("difficulty").value;
  }

  if (document.getElementById("timerDuration")) {
    state.settings.timerDuration = Number(
      document.getElementById("timerDuration").value
    );
    state.settings.wordCount = Number(
      document.getElementById("wordCount").value
    );
  }

  renderConfirmation();
}

function renderConfirmation() {
  document.getElementById("confirmationContent").innerHTML = `
    <div class="confirm-card">
      <h3>${escapeHTML(state.selectedGame.name)}</h3>

      ${state.teams.map(team => `
        <p><strong>${team.name}:</strong>
          ${team.players.map(escapeHTML).join(", ")}
        </p>
      `).join("")}

      <p><strong>Rodadas:</strong> ${state.rounds}</p>

      ${state.settings.category
        ? `<p><strong>Categoria:</strong> ${escapeHTML(state.settings.category)}</p>`
        : ""}

      <button id="beginMatch" class="primary-button">
        INICIAR PARTIDA
      </button>
    </div>
  `;

  document.getElementById("beginMatch").addEventListener("click", startMatch);
  showScreen("confirmScreen");
}

function startMatch() {
  state.round = 1;
  state.currentTeam = 0;
  state.scores = [0, 0];
  state.usedWords = [];

  nextRound();
  showScreen("matchScreen");
}

function renderScoreboard() {
  document.getElementById("scoreboard").innerHTML = state.teams.map((team, index) => `
    <div class="score-team">
      ${team.name}
      <span class="score-number">${state.scores[index]}</span>
    </div>
  `).join("");
}

function nextRound() {
  clearInterval(state.timer);

  if (state.round > state.rounds) {
    finishMatch();
    return;
  }

  renderScoreboard();

  const id = state.selectedGame.id;

  if (id === "quem-sou-eu") renderWhoAmI();
  if (id === "palavra-com-dica") renderWordClues();
  if (id === "altura-famosos") renderCelebrityGame("height");
  if (id === "idade-famosos") renderCelebrityGame("age");
}

function advanceRound() {
  state.currentTeam = state.currentTeam === 0 ? 1 : 0;

  if (state.currentTeam === 0) {
    state.round++;
  }

  nextRound();
}

function renderWhoAmI() {
  const category = state.settings.category;
  let available = categoryWords[category];

  if (typeof available === "function") {
    available = available();
  }

  available = available.filter(word => !state.usedWords.includes(word));

  if (!available.length) {
    state.usedWords = [];
    available = typeof categoryWords[category] === "function"
      ? categoryWords[category]()
      : categoryWords[category];
  }

  const word = shuffle(available)[0];
  state.usedWords.push(word);

  document.getElementById("matchContent").innerHTML = `
    <div class="match-card">
      <p>Rodada ${state.round} de ${state.rounds}</p>
      <h3>Vez de ${state.teams[state.currentTeam].name}</h3>
      <p>Categoria: ${escapeHTML(category)}</p>
      <p>Mostre a palavra aos participantes que darão as dicas.</p>
      <button id="revealWord" class="primary-button">
        REVELAR PALAVRA
      </button>
      <div id="wordArea"></div>
    </div>
  `;

  document.getElementById("revealWord").addEventListener("click", () => {
    document.getElementById("wordArea").innerHTML = `
      <div class="match-word">${escapeHTML(word)}</div>
      <p>Esconda a tela de quem está tentando adivinhar.</p>
      <div class="match-actions">
        <button class="correct-button" id="whoCorrect">ACERTOU</button>
        <button class="wrong-button" id="whoWrong">NÃO ACERTOU</button>
      </div>
    `;

    document.getElementById("whoCorrect").addEventListener("click", () => {
      state.scores[state.currentTeam]++;
      advanceRound();
    });

    document.getElementById("whoWrong").addEventListener("click", advanceRound);
  });
}

function renderWordClues() {
  const selectedWords = shuffle(generalWords).slice(0, state.settings.wordCount);
  let index = 0;
  let points = 0;
  let remaining = state.settings.timerDuration;

  document.getElementById("matchContent").innerHTML = `
    <div class="match-card">
      <p>Rodada ${state.round} de ${state.rounds}</p>
      <h3>${state.teams[state.currentTeam].name}</h3>
      <div id="timer" class="timer">${remaining}</div>
      <h2 id="clueWord" class="match-word"></h2>
      <p id="wordProgress"></p>

      <div class="match-actions">
        <button class="correct-button" id="clueCorrect">ACERTOU</button>
        <button class="wrong-button" id="clueSkip">PULAR</button>
      </div>

      <p id="cluePoints">Pontos: 0</p>
    </div>
  `;

  function showWord() {
    if (index >= selectedWords.length) {
      endClueRound();
      return;
    }

    document.getElementById("clueWord").textContent = selectedWords[index];
    document.getElementById("wordProgress").textContent =
      `Palavra ${index + 1} de ${selectedWords.length}`;
  }

  function endClueRound() {
    clearInterval(state.timer);
    state.scores[state.currentTeam] += points;
    renderScoreboard();

    document.getElementById("matchContent").innerHTML = `
      <div class="match-card">
        <h2>Fim da rodada!</h2>
        <p>Acertos: ${points}</p>
        <button class="primary-button" id="finishClue">CONTINUAR</button>
      </div>
    `;

    document.getElementById("finishClue").addEventListener("click", advanceRound);
  }

  document.getElementById("clueCorrect").addEventListener("click", () => {
    points++;
    index++;
    document.getElementById("cluePoints").textContent = `Pontos: ${points}`;
    showWord();
  });

  document.getElementById("clueSkip").addEventListener("click", () => {
    index++;
    showWord();
  });

  showWord();

  state.timer = setInterval(() => {
    remaining--;

    const timer = document.getElementById("timer");

    if (!timer) {
      clearInterval(state.timer);
      return;
    }

    timer.textContent = remaining;

    if (remaining <= 10) {
      timer.classList.add("warning");
    }

    if (remaining <= 0) {
      endClueRound();
    }
  }, 1000);
}

function renderCelebrityGame(mode) {
  const amount = 10;

  const available = shuffle(celebrities.filter(person =>
    person &&
    person.name &&
    Number.isFinite(Number(mode === "height" ? person.height : person.age))
  )).slice(0, amount);

  if (available.length < amount) {
    document.getElementById("matchContent").innerHTML = `
      <div class="match-card">
        <p>Não há 10 famosos com dados suficientes cadastrados.</p>
        <p>Confira a lista no arquivo data.js.</p>
      </div>
    `;
    return;
  }

  const correctOrder = [...available].sort((a, b) =>
    mode === "height"
      ? Number(b.height) - Number(a.height)
      : Number(b.age) - Number(a.age)
  );

  let ordered = shuffle(available);

  function renderList() {
    document.getElementById("matchContent").innerHTML = `
      <div class="match-card">
        <p>Rodada ${state.round} de ${state.rounds}</p>

        <h3>
          ${mode === "height"
            ? "Organize do mais alto ao mais baixo"
            : "Organize do mais velho ao mais novo"}
        </h3>

        <p>Use as setas para mudar a posição dos nomes.</p>

        <ol id="celebrityList">
          ${ordered.map((person, index) => `
            <li class="celebrity-item">
              <span>${escapeHTML(person.name)}</span>

              <div class="order-buttons">
                <button type="button" data-up="${index}"
                  ${index === 0 ? "disabled" : ""}>▲</button>

                <button type="button" data-down="${index}"
                  ${index === ordered.length - 1 ? "disabled" : ""}>▼</button>
              </div>
            </li>
          `).join("")}
        </ol>

        <button id="checkCelebrityOrder" class="primary-button">
          CONFERIR ORDEM
        </button>
      </div>
    `;

    document.querySelectorAll("[data-up]").forEach(button => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.up);

        if (index > 0) {
          [ordered[index - 1], ordered[index]] =
            [ordered[index], ordered[index - 1]];

          renderList();
        }
      });
    });

    document.querySelectorAll("[data-down]").forEach(button => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.down);

        if (index < ordered.length - 1) {
          [ordered[index + 1], ordered[index]] =
            [ordered[index], ordered[index + 1]];

          renderList();
        }
      });
    });

    document.getElementById("checkCelebrityOrder")
      .addEventListener("click", showResult);
  }

  function showResult() {
    let points = 0;

    ordered.forEach((person, index) => {
      if (person.name === correctOrder[index].name) {
        points++;
      }
    });

    state.scores[state.currentTeam] += points;

    const unit = mode === "height" ? "cm" : "anos";

    document.getElementById("matchContent").innerHTML = `
      <div class="match-card">
        <h2>Resultado da rodada!</h2>
        <p>Você acertou ${points} de ${amount} posições.</p>
        <h3>Ordem correta</h3>

        <ol>
          ${correctOrder.map(person => `
            <li>
              ${escapeHTML(person.name)}:
              ${mode === "height" ? person.height : person.age} ${unit}
            </li>
          `).join("")}
        </ol>

        <button id="continueCelebrity" class="primary-button">
          CONTINUAR
        </button>
      </div>
    `;

    renderScoreboard();

    document.getElementById("continueCelebrity")
      .addEventListener("click", advanceRound);
  }

  renderList();
}

function finishMatch() {
  clearInterval(state.timer);

  let winner = null;

  if (state.scores[0] > state.scores[1]) {
    winner = state.teams[0].name;
  }

  if (state.scores[1] > state.scores[0]) {
    winner = state.teams[1].name;
  }

  const match = {
    date: new Date().toLocaleString("pt-BR"),
    game: state.selectedGame.name,
    teams: state.teams.map(team => team.name),
    scores: [...state.scores],
    winner,
    rounds: state.rounds
  };

  loadHistory();
  state.matchHistory.push(match);
  saveHistory();

  document.getElementById("resultContent").innerHTML = `
    <div class="result-card">
      <h2>🏆 Fim de jogo!</h2>

      <p class="winner">
        ${winner ? `${escapeHTML(winner)} venceu!` : "Empate!"}
      </p>

      <p>Equipe 1: ${state.scores[0]} pontos</p>
      <p>Equipe 2: ${state.scores[1]} pontos</p>

      <button class="primary-button" id="playAgain">
        JOGAR NOVAMENTE
      </button>

      <p>
        <button class="secondary-button" id="goHome">
          VOLTAR AO INÍCIO
        </button>
      </p>

      <p>
        <button class="secondary-button" id="viewHistory">
          VER HISTÓRICO
        </button>
      </p>
    </div>
  `;

  document.getElementById("playAgain").addEventListener("click", renderSetup);

  document.getElementById("goHome").addEventListener("click", () => {
    showScreen("homeScreen");
  });

  document.getElementById("viewHistory").addEventListener("click", renderHistory);

  showScreen("resultScreen");
}

function renderHistory() {
  loadHistory();

  const container = document.getElementById("historyContent");

  if (!state.matchHistory.length) {
    container.innerHTML = `
      <p class="empty-message">Nenhuma partida registrada ainda.</p>
    `;
  } else {
    container.innerHTML = state.matchHistory.slice().reverse().map((match, index) => `
      <div class="history-card">
        <strong>${escapeHTML(match.game)}</strong>
        <span>${escapeHTML(match.date)}</span>
        <span>Equipe 1: ${match.scores[0]} pontos</span>
        <span>Equipe 2: ${match.scores[1]} pontos</span>
        <span>Vencedor: ${match.winner ? escapeHTML(match.winner) : "Empate"}</span>

        <button class="secondary-button"
          data-delete="${state.matchHistory.length - 1 - index}">
          Excluir partida
        </button>
      </div>
    `).join("");

    container.querySelectorAll("[data-delete]").forEach(button => {
      button.addEventListener("click", () => {
        if (confirm("Deseja excluir esta partida?")) {
          state.matchHistory.splice(Number(button.dataset.delete), 1);
          saveHistory();
          renderHistory();
        }
      });
    });
  }

  showScreen("historyScreen");
}

document.getElementById("playButton").addEventListener("click", () => {
  renderGames();
  showScreen("gamesScreen");
});

document.getElementById("homeButton").addEventListener("click", () => {
  showScreen("homeScreen");
});

document.getElementById("historyButton").addEventListener("click", renderHistory);

document.querySelectorAll(".back-button").forEach(button => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.screen);
  });
});

loadHistory();
renderGames();