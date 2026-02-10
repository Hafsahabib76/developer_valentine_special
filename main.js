const message = [
"// Single Developer Edition",
  "if (you === 'single') {",
  "   console.log('Same here 🥲');",
  "}",
  "",
  "💖 Be My Valentine? 💖",
  "",
  
];

let line = 0;
let char = 0;
const speed = 70;
const textDiv = document.getElementById("text");

function type() {
  if (line < message.length) {
    if (char < message[line].length) {
      textDiv.innerHTML += message[line][char++];
      setTimeout(type, speed);
    } else {
      textDiv.innerHTML += "<br/>";
      line++;
      char = 0;
      setTimeout(type, 300);
      // Show button container when typing is done
      if (line === message.length) {
        document.getElementById("btnContainer").style.display = 'block';
      }
    }
  }
  
}
type();

/* Floating hearts */
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (4 + Math.random() * 3) + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}
setInterval(createHeart, 300);

/* YES button */
document.getElementById("yesBtn").onclick = () => {
  document.getElementById("gifContainer").style.display = "flex";
};

/* NO button logic */
const noBtn = document.getElementById("noBtn");

function moveNoButton() {
  const btnWidth = noBtn.offsetWidth;
  const btnHeight = noBtn.offsetHeight;
  const padding = 20;

  const maxX = window.innerWidth - btnWidth - padding;
  const maxY = window.innerHeight - btnHeight - padding;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.position = "fixed";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

noBtn.addEventListener("mouseenter", moveNoButton);
