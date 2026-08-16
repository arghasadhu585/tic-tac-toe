const cells = document.querySelectorAll(".cell");

const status = document.getElementById("status");

const restartButton = document.getElementById("restart");

const winnerScreen = document.getElementById("winner-screen");

const winnerText = document.getElementById("winner-text");

const playAgain = document.getElementById("play-again");

const confettiContainer =
    document.getElementById("confetti-container");


let currentPlayer = "X";

let gameRunning = true;

let isAiThinking = false;

let board = [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    ""
];


const winningConditions = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]

];


// =================================
// CELL CLICK
// =================================

cells.forEach((cell, index) => {

    cell.addEventListener("click", () => {

        if (
            board[index] !== "" ||
            !gameRunning ||
            isAiThinking
        ) {
            return;
        }

        board[index] = currentPlayer;

        cell.textContent = currentPlayer;

        cell.classList.add("clicked");

        checkWinner();

    });

});


// =================================
// CHECK WINNER
// =================================

function getCellCenter(index) {
    const row = Math.floor(index / 3);
    const col = index % 3;
    return {
        x: col * 110 + 50,
        y: row * 110 + 50
    };
}

function checkWinner() {

    for (let condition of winningConditions) {

        const a = condition[0];

        const b = condition[1];

        const c = condition[2];


        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            gameRunning = false;
            if (currentPlayer === "X") {
                recordXWin();
            } else {
                recordOWin();
            }

            // Draw winning line
            const startNode = getCellCenter(a);
            const endNode = getCellCenter(c);
            
            const line = document.getElementById("winning-line");
            line.setAttribute("x1", startNode.x);
            line.setAttribute("y1", startNode.y);
            line.setAttribute("x2", endNode.x);
            line.setAttribute("y2", endNode.y);
            
            const length = Math.sqrt(Math.pow(endNode.x - startNode.x, 2) + Math.pow(endNode.y - startNode.y, 2));
            line.style.strokeDasharray = length;
            line.style.strokeDashoffset = length;
            
            document.getElementById("winning-line-svg").classList.add("draw");


            // Highlight winning cells
            cells[a].classList.add("winner");

            cells[b].classList.add("winner");

            cells[c].classList.add("winner");


            // Update status
            const winnerName = currentPlayer === "X" ? playerX : playerO;
            status.textContent = `${winnerName} Wins!`;


            // Show winner popup after small delay
            setTimeout(() => {

                showWinner();

            }, 700);


            return;
        }
    }


    // =================================
    // DRAW
    // =================================

    if (!board.includes("")) {

    gameRunning = false;

    clearInterval(gameTimer);

    recordDraw();

    status.textContent =
        "It's a Draw!";

    return;
}

    // =================================
    // CHANGE PLAYER
    // =================================

    currentPlayer =
        currentPlayer === "X"
            ? "O"
            : "X";

    const currentName = currentPlayer === "X" ? playerX : playerO;
    status.textContent = `${currentName}'s Turn`;
    
    // Update board turn data attribute for ghost hover
    document.getElementById("board").dataset.turn = currentPlayer;

    // Trigger AI Move if necessary
    if (gameRunning && gameMode === "ai" && currentPlayer === "O") {
        isAiThinking = true;
        setTimeout(() => {
            isAiThinking = false;
            let aiMoveIndex = getBestMove(board, aiDifficulty);
            if (aiMoveIndex !== null && gameRunning && board[aiMoveIndex] === "") {
                board[aiMoveIndex] = currentPlayer;
                cells[aiMoveIndex].textContent = currentPlayer;
                cells[aiMoveIndex].classList.add("clicked");
                checkWinner();
            }
        }, 600); // Small delay to feel natural
    }
}


// =================================
// SHOW WINNER
// =================================

function showWinner() {

    const winnerName = currentPlayer === "X" ? playerX : playerO;
    winnerText.textContent = `${winnerName} Wins! 🏆`;

    winnerScreen.classList.add("show");

    createConfetti();
}


// =================================
// CREATE CONFETTI
// =================================

function createConfetti() {

    confettiContainer.innerHTML = "";


    for (let i = 0; i < 100; i++) {

        const confetti =
            document.createElement("div");


        confetti.classList.add("confetti");


        // Random position
        confetti.style.left =
            Math.random() * 100 + "%";


        // Random size
        const size =
            Math.random() * 8 + 5;

        confetti.style.width =
            size + "px";

        confetti.style.height =
            size + "px";


        // Random shape
        confetti.style.borderRadius =
            Math.random() > 0.5
                ? "50%"
                : "0";


        // Random animation duration
        confetti.style.animationDuration =
            Math.random() * 2 + 2 + "s";


        // Random delay
        confetti.style.animationDelay =
            Math.random() * 1 + "s";


        confettiContainer.appendChild(confetti);
    }
}


// =================================
// RESTART GAME
// =================================

function restartGame() {

    currentPlayer = "X";

    gameRunning = true;


    board = [
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        ""
    ];


    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove("clicked");

        cell.classList.remove("winner");

    });


    status.textContent =
        "Player X's Turn";


    winnerScreen.classList.remove("show");


    confettiContainer.innerHTML = "";
}
function restartGame() {

    currentPlayer = "X";

    gameRunning = true;

    board = [
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        ""
    ];

    cells.forEach(cell => {

        cell.textContent = "";

        cell.disabled = false;

        cell.classList.remove("clicked");

        cell.classList.remove("winner");

    });

    winnerScreen.classList.remove("show");

    confettiContainer.innerHTML = "";
    
    // Clear winning SVG line
    const svgLine = document.getElementById("winning-line-svg");
    if (svgLine) svgLine.classList.remove("draw");
    
    // Reset board turn data attribute
    const boardEl = document.getElementById("board");
    if (boardEl) boardEl.dataset.turn = "X";

    const startName = gameMode === "ai" ? "Your" : `${playerX}'s`;
    status.textContent =
        `${startName} Turn`;


    // Start a fresh 60-second game
    startTimer();
}

// Restart button
restartButton.addEventListener(
    "click",
    restartGame
);


// Play again button
playAgain.addEventListener(
    "click",
    restartGame
);