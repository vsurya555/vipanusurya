const giftSection = document.getElementById("giftSection");
const bookSection = document.getElementById("bookSection");
const book = document.getElementById("book");
const ring = document.getElementById("ring");
const music = document.getElementById("bgMusic");

/* 🎁 Open Gift */
function openGift(){
  document.querySelector(".gift-box").classList.add("open");

  setTimeout(()=>{
    giftSection.style.display="none";
    bookSection.style.display="block";
  },1000);
}

/* 📖 Open Book (Click + Swipe Support) */
book.addEventListener("click", ()=> {
  book.classList.toggle("open");
  music.play();
  setTimeout(()=> ring.classList.add("show"),1000);
});

let startX=0;
book.addEventListener("touchstart", e=>{
  startX=e.touches[0].clientX;
});
book.addEventListener("touchend", e=>{
  let endX=e.changedTouches[0].clientX;
  if(endX-startX>50){
    book.classList.add("open");
    music.play();
    setTimeout(()=> ring.classList.add("show"),1000);
  }
});

/* 🎆 Fireworks */
function celebrate(){
  startFireworks();
}

const canvas=document.getElementById("fireworks");
const ctx=canvas.getContext("2d");
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let particles=[];

function startFireworks(){
  setInterval(()=>{
    for(let i=0;i<100;i++){
      particles.push({
        x:canvas.width/2,
        y:canvas.height/2,
        radius:2,
        color:`hsl(${Math.random()*360},100%,50%)`,
        speedX:(Math.random()-0.5)*6,
        speedY:(Math.random()-0.5)*6
      });
    }
  },500);

  animate();
}

function animate(){
  ctx.fillStyle="rgba(0,0,0,0.2)";
  ctx.fillRect(0,0,canvas.width,canvas.height);

  particles.forEach((p,index)=>{
    p.x+=p.speedX;
    p.y+=p.speedY;
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.radius,0,Math.PI*2);
    ctx.fillStyle=p.color;
    ctx.fill();

    if(p.x<0||p.x>canvas.width||p.y<0||p.y>canvas.height){
      particles.splice(index,1);
    }
  });

  requestAnimationFrame(animate);
}
