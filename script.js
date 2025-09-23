//Computer logic 
// have a function getComputerChoice
// function will return random 3 string values rock paper scissor 

function getComputerChoice (computerChoice) {
    let randomnumber = Math.floor(Math.random() * 3) 
    if (randomnumber === 0) {
        return "rock"
    } else if (randomnumber === 1) {
        return "paper"
    } else {
        return "scissors"
    }  
}


// Track score
// global variable humanScore and computerScore for track each score
// initial of variable is zero 

let humanScore = 0;
let computerScore = 0;


//3 button, with event listener to each button calling playRound with correct playerSelection 
const buttons = document.querySelectorAll ("button");

buttons.forEach ((btn) => {

btn.addEventListener ("click", (e) => {
  let humanChoice

  switch (e.target.className) {
    case "rock":
        humanChoice = "rock";
        break;
    case "paper":
        humanChoice = "paper";
        break;
    case "scissors":
        humanChoice = "scissors";
        break;    
  
}
  let computerChoice = getComputerChoice();
  playRound(humanChoice, computerChoice)
})
})


//Code for entire game 
// declare each round's score and a winner after 5 round
  
function playRound(humanChoice, computerChoice) {
  let roundResult ="";

  if (humanChoice === computerChoice) {
    roundResult = "Tie, no one wins"
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") || 
    (humanChoice === "paper" && computerChoice === "rock") || 
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++; 
    roundResult = `You Win! ${humanChoice} beats ${computerChoice}`;
  } else {
    computerScore ++
    roundResult = `You Lose! ${computerChoice} beats ${humanChoice}`;
  }

  let overallResult = ""
  if (humanScore === 5 ) {
    overallResult = "You won!";
    humanScore = 0;
    computerScore = 0;
  } else if (computerScore === 5) {
    overallResult = "You lost!";
    humanScore = 0;
    computerScore = 0;
  }
 
const result = document.querySelector ("#scoreBoard");
const resultDetail = document.createElement ("p")   
resultDetail.textContent = `
Human Choice: ${humanChoice}, Computer Choice: ${computerChoice}, ${roundResult}, 
Your Score: ${humanScore}, Computer Score: ${computerScore}, 
${overallResult}
`
result.appendChild (resultDetail)

}

