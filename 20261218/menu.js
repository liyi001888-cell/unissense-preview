(() => {
  const nav = document.querySelector('.site-nav');
  const triggers = [...nav.querySelectorAll('.nav-group > button')];
  const contact = nav.querySelector('[aria-haspopup="dialog"]');
  const dialog = document.createElement('dialog');
  dialog.id = 'contact-dialog';
  dialog.setAttribute('aria-labelledby', 'contact-title');
  dialog.setAttribute('aria-describedby', 'contact-description');
  dialog.innerHTML = `
    <button type="button" class="contact-close" aria-label="关闭联系我们弹窗">×</button>
    <form method="dialog">
      <h2 id="contact-title" tabindex="-1" autofocus>联系我们</h2>
      <p id="contact-description">如需了解产品与方案，请留下您的联系信息，我们的专属顾问会与您联系</p>
      <div class="contact-email">您也可以发送邮件至汇智邮箱：<a href="mailto:1000000000@qq.com">1000000000@qq.com</a>，我们会及时回复您。</div>
      <div class="contact-fields">
        <input name="name" autocomplete="name" aria-label="姓名" placeholder="姓名 *" required>
        <input type="tel" name="phone" autocomplete="tel" aria-label="电话" placeholder="电话 *" required>
        <label>城市 *
          <input name="city" autocomplete="address-level2" value="重庆市 重庆市" required>
        </label>
        <input name="wechat" aria-label="微信" placeholder="微信">
        <input type="email" name="email" autocomplete="email" aria-label="邮箱" placeholder="邮箱">
        <textarea name="notes" aria-label="备注" placeholder="备注"></textarea>
      </div>
      <button type="submit">提交</button>
      <p role="status"></p>
    </form>`;
  document.body.append(dialog);
  dialog.querySelector('.contact-close').addEventListener('click', () => dialog.close());
  const form = dialog.querySelector('form');
  const status = form.querySelector('[role="status"]');
  form.addEventListener('input', event => {
    event.target.setCustomValidity('');
    status.textContent = '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const field of form.querySelectorAll('[required]')) {
      if (!field.value.trim()) {
        field.setCustomValidity('请填写此项');
        field.reportValidity();
        return;
      }
    }
    status.textContent = '当前为预览版，联系信息尚未发送。';
  });
  dialog.addEventListener('close', () => {
    form.reset();
    form.querySelectorAll('input').forEach(input => input.setCustomValidity(''));
    status.textContent = '';
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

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
    if (button === contact) button = null;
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
      if (button === contact) {
        show(null);
        dialog.showModal();
        return;
      }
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

  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => show(null)));

  function focusRow(list, index) {
    const rows = [...list.querySelectorAll('a, li > span, li > button')];
    const target = rows[(index + rows.length) % rows.length];
    if (target.matches('span')) target.tabIndex = -1;
    target.focus();
  }

  nav.addEventListener('keydown', event => {
    const {key, target} = event;
    const list = target.closest('ul');
    const vertical = key === 'ArrowDown' || key === 'ArrowUp';
    const horizontal = key === 'ArrowLeft' || key === 'ArrowRight';
    if (!list && vertical && target !== contact) {
      show(target);
      focusRow(target.nextElementSibling, key === 'ArrowDown' ? 0 : -1);
    } else if (!list && horizontal) {
      const i = triggers.indexOf(target) + (key === 'ArrowRight' ? 1 : -1);
      const next = triggers[(i + triggers.length) % triggers.length];
      if (active) show(next);
      next.focus();
    } else if (list && vertical) {
      const i = [...list.querySelectorAll('a, li > span, li > button')].indexOf(target);
      focusRow(list, i + (key === 'ArrowDown' ? 1 : -1));
    } else if (horizontal && target.closest('.scenario-links')) {
      const next = key === 'ArrowRight' ? target.nextElementSibling : target.previousElementSibling;
      if (next) next.focus();
      else if (key === 'ArrowLeft') {
        active.focus();
        show(null);
      }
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
