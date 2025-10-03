let userScore = 0;
let compScore = 0;

let userScorePara = document.querySelector("#user-score");
let compScorePara =document.querySelector("#comp-score");

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const genCompChoice = () => {
   const options = ["rock","paper","scissors"];
   return options[Math.floor(Math.random()*3)];
};

const drawGame = () => {
    console.log("Game was draw");
    msg.innerText = "Game draw!";
};

const showWinner = (userWin) => {
   if (userWin) {
     userScore++;
     userScorePara.innerText=userScore;
     msg.innerText = "You win!";
   } else {
     compScore++;
     compScorePara.innerText=compScore;
     msg.innerText = "You lose!";
   }
};

const playGame = (userChoice) => {
    console.log("user choice =", userChoice);

    const comp_choice = genCompChoice();
    console.log("comp choice =", comp_choice);

    if (userChoice === comp_choice) {
        drawGame();
        return; // ✅ don’t call showWinner after a draw
    }

    let userWin;
    if (userChoice === "rock") {
        userWin = comp_choice === "scissors";
    } else if (userChoice === "paper") {
        userWin = comp_choice === "rock";
    } else if (userChoice === "scissors") {
        userWin = comp_choice === "paper";
    }

    showWinner(userWin);
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const choiceID = choice.getAttribute("id");
        console.log("choice was clicked", choiceID);
        playGame(choiceID);
    });
});
