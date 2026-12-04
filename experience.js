/* Progressive enhancement: persistent theme, reading position, and one-time section motion. */
(() => {
  'use strict';
  const root = document.documentElement;
  const toggle = document.querySelector('#theme-toggle');
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const storageKey = 'serenity-color-theme';
  let preference;
  try { preference = localStorage.getItem(storageKey); } catch {}
  const apply = value => {
    root.dataset.theme = value;
    const isDark = value === 'dark';
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    toggle.querySelector('.theme-label').textContent = isDark ? 'Light' : 'Dark';
    toggle.querySelector('svg').innerHTML = isDark ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>' : '<path d="M20.5 15.1A8.8 8.8 0 0 1 8.9 3.5 8.8 8.8 0 1 0 20.5 15.1Z"/>';
    document.querySelector('meta[name="theme-color"]').content = isDark ? '#181e19' : '#faf6ed';
  };
  const savedTheme = preference === 'dark' || preference === 'light'
    ? preference
    : dark.matches ? 'dark' : 'light';
  apply(savedTheme);

  toggle.addEventListener('click', () => {
    preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(preference);
    try { localStorage.setItem(storageKey, preference); } catch {}
  });

  dark.addEventListener('change', () => {
    if (!preference) apply(dark.matches ? 'dark' : 'light');
  });

  const bar = document.querySelector('#reading-progress');
  let frame = 0;
  const progress = () => {
    frame = 0;
    const max = root.scrollHeight - innerHeight;
    const amount = max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0;
    bar.style.transform = `scaleX(${amount})`;
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(progress);
  };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request, { passive: true });

  const main = document.querySelector('#main');
  const observer = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (!reduced.matches) entry.target.classList.add('motion-enter');
          observer.unobserve(entry.target);
        }
      }, { threshold: .10 })
    : null;
  const watch = () => {
    observer?.disconnect();
    if (!reduced.matches) {
      main.querySelectorAll('.home-stage > .shell > section').forEach(section => observer?.observe(section));
    }
    request();
  };
  // Route changes replace the main content; nested updates (e.g. flashcard flips) do not restart motion.
  new MutationObserver(watch).observe(main, {childList:true});
  watch();
})();
