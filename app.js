const STORAGE_KEY="jogosDeViagemHistorico";
const $=s=>document.querySelector(s); const $$=s=>[...document.querySelectorAll(s)];
const state={game:null,players:[],scores:{},round:1,rounds:3,settings:{},history:[],usedCelebs:[],usedWords:[],timer:null,roundIndex:0,turn:0,submissions:{},votes:{},secret:null,clueIndex:0,wrong:0,matchLog:[],tiebreak:null};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{const r=[...a];for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r}; const pick=a=>a[Math.floor(Math.random()*a.length)];
function normalizeAnswer(value){return String(value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt-BR").replace(/\([^)]*\)/g," ").replace(/[^a-z0-9]+/g," ").trim().replace(/\s+/g," ")}
function editDistance(a,b){const row=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let prev=row[0];row[0]=i;for(let j=1;j<=b.length;j++){const old=row[j];row[j]=Math.min(row[j]+1,row[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));prev=old}}return row[b.length]}
function answerMatches(input,expected){const a=normalizeAnswer(input),b=normalizeAnswer(expected);if(!a||!b)return false;if(a===b)return true;const aliases=b.split(" ");if(aliases.length>1&&a.length>=3&&aliases.some(part=>part===a))return true;if(b.startsWith(a+" ")&&a.length>=3)return true;const limit=b.length>=10?2:1;return a.length>=4&&editDistance(a,b)<=limit}

function screen(id){if(id==='resultScreen')setTimeout(confetti,200);if(id!=='matchScreen')clearInterval(state.timer);$$('.screen').forEach(x=>x.classList.remove('active'));$('#'+id).classList.add('active');window.scrollTo(0,0);}
function load(){try{state.history=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]')}catch{state.history=[]}}
function save(){state.history=state.history.slice(-50);localStorage.setItem(STORAGE_KEY,JSON.stringify(state.history))}
let gameFilter='todos';
function renderGames(){const f=[['todos','Todos','🎮'],['solo','Sozinho','👤'],['conhecimento','Conhecimento','🧠'],['festa','Festa','🎉'],['sorte','Sorte','🎲']];
$('#gameFilters').innerHTML=f.map(([k,n,i])=>`<button class="chip${gameFilter===k?' on':''}" data-filter="${k}">${i} ${n}</button>`).join('');
const list=games.filter(g=>gameFilter==='todos'||(gameMeta[g.id]?.tags||[]).includes(gameFilter));
$('#gamesList').innerHTML=list.map(g=>{const m=gameMeta[g.id]||{};return `<button class="game-card ${g.color}" style="background:linear-gradient(135deg,${m.c1||'#ffe259'},${m.c2||'#ffa751'});color:${m.ink==='light'?'#fff':'#2a1f3d'};--ic:'${g.icon}'" data-game="${g.id}"><span class="game-icon">${g.icon}</span><h3>${esc(g.name)}</h3><p>${esc(g.description)}</p><span class="game-badges"><em>${m.tags?.includes('solo')?'👤 Pode sozinho':'👥 Em grupo'}</em><em>⏱ ${m.time||'5 min'}</em></span></button>`}).join('')||'<p>Nenhum jogo nessa categoria.</p>';
$$('[data-game]').forEach(b=>b.onclick=()=>selectGame(b.dataset.game));$$('[data-filter]').forEach(b=>b.onclick=()=>{gameFilter=b.dataset.filter;renderGames()}) }
function selectGame(id){state.game=games.find(g=>g.id===id);$('#gameInfo').innerHTML=`<div class="info-card"><span class="game-icon">${state.game.icon}</span><h2>${esc(state.game.name)}</h2><p>${esc(state.game.description)}</p><h3>Como jogar</h3><ul>${state.game.rules.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><button id="startSetup" class="primary-button">COMEÇAR</button></div>`;$('#startSetup').onclick=renderSetup;screen('gameInfoScreen')}
function renderSetup(){const id=state.game.id;const soloAllowed=['altura-famosos','idade-famosos','top10','musica','quiz'].includes(id);$('#setupContent').innerHTML=`<div class="setup-card"><h3>Participantes</h3><p>${soloAllowed?'Cadastre de 1 a 5 pessoas. Você também pode jogar sozinho.':'Cadastre de 2 a 5 pessoas. Cada participante joga individualmente.'}</p>${[1,2,3,4,5].map(n=>`<div class="player-row"><input id="player${n}" placeholder="Nome do participante ${n}" maxlength="24"></div>`).join('')}<div class="form-group"><label>Quantidade de rodadas</label><select id="roundCount">${Array.from({length:20},(_,i)=>`<option value="${i+1}" ${i===2?'selected':''}>${i+1}</option>`).join('')}</select></div>${id==='quiz'?`<div class="form-group"><label>Categoria</label><select id="quizCategory"><option>Todas</option>${quizCategories.map(c=>`<option>${esc(c)}</option>`).join('')}</select></div>`:''}${id==='general'?'<div class="form-group"><label>Dificuldade</label><select id="generalRolls"><option value="3">Normal (3 lançamentos por vez)</option><option value="2">Difícil (2 lançamentos por vez)</option></select></div>':''}${id==='musica'?'<div class="form-group"><label>Músicas</label><select id="musicCategory"><option value="all">Todas</option><option value="national">Nacionais</option><option value="international">Internacionais</option></select></div>':''}${id==='quem-sou-eu'?`<div class="form-group"><label>Categoria</label><select id="category">${categories.map(c=>`<option>${esc(c)}</option>`).join('')}</select><label>Dificuldade</label><select id="difficulty">${difficulties.map(c=>`<option>${c}</option>`).join('')}</select></div>`:''}${id==='altura-famosos'||id==='idade-famosos'?`<div class="form-group"><label>Categoria de famosos</label><select id="celebrityCategory"><option value="all">Todos os famosos</option><option value="national">Famosos nacionais</option><option value="international">Famosos internacionais</option></select></div>`:''}${id==='palavra-com-dica'?`<div class="form-group"><label>Tempo por rodada</label><select id="timerDuration">${timerOptions.map(t=>`<option value="${t}">${t} segundos</option>`).join('')}</select><label>Palavras por rodada</label><select id="wordCount">${[5,6,7,8,10,12,15].map(n=>`<option>${n}</option>`).join('')}</select></div>`:''}<button id="confirmSetup" class="primary-button">CONTINUAR</button></div>`;$('#confirmSetup').onclick=confirmSetup;screen('setupScreen')}
function confirmSetup(){const players=[1,2,3,4,5].map(n=>$('#player'+n).value.trim()).filter(Boolean);const soloAllowed=['altura-famosos','idade-famosos','top10','musica','quiz'].includes(state.game.id);if(players.length<(soloAllowed?1:2)||players.length>5){alert(soloAllowed?'Cadastre de 1 a 5 participantes.':'Cadastre de 2 a 5 participantes.');return}if(new Set(players.map(x=>x.toLocaleLowerCase())).size!==players.length){alert('Use nomes diferentes para cada participante.');return}if(state.game.id==='quem-e-mais'&&players.length<3){alert('Quem é Mais? precisa de pelo menos 3 participantes.');return}state.players=players;state.rounds=state.game.id==='general'?generalLines.length:(state.game.id==='musica'&&players.length===1)?9999:Number($('#roundCount').value);state.settings={quizCategory:$('#quizCategory')?.value||'Todas',generalRolls:Number($('#generalRolls')?.value||3),musicCategory:$('#musicCategory')?.value||'all',category:$('#category')?.value,difficulty:$('#difficulty')?.value,timerDuration:Number($('#timerDuration')?.value||60),wordCount:Number($('#wordCount')?.value||8),celebrityCategory:$('#celebrityCategory')?.value||'all'};$('#confirmationContent').innerHTML=`<div class="confirm-card"><h3>${esc(state.game.name)}</h3><p><b>Participantes:</b> ${players.map(esc).join(', ')}</p><p><b>Rodadas:</b> ${state.rounds>999?'até errar':state.rounds}</p><button id="beginMatch" class="primary-button">INICIAR PARTIDA</button></div>`;$('#beginMatch').onclick=startMatch;screen('confirmScreen')}
function startMatch(){clearInterval(state.timer);state.scores=Object.fromEntries(state.players.map(p=>[p,0]));state.round=1;state.turn=0;state.roundIndex=0;state.usedCelebs=[];state.usedWords=[];state.matchLog=[];state.tiebreak=null;state.sheets={};nextRound()}
function board(){ $('#scoreboard').innerHTML=state.players.map(p=>`<div class="score-team${p===state.players[state.turn]?' active':''}"><span>${esc(p)}</span><span class="score-number">${state.scores[p]||0}</span></div>`).join('') }
function card(html){updateBanner();$('#matchContent').innerHTML=`<div class="match-card">${html}</div>`}
function nextRound(){clearInterval(state.timer);if(state.round>state.rounds){finishMatch();return}screen('matchScreen');board();const id=state.game.id; if(id==='quem-sou-eu')whoAmI();else if(id==='palavra-com-dica')wordGame();else if(id==='altura-famosos'||id==='idade-famosos')celebrityOrder(id==='altura-famosos'?'height':'age');else if(id==='adivinha')adivinha();else if(id==='chute')chute();else if(id==='quem-e-mais')whoIsMore();else if(id==='nota')nota();else if(id==='general')general();else if(id==='suspeitos')suspects();else if(id==='top10')top10();else if(id==='musica')music();else if(id==='ranking')rankingGame();else if(id==='quiz')quiz()}
const generalLines=[...[1,2,3,4,5,6].map(n=>[`Número ${n}`,d=>d.filter(x=>x===n).length*n]),
['Full House (25)',d=>counts(d).join()==='2,3'?25:0],
['Quadra (30)',d=>maxEqual(d)>=4?30:0],
['Sequência (40)',d=>['12345','23456'].includes(sorted(d))?40:0],
['General (50)',d=>maxEqual(d)===5?50:0],
['Aleatória (soma)',d=>d.reduce((a,b)=>a+b,0)]];
function counts(d){return [1,2,3,4,5,6].map(n=>d.filter(x=>x===n).length).filter(Boolean).sort()}
function maxEqual(d){return Math.max(...counts(d))}
function sorted(d){return [...d].sort().join('')}
function general(){const player=state.players[state.turn];const sheet=state.tiebreak?{}:(state.sheets[player]??={});const maxRolls=state.settings.generalRolls||3;const dice=[0,0,0,0,0],held=[false,false,false,false,false];let rolls=0;
const hint=()=>!rolls?'1) Toque em LANÇAR para jogar os 5 dados.':rolls<maxRolls?`2) Toque nos dados que quer GUARDAR (ficam amarelos) e lance de novo, ou já escolha uma linha. Restam ${maxRolls-rolls} lançamento(s).`:'3) Acabaram os lançamentos. Escolha uma linha para marcar.';
const table=()=>`<details class="sheets"><summary>Ver cartelas de todos</summary><div class="table-wrap"><table><tr><th></th>${state.players.map(p=>`<th>${esc(p)}</th>`).join('')}</tr>${generalLines.map(([n],i)=>`<tr><td>${n}</td>${state.players.map(p=>`<td>${(state.tiebreak?{}:state.sheets[p]||{})[i]??''}</td>`).join('')}</tr>`).join('')}<tr><th>Total</th>${state.players.map(p=>`<th>${state.scores[p]}</th>`).join('')}</tr></table></div></details>`;
const draw=()=>{card(`<span class="eyebrow">${state.tiebreak?'Desempate':`Rodada ${state.round} de ${state.rounds}`} · ${maxRolls} lançamentos</span><h2>Vez de ${esc(player)}</h2><div class="dice-row">${dice.map((v,i)=>`<button class="die${held[i]?' held':''}" data-die="${i}" aria-pressed="${held[i]}" aria-label="Dado ${v||'não lançado'}" ${rolls&&rolls<maxRolls?'':'disabled'}>${v?'⚀⚁⚂⚃⚄⚅'[v-1]:'?'}</button>`).join('')}</div><p class="hint">${hint()}</p><button id="rollDice" class="primary-button" ${rolls<maxRolls?'':'disabled'}>LANÇAR (${maxRolls-rolls})</button><div class="general-sheet">${generalLines.map(([name,points],i)=>`<button data-line="${i}" ${rolls&&sheet[i]===undefined?'':'disabled'}><span>${name}</span><b>${sheet[i]??(rolls?'+'+points(dice):'—')}</b></button>`).join('')}</div>${table()}`);
$('#rollDice').onclick=()=>{dice.forEach((_,i)=>{if(!held[i])dice[i]=1+Math.floor(Math.random()*6)});rolls++;draw()};
$$('[data-die]').forEach(b=>b.onclick=()=>{held[b.dataset.die]=!held[b.dataset.die];draw()});
$$('[data-line]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.line),pts=generalLines[i][1](dice);if(!pts&&!confirm('Marcar 0 e perder essa linha?'))return;sheet[i]=pts;state.scores[player]+=pts;advance()})};draw()}
function advance(){state.turn++;if(state.turn>=state.players.length){state.turn=0;state.round++}nextRound()}
function whoAmI(){const pool=categoryWords[state.settings.category]||generalWords;let word;const chooseWord=()=>{let available=pool.filter(x=>!state.usedWords.includes(x));if(!available.length){state.usedWords=[];available=pool}word=pick(available);state.usedWords.push(word)};chooseWord();const player=state.players[state.turn];const canSwap=['Famosos','Personagens'].includes(state.settings.category);card(`<p>Rodada ${state.round}/${state.rounds}</p><h3>Vez de ${esc(player)}</h3><p>Mostre a palavra aos outros participantes, sem deixar a pessoa da vez ver.</p><button id="reveal" class="primary-button">REVELAR PALAVRA</button><div id="secretWord"></div>`);$('#reveal').onclick=()=>{const renderSecret=()=>{$('#secretWord').innerHTML=`<div class="match-word">${esc(word)}</div><p>Quem está tentando adivinhar?</p><div class="match-actions"><button id="right" class="correct-button">ACERTOU (+1)</button><button id="wrong" class="wrong-button">NÃO ACERTOU</button></div>${canSwap?'<button id="swapWord" class="secondary-button">TROCAR PERSONAGEM / FAMOSO</button>':''}`;$('#right').onclick=()=>{state.scores[player]++;state.matchLog.push(`${player}: ${word} (acertou)`);advance()};$('#wrong').onclick=()=>{state.matchLog.push(`${player}: ${word} (não acertou)`);advance()};if(canSwap)$('#swapWord').onclick=()=>{chooseWord();renderSecret()}};renderSecret()}}
function wordGame(){const player=state.players[state.turn];let words=shuffle(generalWords.filter(w=>!state.usedWords.includes(w))).slice(0,state.settings.wordCount);if(words.length<state.settings.wordCount)words=shuffle(generalWords).slice(0,state.settings.wordCount);let index=0,points=0,remaining=state.settings.timerDuration,skipped=[];const draw=()=>{if(index>=words.length){if(skipped.length){words=skipped;skipped=[];index=0;draw();return}end();return}$('#word').textContent=words[index];$('#progress').textContent=`Palavra ${index+1} de ${words.length}`};const end=()=>{clearInterval(state.timer);state.scores[player]+=points;state.matchLog.push(`${player}: ${points} acertos no Palavra com dica`);card(`<h2>Fim da rodada!</h2><p>${esc(player)} fez ${points} ponto(s).</p><button id="continue" class="primary-button">CONTINUAR</button>`);$('#continue').onclick=advance};card(`<p>Rodada ${state.round}/${state.rounds}</p><h3>${esc(player)}</h3><div id="timer" class="timer">${remaining}</div><h2 id="word" class="match-word"></h2><p id="progress"></p><div class="match-actions"><button id="got" class="correct-button">ACERTOU</button><button id="skip" class="wrong-button">PULAR</button></div><p id="points">Pontos: 0</p>`);draw();$('#got').onclick=()=>{points++;state.usedWords.push(words[index]);index++;$('#points').textContent=`Pontos: ${points}`;draw()};$('#skip').onclick=()=>{skipped.push(words[index]);index++;draw()};state.timer=setInterval(()=>{remaining--;const el=$('#timer');if(!el){clearInterval(state.timer);return}el.textContent=remaining;if(remaining<=10){el.classList.add('warning');if(remaining===10){try{const a=new AudioContext(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.frequency.value=880;g.gain.value=.08;o.start();o.stop(a.currentTime+.18)}catch{}}}if(remaining<=0)end()},1000)}
function celebrityOrder(mode){let used=new Set();const category=state.settings.celebrityCategory||'all';let pool=shuffle(celebrities.filter(c=>Number.isFinite(c[mode])&&(category==='all'||c.origin===category)&&!state.usedCelebs.includes(c.name)));let chosen=[];for(const c of pool){const v=c[mode];if(!used.has(v)){used.add(v);chosen.push(c)}if(chosen.length===10)break}if(chosen.length<10){card('<p>Não há dados únicos suficientes para esta rodada.</p><button id="skipRound" class="primary-button">PULAR RODADA</button>');$('#skipRound').onclick=advance;return}state.usedCelebs.push(...chosen.map(c=>c.name));let order=shuffle(chosen);const correct=[...chosen].sort((a,b)=>b[mode]-a[mode]);const player=state.players[state.turn];let locked=false;const draw=()=>{card(`<p>Rodada ${state.round}/${state.rounds}</p><h3>Vez de ${esc(player)}</h3><p>Organize do ${mode==='height'?'mais alto ao mais baixo':'mais velho ao mais novo'}.</p><p class="hint">Segure o ☰ e <b>arraste</b> cada famoso para o lugar certo (ou use as setas).</p><div id="orderList">${order.map((c,i)=>`<div class="order-item" data-i="${i}"><span class="drag-handle" aria-label="Arrastar">☰</span><span class="order-name">${i+1}. ${esc(c.name)}</span><span><button data-up="${i}" ${i===0?'disabled':''}>↑</button><button data-down="${i}" ${i===9?'disabled':''}>↓</button></span></div>`).join('')}</div><button id="checkOrder" class="primary-button">CONFERIR</button><div id="orderResult"></div>`);$$('[data-up]').forEach(b=>b.onclick=()=>{let i=+b.dataset.up;[order[i-1],order[i]]=[order[i],order[i-1]];draw()});$$('[data-down]').forEach(b=>b.onclick=()=>{let i=+b.dataset.down;[order[i+1],order[i]]=[order[i],order[i+1]];draw()});enableDrag($('#orderList'),ids=>{order=ids.map(i=>order[i]);draw()},()=>locked);$('#checkOrder').onclick=()=>{locked=true;let pts=0;let result=order.map((c,i)=>{let ok=c.name===correct[i].name;if(ok)pts++;return `<div class="celebrity-result ${ok?'is-correct':'is-wrong'}"><p><b>${i+1}. ${esc(c.name)}</b> <strong>${ok?'✓ ACERTOU':'✗ ERROU'}</strong></p>${!ok?`<p class="correct-answer">Resposta correta: ${esc(correct[i].name)}</p>`:''}<small>${mode==='height'?`${c.height} cm`:`${c.age} anos`}</small></div>`}).join('');state.scores[player]+=pts;state.matchLog.push(`${player}: ${pts}/10 no jogo de ${mode==='height'?'altura':'idade'}`);$('#orderResult').innerHTML=`<h3>${pts}/10 pontos</h3>${result}<button id="continueOrder" class="primary-button">CONTINUAR</button>`;$('#continueOrder').onclick=advance;$('#checkOrder').disabled=true;$$('[data-up],[data-down]').forEach(b=>b.disabled=true)}};draw()}
function isAnswerCorrect(guess, answer) {
  return answerMatches(guess, answer);
}

function adivinha() {
  const player = state.players[state.turn];

  let pool = (Array.isArray(adivinhaCards) ? adivinhaCards : [])
    .filter(c => c && c.answer && Array.isArray(c.clues) && c.clues.length > 0);

  pool = pool.filter(c => !state.usedWords.includes(c.answer));

  if (!pool.length) {
    pool = (Array.isArray(adivinhaCards) ? adivinhaCards : [])
      .filter(c => c && c.answer && Array.isArray(c.clues) && c.clues.length > 0);
  }

  if (!pool.length) {
    card(`
      <h2>Não há perguntas disponíveis.</h2>
      <button id="nextA" class="primary-button">CONTINUAR</button>
    `);
    document.getElementById('nextA').onclick = advance;
    return;
  }

  const item = pick(pool);

  state.usedWords.push(item.answer);
  state.clueIndex = 0;
  state.wrong = 0;

  card(`
    <p>Rodada ${state.round}/${state.rounds}</p>
    <h3>Vez de ${esc(player)}</h3>

    <p>Valor atual:
      <b id="adivinhaScore">10 pontos</b>
    </p>

    <div class="info-card">
      <p id="adivinhaClue">
        <b>Pista 1:</b> ${esc(item.clues[0])}
      </p>
    </div>

    <input
      id="guessAnswer"
      type="text"
      placeholder="Quem é?"
      autocomplete="off"
    >

    <div class="match-actions">
      <button type="button" id="guessSubmit" class="primary-button">
        RESPONDER
      </button>

      <button type="button" id="giveUp" class="wrong-button">
        DESISTIR
      </button>
    </div>

    <div id="guessFeedback" aria-live="polite"></div>
  `);

  const field = document.getElementById('guessAnswer');
  const submit = document.getElementById('guessSubmit');
  const feedback = document.getElementById('guessFeedback');
  const clue = document.getElementById('adivinhaClue');
  const score = document.getElementById('adivinhaScore');
  const giveUp = document.getElementById('giveUp');

  function finishGame(message) {
    card(message);

    const next = document.getElementById('nextA');

    if (next) {
      next.onclick = advance;
    }
  }

  function submitAnswer() {
    try {
      const answer = field.value.trim();

      if (!answer) {
        feedback.textContent = 'Digite uma resposta antes de continuar.';
        field.focus();
        return;
      }

      if (isAnswerCorrect(answer, item.answer)) {
        const points = Math.max(0, 10 - state.wrong);

        state.scores[player] =
          (state.scores[player] || 0) + points;

        state.matchLog.push(
          `${player}: ${item.answer}, ${points} pontos`
        );

        finishGame(`
          <h2>Você acertou!</h2>
          <p>Resposta: <b>${esc(item.answer)}</b></p>
          <p>Você ganhou ${points} ponto(s).</p>
          <button id="nextA" class="primary-button">
            CONTINUAR
          </button>
        `);

        return;
      }

      state.wrong++;
      state.clueIndex++;

      if (
        state.wrong >= 10 ||
        state.clueIndex >= item.clues.length
      ) {
        finishGame(`
          <h2>Fim das pistas!</h2>
          <p>A resposta era:
            <b>${esc(item.answer)}</b>
          </p>
          <p>Você não marcou pontos nesta rodada.</p>
          <button id="nextA" class="primary-button">
            CONTINUAR
          </button>
        `);

        return;
      }

      clue.innerHTML = `
        <b>Pista ${state.clueIndex + 1}:</b>
        ${esc(item.clues[state.clueIndex])}
      `;

      field.value = '';
      score.textContent = `${10 - state.wrong} pontos`;

      feedback.textContent =
        'Resposta incorreta! Uma nova pista foi liberada.';

      field.focus();

    } catch (error) {
      console.error(error);

      feedback.textContent =
        'Erro ao conferir a resposta: ' + error.message;
    }
  }

  submit.onclick = submitAnswer;

  field.onkeydown = function(event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      submitAnswer();
    }
  };

  giveUp.onclick = function() {
    state.matchLog.push(
      `${player}: não descobriu ${item.answer}`
    );

    finishGame(`
      <h2>Resposta: ${esc(item.answer)}</h2>
      <button id="nextA" class="primary-button">
        CONTINUAR
      </button>
    `);
  };
}
function chute(){const q=nextQuestion(),player=state.players[state.turn];state.submissions={};let index=0;const ask=()=>{if(index>=state.players.length){const rows=Object.entries(state.submissions).map(([n,v])=>({n,v,d:Math.abs(Number(v)-q.a)})).sort((a,b)=>a.d-b.d);const winners=rows.filter(r=>r.d===rows[0].d);winners.forEach(w=>state.scores[w.n]++);card(`<h3>${esc(q.q)}</h3><h2>Resposta: ${q.a} ${q.u}</h2>${rows.map(r=>`<p>${esc(r.n)}: ${r.v} ${esc(q.u)} ${r.d===rows[0].d?'🏆':''}</p>`).join('')}<p>${winners.length===1?`${esc(winners[0].n)} ganhou 1 ponto.`:`${winners.map(w=>esc(w.n)).join(' e ')} ganharam 1 ponto.`}</p><button id="nextGuess" class="primary-button">CONTINUAR</button>`);$('#nextGuess').onclick=advance;return}const n=state.players[index];card(`<p>${esc(q.q)}</p><h3>Palpite de ${esc(n)}</h3><input id="numberGuess" type="number" step="any" placeholder="Seu palpite"><button id="sendGuess" class="primary-button">ENVIAR PALPITE</button><p>Os palpites ficam escondidos até todos responderem.</p>`);$('#sendGuess').onclick=()=>{const v=$('#numberGuess').value;if(v==='')return alert('Digite um número.');state.submissions[n]=v;index++;ask()}};ask()}
function whoIsMore(){const voters=state.tiebreak?state.tiebreak.players:state.players;const player=voters[state.turn];if(state.turn===0){state.votes={};state.secret=pick(moreQuestions)}const eligible=state.players;card(`<p>Rodada ${state.round}/${state.rounds}</p><h3>${esc(state.secret)}</h3><p>Voto secreto de ${esc(player)}:</p>${eligible.map(n=>`<button class="game-card" data-vote="${esc(n)}">${esc(n)}</button>`).join('')}<p>Não revele seu voto aos outros.</p>`);$$('[data-vote]').forEach(b=>b.onclick=()=>{state.votes[player]=b.dataset.vote;state.turn++;if(state.turn<voters.length)nextRound();else{const counts=Object.fromEntries(state.players.map(n=>[n,0]));Object.values(state.votes).forEach(n=>counts[n]++);const max=Math.max(...Object.values(counts)),losers=Object.keys(counts).filter(n=>counts[n]===max);losers.forEach(n=>state.scores[n]--);card(`<h3>${esc(state.secret)}</h3>${Object.entries(counts).map(([n,c])=>`<p>${esc(n)}: ${c} voto(s)</p>`).join('')}<p>Perdeu a rodada: ${losers.map(esc).join(', ')}.</p><button id="nextVote" class="primary-button">CONTINUAR</button>`);$('#nextVote').onclick=()=>{state.turn=0;state.round++;nextRound()}}})}
function nota(){const asker=state.players[state.turn],recipient=state.players[(state.turn+1)%state.players.length],rating=Math.floor(Math.random()*11),theme=pick(ratingThemes);card(`<p>Rodada ${state.round}/${state.rounds}</p><h3>${esc(recipient)}, veja sua nota em segredo.</h3><p>Entregue o celular para ${esc(recipient)}.</p><p class="hint"><b>Como funciona:</b> ${esc(recipient)} vê uma nota secreta de 0 a 10 para o tema <b>${esc(theme)}</b> (0 = odeia, 10 = ama). Depois ${esc(asker)} faz perguntas (ex.: “você faria isso de novo?”) e ${esc(recipient)} responde sem falar números. No fim, ${esc(asker)} chuta a nota exata: acertou, ganha 1 ponto.</p><button id="showRating" class="primary-button">VER NOTA</button><div id="ratingArea"></div>`);$('#showRating').onclick=()=>{$('#ratingArea').innerHTML=`<p>Tema: <b>${esc(theme)}</b></p><h1 class="match-word">${rating}/10</h1><p>Não deixe ${esc(asker)} ver. Passe o celular de volta.</p><button id="readyGuess" class="primary-button">PRONTO</button>`;$('#readyGuess').onclick=()=>{card(`<h3>${esc(asker)}, faça perguntas e tente adivinhar a nota de ${esc(recipient)}.</h3><p>Tema: <b>${esc(theme)}</b>. Qual nota você acha que ${esc(recipient)} recebeu?</p><input id="ratingGuess" type="number" min="0" max="10"><button id="checkRating" class="primary-button">CONFERIR</button>`);$('#checkRating').onclick=()=>{const raw=$('#ratingGuess').value;if(raw==='')return alert('Digite uma nota de 0 a 10.');const val=Number(raw),ok=val===rating;if(ok)state.scores[asker]++;card(`<h2>A nota era ${rating}/10</h2><p>${ok?'Acertou! +1 ponto.':'Não acertou.'}</p><button id="nextRating" class="primary-button">CONTINUAR</button>`);$('#nextRating').onclick=advance}}}}
function finishMatch(){clearInterval(state.timer);const ranked=Object.entries(state.scores).sort((a,b)=>b[1]-a[1]);if(state.tiebreak){const best=ranked[0]?.[1]??0;const tieWinners=ranked.filter(x=>x[1]===best).map(x=>x[0]);if(tieWinners.length>1){state.players=tieWinners;state.scores=Object.fromEntries(tieWinners.map(n=>[n,0]));state.round=1;state.turn=0;board();card(`<h2>Continua empatado!</h2><p>Nova rodada de desempate entre ${tieWinners.map(esc).join(', ')}.</p><button id="tieStart" class="primary-button">JOGAR DE NOVO</button>`);$('#tieStart').onclick=nextRound;return}const saved=state.tiebreak;state.players=saved.players;state.scores=saved.scores;state.round=saved.round;state.rounds=saved.rounds;state.game=saved.game;state.matchLog=saved.matchLog.concat([`Desempate no mesmo jogo: ${tieWinners.join(', ')}`]);state.usedWords=saved.usedWords;state.usedCelebs=saved.usedCelebs;state.turn=0;state.tiebreak=null;showFinalMatch(tieWinners);return}const top=ranked[0]?.[1]??0;const tied=ranked.filter(x=>x[1]===top);if(tied.length>1){const tiedPlayers=tied.map(x=>x[0]);state.tiebreak={players:[...state.players],scores:{...state.scores},round:state.round,rounds:state.rounds,game:state.game,matchLog:[...state.matchLog],usedWords:[...state.usedWords],usedCelebs:[...state.usedCelebs]};state.players=tiedPlayers;state.scores=Object.fromEntries(tiedPlayers.map(n=>[n,0]));state.round=1;state.rounds=1;state.turn=0;state.usedWords=[];state.usedCelebs=[];card(`<h2>Empate!</h2><p>Desempate entre ${tiedPlayers.map(x=>esc(x)).join(', ')}.</p><p>O desempate será jogado em uma rodada extra de <b>${esc(state.game.name)}</b>.</p><button id="tieStart" class="primary-button">INICIAR DESEMPATE</button>`);$('#tieStart').onclick=nextRound;return}showFinalMatch([ranked[0][0]])}function showFinalMatch(winners){const ranked=Object.entries(state.scores).sort((a,b)=>b[1]-a[1]);const winnerText=winners.length>1?winners.join(' e '):winners[0];const record={date:new Date().toLocaleString('pt-BR'),game:state.game.name,players:state.players.map(name=>({name,score:state.scores[name]})),winner:winnerText,winners,rounds:state.rounds,log:state.matchLog};state.history.push(record);save();$('#resultContent').innerHTML=`<div class="info-card"><h2>Fim de jogo!</h2><h1>🏆 ${winners.map(esc).join(' e ')}</h1><p>${winners.length>1?'Vencedores(as) da partida':'Vencedor(a) da partida'}</p><h3>Placar final</h3>${ranked.map(([n,s])=>`<p>${esc(n)}: ${s} ponto(s)</p>`).join('')}<button id="playAgain" class="primary-button">NOVA PARTIDA</button><button id="goHome" class="secondary-button">INÍCIO</button></div>`;$('#playAgain').onclick=()=>{state.tiebreak=null;renderGames();screen('gamesScreen')};$('#goHome').onclick=()=>{state.tiebreak=null;screen('homeScreen')};screen('resultScreen')}function renderHistory(){load();const h=$('#historyContent');if(!h)return;const ranking={};state.history.forEach(m=>(m.players||[]).forEach(p=>{if(!ranking[p.name])ranking[p.name]={wins:0,points:0,games:0};ranking[p.name].points+=Number(p.score)||0;ranking[p.name].games++;if((m.winners||[m.winner]).includes(p.name))ranking[p.name].wins++}));const ranks=Object.entries(ranking).sort((a,b)=>b[1].wins-a[1].wins||b[1].points-a[1].points);h.innerHTML=`<div class="info-card"><h3>🏆 Ranking geral</h3>${ranks.length?ranks.map(([n,v],i)=>`<p>${i+1}. <b>${esc(n)}</b> · ${v.wins} vitória(s) · ${v.points} ponto(s)</p>`).join(''):'<p>O ranking aparecerá depois da primeira partida.</p>'}</div>`+(state.history.length?state.history.slice().reverse().map((m,i)=>`<div class="info-card history-card"><h3>${esc(m.game)}</h3><p>${esc(m.date)}</p><p>Vencedor(es): <b>${esc(m.winner||'Não informado')}</b></p>${(m.players||[]).map(p=>`<p>${esc(p.name)}: ${p.score}</p>`).join('')}<button class="wrong-button" data-delete="${state.history.length-1-i}">EXCLUIR</button></div>`).join(''):'<p class="empty-message">Nenhuma partida salva ainda.</p>');$$('[data-delete]').forEach(b=>b.onclick=()=>{if(confirm('Excluir esta partida do histórico?')){state.history.splice(+b.dataset.delete,1);save();renderHistory()}})}
$('#playButton').onclick=()=>screen('gamesScreen');$('#homeButton').onclick=()=>screen('homeScreen');$('#historyButton').onclick=()=>{renderHistory();screen('historyScreen')};$$('[data-screen]').forEach(b=>b.onclick=()=>screen(b.dataset.screen));load();renderGames();

// A posição na lista é o número da foto em assets/suspeitos
const suspectList=['Bia','Antônio','Jade','Rosa','Kai','Beto','Lurdes','Alex','Joaquim','Davi','Rafa','Lara','Teo','Duda','Enzo','Sofia','Nina','Clara','Caio','Bento','Dona Rita'];
let lastCulprit=-1;
function face(name,i){return `<img class="face" src="assets/suspeitos/${i+1}.jpg" alt="${name}"><b>${name}</b>`}
let suspectQueue=[];function nextCulprit(){if(!suspectQueue.length)suspectQueue=suspectList.map((_,i)=>i).sort(()=>Math.random()-0.5);return suspectQueue.pop()}
function suspects(){const guesser=state.players[state.turn],giver=state.players[(state.turn+1)%state.players.length];const group=shuffle(suspectList.map((_,i)=>i)).slice(0,12);const culprit=pick(group);const out=new Set();let message='';
const secret=()=>{card(`<h2>Passe o celular para ${esc(giver)}</h2><p>${esc(guesser)} não pode olhar!</p><button id="seeCulprit" class="primary-button">VER O CULPADO</button>`);$('#seeCulprit').onclick=()=>{card(`<h2>O culpado é</h2><div class="suspect solo">${face(suspectList[culprit],culprit)}</div><button id="hideCulprit" class="primary-button">ESCONDER</button>`);$('#hideCulprit').onclick=board2}};
const board2=()=>{const worth=Math.max(1,10-out.size);card(`<h2>${esc(guesser)}, pergunte!</h2><p>Faça uma pergunta para ${esc(giver)}, ouça a resposta e toque no culpado. Vale ${worth} ponto(s).</p><p><b>${message}</b></p><div class="suspect-grid">${group.map(i=>`<button class="suspect" data-suspect="${i}" ${out.has(i)?'disabled':''}>${face(suspectList[i],i)}</button>`).join('')}</div><button id="again" class="primary-button">REVER (só ${esc(giver)})</button>`);
$('#again').onclick=secret;$$('[data-suspect]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.suspect);if(!confirm(`Acusar ${suspectList[i]}?`))return;if(i!==culprit){out.add(i);message=`${suspectList[i]} é inocente! Faça outra pergunta.`;board2();return}state.scores[guesser]+=worth;board();card(`<h2>Culpado encontrado!</h2><div class="suspect solo">${face(suspectList[i],i)}</div><p>${esc(guesser)} ganhou ${worth} ponto(s).</p><button id="nextSuspect" class="primary-button">CONTINUAR</button>`);$('#nextSuspect').onclick=advance})};
secret()}
function top10(){const [question,items]=top10Lists[(state.round-1+(state.tiebreak?state.rounds:0))%top10Lists.length];const found={},lives=Object.fromEntries(state.players.map(p=>[p,3]));let turn=(state.round-1)%state.players.length,message='';
const alive=()=>state.players.filter(p=>lives[p]>0);
const list=all=>`<ol class="top-list">${items.map((x,i)=>!all&&!found[i]?'':`<li value="${i+1}">${found[i]?`<b>${x.split('|')[0]}</b> (${esc(found[i])})`:x.split('|')[0]}</li>`).join('')}</ol>`;
const hearts=p=>lives[p]>0?'❤️'.repeat(lives[p]):'💀';
const draw=()=>{if(!alive().length||Object.keys(found).length===items.length){card(`<h2>${question}</h2><p><b>${message}</b></p><div id="answers">${list(false)}</div><button id="showAnswers" class="primary-button">VER RESPOSTAS</button><button id="nextTop" class="primary-button">CONTINUAR</button>`);$('#showAnswers').onclick=()=>{$('#answers').innerHTML=list(true);$('#showAnswers').remove()};$('#nextTop').onclick=()=>{state.round++;nextRound()};return}
let player;do{player=state.players[turn%state.players.length];turn++}while(lives[player]<=0);
card(`<h2>${question}</h2><p class="hint">Cada pessoa tem 3 vidas ❤️. Errou? Perde uma vida e o jogo continua. Acertou? 1º lugar vale 10 pontos, 10º vale 1.</p><p>${state.players.map(p=>`${esc(p)} ${hearts(p)}`).join(' · ')}</p><p><b>${message}</b></p><p>Vez de <b>${esc(player)}</b></p><input id="topAnswer" placeholder="Sua resposta" autocomplete="off"><button id="topSend" class="primary-button">RESPONDER</button>${list(false)}`);
$('#topSend').onclick=()=>{const typed=$('#topAnswer').value.trim();if(!typed){alert('Digite uma resposta.');return}const a=normalizeAnswer(typed);const names=items.map(x=>x.split('|').map(n=>normalizeAnswer(n)));let i=names.findIndex(n=>n.includes(a));if(i<0&&a.length>4)i=names.findIndex(n=>n.some(v=>editDistance(a,v)<=1));
if(found[i]){message='Essa já foi! Tente outra.';turn--}else if(i>=0){found[i]=player;state.scores[player]+=10-i;message=`${player} acertou! ${i+1}º lugar: +${10-i}.`;board()}else{lives[player]--;message=`"${typed}" não está no ranking. ${player} perdeu uma vida.`}draw()}};draw()}
