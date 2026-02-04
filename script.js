const music = document.getElementById("bgMusic");
const box = document.getElementById("messageBox");
const textElement = document.getElementById("text");

const message = `Enik nine nthoram istham ahn enn engne express chynm enn enik arinjuda. Kazhinja 2-3 varsham aayittu enik ninte koode nadakkan bhayankara ishtam ahn. Ni ollappo njn bhayankara happy ahn.Pakshe last 1 yr enik bhayankara ishtamolla oru yr aarn karanm dhoore ahnellum ni ondallo and enik ath mathi.Ni ollappo enik vere bestfriend inte avishyam ondo muthumaniye...Ni pore..Ni alle oll enik nthum parayan..gossip adikkan.Enik last 2-3 yr aayittu olla ah ni lifelong venm(by the way practical aayittu chinthichallum enik ithe parayan ollu)<br>
I love You❤️`;

let index = 0;

function startLove() {
  // show message box
  box.style.display = "block";
  document.getElementById("playButton").style.display = "none";

  // force play music
  music.muted = false;
  music.volume = 0.9;
  music.loop = true;

  music.play().then(() => {
    console.log("Music started ❤️");
  }).catch(() => {
    alert("Please tap once more to allow music 💗");
  });

  // typing animation
  textElement.innerHTML = "";
  index = 0;
  typeText();
}

function typeText() {
  if (index < message.length) {
    textElement.innerHTML += message.charAt(index);
    index++;
    setTimeout(typeText, 45);
  }
}