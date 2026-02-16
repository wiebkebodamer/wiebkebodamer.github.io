// Scroll-triggered fade-in animations
const sections = document.querySelectorAll('section');
sections.forEach((section) => section.classList.add('fade-in'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.1 }
);

sections.forEach((section) => observer.observe(section));

// Make hero visible immediately
document.querySelector('.hero').classList.add('visible');

// Duolingo streak counter
// Set your streak and the date it was accurate
const streakOnDate = 1120;
const referenceDate = new Date('2026-02-09');

const today = new Date();
today.setHours(0, 0, 0, 0);
referenceDate.setHours(0, 0, 0, 0);
const daysSince = Math.floor((today - referenceDate) / (1000 * 60 * 60 * 24));
document.getElementById('duo-streak').textContent = streakOnDate + daysSince;
