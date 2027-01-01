const REVEALED = [
  '.help header', '.card', '.about .wrap', '.modes .wrap > *', '.reviews header', '.reviews li',
  '.approach .wrap > *', '.training .wrap > *', '.faq h2', '.faq .sheet',
  '.quote .wrap', '.contact .wrap > *',
].join(',');

const calm = matchMedia('(prefers-reduced-motion: reduce)');

/** Hides only what is still below the screen, then shows each element once. */
function revealOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      if (!isIntersecting && boundingClientRect.top > 0) continue;
      target.classList.remove('waiting');
      observer.unobserve(target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });

  const hidden = [...document.querySelectorAll<HTMLElement>(REVEALED)]
    .filter((element) => element.getBoundingClientRect().top > innerHeight);
  for (const element of hidden) {
    const siblings = hidden.filter((other) => other.parentElement === element.parentElement);
    element.style.setProperty('--order', String(siblings.indexOf(element) % 3));
    element.classList.add('reveal', 'waiting');
    observer.observe(element);
  }
}

/** Leaves gently and settles slowly. PEAK is when it moves fastest; REACHED makes both halves meet at the same speed. */
const PEAK = 0.35;
const REACHED = (3 * PEAK) / (2 + PEAK);
const ease = (t: number) =>
  t < PEAK ? REACHED * (t / PEAK) ** 2 : 1 - (1 - REACHED) * ((1 - t) / (1 - PEAK)) ** 3;

let cancelGlide = () => {};

function glideTo(target: Element) {
  cancelGlide();
  const root = document.documentElement;
  const from = scrollY;
  const offset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
  const top = target.getBoundingClientRect().top + from - offset;
  const distance = Math.max(0, Math.min(top, root.scrollHeight - innerHeight)) - from;
  const duration = Math.min(1300, 450 + Math.abs(distance) * 0.18);
  const interruptions = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  const start = performance.now();
  let frame = 0;

  cancelGlide = () => {
    cancelAnimationFrame(frame);
    for (const name of interruptions) removeEventListener(name, cancelGlide);
  };
  for (const name of interruptions) addEventListener(name, cancelGlide, { passive: true });

  const step = (now: number) => {
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    scrollTo({ top: from + distance * ease(t), behavior: 'instant' });
    if (t < 1) frame = requestAnimationFrame(step);
    else cancelGlide();
  };
  frame = requestAnimationFrame(step);
}

document.addEventListener('click', (event) => {
  if (calm.matches || event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]:not(.skip)');
  const target = link && document.querySelector<HTMLElement>(link.hash);
  if (!target) return;
  event.preventDefault();
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  // Same as a native jump: the keyboard continues from the section
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  glideTo(target);
});

/** On phones the floating button waits until the one in the hero has been scrolled past (`past` only acts there). */
const float = document.querySelector('.float');
const heroButton = document.querySelector('.hero .btn');
if (float && heroButton) {
  // The margin counts everything below the screen as visible, so only leaving through the top is `past`
  new IntersectionObserver(([entry]) => float.classList.toggle('past', !entry.isIntersecting), { rootMargin: '0px 0px 100000px 0px' }).observe(heroButton);
}

if (!calm.matches) revealOnScroll();

export {};
