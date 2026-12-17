(() => {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  function playback(section, apply, pauseOnHover = true) {
    let visible = false;
    const update = () => {
      const interacting = pauseOnHover && section.matches(':hover, :focus-within');
      apply(visible && !document.hidden && !preference.matches && !interacting);
    };
    if (pauseOnHover) {
      for (const event of ['pointerenter', 'pointerleave', 'focusin', 'focusout']) {
        section.addEventListener(event, update);
      }
    }
    document.addEventListener('visibilitychange', update);
    preference.addEventListener('change', update);
    new IntersectionObserver(entries => {
      visible = entries[entries.length - 1].isIntersecting;
      update();
    }).observe(section);
  }
  function cloneForLoop(element) {
    const copy = element.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    // 循环副本可响应鼠标和触摸，键盘只访问原始卡片。
    if (copy.querySelector('.video-card')) {
      copy.querySelectorAll('button').forEach(button => { button.tabIndex = -1; });
    } else {
      copy.inert = true;
    }
    copy.dataset.clone = 'true';
    copy.querySelectorAll('[id]').forEach(item => item.removeAttribute('id'));
    return copy;
  }
  const news = document.querySelector('.news');
  if (news) {
    const track = news.querySelector('.news-grid');
    const cards = [...track.children];
    const count = cards.length;
    const step = cards[0].offsetWidth + parseFloat(getComputedStyle(track).gap);
    const cycle = step * count;
    cards.forEach((card, i) => { card.dataset.newsIndex = i; });
    track.prepend(...cards.map(cloneForLoop));
    track.append(...cards.map(cloneForLoop));
    track.classList.add('is-carousel');
    news.setAttribute('role', 'region');
    news.setAttribute('aria-roledescription', '轮播'); news.tabIndex = 0;
    const status = document.createElement('p');
    status.className = 'carousel-status'; status.setAttribute('aria-live', 'polite'); news.append(status);
    let index = 0, moving = false, timer, settleTimer;
    const paint = () => { track.style.transform = `translate3d(${-cycle - index * step}px,0,0)`; };
    const settle = () => {
      clearTimeout(settleTimer);
      track.classList.remove('is-moving');
      index = ((index % count) + count) % count;
      paint(); moving = false;
    };
    const move = (direction, manual = false) => {
      if (moving) return;
      index += direction;
      if (!preference.matches) {
        moving = true; track.classList.add('is-moving'); paint();
        settleTimer = setTimeout(settle, 650);
      } else settle();
      if (manual) status.textContent = cards[((index % count) + count) % count].querySelector('h3').textContent;
    };
    track.addEventListener('transitionend', e => { if (e.target === track && e.propertyName === 'transform') settle(); });
    const controls = news.querySelector('.news-controls');
    const [previous, next] = controls.querySelectorAll('button');
    previous.setAttribute('aria-label', '上一条新闻'); next.setAttribute('aria-label', '下一条新闻');
    previous.addEventListener('click', () => move(-1, true)); next.addEventListener('click', () => move(1, true));
    news.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); move(e.key === 'ArrowLeft' ? -1 : 1, true); }
    });
    paint();
    playback(news, playing => {
      clearInterval(timer);
      if (playing) timer = setInterval(() => move(1), 5000);
    });
  }
  function continuousLoop(viewport, pauseOnHover, pixelsPerSecond) {
    if (!viewport || !viewport.children.length) return;
    const group = document.createElement('div');
    group.className = 'loop-group';
    group.append(...viewport.children);
    const track = document.createElement('div');
    track.className = 'loop-track';
    track.append(group);
    viewport.append(track);
    const cycle = group.offsetWidth + parseFloat(getComputedStyle(track).columnGap);
    const copies = Math.ceil(viewport.clientWidth / cycle);
    for (let i = 0; i < copies; i++) track.append(cloneForLoop(group));
    const motion = track.animate([
      { transform: 'translateX(0)' },
      { transform: `translateX(${-cycle}px)` }
    ], { duration: cycle / pixelsPerSecond * 1000, iterations: Infinity, easing: 'linear' });
    motion.pause();
    playback(viewport.closest('section'), playing => {
      if (playing) motion.play();
      else motion.pause();
    }, pauseOnHover);
  }
  continuousLoop(document.querySelector('.video-grid'), false, 24);
  continuousLoop(document.querySelector('.partner-row'), true, 32);
})();
