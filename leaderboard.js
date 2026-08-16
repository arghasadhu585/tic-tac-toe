// ========================================
// LEADERBOARD
// ========================================


// Get leaderboard elements

const xScore =
    document.getElementById("x-score");

const oScore =
    document.getElementById("o-score");

const drawScore =
    document.getElementById("draw-score");

const totalGames =
    document.getElementById("total-games");

const resetLeaderboard =
    document.getElementById(
        "reset-leaderboard"
    );


// ========================================
// LOAD SCORES
// ========================================

let scores =
    JSON.parse(
        localStorage.getItem(
            "ticTacToeScores"
        )
    ) || {

        xWins: 0,

        oWins: 0,

        draws: 0,

        totalGames: 0
    };


// ========================================
// UPDATE LEADERBOARD DISPLAY
// ========================================

function updateLeaderboard() {

    xScore.textContent =
        scores.xWins;

    oScore.textContent =
        scores.oWins;

    drawScore.textContent =
        scores.draws;

    totalGames.textContent =
        `Total Games: ${scores.totalGames}`;
        
    // Update labels
    const labelX = document.getElementById("label-x");
    const labelO = document.getElementById("label-o");
    if (labelX && typeof playerX !== 'undefined') labelX.textContent = playerX;
    if (labelO && typeof playerO !== 'undefined') labelO.textContent = playerO;
}


// ========================================
// SAVE SCORES
// ========================================

function saveScores() {

    localStorage.setItem(
        "ticTacToeScores",
        JSON.stringify(scores)
    );

    updateLeaderboard();
}


// ========================================
// PLAYER X WINS
// ========================================

function recordXWin() {

    scores.xWins++;

    scores.totalGames++;

    saveScores();
}


// ========================================
// PLAYER O WINS
// ========================================

function recordOWin() {

    scores.oWins++;

    scores.totalGames++;

    saveScores();
}


// ========================================
// DRAW
// ========================================

function recordDraw() {

    scores.draws++;

    scores.totalGames++;

    saveScores();
}


// ========================================
// RESET LEADERBOARD
// ========================================

resetLeaderboard.addEventListener(
    "click",
    () => {

        const confirmReset =
            confirm(
                "Are you sure you want to reset all scores?"
            );


        if (!confirmReset) {
            return;
        }


        scores = {

            xWins: 0,

            oWins: 0,

            draws: 0,

            totalGames: 0
        };


        saveScores();

    }
);


// ========================================
// INITIAL DISPLAY
// ========================================

updateLeaderboard();