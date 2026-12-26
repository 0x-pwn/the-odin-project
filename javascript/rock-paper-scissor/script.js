function getcomputershoice() {
    const choice = [ "rock", "paper", "scissor" ];
    const random = choice[Math.floor(Math.random() * choice.length)]
    console.log(random);
    return random;
}


