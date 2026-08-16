// ========================================
// GAME TIMER
// ========================================

const GAME_TIME = 60; // 1 minute

let timeLeft = GAME_TIME;

let gameTimer;


// ========================================
// START GAME TIMER
// ========================================

function startTimer() {

    clearInterval(gameTimer);

    timeLeft = GAME_TIME;

    updateTimer();

    gameTimer = setInterval(() => {

        timeLeft--;

        updateTimer();

        // Game ends after 60 seconds
        if (timeLeft <= 0) {

            clearInterval(gameTimer);

            endGameByTime();
        }

    }, 1000);
}


// ========================================
// UPDATE TIMER DISPLAY
// ========================================

function updateTimer() {

    const timerElement =
        document.getElementById("timer");

    const timerProgress =
        document.getElementById("timer-progress");


    timerElement.textContent =
        timeLeft;


    // Calculate percentage
    const percentage =
        (timeLeft / GAME_TIME) * 100;


    timerProgress.style.width =
        percentage + "%";


    // ========================================
    // TIMER COLORS
    // ========================================

    if (timeLeft <= 10) {

        timerElement.classList.remove(
            "timer-warning"
        );

        timerElement.classList.add(
            "timer-danger"
        );

        timerProgress.style.background =
            "#ff4d6d";

    }

    else if (timeLeft <= 20) {

        timerElement.classList.add(
            "timer-warning"
        );

        timerElement.classList.remove(
            "timer-danger"
        );

        timerProgress.style.background =
            "#ffd166";

    }

    else {

        timerElement.classList.remove(
            "timer-warning",
            "timer-danger"
        );

        timerProgress.style.background =
            "#5b6cff";
    }
}


// ========================================
// GAME ENDS WHEN TIME IS OVER
// ========================================

function endGameByTime() {

    // Stop the game
    gameRunning = false;


    // Update status
    status.textContent =
        "⏰ Time's Up! Game Over!";


    // Disable all cells
    cells.forEach(cell => {

        cell.disabled = true;

    });


    // Show winner screen
    showTimeUpScreen();
}


// ========================================
// SHOW TIME UP SCREEN
// ========================================

function showTimeUpScreen() {

    winnerText.textContent =
        "⏰ Time's Up!";


    const message =
        document.querySelector(
            ".winner-box p"
        );


    message.textContent =
        "The 1-minute game has ended!";


    winnerScreen.classList.add(
        "show"
    );

}


// ========================================
// TIMER INITIALIZED BUT NOT STARTED
// ========================================
// Timer will be started by script.js via restartGame()