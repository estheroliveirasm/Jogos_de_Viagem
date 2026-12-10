
const STORAGE_KEY = "jogosDeViagemHistorico";

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const state = {
  game: null,
  players: [],
  scores: {},
  round: 1,
  rounds: 3,
  settings: {},
  history: [],
  usedCelebs: [],
  usedWords: [],
  timer: null,
  turn: 0,
  submissions: {},
  votes: {},
  secret: null,
  clueIndex: 0,
  wrong: 0,
  matchLog: [],
  tiebreak: false,
  tiePlayers: [],
  tieScores: {},
  originalPlayers: [],
  originalScores: {},
  originalGame: null,
  originalRounds: 0
};

const esc = value =>
  String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

const shuffle = array => [...array].sort(() => Math.random() - 0.5);
const pick = array => array[Math.floor(Math.random() * array.length)];

function screen(id) {
  $$(".screen").forEach(element => element.classList.remove("active"));
  $("#" + id)?.classList.add("active");
}

function load() {
  try {
    state.history = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(state.history)) state.history = [];
  } catch {
    state.history = [];
  }
}

function save() {
  state.history = state.history.slice(-50);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.history));
}

function board() {
  $("#scoreboard").innerHTML = state.players.map(player => `
    <div class="score-team">
      <span>${esc(player)}</span>
      <span class="score-number">${state.scores[player] || 0}</span>
    </div>
  `).join("");
}

function card(html) {
  $("#matchContent").innerHTML = `<div class="match-card">${html}</div>`;
}

function renderGames() {
  $("#gamesList").innerHTML = games.map(game => `
    <button class="game-card ${game.color}" data-game="${game.id}">
      <span class="game-icon">${game.icon}</span>
      <h3>${esc(game.name)}</h3>
      <p>${esc(game.description)}</p>
    </button>
  `).join("");

  $$("[data-game]").forEach(button => {
    button.onclick = () => selectGame(button.dataset.game);
  });
}

function selectGame(id) {
  state.game = games.find(game => game.id === id);

  $("#gameInfo").innerHTML = `
    <div class="info-card">
      <span class="game-icon">${state.game.icon}</span>
      <h2>${esc(state.game.name)}</h2>
      <p>${esc(state.game.description)}</p>
      <h3>Como jogar</h3>
      <ul>
        ${state.game.rules.map(rule => `<li>${esc(rule)}</li>`).join("")}
      </ul>
      <button id="startSetup" class="primary-button">COMEÇAR</button>
    </div>
  `;

  $("#startSetup").onclick = renderSetup;
  screen("gameInfoScreen");
}

function renderSetup() {
  const id = state.game.id;

  $("#setupContent").innerHTML = `
    <div class="setup-card">
      <h3>Participantes</h3>
      <p>Cadastre de 2 a 5 pessoas. Cada participante joga individualmente.</p>

      ${[1, 2, 3, 4, 5].map(number => `
        <div class="player-row">
          <input id="player${number}"
            placeholder="Nome do participante ${number}"
            maxlength="24">
        </div>
      `).join("")}

      <div class="form-group">
        <label>Quantidade de rodadas</label>
        <select id="roundCount">
          ${Array.from({ length: 20 }, (_, index) => `
            <option value="${index + 1}" ${index === 2 ? "selected" : ""}>
              ${index + 1}
            </option>
          `).join("")}
        </select>
      </div>

      ${id === "quem-sou-eu" ? `
        <div class="form-group">
          <label>Categoria</label>
          <select id="category">
            ${categories.map(category =>
              `<option>${esc(category)}</option>`
            ).join("")}
          </select>

          <label>Dificuldade</label>
          <select id="difficulty">
            ${difficulties.map(difficulty =>
              `<option>${esc(difficulty)}</option>`
            ).join("")}
          </select>
        </div>
      ` : ""}

      ${id === "altura-famosos" || id === "idade-famosos" ? `
        <div class="form-group">
          <label>Categoria de famosos</label>
          <select id="celebrityCategory">
            <option value="all">Todos os famosos</option>
            <option value="national">Famosos nacionais</option>
            <option value="international">Famosos internacionais</option>
          </select>
        </div>
      ` : ""}

      ${id === "palavra-com-dica" ? `
        <div class="form-group">
          <label>Tempo por rodada</label>
          <select id="timerDuration">
            ${timerOptions.map(time =>
              `<option value="${time}">${time} segundos</option>`
            ).join("")}
          </select>

          <label>Palavras por rodada</label>
          <select id="wordCount">
            ${[5, 6, 7, 8, 10, 12, 15].map(number =>
              `<option>${number}</option>`
            ).join("")}
          </select>
        </div>
      ` : ""}

      <button id="confirmSetup" class="primary-button">CONTINUAR</button>
    </div>
  `;

  $("#confirmSetup").onclick = confirmSetup;
  screen("setupScreen");
}

