/*
  Selve spillet: lag, poengtavle, spillebrett, spørsmål og poenggivning.
*/

function addTeamInput() {
  const container = document.getElementById("teamInputs");
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = `Lag ${container.children.length + 1}`;
  container.appendChild(input);
}

async function startGame() {
  const inputs = document.querySelectorAll("#teamInputs input");

  teams = [];

  inputs.forEach(input => {
    const name = input.value.trim();

    if (name) {
      teams.push({
        name: name,
        score: 0
      });
    }
  });

  if (teams.length < 2) {
    alert("Legg inn minst to lag.");
    return;
  }

  try {
    currentGameCode = await generateUniqueGameCode();
  } catch (error) {
    console.error(error);
    alert("Kunne ikke opprette en spillkode. Kontroller nettilkoblingen og prøv igjen.");
    return;
  }

  useActiveQuestionSet(); // alltid settet som er valgt i listen
  usedQuestions = new Set();
  questionHistory = [];
  currentTeamIndex = 0;
  isLiveMode = false;

  document.getElementById("setupPanel").classList.add("hidden");
  document.getElementById("gamePanel").classList.remove("hidden");

  updateGameCodeDisplay();
  setHostMode(true);
  renderScoreBoard();
  renderBoard();
  await saveGame(false);
  startBuzzListening(true);
  alert(`Spillet er opprettet! Spillkoden er ${currentGameCode}.`);
}

async function generateUniqueGameCode() {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const code = String(Math.floor(1000 + Math.random() * 9000));
    const exists = await backendGameExists(code);

    if (!exists) return code;
  }

  throw new Error("Fant ingen ledig spillkode.");
}

// Lenken lagene bruker for å bli med. Den åpner appen og kobler rett til spillet.
function joinUrlFor(code) {
  return `${location.origin}/?kode=${encodeURIComponent(code)}`;
}

function joinQrSvg(code) {
  const qr = qrcode(0, "M");
  qr.addData(joinUrlFor(code));
  qr.make();
  return qr.createSvgTag({ cellSize: 6, margin: 2, scalable: true, alt: "QR-kode for å bli med" });
}

function updateGameCodeDisplay() {
  const box = document.getElementById("gameCodeBox");
  const qr = document.getElementById("gameCodeQr");

  if (!box || !qr) return;

  if (currentGameCode && box.dataset.code !== currentGameCode) {
    const svg = joinQrSvg(currentGameCode);
    qr.innerHTML = svg;
    document.getElementById("joinQrLarge").innerHTML = svg;
    box.dataset.code = currentGameCode;
  }
  box.classList.toggle("hidden", !currentGameCode);
}

function openJoinQr() {
  if (!currentGameCode) return;
  document.getElementById("joinQrBackdrop").style.display = "flex";
}

function closeJoinQr() {
  document.getElementById("joinQrBackdrop").style.display = "none";
}

function renderScoreBoard() {
  const scoreBoard = document.getElementById("scoreBoard");
  scoreBoard.innerHTML = "";

  teams.forEach(team => {
    const div = document.createElement("div");
    div.className = "team-card";

    div.innerHTML = `
      <h3>${escapeHtml(team.name)}</h3>
      <div class="score">${team.score}</div>
    `;

    scoreBoard.appendChild(div);
  });
}

function renderBoard() {
  const board = document.getElementById("jeopardyBoard");
  board.innerHTML = "";

  const columnCount = QUESTIONS.length;
  board.style.gridTemplateColumns = `repeat(${columnCount}, 1fr)`;

  const categoryRow = document.createElement("div");
  categoryRow.className = "category-row";
  categoryRow.style.gridColumn = `1 / span ${columnCount}`;
  categoryRow.style.gridTemplateColumns = `repeat(${columnCount}, 1fr)`;

  QUESTIONS.forEach(category => {
    const div = document.createElement("div");
    div.className = "category";
    div.textContent = localized(category.category, category.categoryEn);
    categoryRow.appendChild(div);
  });

  board.appendChild(categoryRow);

  const maxRows = Math.max(...QUESTIONS.map(category => category.clues.length));

  for (let row = 0; row < maxRows; row++) {
    const questionRow = document.createElement("div");
    questionRow.className = "question-row";
    questionRow.style.gridColumn = `1 / span ${columnCount}`;
    questionRow.style.gridTemplateColumns = `repeat(${columnCount}, 1fr)`;

    QUESTIONS.forEach((category, categoryIndex) => {
      const clue = category.clues[row];
      const div = document.createElement("div");

      if (!clue) {
        div.className = "question-cell used";
        div.textContent = "";
        questionRow.appendChild(div);
        return;
      }

      const id = `${categoryIndex}-${row}`;
      div.className = "question-cell";

      if (usedQuestions.has(id)) {
        div.classList.add("used");
        div.textContent = "";
      } else {
        div.textContent = clue.value;
        if (!isLiveMode) {
          div.onclick = () => openQuestion(categoryIndex, row);
        }
      }

      questionRow.appendChild(div);
    });

    board.appendChild(questionRow);
  }

  updateUndoButton();
}

