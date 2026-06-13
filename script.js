const typedText = document.getElementById('typedText');
const particles = document.getElementById('particles');

const phrases = [
  'Uma pequena coleção de momentos que significam tudo para mim.',
  'Cada lembrança ao seu lado se tornou especial.',
  'Uma jornada romântica feita de carinho, risos e amor.'
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const current = phrases[phraseIndex];
  typedText.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeEffect, 45);
    return;
  }

  if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 30);
    return;
  }

  deleting = !deleting;
  if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
  setTimeout(typeEffect, deleting ? 500 : 1100);
}

typeEffect();

function createHearts() {
  const count = 28;
  for (let i = 0; i < count; i++) {
    const span = document.createElement('span');
    span.className = 'heart-particle';
    span.textContent = '♥';
    span.style.left = `${Math.random() * 100}%`;
    span.style.top = `${Math.random() * 100}%`;
    span.style.fontSize = `${0.9 + Math.random() * 1.3}rem`;
    span.style.opacity = `${0.25 + Math.random() * 0.65}`;
    span.style.animationDuration = `${10 + Math.random() * 18}s`;
    span.style.animationDelay = `${-Math.random() * 18}s`;
    particles.appendChild(span);
  }
}

createHearts();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.18 }
);

const reveals = document.querySelectorAll('.reveal');
reveals.forEach((el) => revealObserver.observe(el));

window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  if (hero) {
    document.documentElement.style.setProperty('--scroll-y', window.scrollY.toFixed(1));
    hero.style.setProperty('--parallax', `${window.scrollY * 0.08}px`);
  }
}, { passive: true });

window.addEventListener('mousemove', (event) => {
  const x = (event.clientX / window.innerWidth - 0.5) * 8;
  const y = (event.clientY / window.innerHeight - 0.5) * 8;
  document.documentElement.style.setProperty('--tilt-x', `${y.toFixed(2)}deg`);
  document.documentElement.style.setProperty('--tilt-y', `${x.toFixed(2)}deg`);
});
