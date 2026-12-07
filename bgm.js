const bgm = document.querySelector('#bgm');
const bgmToggle = document.querySelector('#bgm-toggle');
let soundEnabled = true;

function playBgm() {
  // If autoplay is blocked, the first page click can start playback.
  bgm.play().catch(() => {});
}

const bgmControls = document.querySelector('#bgm-controls');
const bgmVolume = document.querySelector('#bgm-volume');
bgm.volume = bgmVolume.valueAsNumber / 100;
bgmVolume.addEventListener('input', () => {
  bgm.volume = bgmVolume.valueAsNumber / 100;
});
bgmControls.hidden = false;
bgmToggle.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  bgmToggle.textContent = soundEnabled ? '音 ON' : '音 OFF';
  bgmToggle.setAttribute('aria-pressed', String(soundEnabled));
  if (soundEnabled) {
    playBgm();
  } else {
    bgm.pause();
  }
});

document.addEventListener('click', (event) => {
  if (soundEnabled && bgm.paused && !bgmToggle.contains(event.target)) {
    playBgm();
  }
});

playBgm();
