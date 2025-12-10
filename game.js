/* ============================
   script.js - Game Edukasi Anak (FINAL 5 SOAL)
============================ */

/* ----------------------
   BACKSOUND & ICON
---------------------- */
const bgm = document.getElementById?.('bgm');
const soundIcon = document.getElementById?.('sound-icon');

const clickSound = new Audio('assets/audio/klik.wav');
const correctSound = new Audio('assets/audio/correct.wav');
const wrongSound = new Audio('assets/audio/wrong.wav');

/* Preload icon */
const preloadIcons = () => {
    ["assets/icons/sound-on.png", "assets/icons/sound-off.png"].forEach(src => {
        const img = new Image();
        img.src = src;
    });
};
preloadIcons();

function toggleSound() {
    if (!bgm || !soundIcon) return;
    clickSound.play();

    if (bgm.paused) {
        bgm.play().catch(() => {});
        soundIcon.src = 'assets/icons/sound-on.png';
    } else {
        bgm.pause();
        soundIcon.src = 'assets/icons/sound-off.png';
    }
}

/* ----------------------
   GAME – 5 SOAL
---------------------- */
const questions = [
    { img: "assets/img/Sklepon.png", text: "Berapa jumlah klepon?", correct: 5 },
    { img: "assets/img/Sonde.png", text: "Berapa jumlah onde?", correct: 4 },
    { img: "assets/img/Slemper.png", text: "Berapa jumlah lemper?", correct: 6 },
    { img: "assets/img/Sputu.png", text: "Berapa jumlah putu?", correct: 3 },
    { img: "assets/img/Slapis.png", text: "Berapa jumlah lapis?", correct: 2 }
];

/* Preload gambar soal */
questions.forEach(q => {
    const img = new Image();
    img.src = q.img;
});

let currentQ = 0;
let stars = { 1: 0, 2: 0 };
const MAX_STARS = 3;

/* ----------------------
   LOAD QUESTION
---------------------- */
function loadQuestion() {
    const container = document.getElementById("food-container");
    const qEl = document.querySelector(".question");
    const q = questions[currentQ];

    // Hapus gambar sebelumnya
    container.innerHTML = "";

    // Buat gambar sesuai jumlah correct
    for (let i = 0; i < q.correct; i++) {
        const img = document.createElement("img");
        img.src = q.img;
        img.alt = q.text;
        img.className = "food-img-single"; // CSS baru untuk tiap gambar
        container.appendChild(img);
    }

    // Teks pertanyaan
    qEl.textContent = q.text;

    clearFlash();
}


/* ----------------------
   UPDATE BINTANG
---------------------- */
function updateStarsUI() {
    const s1 = document.getElementById("stars1");
    const s2 = document.getElementById("stars2");

    s1.innerHTML = "";
    for (let i = 0; i < stars[1]; i++) s1.innerHTML += `<img src="assets/icons/star.png">`;

    s2.innerHTML = "";
    for (let i = 0; i < stars[2]; i++) s2.innerHTML += `<img src="assets/icons/star.png">`;
}

/* ----------------------
   PLAYER ANSWER
---------------------- */
function answer(player, num) {
    clickSound.play();
    const q = questions[currentQ];

    if (num === q.correct) {
        correctSound.play();

        if (stars[player] < MAX_STARS) stars[player]++;
        updateStarsUI();

        // Cek apakah ada player yg sudah 3 bintang → langsung selesai
        if (stars[1] === MAX_STARS || stars[2] === MAX_STARS) {
            setTimeout(showFinish, 500);
            return;
        }

        setTimeout(() => {
            currentQ++;
            // Jika soal terakhir tetap lanjut → baru selesai
            if (currentQ >= questions.length) {
                showFinish();
            } else {
                loadQuestion();
            }
        }, 700);

    } else {
        wrongSound.play();
        flashWrong();
    }
}


/* ----------------------
   WRONG EFFECT
---------------------- */
function flashWrong() {
    const area = document.querySelector(".game-area");
    area.classList.add("shake");
    setTimeout(() => area.classList.remove("shake"), 500);
}

function clearFlash() {
    document.querySelector(".game-area").classList.remove("shake");
}

/* ----------------------
   FINISH SCREEN
---------------------- */
function showFinish() {
    const area = document.querySelector(".game-area");
    
    let winner = "Seri!";
    if (stars[1] > stars[2]) winner = "Pemain 1 Menang!";
    else if (stars[2] > stars[1]) winner = "Pemain 2 Menang!";

    area.innerHTML = `
        <h2>Permainan Selesai!</h2>
        <p>Skor P1: ${stars[1]} | Skor P2: ${stars[2]}</p>
        <h3>${winner}</h3>
        <button onclick="restartGame()">Main Lagi</button>
    `;
}

/* ----------------------
   RESTART GAME
---------------------- */
function restartGame() {
    currentQ = 0;
    stars = { 1: 0, 2: 0 };
    updateStarsUI();

    // Reset game area HTML
    const area = document.querySelector(".game-area");
    area.innerHTML = `
        <div id="food-container"></div>
        <h3 class="question"></h3>
    `;

    // Load soal pertama
    loadQuestion();
}

/* ----------------------
   INIT
---------------------- */
document.addEventListener("DOMContentLoaded", () => {
    if (soundIcon) soundIcon.src = "assets/icons/sound-on.png";

    if (document.querySelector(".game-area")) {
        updateStarsUI();
        loadQuestion();
    }
});