// scripts.js - basic accessibility + UI helpers
(function () {
  // set year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // font size controls
  const root = document.documentElement;
  let base = 18; // matches CSS variable
  const setFont = (sizePx) => {
    document.documentElement.style.setProperty('--base-font-size', sizePx + 'px');
    document.body.style.fontSize = sizePx + 'px';
  };

  document.getElementById('fontInc').addEventListener('click', () => {
    base = Math.min(26, base + 2);
    setFont(base);
    localStorage.setItem('sci-font', base);
  });
  document.getElementById('fontDec').addEventListener('click', () => {
    base = Math.max(14, base - 2);
    setFont(base);
    localStorage.setItem('sci-font', base);
  });

  // contrast toggle
  const contrastBtn = document.getElementById('contrastToggle');
  contrastBtn.addEventListener('click', () => {
    document.body.classList.toggle('theme-high-contrast');
    if (document.body.classList.contains('theme-high-contrast')) {
      localStorage.setItem('sci-contrast', 'high');
    } else {
      localStorage.removeItem('sci-contrast');
    }
  });

  // load saved prefs
  (function loadPrefs() {
    const savedFont = localStorage.getItem('sci-font');
    if (savedFont) {
      base = parseInt(savedFont, 10);
      setFont(base);
    }
    if (localStorage.getItem('sci-contrast') === 'high') {
      document.body.classList.add('theme-high-contrast');
    }
  })();

  // Text-to-speech: reads the primary hero content
  const listenBtn = document.getElementById('listenBtn');
  listenBtn.addEventListener('click', () => {
    const text = document.querySelector('.hero-copy h1').textContent + '. ' + document.querySelector('.hero-copy .lead').textContent;
    if ('speechSynthesis' in window) {
      const ut = new SpeechSynthesisUtterance(text);
      ut.rate = 0.95;
      ut.lang = 'en-US';
      speechSynthesis.cancel();
      speechSynthesis.speak(ut);
    } else {
      alert('Text-to-speech not supported in this browser.');
    }
  });

  // keyboard accessibility: focus visible outline for feature cards
  const cards = document.querySelectorAll('.feature-card');
  cards.forEach(c => {
    c.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') c.click();
    });
  });
})();

// 🌙 DARK MODE TOGGLE
const darkToggle = document.getElementById('darkToggle');
const body = document.body;

// Load saved preference
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark');
  darkToggle.textContent = '☀️';
}

// Toggle theme
darkToggle?.addEventListener('click', () => {
  body.classList.toggle('dark');
  const isDark = body.classList.contains('dark');
  darkToggle.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