function confirmSetup() {
  const players = [1, 2, 3, 4, 5]
    .map(number => $("#player" + number).value.trim())
    .filter(Boolean);

  if (players.length < 2 || players.length > 5) {
    alert("Cadastre de 2 a 5 participantes.");
    return;
  }

  if (new Set(players.map(name => name.toLocaleLowerCase())).size !== players.length) {
    alert("Use nomes diferentes para cada participante.");
    return;
  }

  if (state.game.id === "quem-e-mais" && players.length < 3) {
    alert("Quem é Mais? precisa de pelo menos 3 participantes.");
    return;
  }

  state.players = players;
  state.rounds = Number($("#roundCount").value);

  state.settings = {
    category: $("#category")?.value,
    difficulty: $("#difficulty")?.value,
    timerDuration: Number($("#timerDuration")?.value || 60),
    wordCount: Number($("#wordCount")?.value || 8),
    celebrityCategory: $("#celebrityCategory")?.value || "all"
  };

  $("#confirmationContent").innerHTML = `
    <div class="confirm-card">
      <h3>${esc(state.game.name)}</h3>
      <p><b>Participantes:</b> ${players.map(esc).join(", ")}</p>
      <p><b>Rodadas:</b> ${state.rounds}</p>
      <button id="beginMatch" class="primary-button">INICIAR PARTIDA</button>
    </div>
  `;

  $("#beginMatch").onclick = startMatch;
  screen("confirmScreen");
}

function startMatch() {
  clearInterval(state.timer);

  state.scores = Object.fromEntries(state.players.map(player => [player, 0]));
  state.round = 1;
  state.turn = 0;
  state.usedCelebs = [];
  state.usedWords = [];
  state.matchLog = [];
  state.tiebreak = false;
  state.tiePlayers = [];

  screen("matchScreen");
  nextRound();
}

function nextRound() {
  clearInterval(state.timer);

  if (state.round > state.rounds) {
    finishMatch();
    return;
  }

  board();

  const id = state.game.id;

  if (id === "quem-sou-eu") whoAmI();
  else if (id === "palavra-com-dica") wordGame();
  else if (id === "altura-famosos" || id === "idade-famosos") {
    celebrityOrder(id === "altura-famosos" ? "height" : "age");
  }
  else if (id === "adivinha") adivinha();
  else if (id === "chute") chute();
  else if (id === "quem-e-mais") whoIsMore();
  else if (id === "nota") nota();
}

function advance() {
  state.turn++;

  if (state.turn >= state.players.length) {
    state.turn = 0;
    state.round++;
  }

  nextRound();
}

// QUEM SOU EU?

function whoAmI() {
  const pool = categoryWords[state.settings.category] || generalWords;

  let available = pool.filter(word => !state.usedWords.includes(word));

  if (!available.length) {
    state.usedWords = [];
    available = pool;
  }

  const word = pick(available);
  state.usedWords.push(word);

  const player = state.players[state.turn];

  card(`
    <p>Rodada ${state.round}/${state.rounds}</p>
    <h3>Vez de ${esc(player)}</h3>
    <p>Mostre a palavra aos outros participantes, sem deixar a pessoa da vez ver.</p>
    <button id="reveal" class="primary-button">REVELAR PALAVRA</button>
    <div id="secretWord"></div>
  `);

  $("#reveal").onclick = () => {
    $("#secretWord").innerHTML = `
      <div class="match-word">${esc(word)}</div>
      <p>Quem está tentando adivinhar?</p>
      <div class="match-actions">
        <button id="right" class="correct-button">ACERTOU (+1)</button>
        <button id="wrong" class="wrong-button">NÃO ACERTOU</button>
      </div>
    `;

    $("#right").onclick = () => {
      state.scores[player]++;
      state.matchLog.push(`${player}: ${word} (acertou)`);
      advance();
    };

    $("#wrong").onclick = () => {
      state.matchLog.push(`${player}: ${word} (não acertou)`);
      advance();
    };
  };
}

