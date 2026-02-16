

function getComputerChoice(){
    let number = Math.random();

    if (number <= 0.33) {
     return ("rock");

}

    else if (number <= 0.66) {
       return ("paper");
    
} else {
    return ("scissors");
  }
}


function getHumanChoice() {
    let choice = prompt("rock, paper, scissors");
        return choice;
    
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if(humanChoice === "rock" && computerChoice === "scissors") {
        console.log("You win, Rock beats Scissors");
        humanScore++;
    }else if(humanChoice === "rock" && computerChoice === "paper") {
        console.log("You loose, paper beats rock");
        computerScore++;
    }else if(humanChoice === "paper" && computerChoice === "rock") {
        console.log("You win, paper beats rock");
        humanScore++;   
    }else if(humanChoice === "paper" && computerChoice === "scissors") {
        console.log("You loose, scissors beat paper");
        computerScore++;
    }else if(humanChoice === "scissors" && computerChoice === "paper") {
        console.log("You win, scissors beat paper");
        humanScore++;
    }else if(humanChoice === "scissors" && computerChoice === "rock") {
        console.log("You loose , rocks beats scissors");
        computerScore++;
    } else {
        console.log("It's a tie!");
    }
    }



function playGame() {
playRound(getHumanChoice(), getComputerChoice());
playRound(getHumanChoice(), getComputerChoice());
playRound(getHumanChoice(), getComputerChoice());
playRound(getHumanChoice(), getComputerChoice());
playRound(getHumanChoice(), getComputerChoice());


if (humanScore > computerScore) {
    console.log("Human WINS")

} else if (humanScore < computerScore) {
    console.log("computer WINS");
} else {
    console.log("It's a draw");
}
}

playGame();

