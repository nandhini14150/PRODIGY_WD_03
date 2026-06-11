let current="X";
let board=["","","","","","","","",""];

const win=[
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

function play(cell,index){

if(board[index]!=""){
return;
}

board[index]=current;
cell.innerHTML=current;

if(checkWinner()){
document.getElementById(
"status"
).innerHTML=
current+" Wins!";
return;
}

if(!board.includes("")){
document.getElementById(
"status"
).innerHTML="Draw!";
return;
}

current=current==="X"?"O":"X";

document.getElementById(
"status"
).innerHTML=
"Player "+current+" Turn";
}

function checkWinner(){

for(let c of win){

let[a,b,d]=c;

if(
board[a] &&
board[a]===board[b] &&
board[a]===board[d]
){
return true;
}
}

return false;
}

function restart(){

board=["","","","","","","","",""];

document
.querySelectorAll(".cell")
.forEach(x=>x.innerHTML="");

current="X";

document.getElementById(
"status"
).innerHTML=
"Player X Turn";
}