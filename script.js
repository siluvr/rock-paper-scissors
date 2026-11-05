function getComputerChoice() {
    const random = Math.random()

    if (random < 0.33) {
        return("rock")
    } else if (random < 0.66) {
        return("scissors")
    } else {
        return("paper")
    }
}

function getHumanChoice() {
    const humanChoice = prompt("pick rock, paper, scissors").toLowerCase()

    if (humanChoice === 'rock') {
        return('rock')
    } else if (humanChoice === 'paper') {
        return('paper')
    } else if (humanChoice === 'scissors') {
        return('scissors')
    } else {
        return('invalid')
    }

}

function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) {
        return("It's a tie")
    } else if (humanChoice === 'rock' && computerChoice === 'scissors') {
        humanScore++;
        return('You win')
    } else if (humanChoice === 'scissors' && computerChoice === 'rock') {
        computerScore++;
        return('You lose')
    } else if (humanChoice === 'paper' && computerChoice === 'rock') {
        humanScore++;
        return('You win')
    } else if (humanChoice === 'rock' && computerChoice === 'paper') {
        computerScore++;
        return('You lose')
    } else if (humanChoice === 'scissors' && computerChoice === 'paper') {
        humanScore++;
        return('You win')
    } else if (humanChoice === 'paper' && computerChoice === 'scissors') {
        computerScore++;
        return('You lose')
    } else {
        return('invalid')
    }

}

let humanScore = 0
let computerScore = 0

function playGame() {
    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection)
    }
    if (humanScore > computerScore) {
        console.log("Human won")
    } else if (computerScore > humanScore) {
        console.log("Computer won")
    } else {
        console.log("Tie")
    }
}