// PALAVRA COM DICA

function wordGame() {
  const player = state.players[state.turn];

  let words = shuffle(
    generalWords.filter(word => !state.usedWords.includes(word))
  ).slice(0, state.settings.wordCount);

  if (words.length < state.settings.wordCount) {
    words = shuffle(generalWords).slice(0, state.settings.wordCount);
  }

  let index = 0;
  let points = 0;
  let remaining = state.settings.timerDuration;
  let skipped = [];

  const end = () => {
    clearInterval(state.timer);

    state.scores[player] += points;
    state.matchLog.push(`${player}: ${points} acertos no Palavra com dica`);

    card(`
      <h2>Fim da rodada!</h2>
      <p>${esc(player)} fez ${points} ponto(s).</p>
      <button id="continue" class="primary-button">CONTINUAR</button>
    `);

    $("#continue").onclick = advance;
  };

  const draw = () => {
    if (index >= words.length) {
      if (skipped.length) {
        words = skipped;
        skipped = [];
        index = 0;
      } else {
        end();
        return;
      }
    }

    $("#word").textContent = words[index];
    $("#progress").textContent = `Palavra ${index + 1} de ${words.length}`;
  };

  card(`
    <p>Rodada ${state.round}/${state.rounds}</p>
    <h3>${esc(player)}</h3>
    <div id="timer" class="timer">${remaining}</div>
    <h2 id="word" class="match-word"></h2>
    <p id="progress"></p>
    <div class="match-actions">
      <button id="got" class="correct-button">ACERTOU</button>
      <button id="skip" class="wrong-button">PULAR</button>
    </div>
    <p id="points">Pontos: 0</p>
  `);

  draw();

  $("#got").onclick = () => {
    points++;
    state.usedWords.push(words[index]);
    index++;
    $("#points").textContent = `Pontos: ${points}`;
    draw();
  };

  $("#skip").onclick = () => {
    skipped.push(words[index]);
    index++;
    draw();
  };

  state.timer = setInterval(() => {
    remaining--;

    const element = $("#timer");

    if (!element) {
      clearInterval(state.timer);
      return;
    }

    element.textContent = remaining;

    if (remaining <= 10) {
      element.classList.add("warning");

      if (remaining === 10) {
        try {
          const audio = new AudioContext();
          const oscillator = audio.createOscillator();
          const gain = audio.createGain();

          oscillator.connect(gain);
          gain.connect(audio.destination);
          oscillator.frequency.value = 880;
          gain.gain.value = 0.08;
          oscillator.start();
          oscillator.stop(audio.currentTime + 0.18);
        } catch {}
      }
    }

    if (remaining <= 0) end();
  }, 1000);
}

// ALTURA E IDADE

