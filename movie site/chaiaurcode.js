let submit=document.querySelector('#subt');
const user=document.querySelector('#guessField');
const gusses=document.querySelector('.guesses');
const remaning=document.querySelector('.lastResult');
const loworhigh=document.querySelector('.lowOrHi');
const starover=document.querySelector('.resultParas');
const p=document.createElement('p');

let number=parseInt(Math.random()*100);
console.log(number);

let  prevguess=[];
let numguess=1;
let playgame=true;

if(playgame){
    submit.addEventListener('click',function(e){
    e.preventDefault();
        let guess=parseInt(user.value);
        console.log(guess);
        validateguess(guess);
    })
}

function  validateguess(guess){
if(isNaN(guess)){
    alert('please a enter a vlaid number');
}else if(guess<1){
    alert('please a number greater than 1');
}else if(guess>100){
    alert('please a number less than 100');
}else{
    prevguess.push(guess);
    if(numguess===11){
        displayguess(guess);
        displaymessage(`game over the number was ${number}`);
        endgame();
    }else{
        displayguess(guess);
        checkguess(guess);
    }
}
}

function checkguess(guess){
 if(guess===number){
    displaymessage(`congrats you gussed correct`);
    endgame();
 }else if(guess<number){
    displaymessage(`less than number`);
 }else if(guess>number){
    displaymessage(`greaterthan random number`);
 }
}

function displayguess(guess){
  user.value=``;
  gusses.innerHTML +=`${guess} ,`;  
  numguess++;
  remaning.innerHTML =`${11-numguess}`;
}

function displaymessage(message){
 loworhigh.innerHTML=`<h2>${message}</h2>`;

}
function endgame(){
  numguess=1;
  prevguess.pop
}
function restartgame(){
 
}
