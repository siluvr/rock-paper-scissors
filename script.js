function getComputerChoice() {
    const random = (Math.floor(Math.random() * 3));
    if (random === 0) {
        return "rock";
    } else if (random === 2) {
        return "paper";
    } else if (random === 1) {
        return "scissors";
    }
}


function getHumanChoice() {
   let answer = prompt("Rock, Paper or Scissors?");

    while (answer !== null) {
        answer = answer.trim().toLowerCase();

    if (answer === "rock" || answer === "paper" || answer === "scissors") {
        return answer;
    }

    answer = prompt("Invalid choice. Try again!");
}
   
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === "rock" && computerChoice === "rock") {
        return "draw";
    } else if (humanChoice === "rock" && computerChoice === "paper") {
        return "loss";
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
        return "win";
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        return "win";
    } else if (humanChoice === "paper" && computerChoice === "paper") {
        return "draw";
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        return "loss";
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        return "loss";
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        return "win";
    } else if (humanChoice === "scissors" && computerChoice === "scissors") {
        return "draw";
    }
}


// function playGame() {
//     let humanScore = 0;
//     let computerScore = 0;

//     for (let i = 1; i <= 5; i++) {
//         const humanSelection = getHumanChoice();

//         if (humanSelection === undefined) {
//             return "Game cancelled.";
//         }

//         const computerSelection = getComputerChoice();
//         const result = playRound(humanSelection, computerSelection);

//         console.log(`Round ${i}: You chose ${humanSelection}, computer chose ${computerSelection}.`);

//         if (result === "win") {
//             humanScore++;
//             console.log("You win this round!");
//         } else if (result === "loss") {
//             computerScore++;
//             console.log("You lose this round!");
//         } else {
//             console.log("It's a draw!");
//         }
//     }

//     console.log(`Final score — You: ${humanScore}, Computer: ${computerScore}`);

//     if (humanScore > computerScore) {
//         return "You win the game!";
//     } else if (computerScore > humanScore) {
//         return "Computer wins the game!";
//     } else {
//         return "The game is a tie!";
//     }
// }

// console.log(playGame());

const rockButton = document.querySelector("#rock-button");
const paperButton = document.querySelector("#paper-button");
const scissorsButton = document.querySelector("#scissors-button");
const results = document.querySelector("#results");
const scoreDisplay = document.querySelector("#score");
const gameStatus = document.querySelector("#game-status");

let humanScore = 0;
let computerScore = 0;
let gameOver = false;

rockButton.addEventListener("click", () => handlePlayerChoice("rock"));
paperButton.addEventListener("click", () => handlePlayerChoice("paper"));
scissorsButton.addEventListener("click", () => handlePlayerChoice("scissors"));

function handlePlayerChoice(humanChoice) {
    if (gameOver) {
        return;
    }

    const computerSelection = getComputerChoice();
    const result = playRound(humanChoice, computerSelection);

    let roundMessage;

    if (result === "win") {
        humanScore++;
        roundMessage = "You win this round!";
    } else if (result === "loss") {
        computerScore++;
        roundMessage = "You lose this round!";
    } else {
        roundMessage = "It's a draw!";
    }

    results.textContent = `You chose ${humanChoice}. Computer chose ${computerSelection}. ${roundMessage}`;

    scoreDisplay.textContent = `You: ${humanScore} | Computer: ${computerScore}`;

    if (humanScore === 5) {
        gameOver = true;
        gameStatus.textContent = "You won the game!";
    } else if (computerScore === 5) {
        gameOver = true;
        gameStatus.textContent = "Computer won the game!";
    }
}


