const bootScreen = document.getElementById("boot-screen");
const desktop = document.getElementById("desktop");
const clock = document.getElementById("clock");

const terminalOutput = document.getElementById("terminal-output");
const terminalForm = document.getElementById("terminal-form");
const terminalInput = document.getElementById("terminal-input");

const fileName = document.getElementById("file-name");
const fileContent = document.getElementById("file-content");
const fileList = document.getElementById("file-list");
const createFileBtn = document.getElementById("create-file");
const saveFileBtn = document.getElementById("save-file");
const deleteFileBtn = document.getElementById("delete-file");

const browserForm = document.getElementById("browser-form");
const browserUrl = document.getElementById("browser-url");
const browserFrame = document.getElementById("browser-frame");

const themeSelect = document.getElementById("theme-select");
const fontSizeInput = document.getElementById("font-size");

const gameArea = document.getElementById("game-area");
const gameButtons = document.querySelectorAll("[data-game]");

const storageKey = "browserOS.files";
let selectedFile = null;
let files = JSON.parse(localStorage.getItem(storageKey) || "{}");

const state = {
  guessTarget: Math.floor(Math.random() * 100) + 1,
  memoryCards: [],
  memoryOpen: [],
  memoryMatched: 0,
};

setTimeout(() => {
  bootScreen.classList.add("hidden");
  desktop.classList.remove("hidden");
  printLine("Willkommen in BrowserOS. Tippe 'help' für Befehle.");
  renderFiles();
  initSettings();
  loadGame("guess");
}, 900);

setInterval(() => {
  clock.textContent = new Date().toLocaleTimeString("de-DE");
}, 1000);

function printLine(text, isError = false) {
  const line = document.createElement("div");
  line.textContent = text;
  if (isError) line.classList.add("message-error");
  terminalOutput.appendChild(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

terminalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = terminalInput.value.trim();
  if (!input) return;
  printLine(`$ ${input}`);
  handleCommand(input);
  terminalInput.value = "";
});

function handleCommand(input) {
  const [command, ...args] = input.split(" ");
  switch (command) {
    case "help":
      printLine("Befehle: help, clear, date, ls, cat <file>, touch <file>, rm <file>, open <url>, theme <dark|light|matrix>");
      break;
    case "clear":
      terminalOutput.textContent = "";
      break;
    case "date":
      printLine(new Date().toString());
      break;
    case "ls":
      printLine(Object.keys(files).join("  ") || "(leer)");
      break;
    case "cat": {
      const name = args[0];
      if (!name || !(name in files)) {
        printLine("Datei nicht gefunden.", true);
      } else {
        printLine(files[name]);
      }
      break;
    }
    case "touch": {
      const name = args[0];
      if (!name) return printLine("Bitte Dateiname angeben.", true);
      files[name] = files[name] || "";
      persistFiles();
      renderFiles();
      printLine(`Datei '${name}' erstellt.`);
      break;
    }
    case "rm": {
      const name = args[0];
      if (!name || !(name in files)) return printLine("Datei nicht gefunden.", true);
      delete files[name];
      if (selectedFile === name) {
        selectedFile = null;
        fileName.value = "";
        fileContent.value = "";
      }
      persistFiles();
      renderFiles();
      printLine(`Datei '${name}' gelöscht.`);
      break;
    }
    case "open": {
      const url = normalizeUrl(args[0]);
      browserFrame.src = url;
      browserUrl.value = url;
      printLine(`Öffne ${url}`);
      break;
    }
    case "theme": {
      const theme = args[0];
      if (!["dark", "light", "matrix"].includes(theme)) {
        return printLine("Ungültiges Theme.", true);
      }
      applyTheme(theme);
      printLine(`Theme gesetzt: ${theme}`);
      break;
    }
    default:
      printLine("Unbekannter Befehl. Nutze 'help'.", true);
  }
}

createFileBtn.addEventListener("click", () => {
  const name = fileName.value.trim();
  if (!name) return;
  if (!(name in files)) files[name] = "";
  selectedFile = name;
  fileContent.value = files[name];
  persistFiles();
  renderFiles();
});

saveFileBtn.addEventListener("click", () => {
  const name = fileName.value.trim();
  if (!name) return;
  files[name] = fileContent.value;
  selectedFile = name;
  persistFiles();
  renderFiles();
  printLine(`Datei '${name}' gespeichert.`);
});

deleteFileBtn.addEventListener("click", () => {
  const name = fileName.value.trim();
  if (!name || !(name in files)) return;
  delete files[name];
  selectedFile = null;
  fileName.value = "";
  fileContent.value = "";
  persistFiles();
  renderFiles();
});

function persistFiles() {
  localStorage.setItem(storageKey, JSON.stringify(files));
}

function renderFiles() {
  fileList.innerHTML = "";
  Object.keys(files)
    .sort()
    .forEach((name) => {
      const li = document.createElement("li");
      li.textContent = name;
      if (selectedFile === name) li.classList.add("active");
      li.addEventListener("click", () => {
        selectedFile = name;
        fileName.value = name;
        fileContent.value = files[name];
        renderFiles();
      });
      fileList.appendChild(li);
    });
}

browserForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const url = normalizeUrl(browserUrl.value.trim());
  browserFrame.src = url;
  browserUrl.value = url;
});

function normalizeUrl(url) {
  if (!url) return "https://example.com";
  if (!/^https?:\/\//.test(url)) return `https://${url}`;
  return url;
}

function initSettings() {
  const savedTheme = localStorage.getItem("browserOS.theme") || "dark";
  const savedFont = localStorage.getItem("browserOS.font") || "16";
  themeSelect.value = savedTheme;
  fontSizeInput.value = savedFont;
  applyTheme(savedTheme);
  applyFont(savedFont);
}

themeSelect.addEventListener("change", () => {
  applyTheme(themeSelect.value);
});

fontSizeInput.addEventListener("input", () => {
  applyFont(fontSizeInput.value);
});

function applyTheme(theme) {
  document.body.classList.remove("light", "matrix");
  if (theme !== "dark") document.body.classList.add(theme);
  localStorage.setItem("browserOS.theme", theme);
}

function applyFont(size) {
  document.documentElement.style.setProperty("--font-size", `${size}px`);
  localStorage.setItem("browserOS.font", size);
}

gameButtons.forEach((button) => {
  button.addEventListener("click", () => loadGame(button.dataset.game));
});

function loadGame(game) {
  if (game === "guess") return renderGuessGame();
  if (game === "rps") return renderRpsGame();
  renderMemoryGame();
}

function renderGuessGame() {
  gameArea.innerHTML = `
    <p>Ich denke an eine Zahl zwischen 1 und 100.</p>
    <div class="row">
      <input id="guess-input" type="number" min="1" max="100" placeholder="Dein Tipp" />
      <button id="guess-btn">Raten</button>
    </div>
    <p id="guess-message"></p>
  `;

  document.getElementById("guess-btn").addEventListener("click", () => {
    const guess = Number(document.getElementById("guess-input").value);
    const message = document.getElementById("guess-message");
    if (!guess) return (message.textContent = "Bitte Zahl eingeben.");
    if (guess < state.guessTarget) message.textContent = "Zu klein.";
    else if (guess > state.guessTarget) message.textContent = "Zu groß.";
    else {
      message.textContent = "Richtig! Neue Zahl wurde gewählt.";
      state.guessTarget = Math.floor(Math.random() * 100) + 1;
    }
  });
}

function renderRpsGame() {
  gameArea.innerHTML = `
    <p>Wähle Schere, Stein oder Papier:</p>
    <div class="row">
      <button data-choice="Schere">Schere</button>
      <button data-choice="Stein">Stein</button>
      <button data-choice="Papier">Papier</button>
    </div>
    <p id="rps-result"></p>
  `;

  const options = ["Schere", "Stein", "Papier"];
  gameArea.querySelectorAll("[data-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const player = btn.dataset.choice;
      const cpu = options[Math.floor(Math.random() * options.length)];
      const win =
        (player === "Schere" && cpu === "Papier") ||
        (player === "Stein" && cpu === "Schere") ||
        (player === "Papier" && cpu === "Stein");
      const result = player === cpu ? "Unentschieden" : win ? "Du gewinnst!" : "CPU gewinnt";
      document.getElementById("rps-result").textContent = `Du: ${player} | CPU: ${cpu} → ${result}`;
    });
  });
}

function renderMemoryGame() {
  const symbols = ["🍎", "🚀", "🌙", "⚡", "🍎", "🚀", "🌙", "⚡"];
  state.memoryCards = symbols.sort(() => Math.random() - 0.5);
  state.memoryOpen = [];
  state.memoryMatched = 0;

  gameArea.innerHTML = '<div class="memory-grid"></div><p id="memory-status"></p>';
  const grid = gameArea.querySelector(".memory-grid");

  state.memoryCards.forEach((symbol, index) => {
    const card = document.createElement("button");
    card.className = "memory-card";
    card.textContent = "?";
    card.addEventListener("click", () => flipCard(card, index, symbol));
    grid.appendChild(card);
  });
}

function flipCard(card, index, symbol) {
  if (state.memoryOpen.length === 2 || state.memoryOpen.includes(index) || card.disabled) return;
  card.textContent = symbol;
  state.memoryOpen.push(index);

  if (state.memoryOpen.length < 2) return;
  const [first, second] = state.memoryOpen;
  const cards = [...gameArea.querySelectorAll(".memory-card")];

  if (state.memoryCards[first] === state.memoryCards[second]) {
    cards[first].disabled = true;
    cards[second].disabled = true;
    state.memoryMatched += 1;
    state.memoryOpen = [];
    if (state.memoryMatched === 4) {
      document.getElementById("memory-status").textContent = "Gewonnen!";
    }
    return;
  }

  setTimeout(() => {
    cards[first].textContent = "?";
    cards[second].textContent = "?";
    state.memoryOpen = [];
  }, 700);
}
