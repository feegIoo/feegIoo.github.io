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
  function zoom(next, focal) {
    const oldWidth = canvas.offsetWidth;
    const oldHeight = canvas.offsetHeight;
    const viewportX = focal ? focal.x : scroll.clientWidth / 2;
    const viewportY = focal ? focal.y : scroll.clientHeight / 2;
    const centerX = scroll.scrollLeft + viewportX;
    const centerY = scroll.scrollTop + viewportY;
    const available = Math.max(scroll.clientWidth - 10, 1);
    const baseWidth = Math.max(available, 640);
    const minScale = Math.min(1, available / baseWidth);
    scale = Math.max(minScale, Math.min(2.5, next));
    canvas.style.setProperty('--map-width', Math.round(baseWidth * scale) + 'px');
    if (scale === 1 && !focal) {
      scroll.scrollLeft = 0;
      scroll.scrollTop = 0;
    } else {
      scroll.scrollLeft = centerX * canvas.offsetWidth / (oldWidth || 1) - viewportX;
      scroll.scrollTop = centerY * canvas.offsetHeight / (oldHeight || 1) - viewportY;
    }
    minus.disabled = scale <= minScale + 0.001;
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
  // A two-finger gesture uses the same zoom state as the +/- controls.
  let pinch = null;
  function touchDistance(touches) {
    return Math.hypot(touches[1].clientX - touches[0].clientX, touches[1].clientY - touches[0].clientY);
  }
  scroll.addEventListener('touchstart', event => {
    if (!dialog.open || event.touches.length !== 2) return;
    if (event.cancelable) event.preventDefault();
    pinch = { distance: touchDistance(event.touches), scale };
  }, { passive: false });
  scroll.addEventListener('touchmove', event => {
    if (!dialog.open || event.touches.length !== 2 || !pinch || !pinch.distance) return;
    if (event.cancelable) event.preventDefault();
    const rect = scroll.getBoundingClientRect();
    const focal = {
      x: (event.touches[0].clientX + event.touches[1].clientX) / 2 - rect.left,
      y: (event.touches[0].clientY + event.touches[1].clientY) / 2 - rect.top
    };
    zoom(pinch.scale * touchDistance(event.touches) / pinch.distance, focal);
  }, { passive: false });
  ['touchend','touchcancel'].forEach(type => scroll.addEventListener(type, () => { pinch = null; }, { passive: true }));
  window.addEventListener('resize', () => { if (dialog.open) zoom(scale); });
}());