/* ===============================
   1. CAROUSEL SLIDE (AUTO 3 DETIK)
================================ */
let index = 0;
const track = document.querySelector(".carousel-track");
const items = document.querySelectorAll(".carousel-item");
const total = items.length;

function slideNext() {
    index++;
    if (index >= total) index = 0;
    track.style.transform = `translateX(-${index * 100}%)`;
}

setInterval(slideNext, 3000);



/* ===============================
   2. DATA MAKANAN (POPUP EDUKASI)
================================ */
const foodData = {
    klepon: { 
        title: "Klepon", 
        text: "Klepon: bola ketan manis berisi gula merah.", 
        video: "assets/video/klepon.mp4", 
        audio: "assets/audio/klepon.mp3" 
    },
    onde: { 
        title: "Onde-onde", 
        text: "Onde-onde berlapis wijen dengan isian kacang hijau.", 
        video: "assets/video/onde.mp4", 
        audio: "assets/audio/onde.mp3" 
    },
    lemper: { 
        title: "Lemper", 
        text: "Lemper adalah ketan isi ayam yang dibungkus daun pisang.", 
        video: "assets/video/lemper.mp4", 
        audio: "assets/audio/lemper.mp3" 
    },
    lapis: { 
        title: "Lapis", 
        text: "Kue lapis terbuat dari lapisan warna-warni yang manis.", 
        video: "assets/video/lapis.mp4", 
        audio: "assets/audio/lapis.mp3" 
    },
    putu: { 
        title: "Putu", 
        text: "Kue putu berisi gula merah dan dikukus dalam bambu.", 
        video: "assets/video/putu.mp4", 
        audio: "assets/audio/putu.mp3" 
    },
    serabi: { 
        title: "Serabi", 
        text: "Serabi terbuat dari tepung beras dengan topping manis/gurih.", 
        video: "assets/video/serabi.mp4", 
        audio: "assets/audio/serabi.mp3" 
    }
};



/* ===============================
   3. POPUP FUNCTION
================================ */
const clickSound = new Audio("assets/audio/click.mp3");

function openInfo(id) {
    clickSound.play();

    const popup = document.getElementById("popup");
    const videoEl = document.getElementById("popup-video");
    const title = document.getElementById("popup-title");
    const text = document.getElementById("popup-text");
    const audioEl = document.getElementById("food-audio");

    const data = foodData[id];
    if (!data) return;

    // GANTI DARI IMG → VIDEO
    videoEl.src = data.video;
    videoEl.load();
    videoEl.play().catch(() => {});

    title.textContent = data.title;
    text.textContent = data.text;

    audioEl.src = data.audio;
    audioEl.load();
    audioEl.play().catch(() => {});

    popup.classList.remove("hidden");
}

function closeInfo() {
    clickSound.play();

    const popup = document.getElementById("popup");
    const videoEl = document.getElementById("popup-video");
    const audioEl = document.getElementById("food-audio");

    // stop video
    videoEl.pause();
    videoEl.currentTime = 0;

    // stop audio
    audioEl.pause();
    audioEl.currentTime = 0;

    popup.classList.add("hidden");
}
