/**
 * Hero Canvas — Scroll-driven frame sequence animation
 * Uses GSAP ScrollTrigger to scrub through video frames on a canvas
 */

function initHeroCanvas(config) {
  const { canvasId, frameDir, frameCount, framePrefix = 'frame-', frameExt = '.jpg' } = config;
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const images = [];
  const frameState = { current: 0 };

  function padNumber(num, size) {
    let s = String(num);
    while (s.length < size) s = '0' + s;
    return s;
  }

  function getFramePath(index) {
    return `${frameDir}/${framePrefix}${padNumber(index, 4)}${frameExt}`;
  }

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drawFrame(frameState.current);
  }

  function drawFrame(index) {
    const img = images[index];
    if (!img || !img.complete) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const scale = Math.max(
      canvas.width / img.width,
      canvas.height / img.height
    );
    const x = (canvas.width - img.width * scale) / 2;
    const y = (canvas.height - img.height * scale) / 2;
    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
  }

  function preloadImages() {
    const promises = [];
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const p = new Promise((resolve) => {
        img.onload = resolve;
        img.onerror = resolve;
      });
      img.src = getFramePath(i);
      images[i - 1] = img;
      promises.push(p);
    }
    return Promise.all(promises);
  }

  preloadImages().then(() => {
    resizeCanvas();
    drawFrame(0);

    gsap.to(frameState, {
      current: frameCount - 1,
      snap: 'current',
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
      },
      onUpdate: () => drawFrame(Math.round(frameState.current)),
    });
  });

  window.addEventListener('resize', resizeCanvas);
}