function celebrityOrder(mode) {
  const usedValues = new Set();
  const category = state.settings.celebrityCategory || "all";

  const pool = shuffle(
    celebrities.filter(person =>
      Number.isFinite(person[mode]) &&
      (category === "all" || person.origin === category) &&
      !state.usedCelebs.includes(person.name)
    )
  );

  const chosen = [];

  for (const person of pool) {
    if (!usedValues.has(person[mode])) {
      usedValues.add(person[mode]);
      chosen.push(person);
    }

    if (chosen.length === 10) break;
  }

  if (chosen.length < 10) {
    card(`
      <p>Não há dados únicos suficientes para esta rodada.</p>
      <button id="skipRound" class="primary-button">PULAR RODADA</button>
    `);

    $("#skipRound").onclick = advance;
    return;
  }

  state.usedCelebs.push(...chosen.map(person => person.name));

  let order = shuffle(chosen);
  const correct = [...chosen].sort((a, b) => b[mode] - a[mode]);
  const player = state.players[state.turn];

  const draw = () => {
    card(`
      <p>Rodada ${state.round}/${state.rounds}</p>
      <h3>Vez de ${esc(player)}</h3>
      <p>Organize do ${mode === "height" ? "mais alto ao mais baixo" : "mais velho ao mais novo"}.</p>

      <div id="orderList">
        ${order.map((person, index) => `
          <div class="player-row">
            <span>${esc(person.name)}</span>
            <span>
              <button data-up="${index}" ${index === 0 ? "disabled" : ""}>↑</button>
              <button data-down="${index}" ${index === 9 ? "disabled" : ""}>↓</button>
            </span>
          </div>
        `).join("")}
      </div>

      <button id="checkOrder" class="primary-button">CONFERIR</button>
      <div id="orderResult"></div>
    `);

    $$("[data-up]").forEach(button => {
      button.onclick = () => {
        const index = Number(button.dataset.up);
        [order[index - 1], order[index]] = [order[index], order[index - 1]];
        draw();
      };
    });

    $$("[data-down]").forEach(button => {
      button.onclick = () => {
        const index = Number(button.dataset.down);
        [order[index + 1], order[index]] = [order[index], order[index + 1]];
        draw();
      };
    });

    $("#checkOrder").onclick = () => {
      let points = 0;

      const result = order.map((person, index) => {
        const correctPosition = person.name === correct[index].name;

        if (correctPosition) points++;

        return `
          <p>
            ${index + 1}. ${esc(person.name)}
            ${correctPosition ? "✓" : `✗ (${esc(correct[index].name)})`}
            <small>
              ${mode === "height" ? `${person.height} cm` : `${person.age} anos`}
            </small>
          </p>
        `;
      }).join("");

      state.scores[player] += points;
      state.matchLog.push(
        `${player}: ${points}/10 no jogo de ${mode === "height" ? "altura" : "idade"}`
      );

      $("#orderResult").innerHTML = `
        <h3>${points}/10 pontos</h3>
        ${result}
        <button id="continueOrder" class="primary-button">CONTINUAR</button>
      `;

      $("#continueOrder").onclick = advance;
      $("#checkOrder").disabled = true;
    };
  };

  draw();
}

// ADIVINHA

function adivinha() {
  const player = state.players[state.turn];

  let pool = adivinhaCards.filter(
    item => !state.usedWords.includes(item.answer)
  );

  if (!pool.length) pool = adivinhaCards;

  const item = pick(pool);

  state.usedWords.push(item.answer);
  state.clueIndex = 0;
  state.wrong = 0;

  const draw = () => {
    card(`
      <p>Rodada ${state.round}/${state.rounds}</p>
      <h3>Vez de ${esc(player)}</h3>
      <p>Valor atual: <b>${Math.max(0, 10 - state.wrong)} pontos</b></p>

      <div class="info-card">
        <p><b>Pista ${state.clueIndex + 1}:</b> ${esc(item.clues[state.clueIndex])}</p>
      </div>

      <input id="guessAnswer" placeholder="Quem é?">

      <div class="match-actions">
        <button id="guessSubmit" class="primary-button">RESPONDER</button>
        <button id="giveUp" class="wrong-button">DESISTIR</button>
      </div>

      <div id="guessFeedback"></div>
    `);

    $("#guessSubmit").onclick = () => {
      const answer = $("#guessAnswer").value.trim().toLocaleLowerCase("pt-BR");

      if (!answer) return;

      if (answer === item.answer.toLocaleLowerCase("pt-BR")) {
        const points = Math.max(0, 10 - state.wrong);

        state.scores[player] += points;
        state.matchLog.push(`${player}: ${item.answer}, ${points} pontos`);

        card(`
          <h2>Acertou!</h2>
          <p>${esc(item.answer)}</p>
          <p>Você ganhou ${points} ponto(s).</p>
          <button id="nextA" class="primary-button">CONTINUAR</button>
        `);

        $("#nextA").onclick = advance;
      } else {
        state.wrong++;

        if (state.wrong >= 10 || state.clueIndex >= item.clues.length - 1) {
          $("#guessFeedback").innerHTML = `
            <p>Não foi dessa vez. Resposta: <b>${esc(item.answer)}</b>. 0 pontos.</p>
            <button id="nextA" class="primary-button">CONTINUAR</button>
          `;

          $("#nextA").onclick = advance;
        } else {
          state.clueIndex++;
          draw();
        }
      }
    };

    $("#giveUp").onclick = () => {
      state.matchLog.push(`${player}: não descobriu ${item.answer}`);

      card(`
        <h2>Resposta: ${esc(item.answer)}</h2>
        <button id="nextA" class="primary-button">CONTINUAR</button>
      `);

      $("#nextA").onclick = advance;
    };
  };

  draw();
}

