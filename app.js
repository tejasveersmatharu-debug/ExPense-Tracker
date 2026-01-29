let boxes = document.querySelectorAll(".box"); 
let reset_btn = document.querySelector("#reset_button");
const new_game_button = document.querySelector("#newbtn");
const msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turn_o = true //player 0;
const win_pattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 6, 8],
    [0, 4, 8],
    [2, 4, 6]
]

const reset_game = () => {
    turn_o = true;
    enableBoxes();
    msgcontainer.classList.add( "hide");

}

boxes.forEach((box) => {
    box.visited = false;
})

const enableBoxes = () => {
    for(let box of boxes){
            box.disabled = false;
            box.innerText = "";
    }
};
const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}

console.log(boxes); 
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked!");
        
        if(turn_o){
        box.innerText = "O";
        turn_o = false;
        }else{
        box.innerText = "X";
        turn_o = true;
        }
        box.disabled = true; 
        check_winner();
        
    })
});

const showwinner = (winner) => {
    msg.innerText = `🎉🎉 Congratulations! 🎉🎉\nThe Winner is ${winner}🎉`;
    msgcontainer.classList.remove("hide");
}

const check_winner = () => {
    for(pattern of win_pattern){
        let val1 = boxes[pattern[0]].innerText;
        let val2 = boxes[pattern[1]].innerText;
        let val3 = boxes[pattern[2]].innerText;
        if(val1 != "" && val2 != "" && val3 != ""){
            if(val1 == val2 && val1 == val3){
                console.log("winner", val1);
                showwinner(val1);
                disableBoxes(); 
            }
        }

    }
}



new_game_button.addEventListener("click", reset_game);
reset_btn.addEventListener("click", reset_game);