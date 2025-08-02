function getComputerChoice() {
  let x = Math.random();
  if (x > 0 && x <= 0.33) return "rock";
  else if (x > 0.33 && x <= 0.66) return "paper";
  else return "scissors";
}

function getHumanChoice() {
  a = prompt("ENTER YOUR CHOICE");
  return a;
}

let humanScore = 0;
let computerScore = 0;
let i = 0;

function playRound(humanChoice, computerChoice) {
  humanChoice = getHumanChoice().toLowerCase();
  computerChoice = getComputerChoice().toLowerCase();
  if (humanChoice == "rock" && computerChoice == "paper") {
    alert("computer won this round");
    computerScore++;
  } else if (humanChoice == "scissors" && computerChoice == "paper") {
    alert("you won this round");
    humanScore++;
  } else if (humanChoice == "rock" && computerChoice == "scissors") {
    alert("you won this round");
    humanScore++;
  } else if (humanChoice == "paper" && computerChoice == "rock") {
    alert("you won this round");
    humanScore++;
  } else if (humanChoice == "paper" && computerChoice == "scissors") {
    alert("computer won this round");
    computerScore++;
  } else if (humanChoice == "scissors" && computerChoice == "rock") {
    alert("computer won this round");
    computerScore++;
  } else {
    alert("wrong input / same selection ");
    i = i - 1;
  }
}

for (i = 0; i < 5; i++) {
  playRound();
}
if (computerScore > humanScore) alert("COMPUTER WON THE MATCH");
else alert("YOU WON THE MATCH");

document.getElementById("myscoredisplay").innerText = humanScore;
document.getElementById("computerscoredisplay").innerText = computerScore;

