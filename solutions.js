(() => {
  const scenes = {
    'cloud-health': {
      title: '云桌面医疗场景解决方案', image: 'solutions-hospital.png',
      summary: '面向医院门诊、医护工作站、办公与科研等场景，以融合架构应对差异化终端需求。',
      usage: '门诊诊室使用统一的业务桌面，护士站按班次切换账号，科研人员使用独立的桌面环境。'
    },
    'cloud-education': {
      title: '云桌面教育场景解决方案', image: 'solutions-classroom.png',
      summary: '按课程配置教学桌面，集中管理机房的软件版本和教学环境。',
      usage: '日常教学按课表切换课程镜像，考试时统一部署考试环境，结束后恢复教学桌面。'
    },
    'cloud-office': {
      title: '云桌面办公场景解决方案', image: 'solutions-office.png',
      summary: '按岗位分配桌面资源，集中管理办公应用与终端配置。',
      usage: '新员工入职时分配标准办公桌面，跨工位办公时通过个人账号访问原有工作环境。'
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
      title: '智能运维解决方案', image: 'template-23-2159.raw.png',
      summary: '集中查看视频监控设备的运行状态和异常告警，跟踪故障处理进度。',
      usage: '值班人员根据告警定位异常设备，安排现场排查，修复后复核视频画面并记录处理结果。'
    }
  };

  function renderScene() {
    const key = location.hash.slice(1);
    if (key === 'drone-forest') return location.replace('forest.html');
    const scene = Object.hasOwn(scenes, key) ? scenes[key] : scenes[key === 'drone' ? 'drone-safety' : 'cloud-health'];
    const main = document.querySelector('.scenario-detail');
    document.title = scene.title + ' · 紫光汇智';
    main.querySelector('h1').textContent = scene.title;
    main.querySelector('.solutions-banner p').textContent = key === 'operations'
      ? '视频监控运维' : scene.title.startsWith('云桌面') ? '云桌面综合解决方案' : '无人机综合解决方案';
    main.querySelector('img').src = 'assets/' + scene.image;
    const [summary, usage] = main.querySelectorAll('article p');
    summary.textContent = scene.summary;
    usage.textContent = scene.usage;
  }

  window.addEventListener('hashchange', renderScene);
  renderScene();
})();
