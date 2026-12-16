(() => {
  const links = [...document.querySelectorAll('.about-tabs a')];

  function selectSection() {
    const selected = links.find(link => link.hash === location.hash) || links[1];
    const profile = selected.hash === '#brand';
    document.querySelector('.about-tabs').hidden = profile;
    document.querySelector('.profile-tagline').hidden = !profile;
    document.querySelector('.news-tagline').hidden = profile;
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
