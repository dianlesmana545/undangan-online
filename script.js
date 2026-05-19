// AOS
AOS.init({
  duration: 1400,
  once: false,
  offset: 120,
  easing: 'ease-in-out',
});

// MUSIC
const music = document.getElementById("music");

// PRELOAD
window.addEventListener("load", () => {

  music.volume = 0.7;

});

// OPEN INVITATION
function openInvitation(){

  // play music
  music.play();

  const hero = document.getElementById("hero");

  // fade out hero
  hero.style.opacity = "0";

  setTimeout(() => {

    // hide hero
    hero.style.display = "none";

    // show content
    document.getElementById("main-content").style.display = "block";

    // show music button
    document.querySelector(".music-btn").classList.add("show");

    // scroll top
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }, 800);

}

// TOGGLE MUSIC
function toggleMusic(){

  if(music.paused){

    music.play();

  }else{

    music.pause();

  }

}

// COUNTDOWN
const targetDate = new Date("July 20, 2028 08:00:00").getTime();

setInterval(() => {

  const now = new Date().getTime();

  const distance = targetDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) /
    (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) /
    (1000 * 60)
  );

  const seconds = Math.floor(
    (distance % (1000 * 60)) / 1000
  );

  document.getElementById("days").innerHTML = days;
  document.getElementById("hours").innerHTML = hours;
  document.getElementById("minutes").innerHTML = minutes;
  document.getElementById("seconds").innerHTML = seconds;

}, 1000);

// COPY REKENING
function copyRekening(){

  const rekening =
    document.getElementById("rekening").innerText;

  navigator.clipboard.writeText(rekening);

  alert("Nomor rekening berhasil disalin");

}

// NAMA TAMU DARI URL
const urlParams = new URLSearchParams(
  window.location.search
);

const guestName = urlParams.get("to");

const guestElement =
  document.getElementById("guest");

if(guestName){

  guestElement.innerHTML =
    decodeURIComponent(guestName);

}else{

  guestElement.innerHTML =
    "Bapak / Ibu / Saudara";

}