// JOGO DO CHUTE
// Todos respondem uma vez por rodada. Só depois os palpites são revelados.

function chute() {
  const question = pick(guessQuestions);
  state.submissions = {};

  let index = 0;

  const ask = () => {
    if (index >= state.players.length) {
      const rows = Object.entries(state.submissions)
        .map(([name, value]) => ({
          name,
          value,
          difference: Math.abs(Number(value) - question.a)
        }))
        .sort((a, b) => a.difference - b.difference);

      const winners = rows.filter(
        row => row.difference === rows[0].difference
      );

      winners.forEach(winner => state.scores[winner.name]++);

      state.matchLog.push(
        `Jogo do Chute: ${winners.map(w => w.name).join(", ")} venceu a rodada.`
      );

      card(`
        <h3>${esc(question.q)}</h3>
        <h2>Resposta: ${question.a} ${esc(question.u)}</h2>

        ${rows.map(row => `
          <p>
            ${esc(row.name)}: ${esc(row.value)} ${esc(question.u)}
            ${row.difference === rows[0].difference ? "🏆" : ""}
          </p>
        `).join("")}

        <p>${winners.map(winner => esc(winner.name)).join(", ")} ganhou(aram) 1 ponto.</p>
        <button id="nextGuess" class="primary-button">CONTINUAR</button>
      `);

      $("#nextGuess").onclick = () => {
        state.round++;
        state.turn = 0;
        nextRound();
      };

      return;
    }

    const player = state.players[index];

    card(`
      <p>Rodada ${state.round}/${state.rounds}</p>
      <p>${esc(question.q)}</p>
      <h3>Palpite de ${esc(player)}</h3>
      <input id="numberGuess" type="number" step="any" placeholder="Seu palpite">
      <button id="sendGuess" class="primary-button">ENVIAR PALPITE</button>
      <p>Os palpites ficam escondidos até todos responderem.</p>
    `);

    $("#sendGuess").onclick = () => {
      const value = $("#numberGuess").value;

      if (value === "") {
        alert("Digite um número.");
        return;
      }

      state.submissions[player] = value;
      index++;
      ask();
    };
  };

  ask();
}

// QUEM É MAIS?
// A votação acontece uma vez por participante, sem mostrar os votos.

function whoIsMore() {
  if (state.turn === 0) {
    state.votes = {};
    state.secret = pick(moreQuestions);
  }

  const player = state.players[state.turn];
  const eligible = state.players.filter(name => name !== player);

  card(`
    <p>Rodada ${state.round}/${state.rounds}</p>
    <h3>${esc(state.secret)}</h3>
    <p>Voto secreto de ${esc(player)}:</p>

    ${eligible.map(name => `
      <button class="game-card" data-vote="${esc(name)}">${esc(name)}</button>
    `).join("")}

    <p>Não revele seu voto aos outros.</p>
  `);

  $$("[data-vote]").forEach(button => {
    button.onclick = () => {
      state.votes[player] = button.dataset.vote;
      state.turn++;

      if (state.turn < state.players.length) {
        nextRound();
        return;
      }

      const counts = Object.fromEntries(
        state.players.map(name => [name, 0])
      );

      Object.values(state.votes).forEach(name => counts[name]++);

      const max = Math.max(...Object.values(counts));
      const losers = Object.keys(counts).filter(name => counts[name] === max);

      losers.forEach(name => state.scores[name]--);

      state.matchLog.push(
        `Quem é Mais?: ${losers.join(", ")} recebeu(ram) mais votos.`
      );

      card(`
        <h3>${esc(state.secret)}</h3>

        ${Object.entries(counts).map(([name, count]) => `
          <p>${esc(name)}: ${count} voto(s)</p>
        `).join("")}

        <p>Perdeu a rodada: ${losers.map(esc).join(", ")}.</p>
        <button id="nextVote" class="primary-button">CONTINUAR</button>
      `);

      $("#nextVote").onclick = () => {
        state.turn = 0;
        state.round++;
        nextRound();
      };
    };
  });
}

// JOGO DA NOTA

