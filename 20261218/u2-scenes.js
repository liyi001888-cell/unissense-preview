(() => {
  const roots = [...document.querySelectorAll('[data-scene-carousel]')];
  if (!roots.length) return;

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const visible = 3;
  const AUTOPLAY_MS = 3500;

  for (const root of roots) {
    const track = root.querySelector('.cd-scenes');
    if (!track) continue;
    const items = [...track.children];
    if (items.length <= visible) continue;

    root.classList.add('is-carousel');

    const max = items.length - visible;
    let index = 0;
    let timer = null;
    let paused = false;

    const offsetOf = i => items[i].offsetLeft - items[0].offsetLeft;

    function setLabel() {
      const end = Math.min(index + visible, items.length);
      track.setAttribute('aria-label', `使用场景第 ${index + 1} 至 ${end} 张，共 ${items.length} 张，自动轮播`);
    }

    function go(i, smooth = true) {
      index = Math.max(0, Math.min(max, i));
      track.scrollTo({ left: offsetOf(index), behavior: smooth ? 'smooth' : 'auto' });
      setLabel();
    }

    function next() {
      go(index >= max ? 0 : index + 1);
    }

    function stop() {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
    }

    function start() {
      stop();
      if (reducedMotion || paused || document.hidden) return;
      timer = setInterval(next, AUTOPLAY_MS);
    }

    /* 滚动（自动轮播或手动滑动）结束后同步 index，并重新计时 */
    let scrollTimer;
    track.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const left = track.scrollLeft;
        let best = 0;
        let bestDiff = Infinity;
        for (let i = 0; i <= max; i++) {
          const diff = Math.abs(offsetOf(i) - left);
          if (diff < bestDiff) { bestDiff = diff; best = i; }
        }
        index = best;
        setLabel();
        start();
      }, 90);
    }, { passive: true });

    /* 悬停 / 键盘聚焦 / 触摸拖动时暂停，离开后继续自动轮播 */
    root.addEventListener('mouseenter', () => { paused = true; stop(); });
    root.addEventListener('mouseleave', () => { paused = false; start(); });
    root.addEventListener('focusin', () => { paused = true; stop(); });
    root.addEventListener('focusout', () => { paused = false; start(); });
    track.addEventListener('touchstart', () => { paused = true; stop(); }, { passive: true });
    track.addEventListener('touchend', () => { paused = false; start(); }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });

    /* 无左右切换按钮；保留键盘横向滚屏 */
    track.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') { event.preventDefault(); go(index + 1); start(); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); go(index - 1); start(); }
    });

    setLabel();
    start();
  }
})();
