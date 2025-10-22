let boxes=document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turn0 = true;
const winpattern=[ [0,1,2],
                   [3,4,5],
                   [6,7,8],
                   [0,3,6],
                   [1,4,7],
                   [2,5,8],
                   [0,4,8],
                   [2,4,6] ];

    const resetGame=() =>{
        turn0= true;
        enableBoxes();
        msgContainer.classList.add("hide");
    } ;          

    boxes.forEach((box)=>{
    box.addEventListener("click", ()=> {
        // console.log("box was clicked");
        if (turn0){
            box.innerText="O";
            turn0= false;
        }

        else{
            box.innerText="X";
            turn0= true;
        }
        
        box.disabled=true;
        // let chech();
         check();
    });

});
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};

const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};
const showWinner=(winner)=>{
    msg.innerText=`congrates🥳, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const check=() => {
    for(let i of winpattern){
        // console.log(boxespattern[0], pattern[1], pattern[2]);
                    let pos_1=boxes[i[0]].innerText;
                    let pos_2=boxes[i[1]].innerText;
                    let pos_3=boxes[i[2]].innerText; 
        
    if (pos_1 !="" &&  pos_2 !="" && pos_3!=""){
        if(pos_1 ===pos_2 && pos_2===pos_3){
            console.log("winner" , pos_1);
            showWinner(pos_1);
        }
    }
   }
};
 newGameBtn.addEventListener("click", resetGame);
 resetBtn.addEventListener("click",resetGame);


