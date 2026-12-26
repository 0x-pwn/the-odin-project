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