async function openQuestion(categoryIndex, clueIndex) {
  const category = QUESTIONS[categoryIndex];
  const clue = category.clues[clueIndex];

  currentQuestion = {
    id: `${categoryIndex}-${clueIndex}`,
    category: category.category,
    value: clue.value,
    question: clue.question,
    answer: clue.answer,
    categoryEn: category.categoryEn || "",
    questionEn: clue.questionEn || "",
    answerEn: clue.answerEn || "",
    image: clue.image || "",
    scoreChanges: [],                    // for «Angre»
    previousTeamIndex: currentTeamIndex
  };

  renderQuestionTexts();
  showQuestionImage(currentQuestion.image);
  document.getElementById("modalAnswer").style.display = "none";

  renderTeamDropdown();
  cancelScoreAction();

  const backdrop = document.getElementById("modalBackdrop");
  backdrop.classList.remove("live-image-question");
  backdrop.style.display = "flex";

  activeQuestionId = currentQuestion.id;
  buzzerUnlockAt = serverNow() + 60000;
  latestBuzzes = [];
  renderQuestionBuzzResult([]);
  startQuestionTimer();
  await saveGame(false);
  await resetBuzzers(false);
}

// Kategori, spørsmål og svar på valgt språk (kalles også når språket byttes).
function renderQuestionTexts() {
  if (!currentQuestion) return;
  const category = localized(currentQuestion.category, currentQuestion.categoryEn);

  document.getElementById("modalCategory").textContent = currentQuestion.value !== ""
    ? t("{category} - {value} poeng", { category, value: currentQuestion.value })
    : category;
  document.getElementById("modalQuestion").textContent =
    currentQuestion.question ? localized(currentQuestion.question, currentQuestion.questionEn) : "";
  document.getElementById("modalAnswer").textContent = currentQuestion.answer
    ? t("Svar: {answer}", { answer: localized(currentQuestion.answer, currentQuestion.answerEn) })
    : "";
}

function showQuestionImage(src) {
  const image = document.getElementById("modalImage");
  if (src) {
    if (image.getAttribute("src") !== src) image.src = src;
  } else {
    image.removeAttribute("src");
    closeImageZoom();
  }
  image.classList.toggle("hidden", !src);
  document.getElementById("modalImageHint").classList.toggle("hidden", !src);
}

// Fullskjermvisning av spørsmålsbildet. Trykk på bildet for å zoome inn der du trykket.
const IMAGE_ZOOM_FACTOR = 2.5;

function openImageZoom() {
  const src = document.getElementById("modalImage").getAttribute("src");
  if (!src) return;

  const image = document.getElementById("imageZoomImage");
  image.src = src;
  image.classList.remove("zoomed");
  image.style.width = "";
  document.getElementById("imageZoomBackdrop").style.display = "flex";
  document.body.classList.add("image-zoom-open");
}

function closeImageZoom() {
  const backdrop = document.getElementById("imageZoomBackdrop");
  if (backdrop) backdrop.style.display = "none";
  document.body.classList.remove("image-zoom-open");
}

// Egen knipezoom i bildeviseren, med et tak. Å la Safari zoome hele siden
// bruker så mye minne at fanen kan krasje og laste siden på nytt.
const IMAGE_MAX_PINCH_FACTOR = 5;

