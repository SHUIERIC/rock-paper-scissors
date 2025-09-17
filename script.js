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

//Human choice
// function getHumanChoice to return user input
// prompt to user input, assume user always input a valid choice, ignore re-prompting
// have this case insensitive to accept all variation of rock paper scissors


function getHumanChoice () {
   let userChoice = prompt("Rock, paper or scissors?").toLowerCase()
    return userChoice
}

// Track score
// global variable humanScore and computerScore for track each score
// initial of variable is zero 

let humanScore = 0;
let computerScore = 0;


//Play a single round
// function playRound with 2 parameter humanChoice and computerChoice to check win or lose
//display string for winner such as "You lose! Paper beats Rock"
// having humanScore and computerScore increment based on round winner



let humanChoice = getHumanChoice ();
let computerChoice = getComputerChoice ()


//Code for entire game 
// function playGame to call playGround 5 times
// declare winner at the end of each round

function playGame () {
  function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    console.log ("Tie, no one wins") 
  } else if (humanChoice === "rock" && computerChoice === "scissors") {
     humanScore++;
    console.log("You win. Rock beats scissors.")
  } else if (humanChoice === "paper" && computerChoice === "rock") {
    humanScore++;
    console.log("You win. Paper beats rock.")
  } else if (humanChoice === "scissors" && computerChoice === "paper") {
     humanScore++;
    console.log("You win. Scissors beats paper.")
  } else if (humanChoice === "rock" && computerChoice === "paper") {
    computerScore++;
    console.log("You lose. Paper beats Rock.")
  } else if (humanChoice === "paper" && computerChoice === "scissors") {
    computerScore++;
    console.log("You lose. Scissors beats paper.")
  } else if (humanChoice === "scissors" && computerChoice === "rock") {
    computerScore++;
    console.log("You lose. Rock beats scissors.")
  }
}

playRound(getHumanChoice(),getComputerChoice());
playRound(getHumanChoice(),getComputerChoice());
playRound(getHumanChoice(),getComputerChoice());
playRound(getHumanChoice(),getComputerChoice());
playRound(getHumanChoice(),getComputerChoice());

if (humanScore > computerScore) {
  console.log ("You Win")
} else if (humanScore < computerScore) {
  console.log ("You Lose")
} else if (humanScore === computerScore) {
  console.log ("Tie") 
}
}


playGame()