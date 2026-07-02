let xp=0;
let health=100;
let gold=50;
let Currentweapon=0;
let fighting;
let monsterHealth;
let inventory =["stick","dagger","sword"];

const button1= document.querySelector("#button1");
const button2= document.querySelector("#button2");
const button3= document.querySelector("#button3");
const text= document.querySelector("#text");
const xpText= document.querySelector("#xpText");
const healthText= document.querySelector("#healthText");
const goldText= document.querySelector("#goldText");
const monsterStats= document.querySelector("#monsterStats");
const monsterNameText= document.querySelector("#monsterName");
const monsterHealthText= document.querySelector("#monsterHealth");
const weapon=[
    {name:"stick",
    power:5},
    {
        name:"dagger",
        power:30
    },
    {name:"claw",
        power:50
    },
    {
        name:"sword",
        power:100
    }
];
const locations=[
    {
        name:"town square",
        "button text":["go to store","go to cave","fight dragon"],
        "button function":[gostore,gocave,fightdragon],
        "text":"you entered store"     },
        {
            name:"go store",
            "button text":["buy weapon","buy health","go to store"],
            "button function":[buyweapon,buyhealth,gotown],
            "text":"you went back"

        },
        {
            name:"cave",
            "button text":["fight slime","fight boss","go back"],
            "button function":[slime ,beast,gotown],
            "text":"you enetered cave"
        },
        {
            name:"fight",
            "button text":["attack","dodge","run"],
            "button function":[attack,dodge,gotown],
            "text":"ready to fightttt"
        },
        {
            name:"kill monster",
            "button text":["go town","go town","easter egg"],
            "button function":[gotown,gotown,easteregg],
            "text":"yessssss you killed the monster"  
        },
        {
            name:"restart",
            "button text":["restart","restart","restart"],
            "button function":[restart,restart,restart],
            "text":"you loose want to play again"
        },
        {
            name:"win",
            "button text":["restart","restart","easteregg"],
            "button function":[restart,restart,easteregg],
            "text":"you won want to play again"
        },
        {
            name:"easter egg",
            "button text":["2","8","go back"],
            "button function":[pick2,pick8,gotown],
            "text":"choose a number if it match you win otherwise fuck off"
        }
];
const monster=[
    {
        name:"slime",
        level:2,
        health:15
    },
    {
        name:"fanged Beast",
        level:8,
        health:60
    },
    {
        name:"dragon",
        level:20,
        health:300
    }
];




function buyhealth(){
    if(gold>=10){
        gold-=10 
    health+=10
    goldText.innerText=gold;
    healthText.innerText=health;
    }else{
        text.innerText="you do not have gold";
    }
}
function update(location){
    monsterStats.style.display="none";
    button1.innerText=location["button text"][0];
    button2.innerText=location["button text"][1];
    button3.innerText=location["button text"][2];
    button1.onclick=location["button function"][0];
    button2.onclick=location["button function"][1];
    button3.onclick=location["button function"][2];
    text.innerText=location.text;
}
function buyweapon(){
    if(Currentweapon< weapon.length-1){
    if(gold>=30){
        gold -=30;
    Currentweapon++;
    goldText.innerText=gold;
    let newWeapon=weapon[Currentweapon].name;
    text.innerText ="you now have weapon. "+newWeapon;
    inventory.push(newWeapon);
    text.innerText +="in your inventory you have  "+inventory;
    }else{
        text.innerText="you do not have gold";
    }
}else{
    text.innerText="you already have the most powerfull weapons";
    button2.innerText="sell weapon for 15 gold";
    button2.onclick=sellweapon;
}
}
function sellweapon(){
    if(inventory.length>=1){
        gold +=15;
        goldText.innerText=gold;
        let soldWeapon = inventory.shift();
         text.innerText = "you sold a " + soldWeapon;
         text.innerText += " inventory: " + inventory;
    }else{
        text.innerText="dont sell your only weapon"
    }
}

function gostore(){
   update(locations[1]);
}
function gotown(){
    update(locations[0]);

}
function gocave(){
    update(locations[2]);
}
function fightdragon(){
    console.log("sdvsrvrv");
}

function buygold(){
    console.log("ameer");
}
function buysilver(){

}
function fff(){

}
function slime(){
   fighting=0;
   gofight();
   
}
function beast(){
    fighting=1;
    gofight();
}
function dragon(){

}
function gofight(){
    update(locations[3]);
    monsterHealth=monster[fighting].health;
    monsterStats.style.display="block";
    monsterNameText.innerText = monster[fighting].name;
    monsterHealthText.innerText = monsterHealth;
}
function attack(){
    text.innerText = "The monster " + monster[fighting].name + " attacks. ";
    text.innerText += "You attack with your " + weapon[Currentweapon].name;
     
    if(ismonsterhit()){
        health -=getmonsterattackvalue(monster[fighting].level);
    } else{
        text.innerText="you misssss";
    }
    monsterHealth -= weapon[Currentweapon].power + Math.floor(Math.random() * xp) + 1;
    healthText.innerText=health;
    monsterHealthText.innerText = monsterHealth;
    if(health<=0){
        lose();
    }else if(monsterHealth<=0){
        if(fighting===2){
            wingame();
        }else{
            defeatedmonster();
        }
    }
}
function getmonsterattackvalue(level){
    let hit=(level*5)+(Math.floor(Math.random()+xp));
    return hit;
}
 function ismonsterhit(){
    return Math.random()>.2 || health<20;
 }
function dodge(){
     text.innerText="you dodge the attaack from  "+monster[fighting].name;
}
function defeatedmonster(){
    gold+=Math.floor(monster[fighting].level+6.7);
    xp +=monster[fighting].level;
     goldText.innerText=gold;
     xpText.innerText=xp;
     update(locations[4]);
}
function lose(){
    update(locations[5]);
}
function wingame(){
    update(locations[6]);
}
function restart(){
    xp=0;
    health=100;
    gold=50;
    Currentweapon=0;
    inventory=["stick"];
    goldText.innerText=gold;
    xpText.innerText=xp;
    healthText.innerText=health;
    gotown(); 

}
function easteregg(){
    update(locations[7]);
}
function pick2(){
    pick(2);
}
function pick8(){
    pick(8);
}
function pick(guess){
    let numbers=[];
    while(numbers.length<10){
        numbers.push(Math.floor(Math.random()*10+1));
    }
    text.innerText="you pick "+guess+"here are the random numbers:\n";
    for(let i=0;i<10;i++){
        text.innerText +=numbers[i]+"\n";
    }
    if(numbers.indexOf(guess)!==-1){
        text.innerText="rightttt you won 200gold";
        gold+=200;
        goldText.innerText =gold;
    }else{
        text.innerText +="wrong you loose 10 health";
        health -=10;
        healthText.innerText=health; 
        if(health ==0){
            lose();
        }
    }
}


update(locations[0]);