function setUpImagePinchZoom() {
  // Stopper Safaris egen sidezoom over bildene (gesture-hendelsene finnes bare i Safari).
  document.addEventListener("gesturestart", event => {
    if (event.target.closest?.("#imageZoomBackdrop, .modal-backdrop.live-image-question")) {
      event.preventDefault();
    }
  }, { passive: false });

  const scroller = document.getElementById("imageZoomScroller");
  const image = document.getElementById("imageZoomImage");
  let pinch = null;

  const distance = touches =>
    Math.hypot(touches[0].clientX - touches[1].clientX, touches[0].clientY - touches[1].clientY);

  scroller.addEventListener("touchstart", event => {
    if (event.touches.length !== 2) return;
    const rect = image.getBoundingClientRect();
    if (!image.classList.contains("zoomed")) image.dataset.fitWidth = rect.width;
    const midX = (event.touches[0].clientX + event.touches[1].clientX) / 2;
    const midY = (event.touches[0].clientY + event.touches[1].clientY) / 2;
    pinch = {
      startDistance: distance(event.touches),
      startWidth: rect.width,
      focusX: (midX - rect.left) / rect.width,
      focusY: (midY - rect.top) / rect.height,
      midX,
      midY
    };
  }, { passive: true });

  scroller.addEventListener("touchmove", event => {
    if (!pinch || event.touches.length !== 2) return;
    event.preventDefault();

    const fitWidth = Number(image.dataset.fitWidth) || pinch.startWidth;
    const wanted = pinch.startWidth * distance(event.touches) / pinch.startDistance;
    const width = Math.min(Math.max(wanted, fitWidth), fitWidth * IMAGE_MAX_PINCH_FACTOR);

    if (width <= fitWidth * 1.02) {
      image.classList.remove("zoomed");
      image.style.width = "";
      return;
    }

    image.classList.add("zoomed");
    image.style.width = `${width}px`;

    const box = scroller.getBoundingClientRect();
    scroller.scrollLeft = pinch.focusX * image.offsetWidth - (pinch.midX - box.left);
    scroller.scrollTop = pinch.focusY * image.offsetHeight - (pinch.midY - box.top);
  }, { passive: false });

  scroller.addEventListener("touchend", event => {
    if (event.touches.length < 2) pinch = null;
  });
}

function toggleImageZoom(event) {
  const image = event.currentTarget;
  const scroller = document.getElementById("imageZoomScroller");

  if (image.classList.contains("zoomed")) {
    image.classList.remove("zoomed");
    image.style.width = "";
    return;
  }

  const rect = image.getBoundingClientRect();
  const focusX = (event.clientX - rect.left) / rect.width;
  const focusY = (event.clientY - rect.top) / rect.height;

  image.classList.add("zoomed");
  image.style.width = `${rect.width * IMAGE_ZOOM_FACTOR}px`;

  // Hold punktet man trykket på midt på skjermen.
  scroller.scrollLeft = focusX * image.offsetWidth - scroller.clientWidth / 2;
  scroller.scrollTop = focusY * image.offsetHeight - scroller.clientHeight / 2;
}

function startQuestionTimer() {
  stopQuestionTimer();

  const timerElement = document.getElementById("questionTimer");

  // Går så lenge spørsmålet er åpent: 60 sek tenketid, så 20 sek svartid etter hvert trykk.
  const updateTimer = () => {
    const gate = getBuzzerGate();
    updateHostBuzzerGateStatus();
    renderQuestionBuzzResult();

    timerElement.classList.toggle("time-up", gate.state === "open");

    if (gate.state === "thinking") {
      timerElement.textContent = t("Tid igjen: {s} sek", { s: gate.secondsLeft });
    } else if (gate.state === "answering") {
      timerElement.textContent = t("{team} har ordet: {s} sek", { team: gate.lastPress.team, s: gate.secondsLeft });
    } else if (gate.state === "open") {
      timerElement.textContent = t("Den røde knappen er åpen!");
    }
  };

  updateTimer();
  questionTimerInterval = setInterval(updateTimer, 100);
}

function stopQuestionTimer() {
  if (questionTimerInterval) {
    clearInterval(questionTimerInterval);
    questionTimerInterval = null;
  }
}

function renderTeamDropdown() {
  const select = document.getElementById("answeringTeam");
  select.innerHTML = "";

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Velg lag...";
  placeholder.selected = true;
  placeholder.disabled = true;
  select.appendChild(placeholder);

  teams.forEach((team, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = team.name;
    select.appendChild(option);
  });
}

function showAnswer() {
  document.getElementById("modalAnswer").style.display = "block";
}

function markCorrect() {
  chooseScoreAction("correct");
}

function markWrong() {
  chooseScoreAction("wrong");
}

function chooseScoreAction(action) {
  if (!currentQuestion) return;

  pendingScoreAction = action;

  const panel = document.getElementById("scoreActionPanel");
  const title = document.getElementById("scoreActionTitle");
  const label = document.getElementById("answeringTeamLabel");
  const confirmButton = document.getElementById("confirmScoreButton");
  const select = document.getElementById("answeringTeam");

  select.value = "";

  if (action === "correct") {
    title.textContent = `Riktig svar – velg laget som får ${currentQuestion.value} poeng`;
    label.textContent = "Hvilket lag skal få poengene?";
    confirmButton.textContent = `Gi ${currentQuestion.value} poeng`;
    confirmButton.className = "btn-green";
  } else {
    title.textContent = `Feil svar – velg laget som mister ${currentQuestion.value} poeng`;
    label.textContent = "Hvilket lag skal trekkes i poeng?";
    confirmButton.textContent = `Trekk ${currentQuestion.value} poeng`;
    confirmButton.className = "btn-red";
  }

  panel.style.display = "block";
  select.focus();
}