function nota() {
  const asker = state.players[state.turn];
  const recipient = state.players[(state.turn + 1) % state.players.length];
  const rating = Math.floor(Math.random() * 11);

  card(`
    <p>Rodada ${state.round}/${state.rounds}</p>
    <h3>${esc(recipient)}, veja sua nota em segredo.</h3>
    <p>Entregue o celular para ${esc(recipient)}.</p>
    <button id="showRating" class="primary-button">VER NOTA</button>
    <div id="ratingArea"></div>
  `);

  $("#showRating").onclick = () => {
    $("#ratingArea").innerHTML = `
      <h1 class="match-word">${rating}/10</h1>
      <p>Não deixe ${esc(asker)} ver. Passe o celular de volta.</p>
      <button id="readyGuess" class="primary-button">PRONTO</button>
    `;

    $("#readyGuess").onclick = () => {
      card(`
        <h3>${esc(asker)}, faça perguntas e tente adivinhar a nota de ${esc(recipient)}.</h3>
        <p>Qual nota você acha que recebeu?</p>
        <input id="ratingGuess" type="number" min="0" max="10">
        <button id="checkRating" class="primary-button">CONFERIR</button>
      `);

      $("#checkRating").onclick = () => {
        const input = $("#ratingGuess").value;

        if (input === "" || Number(input) < 0 || Number(input) > 10) {
          alert("Digite uma nota entre 0 e 10.");
          return;
        }

        const value = Number(input);
        const correct = value === rating;

        if (correct) state.scores[asker]++;

        state.matchLog.push(
          `${asker} tentou adivinhar a nota de ${recipient}: ${rating}/10.`
        );

        card(`
          <h2>A nota era ${rating}/10</h2>
          <p>${correct ? "Acertou! +1 ponto." : "Não acertou."}</p>
          <button id="nextRating" class="primary-button">CONTINUAR</button>
        `);

        $("#nextRating").onclick = advance;
      };
    };
  };
}

// DESEMPATE
// Mantém o placar original e usa uma partida curta de Adivinha entre empatados.

function startTiebreak(tiedPlayers) {
  state.originalPlayers = [...state.players];
  state.originalScores = { ...state.scores };
  state.originalGame = state.game;
  state.originalRounds = state.rounds;

  state.tiePlayers = [...tiedPlayers];
  state.tieScores = Object.fromEntries(tiedPlayers.map(name => [name, 0]));

  state.players = [...tiedPlayers];
  state.scores = { ...state.tieScores };
  state.game = {
    id: "adivinha",
    name: "Desempate: Adivinha"
  };

  state.round = 1;
  state.rounds = 1;
  state.turn = 0;
  state.tiebreak = true;
  state.usedWords = [];

  card(`
    <h2>Rodada de desempate!</h2>
    <p>Participantes: ${tiedPlayers.map(esc).join(", ")}</p>
    <p>Cada pessoa terá uma rodada de Adivinha.</p>
    <button id="tieStart" class="primary-button">COMEÇAR DESEMPATE</button>
  `);

  $("#tieStart").onclick = nextRound;
}

function finishTiebreak() {
  const tieRanking = Object.entries(state.scores)
    .sort((a, b) => b[1] - a[1]);

  const best = tieRanking[0][1];
  const winners = tieRanking
    .filter(entry => entry[1] === best)
    .map(entry => entry[0]);

  state.players = [...state.originalPlayers];
  state.scores = { ...state.originalScores };
  state.game = state.originalGame;
  state.rounds = state.originalRounds;
  state.tiebreak = false;

  // Se o desempate também terminar empatado, os jogadores dividem a vitória.
  // O placar original é preservado.

  finishMatch(winners);
}

