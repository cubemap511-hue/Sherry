const bgm = document.querySelector('#bgm');
const bgmToggle = document.querySelector('#bgm-toggle');
let soundRequested = true;

function updateBgmButton() {
  const playing = !bgm.paused && !bgm.error;
  bgmToggle.textContent = playing ? '音 ON' : '音 OFF';
  bgmToggle.setAttribute('aria-pressed', String(playing));
}

function playBgm() {
  bgm.play().catch(updateBgmButton);
}

for (const event of ['play', 'pause', 'error']) {
  bgm.addEventListener(event, updateBgmButton);
}

bgmToggle.hidden = false;
bgmToggle.addEventListener('click', () => {
  soundRequested = bgm.paused;
  if (soundRequested) {
    playBgm();
  } else {
    bgm.pause();
  }
});

document.querySelector('#open').addEventListener('click', () => {
  if (soundRequested && bgm.paused) {
    playBgm();
  }
});

playBgm();