function confirmScoreAction() {
  if (!currentQuestion || !pendingScoreAction) return;

  const selectedValue = document.getElementById("answeringTeam").value;

  if (selectedValue === "") {
    alert("Du må velge et lag.");
    return;
  }

  const teamIndex = Number(selectedValue);

  if (!teams[teamIndex]) {
    alert("Ugyldig lag. Velg et lag fra listen.");
    return;
  }

  const delta = pendingScoreAction === "correct" ? currentQuestion.value : -currentQuestion.value;
  teams[teamIndex].score += delta;
  currentQuestion.scoreChanges.push({ teamIndex, delta });

  currentTeamIndex = teamIndex;
  finishQuestion();
}

function cancelScoreAction() {
  pendingScoreAction = null;

  const panel = document.getElementById("scoreActionPanel");
  const select = document.getElementById("answeringTeam");

  if (panel) panel.style.display = "none";
  if (select) select.value = "";
}

function closeQuestion() {
  finishQuestion();
}

function finishQuestion() {
  if (!currentQuestion) return;

  stopQuestionTimer();
  usedQuestions.add(currentQuestion.id);
  questionHistory.push({
    id: currentQuestion.id,
    category: currentQuestion.category,
    value: currentQuestion.value,
    scoreChanges: currentQuestion.scoreChanges || [],
    previousTeamIndex: currentQuestion.previousTeamIndex
  });
  currentQuestion = null;
  activeQuestionId = "";
  buzzerUnlockAt = 0;
  updateHostBuzzerGateStatus();
  renderQuestionBuzzResult([]);
  pendingScoreAction = null;
  document.getElementById("scoreActionPanel").style.display = "none";

  // Gå til neste lag
  currentTeamIndex = (currentTeamIndex + 1) % teams.length;

  document.getElementById("modalBackdrop").style.display = "none";

  renderScoreBoard();
  renderBoard();
  saveGame(false);
}

// Gjør det sist tatte spørsmålet tilgjengelig igjen og tar tilbake poengene det ga.
async function undoLastQuestion() {
  if (currentQuestion) {
    alert("Lukk spørsmålet før du angrer.");
    return;
  }

  const last = questionHistory[questionHistory.length - 1];
  if (!last) {
    alert("Det er ingen spørsmål å angre.");
    return;
  }

  const changes = last.scoreChanges.length
    ? last.scoreChanges.map(change =>
        `${teams[change.teamIndex]?.name || "Ukjent lag"}: ${change.delta > 0 ? "−" : "+"}${Math.abs(change.delta)} poeng`
      ).join("\n")
    : "Ingen poeng ble gitt for spørsmålet.";

  if (!confirm(`Angre «${last.category} – ${last.value}»?\n\nSpørsmålet blir tilgjengelig på brettet igjen.\n${changes}`)) return;

  questionHistory.pop();
  last.scoreChanges.forEach(change => {
    if (teams[change.teamIndex]) teams[change.teamIndex].score -= change.delta;
  });
  usedQuestions.delete(last.id);
  if (Number.isInteger(last.previousTeamIndex)) currentTeamIndex = last.previousTeamIndex;

  renderScoreBoard();
  renderBoard();
  await saveGame(false);
}

function updateUndoButton() {
  const button = document.getElementById("undoButton");
  if (!button) return;

  const last = questionHistory[questionHistory.length - 1];
  button.disabled = !last;
  button.title = last ? `Angre «${last.category} – ${last.value}»` : "Ingen spørsmål å angre";
}

function resetGame() {
  const confirmed = confirm("Vil du nullstille poeng og brukte spørsmål?");

  if (!confirmed) return;

  stopQuestionTimer();
  activeQuestionId = "";
  buzzerUnlockAt = 0;
  updateHostBuzzerGateStatus();

  teams = teams.map(team => ({
    name: team.name,
    score: 0
  }));

  usedQuestions = new Set();
  questionHistory = [];
  currentTeamIndex = 0;

  renderScoreBoard();
  renderBoard();
  saveGame(false);
}

function goBackToSetup() {
  const confirmed = confirm("Vil du gå tilbake og endre lag? Spillet nullstilles.");

  if (!confirmed) return;

  stopQuestionTimer();

  teams = [];
  usedQuestions = new Set();
  questionHistory = [];
  currentTeamIndex = 0;

  document.getElementById("setupPanel").classList.remove("hidden");
  document.getElementById("gamePanel").classList.add("hidden");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
