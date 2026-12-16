(() => {
  const nav = document.querySelector('.site-nav');
  const triggers = [...nav.querySelectorAll('.nav-group > button')];
  let active = null;
  let clicked = false;
  let closeTimer;

  function close(button) {
    if (!button) return;
    const panel = button.nextElementSibling;
    panel.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    panel.querySelectorAll('[aria-expanded="true"]').forEach(close);
    panel.querySelectorAll('[aria-pressed="true"]').forEach(item => item.setAttribute('aria-pressed', 'false'));
  }

  function show(button) {
    clearTimeout(closeTimer);
    if (active === button) return;
    close(active);
    active = button;
    clicked = false;
    if (button) expand(button);
  }

  function expand(button) {
    button.setAttribute('aria-expanded', 'true');
    button.nextElementSibling.hidden = false;
  }

  for (const button of triggers) {
    button.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') show(button);
    });
    button.addEventListener('click', () => {
      if (active === button && clicked) return show(null);
      show(button);
      clicked = true;
    });
  }

  nav.addEventListener('pointerenter', () => clearTimeout(closeTimer));
  nav.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') closeTimer = setTimeout(() => show(null), 160);
  });
  nav.addEventListener('focusout', event => {
    // 切换菜单后，旧面板隐藏引发的失焦不应关闭新面板。
    if (event.target.closest('[hidden]')) return;
    if (!nav.contains(event.relatedTarget)) show(null);
  });
  nav.addEventListener('focusin', event => {
    if (active && !active.parentElement.contains(event.target)) show(null);
  });
  document.addEventListener('pointerdown', event => {
    if (!nav.contains(event.target)) show(null);
  });

  nav.querySelector('.terminal-entry > a').addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') expand(event.currentTarget);
  });
  nav.querySelectorAll('li > button[aria-controls]').forEach(button => {
    button.addEventListener('click', () => {
      if (button.nextElementSibling.hidden) expand(button);
      else close(button);
    });
  });
  nav.querySelectorAll('li').forEach(row => {
    row.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse') return;
      for (const sibling of row.parentElement.children) {
        if (sibling !== row) close(sibling.querySelector(':scope > [aria-expanded="true"]'));
      }
    });
  });
  nav.querySelectorAll('[aria-pressed]').forEach(model => {
    model.addEventListener('click', () => {
      nav.querySelectorAll('[aria-pressed]').forEach(item => item.setAttribute('aria-pressed', String(item === model)));
    });
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => show(null)));

  function focusRow(list, index) {
    const rows = list.children;
    const target = rows[(index + rows.length) % rows.length].firstElementChild;
    if (target.matches('span')) target.tabIndex = -1;
    target.focus();
  }

  nav.addEventListener('keydown', event => {
    const {key, target} = event;
    const list = target.closest('ul');
    const vertical = key === 'ArrowDown' || key === 'ArrowUp';
    const horizontal = key === 'ArrowLeft' || key === 'ArrowRight';
    if (!list && vertical) {
      show(target);
      focusRow(target.nextElementSibling, key === 'ArrowDown' ? 0 : -1);
    } else if (!list && horizontal) {
      const i = triggers.indexOf(target) + (key === 'ArrowRight' ? 1 : -1);
      const next = triggers[(i + triggers.length) % triggers.length];
      if (active) show(next);
      next.focus();
    } else if (list && vertical) {
      const i = [...list.children].indexOf(target.parentElement);
      focusRow(list, i + (key === 'ArrowDown' ? 1 : -1));
    } else if (list && key === 'ArrowRight' && target.hasAttribute('aria-controls')) {
      expand(target);
      focusRow(target.nextElementSibling, 0);
    } else if (list && key === 'ArrowLeft') {
      const parent = list.previousElementSibling;
      parent.focus();
      if (parent === active) show(null);
      else close(parent);
    } else return;
    event.preventDefault();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !active) return;
    const restore = nav.contains(document.activeElement);
    const trigger = active;
    show(null);
    if (restore) trigger.focus();
  });
})();
