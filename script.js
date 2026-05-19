document.addEventListener('DOMContentLoaded', function() {
    const board = document.getElementById('board');
    const cells = document.querySelectorAll('.cell');
    const resetButton = document.getElementById('resetButton');
    const message = document.getElementById('message');

    let currentPlayer = 'X';
    let gameState = ['', '', '', '', '', '', '', '', ''];
    let gameActive = true;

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

    function handleCellClick(e) {
        const clickedCell = e.target;
        const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

        if (gameState[clickedCellIndex] !== '' || !gameActive) {
            return;
        }

        gameState[clickedCellIndex] = currentPlayer;
        clickedCell.textContent = currentPlayer;

        checkResult();

        if (gameActive) {
            currentPlayer = 'O';
            setTimeout(robotMove, 500);
        }
    }

    function robotMove() {
        let availableCells = [];
        gameState.forEach((cell, index) => {
            if (cell === '') {
                availableCells.push(index);
            }
        });

        if (availableCells.length === 0) {
            return;
        }

        const randomIndex = Math.floor(Math.random() * availableCells.length);
        const robotChoice = availableCells[randomIndex];

        gameState[robotChoice] = currentPlayer;
        cells[robotChoice].textContent = currentPlayer;

        checkResult();

        currentPlayer = 'X';
    }

    function checkResult() {
        let roundWon = false;

        for (let i = 0; i < winningConditions.length; i++) {
            const [a, b, c] = winningConditions[i];

            if (gameState[a] === '' || gameState[b] === '' || gameState[c] === '') {
                continue;
            }

            if (gameState[a] === gameState[b] && gameState[b] === gameState[c]) {
                roundWon = true;
                break;
            }
        }

        if (roundWon) {
            message.textContent = `Le joueur ${currentPlayer} a gagné !`;
            gameActive = false;
            return;
        }

        if (!gameState.includes('')) {
            message.textContent = 'Match nul !';
            gameActive = false;
            return;
        }
    }

    function resetGame() {
        currentPlayer = 'X';
        gameState = ['', '', '', '', '', '', '', '', ''];
        gameActive = true;
        message.textContent = '';

        cells.forEach(cell => {
            cell.textContent = '';
        });
    }

    cells.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });

    resetButton.addEventListener('click', resetGame);
})