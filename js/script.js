/**
 * Initialize Floating Navigation
 * Toggle .visible when scrollY passes 60% of hero height
 */
function initFloatingNav() {
  const floatingNav = document.querySelector('.floating-nav');
  const heroSection = document.getElementById('hero');
  
  if (!floatingNav || !heroSection) {
    console.warn('Floating Nav: missing .floating-nav or #hero element');
    return;
  }

  // Calculate threshold (60% of hero height)
  const threshold = heroSection.offsetHeight * 0.6;

  // Handle scroll event
  function handleScroll() {
    if (window.scrollY > threshold) {
      floatingNav.classList.add('visible');
    } else {
      floatingNav.classList.remove('visible');
    }
  }

  // Attach scroll listener
  window.addEventListener('scroll', handleScroll, { passive: true });

  // Optional: Update active link based on scrollspy
  function updateActiveLink() {
    const sections = document.querySelectorAll('[id]');
    let currentSection = 'hero';

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      // Check if section is in viewport top half
      if (rect.top <= window.innerHeight * 0.25) {
        currentSection = section.id;
      }
    });

    // Update active link
    document.querySelectorAll('.floating-nav__link').forEach((link) => {
      link.classList.remove('floating-nav__link--active');
    });

    const activeLink = document.querySelector(
      `.floating-nav__link[data-section="${currentSection}"]`
    );
    if (activeLink) {
      activeLink.classList.add('floating-nav__link--active');
    }
  }

  // Smooth scroll on link click
  document.querySelectorAll('.floating-nav__link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Attach scroll listener for scrollspy
  window.addEventListener('scroll', updateActiveLink, { passive: true });
}

function initMarioScrollAnimation() {
  if (typeof gsap === 'undefined' || typeof gsap.ScrollTrigger === 'undefined') {
    console.debug('initMarioScrollAnimation: gsap or ScrollTrigger missing', typeof gsap, typeof gsap?.ScrollTrigger);
    return;
  }

  gsap.registerPlugin(gsap.ScrollTrigger);

  const debug = location.search.indexOf('debug=true') !== -1;

  console.debug('initMarioScrollAnimation: creating timeline', { gsap: !!gsap, ScrollTrigger: !!gsap.ScrollTrigger, debug });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: '+=100%',
      scrub: true,
      markers: debug
    }
  });

  tl.to('.hero__mario', { top: '100vh', ease: 'none', duration: 1 }, 0)
    .to('.hero__mario', { opacity: 0, ease: 'none', duration: 0.5 }, 0.5);
}

function initYoshiScrollAnimation() {
  if (typeof gsap === 'undefined' || typeof gsap.ScrollTrigger === 'undefined') {
    console.debug('initYoshiScrollAnimation: gsap or ScrollTrigger missing', typeof gsap, typeof gsap?.ScrollTrigger);
    return;
  }

  gsap.registerPlugin(gsap.ScrollTrigger);

  const debug = location.search.indexOf('debug=true') !== -1;

  console.debug('initYoshiScrollAnimation: creating timeline', { gsap: !!gsap, ScrollTrigger: !!gsap.ScrollTrigger, debug });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: '+=100%',
      scrub: true,
      markers: debug
    }
  });

  tl.to('.yoshi-container', { top: '100vh', ease: 'none', duration: 1 }, 0)
    .to('.hero__yoshi', { opacity: 0, ease: 'none', duration: 0.5 }, 0.5);
}

document.addEventListener('DOMContentLoaded', () => {
  initFloatingNav();
  initStarfield();
  initMarioScrollAnimation();
  initYoshiScrollAnimation();
});

/**
 * Initialize Starfield background
 * - Injects a <canvas id="starfield"> as first child of <body>
 * - Uses devicePixelRatio for crispness
 * - Resizes with ResizeObserver
 * - Respects prefers-reduced-motion
 * - Returns a destroy function and stores it on window for debug (
 */
