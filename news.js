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

  // 「依托集团技术底座，深耕行业场景」能力轮播：01-05 依次自动播放，鼠标停留或点击缩略图时切换并暂停。
  const abilities = document.querySelector('.profile-abilities');
  if (abilities) {
    const tabs = [...abilities.querySelectorAll('.profile-abilities-nav button')];
    const slides = [...abilities.querySelectorAll('.profile-abilities-socials li')];
    const hero = abilities.querySelector('.profile-abilities-hero');
    let current = 0, timer;
    const show = index => {
      current = (index + tabs.length) % tabs.length;
      tabs.forEach((tab, i) => tab.classList.toggle('is-active', i === current));
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
      hero.src = `assets/five/0${current + 1}.png`;
      hero.alt = slides[current].querySelector('h3').textContent;
    };
    const stop = () => clearInterval(timer);
    const start = () => {
      stop();
      timer = setInterval(() => show(current + 1), 4000);
    };
    tabs.forEach((tab, index) => tab.addEventListener('click', () => { show(index); stop(); }));
    abilities.addEventListener('pointerenter', stop);
    abilities.addEventListener('pointerleave', start);
    show(0);
    start();
  }
})();
