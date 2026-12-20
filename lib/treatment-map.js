(function () {
  'use strict';
  const panel = document.getElementById('map-panel');
  const dialog = document.getElementById('map-dialog');
  const openButton = document.getElementById('map-open');
  const closeButton = document.getElementById('map-close');
  const scroll = document.getElementById('map-scroll');
  const canvas = document.getElementById('map-canvas');
  const dialogBody = document.getElementById('map-dialog-body');
  const minus = document.getElementById('map-minus');
  const plus = document.getElementById('map-plus');
  const fit = document.getElementById('map-fit');
  const home = panel.parentNode;
  let scale = 1;
  let previousOverflow = '';
  function zoom(next) {
    const oldWidth = canvas.offsetWidth;
    const oldHeight = canvas.offsetHeight;
    const centerX = scroll.scrollLeft + scroll.clientWidth / 2;
    const centerY = scroll.scrollTop + scroll.clientHeight / 2;
    scale = Math.max(1, Math.min(2.5, next));
    const baseWidth = Math.max(scroll.clientWidth - 10, 640);
    canvas.style.setProperty('--map-width', Math.round(baseWidth * scale) + 'px');
    if (scale === 1) {
      scroll.scrollLeft = 0;
      scroll.scrollTop = 0;
    } else {
      scroll.scrollLeft = centerX * canvas.offsetWidth / (oldWidth || 1) - scroll.clientWidth / 2;
      scroll.scrollTop = centerY * canvas.offsetHeight / (oldHeight || 1) - scroll.clientHeight / 2;
    }
    minus.disabled = scale <= 1;
    plus.disabled = scale >= 2.5;
  }
  openButton.addEventListener('click', function () {
    panel.classList.add('map-expanded');
    dialogBody.appendChild(panel);
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    zoom(1);
    closeButton.focus();
  });
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  } });
  dialog.addEventListener('close', function () {
    panel.classList.remove('map-expanded');
    canvas.style.removeProperty('--map-width');
    document.body.style.overflow = previousOverflow;
    home.insertBefore(panel, dialog);
    scroll.scrollLeft = 0;
    scroll.scrollTop = 0;
    openButton.focus();
  });
  minus.addEventListener('click', () => zoom(scale - .25));
  plus.addEventListener('click', () => zoom(scale + .25));
  fit.addEventListener('click', () => zoom(1));
  window.addEventListener('resize', () => { if (dialog.open) zoom(scale); });
}());