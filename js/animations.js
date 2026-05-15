/**
 * Section reveal animations using GSAP ScrollTrigger
 */
function initRevealAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  ScrollTrigger.batch(reveals, {
    onEnter: (batch) => {
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out',
      });
    },
    start: 'top 88%',
    once: true,
  });
}

document.addEventListener('DOMContentLoaded', initRevealAnimations);
