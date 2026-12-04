const modal = document.getElementById('welcomeModal');
const openSurprise = document.getElementById('openSurprise');
const closeModal = document.getElementById('closeModal');
const startJourney = document.getElementById('startJourney');

openSurprise.addEventListener('click', () => {
  modal.classList.add('show');
  playMusic();
});
closeModal.addEventListener('click', () => modal.classList.remove('show'));
startJourney.addEventListener('click', () => {
  modal.classList.remove('show');
  document.getElementById('story').scrollIntoView({ behavior: 'smooth' });
});
modal.addEventListener('click', (event) => {
  if (event.target === modal) modal.classList.remove('show');
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') modal.classList.remove('show');
});

// Six interactive reasons
document.querySelectorAll('.reason-card').forEach((card) => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.reason-card').forEach((item) => item.classList.remove('opened'));
    card.classList.add('opened');
    document.querySelector('#reasonReveal').innerHTML =
      `<span>♡</span><p>${card.dataset.reason}</p>`;
  });
});

// A tiny "miss me" reminder generator
const reminders = [
  'Remember: your Sup is cheering for you, even from miles away. ♡',
  'If I could teleport right now, I would use it for one very long hug.',
  'Distance is a detail in our story, not the whole story.',
  'You are loved on your loud days, your quiet days, and every day in between.',
  'Somewhere, someone is smiling because he gets to call you Boumonii.',
  'One day, no screens. Just us, a proper date, and all the hugs we saved up.'
];
let reminderIndex = 0;
document.getElementById('promiseBtn').addEventListener('click', () => {
  reminderIndex = (reminderIndex + 1) % reminders.length;
  document.getElementById('promiseText').textContent = reminders[reminderIndex];
});

// Optional local background song. Browsers require a user gesture before playback.
const music = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
let musicPlaying = false;

async function playMusic() {
  try {
    await music.play();
    musicPlaying = true;
    musicToggle.innerHTML = '♫ <span>Pause</span>';
    musicToggle.setAttribute('aria-label', 'Pause background music');
  } catch {
    musicPlaying = false;
    musicToggle.innerHTML = '♫ <span>Music</span>';
    musicToggle.setAttribute('aria-label', 'Play background music');
  }
}

function pauseMusic() {
  if (musicPlaying) {
    music.pause();
    musicPlaying = false;
    musicToggle.innerHTML = '♫ <span>Music</span>';
    musicToggle.setAttribute('aria-label', 'Play background music');
  }
}

musicToggle.addEventListener('click', () => {
  if (musicPlaying) {
    pauseMusic();
  } else {
    playMusic();
  }
});

function startMusicOnFirstInteraction(event) {
  if (event.target === musicToggle || musicToggle.contains(event.target)) return;
  document.removeEventListener('pointerdown', startMusicOnFirstInteraction);
  document.removeEventListener('keydown', startMusicOnFirstInteraction);
  playMusic();
}

document.addEventListener('pointerdown', startMusicOnFirstInteraction);
document.addEventListener('keydown', startMusicOnFirstInteraction);
playMusic();

// Gentle floating hearts
const heartLayer = document.querySelector('.floating-hearts');
for (let i = 0; i < 16; i++) {
  const heart = document.createElement('span');
  heart.textContent = i % 3 === 0 ? '♡' : '✧';
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.animationDuration = `${12 + Math.random() * 15}s`;
  heart.style.animationDelay = `${Math.random() * 15}s`;
  heart.style.fontSize = `${12 + Math.random() * 20}px`;
  heartLayer.appendChild(heart);
}
