// ==== 🎮 Word/Phrase List ====
const wordList = [
  "The wind whispered secrets only the trees understood.",
  "She stepped into the light and left her shadows behind.",
  "Moments like these are what memories are made of.",
  "Even the stars envy the glow in her eyes.",
  "They danced until dawn painted the sky with gold.",
  "When silence falls, only the heart remembers.",
  "Through every storm, she held onto hope.",
  "His words were soft but carried the weight of truth.",
  "Time bends for no one, but love can stretch forever.",
  "She wrote her story with ink made of dreams.",
  "She slayed the day away.",
  "God loves you so much and he has a plan for you.",
  "The world is brocken but your aren't."
];

// ==== 🧠 Game State ====
let selectedWord = "";
let guessedLetters = [];
let wrongGuesses = 0;
const maxWrongGuesses = 6;

// ==== 🔗 DOM Elements ====
const canvas = document.getElementById("hangmanCanvas");
const ctx = canvas.getContext("2d");
const wordDisplay = document.getElementById("wordDisplay");
const letterButtons = document.getElementById("letterButtons");
const incorrectLettersBox = document.getElementById("incorrectLetters");
const message = document.getElementById("message");
const restartBtn = document.getElementById("restartBtn");

// ==== ✏️ Drawing Hangman ====
function drawHangman(stage) {
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#000";

  if (stage === 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.moveTo(10, 240); ctx.lineTo(190, 240); // base
    ctx.moveTo(50, 240); ctx.lineTo(50, 20);   // pole
    ctx.lineTo(130, 20);                      // beam
    ctx.lineTo(130, 40);                      // rope
    ctx.stroke();
  }

  if (stage >= 1) { ctx.beginPath(); ctx.arc(130, 60, 20, 0, Math.PI * 2); ctx.stroke(); }         // Head
  if (stage >= 2) { ctx.beginPath(); ctx.moveTo(130, 80); ctx.lineTo(130, 140); ctx.stroke(); }     // Body
  if (stage >= 3) { ctx.beginPath(); ctx.moveTo(130, 100); ctx.lineTo(100, 120); ctx.stroke(); }    // Left Arm
  if (stage >= 4) { ctx.beginPath(); ctx.moveTo(130, 100); ctx.lineTo(160, 120); ctx.stroke(); }    // Right Arm
  if (stage >= 5) { ctx.beginPath(); ctx.moveTo(130, 140); ctx.lineTo(110, 180); ctx.stroke(); }    // Left Leg
  if (stage >= 6) { ctx.beginPath(); ctx.moveTo(130, 140); ctx.lineTo(150, 180); ctx.stroke(); }    // Right Leg
}

// ==== 📄 Update Word Display ====
function updateWordDisplay() {
  const display = selectedWord.split(" ").map(word => {
    return word.split("").map(char => {
      if (!char.match(/[a-z]/i)) return char; // show punctuation
      return guessedLetters.includes(char.toLowerCase()) ? char : "_";
    }).join("");
  }).join("   "); // triple space between words

  wordDisplay.textContent = display;

  // Check if all letters guessed
  const onlyLetters = selectedWord.toLowerCase().replace(/[^a-z]/g, "");
  const allGuessed = onlyLetters.split("").every(l => guessedLetters.includes(l));
  if (allGuessed) endGame(" You Win!");
}

// ==== 🔠 Create Letter Buttons ====
function generateLetterButtons() {
  letterButtons.innerHTML = "";
  for (let i = 65; i <= 90; i++) {
    const letter = String.fromCharCode(i).toLowerCase();
    const btn = document.createElement("button");
    btn.textContent = letter;
    btn.onclick = () => handleLetterClick(letter, btn);
    letterButtons.appendChild(btn);
  }
}

// ==== 🎯 Handle Letter Click ====
function handleLetterClick(letter, btn) {
  btn.disabled = true;

  if (selectedWord.toLowerCase().includes(letter)) {
    guessedLetters.push(letter);
    updateWordDisplay();
  } else {
    wrongGuesses++;
    drawHangman(wrongGuesses);
    updateIncorrectLetters(letter);
    if (wrongGuesses >= maxWrongGuesses) {
      endGame(` You lost! The phrase was: "${selectedWord}"`);
    }
  }
}

// ==== ❌ Track Wrong Letters ====
function updateIncorrectLetters(letter) {
  const current = incorrectLettersBox.textContent.trim();
  incorrectLettersBox.textContent = current ? current + ", " + letter : letter;
}

// ==== 🛑 End Game ====
function endGame(text) {
  message.textContent = text;
  letterButtons.querySelectorAll("button").forEach(btn => btn.disabled = true);
}

// ==== 🔄 Start New Game ====
function startNewGame() {
  selectedWord = wordList[Math.floor(Math.random() * wordList.length)];
  guessedLetters = [];
  wrongGuesses = 0;
  message.textContent = "";
  incorrectLettersBox.textContent = "";

  drawHangman(0);
  updateWordDisplay();
  generateLetterButtons();
}

// ==== 🧪 Start Game & Bind Button ====
restartBtn.addEventListener("click", startNewGame);
startNewGame();
