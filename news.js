(() => {
  const tabs = document.querySelector('.about-tabs');
  const links = [...tabs.querySelectorAll('a')];
  const banner = document.querySelector('.about-banner h1');
  const article = new URLSearchParams(location.search).get('article');
  const card = [...document.querySelectorAll('.story-link')].find(link => link.search === location.search);

  if (card) {
    const detail = document.querySelector('.story-detail');
    const image = detail.querySelector('img');
    const cover = card.querySelector('img');
    const title = card.querySelector('h2').textContent;
    const [lead, closing] = detail.querySelectorAll('p');
    const subs = [...detail.querySelectorAll('h3')];
    const articles = {
      chip: {
        subtitle: '筑牢芯片研发信息安全防护屏障',
        secondTitle: '无惧暗夜、雨雾等极限工况，多重安全设计拓展场景边界',
        secondText: '标准化架构简化多研发工位运维，支撑集成电路设计、芯片研发等核心业务稳步开展。'
      },
      education: {
        subtitle: '赋能基础教育数字化建设',
        secondTitle: '覆盖多样化教学场景',
        secondText: '从日常信息技术课程到学业考试、实训教学，学校可以按教学任务调配桌面资源，运维人员在同一平台管理教学软件和终端。'
      },
      robot: {
        subtitle: '云与智能品牌内核的视觉表达',
        secondTitle: '与用户见面的新方式',
        secondText: '蓝白相间的机器人有一双弯弯的笑眼，抬手打招呼的动作，让它在网页和视频中都能用同样的方式与用户见面。'
      },
      identity: {
        subtitle: '统一、清晰、富有科技感的品牌表达',
        secondTitle: '多场景应用规范',
        secondText: '从名片到项目档案封面，标志在不同尺寸和底色上都需要清晰可辨，浅色纸张上使用彩色标志，深蓝色背景上则使用白色标志。'
      }
    };
    const content = articles[article] || articles.chip;
    banner.textContent = card.closest('[data-view]').getAttribute('aria-label');
    detail.querySelector('h2').textContent = title;
    subs[0].textContent = '副标题一' + content.subtitle;
    lead.textContent = card.querySelector('p').textContent;
    image.src = article === 'chip' ? 'assets/news-chip.png' : cover.src;
    image.alt = cover.alt || title;
    subs[1].textContent = '副标题二' + content.secondTitle;
    closing.textContent = content.secondText;
    document.title = title + ' · 紫光汇智';
    tabs.hidden = true;
    document.querySelector('.about-content').hidden = true;
    detail.hidden = false;
    return;
  }

  function selectSection() {
    const selected = links.find(link => link.hash === location.hash) || links[1];
    banner.textContent = selected.textContent;
    for (const link of links) {
      if (link === selected) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    for (const panel of document.querySelectorAll('[data-view]')) {
      panel.hidden = '#' + panel.dataset.view !== selected.hash;
    }
    document.title = selected.textContent + ' · 紫光汇智';
  }
  window.addEventListener('hashchange', selectSection);
  selectSection();

  const abilities = document.querySelector('.profile-abilities');
  const nav = abilities.querySelector('.profile-abilities-nav');
  const buttons = [...nav.querySelectorAll('button')];
  const hero = abilities.querySelector('img');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let visible = false;
  let hovering = false;
  let timer;

  function show(index) {
    current = index;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
    hero.src = buttons[index].dataset.image;
  }

  function schedule() {
    clearInterval(timer);
    if (visible && !document.hidden && !hovering && !nav.matches(':has(:focus-visible)') && !reducedMotion.matches) {
      timer = setInterval(() => show((current + 1) % buttons.length), 4000);
    }
  }

  buttons.forEach((button, index) => {
    const select = () => {
      show(index);
      schedule();
    };
    button.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      hovering = true;
      select();
    });
    button.addEventListener('focus', select);
    button.addEventListener('click', select);
  });
  nav.addEventListener('pointerleave', () => {
    hovering = false;
    schedule();
  });
  nav.addEventListener('focusout', () => queueMicrotask(schedule));
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) buttons.slice(1).forEach(button => { new Image().src = button.dataset.image; });
    if (!visible) show(0);
    schedule();
  }).observe(abilities);
})();
