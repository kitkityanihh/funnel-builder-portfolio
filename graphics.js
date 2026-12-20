/* the graphic design page: filters by type, the time in Isabela, and the year */
(() => {
  const list = document.getElementById('gfx-list');
  const bar = document.querySelector('.gfx__head .filters');
  if (list && bar) {
    const items = [...list.children];
    const buttons = [...bar.querySelectorAll('.filters__btn')];
    bar.hidden = false;
    buttons.forEach((b) => b.addEventListener('click', () => {
      const f = b.dataset.filter;
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      items.forEach((li) => { li.hidden = f !== 'all' && li.dataset.cat !== f; });
    }));
  }

  const clock = document.getElementById('clock');
  if (clock) {
    const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', hour: 'numeric', minute: '2-digit' });
    const tick = () => { clock.textContent = fmt.format(new Date()); };
    tick();
    setInterval(tick, 15000);
  }
  const year = document.getElementById('year');
  if (year) { year.textContent = String(new Date().getFullYear()); year.dateTime = year.textContent; }
})();
