// ========================================
// PLAYER NAMES & SETUP
// ========================================

const playerSetupScreen = document.getElementById("player-setup-screen");
const playerXInput = document.getElementById("player-x-name");
const playerOInput = document.getElementById("player-o-name");
const startGameButton = document.getElementById("start-game");
const changePlayersButton = document.getElementById("change-players");

let playerX = "Player X";
let playerO = "Player O";

// ========================================
// LOAD NAMES FROM STORAGE
// ========================================
function loadPlayerNames() {
    const storedNames = JSON.parse(localStorage.getItem("ticTacToePlayers"));
    if (storedNames) {
        playerX = storedNames.playerX || "Player X";
        playerO = storedNames.playerO || "Player O";
        
        if (playerX !== "Player X") playerXInput.value = playerX;
        if (playerO !== "Player O") playerOInput.value = playerO;
    }
}

// ========================================
// SAVE NAMES TO STORAGE
// ========================================
function savePlayerNames() {
    const namesToSave = {
        playerX: playerX,
        playerO: playerO
    };
    localStorage.setItem("ticTacToePlayers", JSON.stringify(namesToSave));
}

// ========================================
// SHOW SETUP SCREEN
// ========================================
function showPlayerSetup() {
    playerSetupScreen.classList.add("show");
    playerXInput.focus();
}

// ========================================
// HIDE SETUP SCREEN
// ========================================
function hidePlayerSetup() {
    playerSetupScreen.classList.remove("show");
}

// ========================================
// GET CURRENT NAMES
// ========================================
function getPlayerNames() {
    return {
        X: playerX,
        O: playerO
    };
}

// ========================================
// START GAME WITH PLAYERS
// ========================================
function startGameWithPlayers() {
    // Read names, trim whitespace
    let pX = playerXInput.value.trim();
    let pO = playerOInput.value.trim();

    // Default to 'Player X' and 'Player O' if empty
    if (pX === "") pX = "Player X";
    if (pO === "") pO = "Player O";

    playerX = pX;
    playerO = pO;

    // Save
    savePlayerNames();

    // Hide screen
    hidePlayerSetup();

    // Reset board & start game using existing global logic
    if (typeof restartGame === 'function') {
        restartGame();
    }
    
    if (typeof updateLeaderboard === 'function') {
        updateLeaderboard(); // Update names in leaderboard
    }
}

// ========================================
// EVENT LISTENERS
// ========================================
startGameButton.addEventListener("click", startGameWithPlayers);

playerXInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") startGameWithPlayers();
});

playerOInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") startGameWithPlayers();
});

if (changePlayersButton) {
    changePlayersButton.addEventListener("click", () => {
        // Show setup screen but don't automatically reset the game state
        // until they click "Start Game" again.
        showPlayerSetup();
    });
}

// ========================================
// INITIALIZE
// ========================================
loadPlayerNames();
// Show setup screen on first load
showPlayerSetup();
