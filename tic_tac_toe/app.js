let boxes=document.querySelectorAll(".box");
let turn0=true;
console.log("turn0");


const winPattern = [[0,1,2],[0,4,8],[0,3,6],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[2,4,6],
];
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicekd");
        if(turn0){
            box.innerText="O";
            console.log("O");
            turn0=false;
        }
        else{
            box.innerText="X";
            turn0=true;
        }
        box.disabled=true;
        checkWinner();


    });
});
const resetBtn = document.querySelector("#resetBtn");

resetBtn.addEventListener("click", ()=>{
  boxes.forEach((box)=>{
    box.innerText = "";
    box.disabled = false;
  });
  turn0 = true; // reset turn
  console.log("Game reset");
});


const checkWinner=()=>{
    for(let pattern of winPattern){
        
        let pos1Val= boxes[pattern[0]].innerText;
        let pos2Val= boxes[pattern[1]].innerText;
        let pos3Val= boxes[pattern[2]].innerText;

        if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
            if(pos1Val==pos2Val && pos2Val==pos3Val)
                console.log("winner")
        }

    }
}