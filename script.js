const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let board = ["","","","","","","","",""];
let gameOver = false;

const winPatterns = [
 [0,1,2],[3,4,5],[6,7,8],
 [0,3,6],[1,4,7],[2,5,8],
 [0,4,8],[2,4,6]
];

cells.forEach(cell=>{
    cell.addEventListener("click",playerMove);
});

function playerMove(){

    const index = this.dataset.index;

    if(board[index]!=="" || gameOver)
        return;

    board[index]="X";
    this.textContent="X";

    if(checkWinner("X")){
        statusText.textContent="🎉 You Win!";
        gameOver=true;
        return;
    }

    if(boardFull()){
        statusText.textContent="🤝 Draw!";
        gameOver=true;
        return;
    }

    setTimeout(aiMove,500);
}

function aiMove(){

    let bestMove=getBestMove();

    board[bestMove]="O";
    cells[bestMove].textContent="O";

    if(checkWinner("O")){
        statusText.textContent="🤖 AI Wins!";
        gameOver=true;
        return;
    }

    if(boardFull()){
        statusText.textContent="🤝 Draw!";
        gameOver=true;
        return;
    }
}

function getBestMove(){

    for(let i=0;i<9;i++){
        if(board[i]===""){
            board[i]="O";

            if(checkWinner("O")){
                board[i]="";
                return i;
            }

            board[i]="";
        }
    }

    for(let i=0;i<9;i++){
        if(board[i]===""){
            board[i]="X";

            if(checkWinner("X")){
                board[i]="";
                return i;
            }

            board[i]="";
        }
    }

    if(board[4]==="")
        return 4;

    let corners=[0,2,6,8];

    for(let c of corners){
        if(board[c]==="")
            return c;
    }

    let empty=[];

    for(let i=0;i<9;i++){
        if(board[i]==="")
            empty.push(i);
    }

    return empty[Math.floor(Math.random()*empty.length)];
}

function checkWinner(player){

    return winPatterns.some(pattern=>{
        return pattern.every(index=>{
            return board[index]===player;
        });
    });
}

function boardFull(){
    return board.every(cell=>cell!=="");
}

function restartGame(){

    board=["","","","","","","","",""];
    gameOver=false;

    cells.forEach(cell=>{
        cell.textContent="";
    });

    statusText.textContent="Your Turn (X)";
}