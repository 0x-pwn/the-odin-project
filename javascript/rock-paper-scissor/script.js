function getcomputerschoice() {
    const choice = [ "rock", "paper", "scissor" ];
    const random = choice[Math.floor(Math.random() * choice.length)]
    let computerschoice = random;
    return computerschoice;
}


function getHumanChoice() {

    let humanchoice = prompt("Enter your choice: rock, paper, or scissor");
    console.log(humanchoice);
    return humanchoice.toLowerCase();

}

function playRound(humanChoice, computerschoice) {

if (humanChoice === computerschoice) {
    result = "It's a tie!";
    return result;
}

if (humanChoice === "rock" && computerschoice === "scissor") {
    result = "You Won Rock Beats Scissor";
    humanscore = humanscore+1;
    return result;
}

if (humanChoice === "scissor" && computerschoice === "rock") {
    result = "Computer Won - Rock beats Scissor";
    computerscore = computerscore + 1;
    return result;

}

if (humanChoice === "paper" && computerschoice === "rock") {
    result = "You Won Paper Beats Rock";
    humanscore = humanscore+1;
    return result;
}

if (humanChoice === "rock" && computerschoice === "paper") {
    result = "Computer Won - Paper beats Rock";
    computerscore = computerscore + 1;
    return result;
}

if (humanChoice === "scissor" && computerschoice === "paper") {
    result = "You Won Scissor Beats Paper";
    humanscore = humanscore+1;
    return result;
}

if (humanChoice === "paper" && computerschoice === "scissor") {
    result = "Computer Won - Scissor beats Paper";
    computerscore = computerscore + 1;
    return result;
}
}

function playGame() {

if (humanscore==5) {
    console.log("You Won the Game");
    return;
}

else if (computerscore==5) {
    console.log("Computer Won the Game");
    return;
}

console.log("Your Score: " + humanscore);
console.log("Computer Score: " + computerscore);

let computerschoice= getcomputerschoice();
let humanChoice = getHumanChoice();

let result = playRound(humanChoice, computerschoice);

console.log(result);

playGame()

}

let humanscore = 0;
let computerscore = 0;