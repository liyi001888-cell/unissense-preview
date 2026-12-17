(() => {
  const scenes = {
    'cloud-health': {
      title: '云桌面医疗场景解决方案', image: 'solutions-hospital.png',
      summary: '面向医院门诊、医护工作站、办公与科研等场景，以融合架构应对差异化终端需求。',
      usage: '门诊诊室使用统一的业务桌面，护士站按班次切换账号，科研人员使用独立的桌面环境。'
    },
    'cloud-education': {
      title: 'NEX VOI 教育云桌面方案', image: 'nex-education.jpg',
      alt: '师生在教学机房开展实训',
      summary: 'NEX VOI 采用管理机模式快速部署教学机房。终端在本地运行教学软件，管理员在云端统一管理桌面镜像和策略。一台终端可配置多套镜像，方便不同课程共用同一间机房。',
      usage: '教师可按课表切换通识课、编程和 3D 实训所需的桌面环境。无纸化考试时统一切换到考试镜像，平时隐藏该镜像，避免学生误操作。'
    },
    'drone-traffic': {
      title: '智飞无人机交通治理解决方案', image: '68bcc6ee52f8a654.png',
      summary: '利用无人机从空中查看道路通行情况，将路口和拥堵路段的实时画面传给地面人员。',
      usage: '在早晚高峰查看车辆排队情况，协助现场人员定位拥堵点，安排交通疏导。'
    },
    'drone-safety': {
      title: '智飞无人机公共安全解决方案', image: '68bcc6ee52f8a654.png',
      summary: '面向日常巡查与应急救援，利用无人机从空中查看现场情况，为地面人员提供实时画面。',
      usage: '在大型活动现场查看人流分布，在应急现场查看道路通行情况，辅助地面人员安排路线。'
    },
    'drone-water': {
      title: '智飞无人机水利巡查解决方案', image: 'template-24-6119.raw.png',
      summary: '沿河道、堤岸与水库开展空中巡查，记录岸线变化和异常点位，方便巡查人员复核。',
      usage: '沿固定航线记录河岸影像，对比不同时段的水面与堤岸情况，标出需要现场复查的位置。'
    },
    operations: {
      title: '公安视频智能运维方案', image: 'template-23-2159.raw.png',
      summary: '集中查看视频监控设备的运行状态和异常告警，跟踪故障处理进度。',
      usage: '值班人员根据告警定位异常设备，安排现场排查，修复后复核视频画面并记录处理结果。'
    }
  };

  const main = document.querySelector('.scenario-detail');
  const office = document.querySelector('.office');
  const tabs = [...office.querySelectorAll('[role="tab"]')];

  function selectPlan(selected) {
    for (const tab of tabs) {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectPlan(tab));
    tab.addEventListener('keydown', event => {
      const positions = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      };
      if (!Object.hasOwn(positions, event.key)) return;
      event.preventDefault();
      const next = tabs[positions[event.key]];
      selectPlan(next);
      next.focus();
    });
  });

  function renderScene() {
    const key = location.hash.slice(1);
    if (key === 'drone-forest') return location.replace('forest.html');
    main.hidden = key === 'cloud-office';
    office.hidden = !main.hidden;
    if (!office.hidden) {
      document.title = office.querySelector('h1').textContent + ' · 紫光汇智';
      selectPlan(tabs[0]);
      return;
    }
    const scene = Object.hasOwn(scenes, key) ? scenes[key] : scenes[key === 'drone' ? 'drone-safety' : 'cloud-health'];
    document.title = scene.title + ' · 紫光汇智';
    main.querySelector('h1').textContent = scene.title;
    const category = scene.title.startsWith('智飞无人机') ? '无人机解决方案' : '云桌面解决方案';
    main.querySelector('.solutions-banner p').textContent = key === 'operations' ? '智能运维解决方案' : category;
    main.querySelector('.education-details').hidden = key !== 'cloud-education';
    const image = main.querySelector('img');
    image.src = 'assets/' + scene.image;
    image.alt = scene.alt || '';
    const [summary, usage] = main.querySelectorAll(':scope > article p');
    summary.textContent = scene.summary;
    usage.textContent = scene.usage;
  }

  window.addEventListener('hashchange', renderScene);
  renderScene();
})();