function finishMatch(tiebreakWinners = null) {
  clearInterval(state.timer);

  if (state.tiebreak) {
    finishTiebreak();
    return;
  }

  const ranked = Object.entries(state.scores)
    .sort((a, b) => b[1] - a[1]);

  const topScore = ranked[0][1];
  const tied = ranked.filter(entry => entry[1] === topScore);

  if (!tiebreakWinners && tied.length > 1) {
    const tiedPlayers = tied.map(entry => entry[0]);

    card(`
      <h2>Empate!</h2>
      <p>Desempate entre ${tiedPlayers.map(esc).join(", ")}.</p>
      <button id="tieStart" class="primary-button">INICIAR DESEMPATE</button>
    `);

    $("#tieStart").onclick = () => startTiebreak(tiedPlayers);
    return;
  }

  const winners = tiebreakWinners ||
    ranked.filter(entry => entry[1] === topScore).map(entry => entry[0]);

  const winnerText = winners.join(" e ");

  const record = {
    date: new Date().toLocaleString("pt-BR"),
    game: state.game.name,
    players: ranked.map(([name, score]) => ({ name, score })),
    winner: winnerText,
    rounds: state.originalRounds || state.rounds,
    log: state.matchLog
  };

  state.history.push(record);
  save();

  $("#resultContent").innerHTML = `
    <div class="info-card">
      <h2>Fim de jogo!</h2>
      <h1>🏆 ${winners.map(esc).join(" e ")}</h1>
      <p>${winners.length > 1 ? "Vencedores da partida" : "Vencedor(a) da partida"}</p>
      <h3>Placar final</h3>

      ${ranked.map(([name, score]) => `
        <p>${esc(name)}: ${score} ponto(s)</p>
      `).join("")}

      <button id="playAgain" class="primary-button">NOVA PARTIDA</button>
      <button id="goHome" class="secondary-button">INÍCIO</button>
    </div>
  `;

  $("#playAgain").onclick = () => {
    state.tiebreak = false;
    renderGames();
    screen("gamesScreen");
  };

  $("#goHome").onclick = () => {
    state.tiebreak = false;
    screen("homeScreen");
  };

  screen("resultScreen");
}

// HISTÓRICO E RANKING

function renderHistory() {
  const historyElement = $("#historyContent");
  const ranking = {};

  state.history.forEach(match => {
    match.players.forEach(player => {
      if (!ranking[player.name]) {
        ranking[player.name] = {
          wins: 0,
          points: 0,
          games: 0
        };
      }

      ranking[player.name].points += Number(player.score) || 0;
      ranking[player.name].games++;

      if (
        match.winner === player.name ||
        match.winner?.split(" e ").includes(player.name)
      ) {
        ranking[player.name].wins++;
      }
    });
  });

  const ranks = Object.entries(ranking).sort(
    (a, b) =>
      b[1].wins - a[1].wins ||
      b[1].points - a[1].points
  );

  historyElement.innerHTML = `
    <div class="info-card">
      <h3>🏆 Ranking geral</h3>

      ${ranks.length
        ? ranks.map(([name, values], index) => `
          <p>
            ${index + 1}. <b>${esc(name)}</b>
            · ${values.wins} vitória(s)
            · ${values.points} ponto(s)
          </p>
        `).join("")
        : "<p>O ranking aparecerá depois da primeira partida.</p>"
      }

      ${state.history.length ? `
        <button id="resetHistory" class="wrong-button">
          APAGAR TODO O HISTÓRICO
        </button>
      ` : ""}
    </div>
  ` + (
    state.history.length
      ? state.history.slice().reverse().map((match, index) => `
        <div class="info-card">
          <h3>${esc(match.game)}</h3>
          <p>${esc(match.date)}</p>
          <p>Vencedor(es): <b>${esc(match.winner)}</b></p>

          ${match.players.map(player => `
            <p>${esc(player.name)}: ${player.score}</p>
          `).join("")}

          <button class="wrong-button" data-delete="${state.history.length - 1 - index}">
            EXCLUIR
          </button>
        </div>
      `).join("")
      : "<p>Nenhuma partida salva ainda.</p>"
  );

  $$("[data-delete]").forEach(button => {
    button.onclick = () => {
      if (confirm("Excluir esta partida do histórico?")) {
        state.history.splice(Number(button.dataset.delete), 1);
        save();
        renderHistory();
      }
    };
  });

  $("#resetHistory")?.addEventListener("click", () => {
    if (confirm("Tem certeza de que deseja apagar todo o histórico e ranking?")) {
      state.history = [];
      save();
      renderHistory();
    }
  });
}

// NAVEGAÇÃO

$("#playButton").onclick = () => screen("gamesScreen");
$("#homeButton").onclick = () => screen("homeScreen");

$("#historyButton").onclick = () => {
  renderHistory();
  screen("historyScreen");
};

$$("[data-screen]").forEach(button => {
  button.onclick = () => screen(button.dataset.screen);
});

// INICIALIZAÇÃO

load();
renderGames();
