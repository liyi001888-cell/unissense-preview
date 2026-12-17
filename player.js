(() => {
  document.body.insertAdjacentHTML('beforeend', `<dialog class="film-dialog" aria-label="宣传视频播放器">
  <button type="button" aria-label="关闭播放器">×</button>
  <video controls playsinline preload="none" poster="assets/about-presenter.png"></video>
  <p role="status" hidden>视频暂时无法播放</p>
</dialog>`);
  const dialog = document.querySelector('.film-dialog');
  const video = dialog.querySelector('video');
  const status = dialog.querySelector('p');

  document.addEventListener('click', event => {
    const button = event.target.closest('button[data-src][aria-haspopup="dialog"]');
    if (!button) return;
    status.hidden = true;
    const card = button.closest('.video-card');
    dialog.classList.toggle('portrait', Boolean(card));
    video.poster = card ? card.querySelector('img').src : 'assets/about-presenter.png';
    video.src = button.dataset.src;
    dialog.showModal();
    video.play().catch(error => {
      if (dialog.open && error.name === 'NotSupportedError') status.hidden = false;
    });
  });
  window.addEventListener('hashchange', () => dialog.close());
  video.addEventListener('error', () => { if (dialog.open) status.hidden = false; });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !document.fullscreenElement) {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
  });
  window.addEventListener('pagehide', () => dialog.close());
})();
