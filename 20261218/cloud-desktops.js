(() => {
  const tabs = [...document.querySelectorAll('.catalog-bar [role="tab"]')];
  function select(product) {
    for (const tab of tabs) {
      const active = tab.value === product;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active) document.title = tab.textContent + ' · 紫光汇智';
    }
    for (const section of document.querySelectorAll('[data-desktop]')) {
      section.hidden = section.dataset.desktop !== product;
    }
  }

  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      select(tab.value);
      history.replaceState(null, '', '#' + tab.value);
    });
    tab.addEventListener('keydown', event => {
      const next = {
        ArrowLeft: tabs.find(item => item !== tab),
        ArrowRight: tabs.find(item => item !== tab),
        Home: tabs[0],
        End: tabs[tabs.length - 1]
      }[event.key];
      if (!next) return;
      event.preventDefault();
      next.focus();
      next.click();
    });
  }

  const sync = () => select(location.hash === '#h3c' ? 'h3c' : 'nex');
  window.addEventListener('hashchange', sync);
  sync();
})();
