const screens = [...document.querySelectorAll(".screen")];
const show = id => {
  screens.forEach(s => s.classList.toggle("active", s.id === id));
  window.scrollTo({top:0,behavior:"smooth"});
};

document.getElementById("yesBtn").addEventListener("click", () => show("letter"));

const noBtn = document.getElementById("noBtn");
const tease = document.getElementById("tease");
const messages = [
  "Nice try 😭",
  "You can't escape this.",
  "The NO button is suspiciously unavailable.",
  "Just click YES already 😭❤️"
];
let attempts = 0;
noBtn.addEventListener("mouseenter", () => {
  if (window.innerWidth > 700) {
    noBtn.style.transform = `translate(${(Math.random()*180)-90}px, ${(Math.random()*100)-50}px)`;
  }
});
noBtn.addEventListener("click", () => {
  tease.textContent = messages[attempts++ % messages.length];
  noBtn.style.transform = "translateX(0)";
});

document.querySelectorAll("[data-next]").forEach(btn => {
  btn.addEventListener("click", () => show(btn.dataset.next));
});

document.getElementById("confettiBtn").addEventListener("click", () => {
  const box = document.getElementById("confetti");
  box.innerHTML = "";
  for(let i=0;i<80;i++){
    const p = document.createElement("span");
    p.className = "piece";
    p.style.left = Math.random()*100 + "vw";
    p.style.animationDelay = Math.random()*.5 + "s";
    p.style.transform = `rotate(${Math.random()*360}deg)`;
    box.appendChild(p);
  }
  setTimeout(()=>box.innerHTML="",2800);
});
