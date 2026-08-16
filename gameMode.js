// ========================================
// GAME MODE
// ========================================

let gameMode = "pvp";


// ========================================
// ELEMENTS
// ========================================

const pvpButton =
    document.getElementById("pvp-mode");

const aiButton =
    document.getElementById("ai-mode");

const difficultyScreen =
    document.getElementById("difficulty-screen");

// ========================================
// PLAYER VS PLAYER
// ========================================

pvpButton.addEventListener("click", () => {
    gameMode = "pvp";
    pvpButton.classList.add("active");
    aiButton.classList.remove("active");
    restartGame();
    status.textContent =
        `${typeof playerX !== 'undefined' ? playerX : 'Player X'}'s Turn`;
});


// ========================================
// PLAYER VS COMPUTER
// ========================================

aiButton.addEventListener("click", () => {
    // Show difficulty screen instead of starting directly
    difficultyScreen.classList.add("show");
});

// ========================================
// DIFFICULTY BUTTONS
// ========================================

function setDifficultyAndStart(difficulty) {
    aiDifficulty = difficulty;
    gameMode = "ai";
    aiButton.classList.add("active");
    pvpButton.classList.remove("active");
    difficultyScreen.classList.remove("show");
    
    restartGame();
    status.textContent = "Your Turn (X)";
}

document.getElementById("btn-easy").addEventListener("click", () => setDifficultyAndStart("easy"));
document.getElementById("btn-medium").addEventListener("click", () => setDifficultyAndStart("medium"));
document.getElementById("btn-hard").addEventListener("click", () => setDifficultyAndStart("hard"));