function initStarfield() {
  const dpr = Math.max(1, window.devicePixelRatio || 1);

  // Create canvas and insert as first child of body
  const canvas = document.createElement('canvas');
  canvas.id = 'starfield';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.setAttribute('role', 'presentation');

  // Minimal inline styles to match spec requirements
  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    zIndex: '-1',
    pointerEvents: 'none',
  });

  const body = document.body;
  if (body.firstChild) {
    body.insertBefore(canvas, body.firstChild);
  } else {
    body.appendChild(canvas);
  }

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let rafId = null;
  let stars = [];
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Pointer interaction state
  const pointer = { x: -9999, y: -9999, active: false };

  function onPointerMove(e) {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }

  function onTouchMove(e) {
    const t = e.touches && e.touches[0];
    if (t) {
      pointer.x = t.clientX;
      pointer.y = t.clientY;
      pointer.active = true;
    }
  }

  function onPointerLeave() {
    pointer.active = false;
    pointer.x = -9999;
    pointer.y = -9999;
  }

  // Attach pointer listeners if motion is allowed
  if (!prefersReduced) {
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('touchend', onPointerLeave);
    window.addEventListener('touchcancel', onPointerLeave);
  }

  // Read color tokens from :root
  const rootStyles = getComputedStyle(document.documentElement);
  const colorMuted = rootStyles.getPropertyValue('--text-muted') || 'rgba(255,255,255,0.3)';
  const colorPrimary = rootStyles.getPropertyValue('--text-primary') || 'rgba(245,240,232,1)';
  const colorAccent = rootStyles.getPropertyValue('--accent-star') || rootStyles.getPropertyValue('--cosmic-cyan') || 'rgba(120,200,255,0.9)';
  const bgDeep = rootStyles.getPropertyValue('--bg-deep') || '#000000';

  function makeStars(count) {
    const out = [];
    for (let i = 0; i < count; i++) {
      const depth = Math.random() * 0.8 + 0.2; // 0.2 (far) .. 1 (near)
      out.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() < 0.85 ? (Math.random() * 1.2 + 0.5) : (Math.random() * 2 + 1.2),
        depth,
        twinklePhase: Math.random() * Math.PI * 2,
        color: Math.random() < 0.9 ? colorMuted.trim() : colorPrimary.trim(),
        glow: Math.random() < 0.04 ? colorAccent.trim() : null,
      });
    }
    return out;
  }

  function resize() {
    const w = Math.max(1, document.documentElement.clientWidth || window.innerWidth);
    const h = Math.max(1, document.documentElement.clientHeight || window.innerHeight);
    width = w;
    height = h;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Recompute star field density conservatively
    const area = width * height;
    const densityFactor = 0.00008; // tuned for sparse field
    const count = Math.max(40, Math.round(area * densityFactor));
    stars = makeStars(count);
  }

  // Render a single frame (or animation loop)
  function render(time) {
    // Clear with radial-ish background using tokens when available
    ctx.clearRect(0, 0, width, height);

    // Subtle gradient background
    const g = ctx.createLinearGradient(0, 0, 0, height);
    g.addColorStop(0, bgDeep.trim());
    g.addColorStop(1, 'rgba(0,0,0,0.85)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);

    const scrollY = window.scrollY || window.pageYOffset || 0;

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      // parallax: nearer stars move slightly more with scroll
      const parallax = (scrollY * (1 - s.depth)) * 0.02;
      const baseX = s.x % width;
      const baseY = (s.y + parallax) % height;

      // Pointer-based displacement (repel from pointer when close)
      let drawX = baseX;
      let drawY = baseY;
      if (pointer.active && !prefersReduced) {
        const dx = baseX - pointer.x;
        const dy = baseY - pointer.y;
        const dist = Math.hypot(dx, dy) || 0.0001;
        const maxRadius = 120 + (1 - s.depth) * 80; // nearer stars affected over larger radius
        if (dist < maxRadius) {
          const factor = (1 - dist / maxRadius) * (1 - s.depth);
          const strength = 40; // px maximum displacement
          const ox = (dx / dist) * factor * strength;
          const oy = (dy / dist) * factor * strength;
          drawX = baseX + ox;
          drawY = baseY + oy;
        }
      }

      // Twinkle animation
      const twinkle = Math.sin((time * 0.001) + s.twinklePhase) * 0.5 + 0.5; // 0..1
      const alpha = Math.max(0.15, Math.min(1, (s.depth * 0.6) + twinkle * 0.6));

      ctx.beginPath();
      ctx.fillStyle = s.color;
      ctx.globalAlpha = alpha;
      const size = s.size * (0.6 + s.depth * 0.8 + twinkle * 0.4);
      ctx.arc(drawX, drawY, size, 0, Math.PI * 2);
      if (s.glow) {
        ctx.save();
        ctx.shadowColor = s.glow;
        ctx.shadowBlur = 8 * s.depth;
        ctx.fill();
        ctx.restore();
      } else {
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
  }

  function loop(time) {
    render(time || performance.now());
    if (!prefersReduced) {
      rafId = requestAnimationFrame(loop);
    }
  }

  // Use ResizeObserver to track viewport size changes
  const ro = new ResizeObserver(() => resize());
  ro.observe(document.documentElement);

  // Initial resize + render
  resize();
  if (prefersReduced) {
    render(performance.now());
  } else {
    rafId = requestAnimationFrame(loop);
  }

  // Expose a destroy function to clean up
  function destroy() {
    if (rafId) cancelAnimationFrame(rafId);
    ro.disconnect();
    // remove pointer listeners
    try {
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('touchend', onPointerLeave);
      window.removeEventListener('touchcancel', onPointerLeave);
    } catch (e) {
      // ignore
    }
    // remove canvas if still present
    if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    // null out references
    stars = [];
  }

  // For debugging or external lifecycle control
  try {
    window.__starfieldDestroy = destroy;
  } catch (e) {
    // ignore
  }

  return { destroy };
}