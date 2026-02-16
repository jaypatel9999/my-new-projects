let choices = document.querySelectorAll(".choice");
let youS =0;
let comS=0;
let clickSound = new Audio("click.mp3");

// for user choice and    hole game
choices.forEach((choice) => {
    choice.addEventListener("click", () => {

        clickSound.currentTime = 0; // restart sound
        clickSound.play();
        const userChoice = choice.getAttribute("id");
        const comChoice = comChoiceGen();
        msg.innerText="";
        playGame(userChoice, comChoice);
    }
    );
});

// for bot choice
const comChoiceGen = () => {
    let option = ["rock", "paper", "scissors"]
    let randomIndex = Math.floor(Math.random() * 3);
    
    return option[randomIndex];
};

// main game player
const playGame = (you, com) => {
    
    let userWin = true;
    console.log(you,"maruu");
    console.log(com);
    
    if (you === com) {
        drawGame(you);//draw
    } else {
        let userWin = true;
        if (you === "rock") {
            userWin = com === "paper" ? false : true;
        } else if (you === "paper") {                              //win and loss
            userWin = com === "scissors" ? false : true;
        } else if(you === "scissors"){
            userWin = com === "rock" ? false : true;
        }
        showWin(userWin,you,com);
    }
};

// its for draw game
const drawGame = (com) => {
    msg.innerText = `GAME DRAW🙃!!  you & bot choices  : ${com}`;
    msg.style.backgroundColor = "black";

}


// showing game winner
const showWin=(userWin,you,com)=>{
    if (userWin === true){
        msg.innerText=`you win 🤩 !! your ${you} beats  ${com}`;
        msg.style.backgroundColor = "green";
        youS++;
        youScore.innerText =youS;

    }else{
        msg.innerText=`you lost😞. ${com}  beats your ${you}`;
        msg.style.backgroundColor = "red";
        comS ++;
        comScore.innerText =comS;

    }
}