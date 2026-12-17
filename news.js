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
    const [intro, closing] = detail.querySelectorAll('p');
    const endings = {
      education: '从日常信息技术课程到学业考试，学校可以按教学任务调配桌面资源。运维人员在同一平台管理教学软件和终端，减少逐台安装和维护的工作。',
      robot: '蓝白相间的机器人有一双弯弯的笑眼。抬手打招呼的动作，让它在网页和视频中都能用同样的方式与用户见面。',
      identity: '从名片到项目档案封面，标志在不同尺寸和底色上都需要清晰可辨。浅色纸张上使用彩色标志，深蓝色背景上则使用白色标志。'
    };
    banner.textContent = card.closest('[data-view]').getAttribute('aria-label');
    detail.querySelector('h2').textContent = title;
    intro.textContent = card.querySelector('p').textContent;
    closing.textContent = endings[article] || intro.textContent;
    image.src = article === 'chip' ? 'assets/news-chip.png' : cover.src;
    image.alt = cover.alt || title;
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
})();
