/* ----------------------
   BACKSOUND & ICON
---------------------- */
const bgm = document.getElementById?.('bgm');
const soundIcon = document.getElementById?.('sound-icon');

const clickSound = new Audio('assets/audio/klik.wav');
const correctSound = new Audio('assets/audio/correct.wav');
const wrongSound = new Audio('assets/audio/wrong.wav');

/* ----- FIX: Preload icon agar tidak muncul terlambat ----- */
const preloadIcons = () => {
    const on = new Image();
    on.src = "assets/icons/sound-on.png";

    const off = new Image();
    off.src = "assets/icons/sound-off.png";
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

