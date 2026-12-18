(() => {
  const tabs = document.querySelector('.about-tabs');
  const links = [...tabs.querySelectorAll('a')];
  const banner = document.querySelector('.about-banner h1');
  const article = new URLSearchParams(location.search).get('article');
  const card = [...document.querySelectorAll('.story-link')].find(link => link.search === location.search);

  if (card) {
    const detail = document.querySelector('.story-detail');
    const cover = card.querySelector('img');
    const title = card.querySelector('h2').textContent;
    const heading = detail.querySelector('h2');
    const meta = detail.querySelector('.story-meta');
    const body = detail.querySelector('.story-content');
    const articles = {
      chip: {
        date: '2026/08/21',
        paragraphs: [
          '近日，我司携手新华三凭借成熟完善的VDI 云桌面整体解决方案、稳定可靠的硬件终端品质以及深厚的集成电路行业项目实施积淀，顺利中标重庆某科技有限公司云桌面建设项目，以高安全等级数字化云桌面技术，为企业芯片研发信息化建设筑牢安全底座，赋能集成电路研发业务高质量发展。',
          '方案可实现企业全部研发桌面集中统一管理，芯片图纸、工艺参数、研发核心资料全部云端集中存储，从终端访问、数据留存、权限管控多维度筑牢研发信息安全防线；标准化云桌面架构简化多研发工位运维工作量，进一步完善企业数字化办公体系，有力支撑企业集成电路设计、芯片研发等核心业务稳步开展。',
          '本次合作，充分体现客户对我司云桌面产品性能、涉密场景适配能力与一站式项目交付服务实力的高度认可。未来我司将持续深耕半导体、集成电路高端制造赛道，不断迭代优化高安全云计算软硬件一体化解决方案，以轻量化、高保密、易运维的云桌面技术能力，助力国内芯片研发企业完成数字化、安全化转型升级。'
        ],
        image: 'assets/news-chip-detail.png'
      },
      education: {
        date: '2026/08/12',
        paragraphs: [
          '面向基础教育智慧校园建设需求，我司携手新华三成功中标内蒙古某附中云桌面项目。通过云桌面创新部署模式，简化校园机房运维管理，为学校数字化教学发展夯实基础。',
          '本项目为学校提供集中管控、快速部署、统一运维的云桌面教学环境。依托云桌面架构，实现教学系统软硬件集中管理、教学资源灵活调度，有效降低学校后期运维压力，满足日常信息技术课程、学业考试、实训教学等多样化教学场景需求，助力学校搭建标准化智慧教学环境。',
          '本项目是内蒙古教育行业智慧校园赛道的又一重要成果，充分展现团队深耕区域教育市场的开拓能力，以及云桌面解决方案突出的竞争力。进一步丰富了区域中学智慧机房标杆案例，夯实了公司在内蒙古教育数字化市场的行业口碑。'
        ],
        image: 'assets/news-education-detail.png'
      },
      semiconductor: {
        date: '2026/07/30',
        paragraphs: [
          '近期，我司携手新华三依托完备的云桌面一体化方案、优异的硬件终端性能以及深厚的高端制造行业项目实施经验，顺利中标某半导体技术有限公司云桌面扩容项目，凭借安全可控的云计算能力，为企业先进封装研发业务数字化转型赋能。',
          '依托良好的项目应用体验，客户选择扩容部署我司云桌面。半导体行业存在研发资料密级高、数据管控严苛、终端运维难度大等特点，企业对办公环境的数据安全、系统稳定性与扩展性有着极高标准。VDI 云桌面具备批量快速部署、算力资源弹性调度、核心数据不落地等优势，精准匹配半导体研发场景的核心诉求。',
          '本次扩容合作，是客户对我司云桌面产品能力与服务实力的充分认可。未来我司将持续深耕半导体先进封装赛道，打造适配研发涉密场景的云基础设施方案，护航集成电路产业数字化建设。'
        ],
        image: 'assets/news-semiconductor-detail.png'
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
    const picture = document.createElement('img');
    picture.width = 1200;
    picture.height = 675;
    picture.alt = cover.alt || title;
    banner.textContent = card.closest('[data-view]').getAttribute('aria-label');
    heading.textContent = title;
    body.replaceChildren();
    if (content.paragraphs) {
      meta.hidden = false;
      meta.textContent = '紫光汇智 · ' + content.date;
      const lead = document.createElement('p');
      lead.className = 'story-lead';
      lead.textContent = content.paragraphs[0];
      picture.src = content.image;
      body.append(lead, picture);
      content.paragraphs.slice(1).forEach(text => {
        const paragraph = document.createElement('p');
        paragraph.className = 'story-text';
        paragraph.textContent = text;
        body.append(paragraph);
      });
    } else {
      meta.hidden = true;
      const subtitle = document.createElement('h3');
      subtitle.textContent = content.subtitle;
      const lead = document.createElement('p');
      lead.className = 'story-lead';
      lead.textContent = card.querySelector('p').textContent;
      picture.src = content.image || cover.src;
      const secondTitle = document.createElement('h3');
      secondTitle.textContent = content.secondTitle;
      const closing = document.createElement('p');
      closing.textContent = content.secondText;
      body.append(subtitle, lead, picture, secondTitle, closing);
    }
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
