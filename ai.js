// ========================================
// AI LOGIC
// ========================================

let aiDifficulty = "easy"; // 'easy', 'medium', 'hard'

function getBestMove(board, difficulty) {
    if (difficulty === "easy") {
        return getRandomMove(board);
    } else if (difficulty === "medium") {
        return getMediumMove(board);
    } else {
        return getHardMove(board);
    }
}

// ----------------------------------------
// EASY: Random Move
// ----------------------------------------
function getRandomMove(board) {
    let emptyCells = [];
    for (let i = 0; i < board.length; i++) {
        if (board[i] === "") emptyCells.push(i);
    }
    if (emptyCells.length === 0) return null;
    let randomIndex = Math.floor(Math.random() * emptyCells.length);
    return emptyCells[randomIndex];
}

// ----------------------------------------
// MEDIUM: Block and Win, otherwise Random
// ----------------------------------------
function getMediumMove(board) {
    const winConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    // 1. Try to win
    let move = findWinningMove(board, "O", winConditions);
    if (move !== null) return move;

    // 2. Block player from winning
    move = findWinningMove(board, "X", winConditions);
    if (move !== null) return move;

    // 3. Otherwise random
    return getRandomMove(board);
}

function findWinningMove(board, player, winConditions) {
    for (let condition of winConditions) {
        let [a, b, c] = condition;
        let line = [board[a], board[b], board[c]];
        let emptyCount = line.filter(v => v === "").length;
        let playerCount = line.filter(v => v === player).length;
        
        if (playerCount === 2 && emptyCount === 1) {
            if (board[a] === "") return a;
            if (board[b] === "") return b;
            if (board[c] === "") return c;
        }
    }
    return null;
}

// ----------------------------------------
// HARD: Minimax
// ----------------------------------------
function getHardMove(board) {
    let bestScore = -Infinity;
    let move = null;
    for (let i = 0; i < board.length; i++) {
        if (board[i] === "") {
            board[i] = "O";
            let score = minimax(board, 0, false);
            board[i] = "";
            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }
    return move;
}

const scores = {
    O: 10,
    X: -10,
    tie: 0
};

function checkWinForMinimax(board) {
    const winConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];
    for (let condition of winConditions) {
        let [a, b, c] = condition;
        if (board[a] !== "" && board[a] === board[b] && board[b] === board[c]) {
            return board[a];
        }
    }
    if (!board.includes("")) return "tie";
    return null;
}

function minimax(board, depth, isMaximizing) {
    let result = checkWinForMinimax(board);
    if (result !== null) {
        return scores[result] - (isMaximizing ? depth : -depth);
    }

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < board.length; i++) {
            if (board[i] === "") {
                board[i] = "O";
                let score = minimax(board, depth + 1, false);
                board[i] = "";
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < board.length; i++) {
            if (board[i] === "") {
                board[i] = "X";
                let score = minimax(board, depth + 1, true);
                board[i] = "";
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}
