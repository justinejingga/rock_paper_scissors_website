const choices = ["rock", "paper", "scissors"];

const player = document.getElementById("player");
const computer = document.getElementById("computer");
const resultDisplay = document.getElementById("resultDisplay");
const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");

let playerScore = 0;
let computerScore = 0;

function choose(playerChoice){
    let number = Math.floor(3 * Math.random());
    let choicesNumber = choices[number];
    console.log(choicesNumber);
    let result = "";

    if(playerChoice === choicesNumber){
        result = "It's A Tie";
    }else if(playerChoice === "rock" && choicesNumber == choices[1]){
        result = "Computer Wins";
    }else if(playerChoice === "rock" && choicesNumber == choices[2]){
        result = "Player Wins";
    }else if(playerChoice === "paper" && choicesNumber == choices[0]){
        result = "Player Wins";
    }else if(playerChoice === "paper" && choicesNumber == choices[2]){
        result = "Computer Wins";
    }else if(playerChoice === "scissors" && choicesNumber == choices[0]){
        result = "Computer Wins";
    }else if(playerChoice === "scissors" && choicesNumber == choices[1]){
        result = "Player Wins";
    }

    player.textContent = `Player : ${playerChoice}`;
    computer.textContent = `Computer : ${choicesNumber}`;
    resultDisplay.textContent = result;

    resultDisplay.classList.remove("playerWin", "computerWin", "tie");

    if(result === "Player Wins"){
        resultDisplay.classList.add("playerWin");
        playerScore++;
    }else if(result === "Computer Wins"){
        resultDisplay.classList.add("computerWin");
        computerScore++;
    }else{
        resultDisplay.classList.add("tie");
        return;
    }

    playerScoreDisplay.textContent = `Player Score: ${playerScore}`;
    computerScoreDisplay.textContent = `Computer Score: ${computerScore}`;
}
