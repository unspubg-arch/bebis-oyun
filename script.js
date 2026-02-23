let score=0;
let target=300;
let messageBox=document.getElementById("message");
let scoreBox=document.getElementById("score");
let finalScreen=document.getElementById("finalScreen");

function spawnItem(){
  if(score>=target){
    endGame();
    return;
  }

  let item=document.createElement("div");
  item.classList.add("item");

  let emoji;
  let points;

  if(score<75){
    emoji="💖";
    points=5;
  }
  else if(score<150){
    emoji="🧸";
    points=10;
  }
  else if(score<225){
    emoji="💋";
    points=15;
  }
  else{
    emoji="🥺";
    points=20;
  }

  item.innerHTML=emoji;
  item.style.left=Math.random()*90+"%";
  item.style.top=Math.random()*80+"%";

  item.onclick=()=>{
    score+=points;
    scoreBox.innerHTML="Puan: "+score;
    document.body.removeChild(item);

    if(score<75) showMessage("Seni seviyorum");
    else if(score<150) showMessage("İyi ki varsın");
    else if(score<225) showMessage("İyi ki benimlesin");
    else showMessage("Beni affeder misin");
  }

  document.body.appendChild(item);

  setTimeout(()=>{
    if(document.body.contains(item)){
      document.body.removeChild(item);
    }
  },1500);
}

function showMessage(text){
  messageBox.innerHTML=text;
  setTimeout(()=>{messageBox.innerHTML="";},800);
}

function endGame(){
  finalScreen.style.display="block";
  scoreBox.style.display="none";
  messageBox.style.display="none";
}

window.addEventListener("devicemotion",function(event){
  let speed=Math.abs(event.accelerationIncludingGravity.x)
           +Math.abs(event.accelerationIncludingGravity.y)
           +Math.abs(event.accelerationIncludingGravity.z);

  if(finalScreen.style.display==="block" && speed>20){
    for(let i=0;i<Math.floor(speed);i++){
      createHeart();
    }
  }
});

function createHeart(){
  let heart=document.createElement("div");
  heart.classList.add("heartRain");
  heart.innerHTML="💖";
  heart.style.left=Math.random()*100+"%";
  document.body.appendChild(heart);
  setTimeout(()=>{heart.remove();},3000);
}

setInterval(spawnItem,800);
