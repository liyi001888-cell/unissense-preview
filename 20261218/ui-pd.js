(() => {
  const tabs = [...document.querySelectorAll('[data-sotab]')];
  if (!tabs.length) return;
  const panels = [...document.querySelectorAll('[data-sopanel]')];
  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      for (const t of tabs) {
        const on = t === tab;
        t.classList.toggle('on', on);
        t.setAttribute('aria-selected', String(on));
      }
      for (const panel of panels) {
        panel.classList.toggle('on', panel.dataset.sopanel === tab.dataset.sotab);
      }
    });
  }
})();
