let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let msg = document.querySelector("#msg");
let newGame = document.querySelector("#newgame");
let msgBox = document.querySelector(".msgbox");
let turnO = true;// X and O;
let count = 0;
let sO = new Audio("O.mp3");
let sX = new Audio("X.mp3");
const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];



boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log(count);
        if (turnO) {
            box.innerText = "O";
            turnO = false;
            sO.currentTime = 0;
            sO.play();
        } else {
            box.innerText = "X";
            turnO = true;
            sX.currentTime = 0;
            sX.play();
        }
        box.disabled = true;
        checkWinptn();
        count+=1;
        drawgame();
        

    });
});

const resetGame=()=>{
    enableboxes();
    turnO = true;
    count=0;
    msgBox.classList.add("hide");
  //seee hesr

};
const  drawgame =()=>{
    if (checkWinptn && count == 9){
    msg.innerText=`Game is draw ! click new game `;
    msgBox.classList.remove("hide");

    }return;
    

}





const disableboxes =()=>{
    for(let box of boxes){
        box.disabled = true;
    };
};
const enableboxes =()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText="";
    };
};
const win=(winner)=>{
    msg.innerText=`Congratulations! The winner is ${winner} `;
    msgBox.classList.remove("hide");
    disableboxes();
    count=0;
    

    
}

const checkWinptn = () => {
    for (let pattern of winPatterns) {
        let p1 = boxes[pattern[0]].innerText;
        let p2 = boxes[pattern[1]].innerText;
        let p3 = boxes[pattern[2]].innerText;

        if (p1 != "" && p2 != "" && p3 != "") {
            if (p1 === p2 && p2 === p3 && p3 === p1) {
                console.log("winner!");
                win(p1);
                return true;

                
                
                


            }
                
            
            
        };
        
       

    }; 
    
    return false;
};

newGame.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);

