const button = document.getElementById('surpriseBtn');
const message = document.getElementById('surpriseMessage');
button.addEventListener('click', () => {
  const opening = message.hidden;
  message.hidden = !opening;
  button.textContent = opening ? 'aku sayang kamu ♡' : 'buka kejutan kecil ♡';
  if (opening) {
    const symbols = ['♡', '✧', '♥', '✿'];
    for (let i = 0; i < 28; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti';
      piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.animationDelay = Math.random() * 1.2 + 's';
      piece.style.color = ['#c77f8d', '#e1aeb0', '#9c7379'][i % 3];
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 4500);
    }
  }
});



// Soft original piano instrumental for Haura.
const musicBtn = document.getElementById('musicBtn');
const musicLabel = document.getElementById('musicLabel');
const birthdayMusic = document.getElementById('birthdayMusic');

musicBtn.addEventListener('click', async () => {
  if (birthdayMusic.paused) {
    try {
      await birthdayMusic.play();
      musicBtn.classList.add('is-playing');
      musicBtn.setAttribute('aria-pressed', 'true');
      musicLabel.textContent = 'lagu sedang diputar · jeda musik';
    } catch (error) {
      musicLabel.textContent = 'tekan sekali lagi untuk memutar lagu';
    }
  } else {
    birthdayMusic.pause();
    musicBtn.classList.remove('is-playing');
    musicBtn.setAttribute('aria-pressed', 'false');
    musicLabel.textContent = 'putar lagi melodi untuk Sayang';
  }
});
birthdayMusic.addEventListener('ended', () => {
  musicBtn.classList.remove('is-playing');
  musicBtn.setAttribute('aria-pressed', 'false');
  musicLabel.textContent = 'putar lagi melodi untuk Sayang';
});
