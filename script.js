document.addEventListener("DOMContentLoaded", () => {
    const board = document.getElementById("board");
    const cells = document.querySelectorAll(".cell");
    const message = document.getElementById("message");
    const resetButton = document.getElementById("reset");
    const timerDisplay = document.getElementById("timer");
    const trophy = document.getElementById("trophy");

    let currentPlayer = "X";
    let playerName = prompt("Enter your name (or leave blank for a fancy name):");
    if (!playerName) {
        const fancyNames = ["AcePlayer", "SharpMind", "TicTacPro", "Champion", "LegendX"];
        playerName = fancyNames[Math.floor(Math.random() * fancyNames.length)];
    }
    let gameActive = true;
    let timer;
    let timeLeft = 10;
    let quotes = [];

    // Load motivational quotes from JSON file
    fetch("motivational_quotes.json")
        .then(response => response.json())
        .then(data => {
            quotes = data;
        })
        .catch(err => {
            console.error("Error loading quotes:", err);
            quotes = ["Keep trying!", "You can do it!", "Never give up!"]; // fallback
        });

    function startTimer() {
        clearInterval(timer);
        timeLeft = 10;
        timerDisplay.textContent = timeLeft;
        timer = setInterval(() => {
            timeLeft--;
            timerDisplay.textContent = timeLeft;
            if (timeLeft <= 0) {
                clearInterval(timer);
                switchTurn();
            }
        }, 1000);
    }

    function switchTurn() {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        if (currentPlayer === "O") {
            computerMove();
        } else {
            startTimer();
        }
    }

    function checkWinner() {
        const winConditions = [
            [0,1,2],[3,4,5],[6,7,8],
            [0,3,6],[1,4,7],[2,5,8],
            [0,4,8],[2,4,6]
        ];
        for (let condition of winConditions) {
            const [a, b, c] = condition;
            if (cells[a].textContent && cells[a].textContent === cells[b].textContent && cells[a].textContent === cells[c].textContent) {
                gameActive = false;
                clearInterval(timer);
                if (cells[a].textContent === "X") {
                    trophy.style.display = "block";
                    message.textContent = `🏆 ${playerName} Wins!`;
                } else {
                    const randomQuote = quotes.length ? quotes[Math.floor(Math.random() * quotes.length)] : "Try again!";
                    message.textContent = `Computer Wins! 💻
${randomQuote}`;
                }
                return true;
            }
        }

        if ([...cells].every(cell => cell.textContent)) {
            gameActive = false;
            clearInterval(timer);
            const randomQuote = quotes.length ? quotes[Math.floor(Math.random() * quotes.length)] : "Draw! Play again!";
            message.textContent = `It's a draw! 🤝
${randomQuote}`;
            return true;
        }
        return false;
    }

    function computerMove() {
        let emptyCells = [...cells].filter(cell => !cell.textContent);
        if (emptyCells.length === 0) return;
        let move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        move.textContent = "O";
        if (!checkWinner()) {
            switchTurn();
        }
    }

    cells.forEach(cell => {
        cell.addEventListener("click", () => {
            if (!gameActive || cell.textContent || currentPlayer !== "X") return;
            cell.textContent = "X";
            if (!checkWinner()) {
                switchTurn();
            }
        });
    });

    resetButton.addEventListener("click", () => {
        cells.forEach(cell => cell.textContent = "");
        gameActive = true;
        currentPlayer = "X";
        trophy.style.display = "none";
        message.textContent = "";
        startTimer();
    });

    startTimer();
});
