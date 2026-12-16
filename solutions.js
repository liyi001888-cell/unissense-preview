(() => {
  const filters = document.querySelectorAll('.solutions-filters button');
  const cards = document.querySelectorAll('.solution-card');
  function showCategory() {
    const key = location.hash.slice(1);
    const selected = [...filters].find(button => button.value === key) || filters[0];
    for (const button of filters) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    for (const card of cards) {
      const scene = card.dataset.scene;
      card.hidden = scene !== selected.value && !scene.startsWith(selected.value + '-');
    }
  }

  for (const button of filters) {
    button.addEventListener('click', () => {
      location.hash = button.value;
    });
  }
  window.addEventListener('hashchange', showCategory);
  showCategory();
})();
