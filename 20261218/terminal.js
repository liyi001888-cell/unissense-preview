(() => {
  const filters = document.querySelector('.terminal-filters');
  const groups = [...filters.querySelectorAll('[data-filter]')];
  const grid = document.querySelector('.terminal-grid');
  const empty = document.querySelector('.terminal-empty');
  const params = new URLSearchParams(location.search);

  function update() {
    const selected = groups.map(group => {
      const key = group.dataset.filter;
      const value = params.get(key) || '';
      for (const button of group.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', String(button.value === value));
      }
      return [key, value];
    });
    for (const card of grid.children) {
      card.hidden = selected.some(([key, value]) => value && card.dataset[key] !== value);
    }
    grid.hidden = ![...grid.children].some(card => !card.hidden);
    empty.hidden = !grid.hidden;
  }

  for (const group of groups) {
    const key = group.dataset.filter;
    if (![...group.querySelectorAll('button')].some(button => button.value === params.get(key))) {
      params.delete(key);
    }
  }

  function applyFilters() {
    const url = new URL(location.href);
    url.search = params.toString();
    if (location.protocol !== 'file:') history.replaceState(null, '', url);
    update();
  }

  filters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const key = button.closest('[data-filter]').dataset.filter;
    if (button.value) params.set(key, button.value);
    else params.delete(key);
    applyFilters();
  });
  empty.querySelector('button').addEventListener('click', () => {
    for (const group of groups) params.delete(group.dataset.filter);
    applyFilters();
    filters.querySelector('button').focus({preventScroll: true});
  });
  update();
})();
