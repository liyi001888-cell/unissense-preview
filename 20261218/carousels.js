(() => {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  function playback(section, apply, pauseOnHover = true, isEnabled = () => true) {
    let visible = false;
    const update = () => {
      const interacting = pauseOnHover && section.matches(':hover, :focus-within');
      apply(visible && !document.hidden && !preference.matches && !interacting && isEnabled());
    };
    if (pauseOnHover) {
      for (const event of ['pointerenter', 'pointerleave', 'focusin', 'focusout']) {
        section.addEventListener(event, update);
      }
    }
    document.addEventListener('visibilitychange', update);
    section.addEventListener('panelchange', update);
    preference.addEventListener('change', update);
    new IntersectionObserver(entries => {
      visible = entries[entries.length - 1].isIntersecting;
      update();
    }).observe(section);
  }
  const newsSection = document.querySelector('.news');
  const tabs = newsSection?.querySelectorAll('[role="tab"]');
  if (tabs?.length) {
    const selectTab = tab => {
      tabs.forEach(item => {
        const selected = item === tab;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
        item.classList.toggle('is-active', selected);
        document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
      });
      newsSection.dispatchEvent(new Event('panelchange'));
      const videoGrid = newsSection.querySelector('.video-grid');
      videoGrid.dispatchEvent(new Event('panelchange'));
      if (tab.getAttribute('aria-controls') === 'videos-panel') {
        videoGrid.dispatchEvent(new Event('panelshown'));
      }
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectTab(tab));
      tab.addEventListener('keydown', event => {
        let nextIndex;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;
        if (nextIndex !== undefined) {
          event.preventDefault();
          selectTab(tabs[nextIndex]);
          tabs[nextIndex].focus();
        }
      });
    });
  }
  function cloneForLoop(element) {
    const copy = element.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    // 循环副本可响应鼠标和触摸，键盘只访问原始卡片。
    if (copy.matches('a.news-card')) {
      copy.tabIndex = -1;
    } else if (copy.querySelector('.video-card')) {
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
    }, true, () => !news.querySelector('#news-panel').hidden);
  }
  function continuousLoop(viewport, pauseOnHover, pixelsPerSecond) {
    if (!viewport || !viewport.children.length) return;
    if (viewport.closest('.media-panel')?.hidden) {
      viewport.addEventListener('panelshown', () => continuousLoop(viewport, pauseOnHover, pixelsPerSecond), { once: true });
      return;
    }
    const group = document.createElement('div');
    group.className = 'loop-group';
    group.append(...viewport.children);
    const track = document.createElement('div');
    track.className = 'loop-track';
    track.append(group, cloneForLoop(group));
    viewport.append(track);
    const cycle = group.offsetWidth + parseFloat(getComputedStyle(track).columnGap);
    const motion = track.animate([
      { transform: 'translateX(0)' },
      { transform: `translateX(${-cycle}px)` }
    ], { duration: cycle / pixelsPerSecond * 1000, iterations: Infinity, easing: 'linear' });
    motion.pause();
    playback(viewport, playing => {
      if (playing) motion.play();
      else motion.pause();
    }, pauseOnHover, () => !viewport.closest('.media-panel')?.hidden);
  }
  continuousLoop(document.querySelector('.video-grid'), false, 24);
  continuousLoop(document.querySelector('.partner-row'), true, 32);
})();
