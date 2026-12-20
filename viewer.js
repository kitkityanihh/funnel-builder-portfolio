/* the viewer: a landing page or a graphic opens in a dialog; without scripting the link opens the image itself */
(() => {
  const viewer = document.getElementById('viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const img = new Image();
  img.decoding = 'async';
  const title = document.getElementById('viewer-title');
  const open = document.getElementById('viewer-open');
  const scroll = viewer.querySelector('.viewer__scroll');
  let opener = null;

  document.querySelectorAll('.pages__link, .gfx__link').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      opener = a;
      const fit = a.classList.contains('gfx__link');
      viewer.classList.toggle('viewer--fit', fit);
      title.textContent = a.dataset.title;
      img.alt = fit ? `${a.dataset.title}, full size` : `${a.dataset.title}, the full page`;
      img.src = a.getAttribute('href');
      if (!img.isConnected) scroll.append(img);
      open.href = a.getAttribute('href');
      viewer.showModal();
      scroll.scrollTop = 0;
      scroll.focus({ preventScroll: true });
    });
  });
  document.getElementById('viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => { img.removeAttribute('src'); if (opener) opener.focus({ preventScroll: true }); });
})();
