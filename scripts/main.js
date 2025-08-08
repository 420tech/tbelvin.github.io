// Main JS for Tim Belvin Portfolio & Blog
// Add subtle animations or interactivity here

document.addEventListener('DOMContentLoaded', function() {
  // Example: Fade in hero section
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.style.opacity = 0;
    setTimeout(() => { hero.style.transition = 'opacity 1s'; hero.style.opacity = 1; }, 100);
  }
});
