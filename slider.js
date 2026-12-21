/* before and after: drag, tap or use the arrow keys to slide between the two pages; without scripting both halves show */
(() => {
  document.querySelectorAll('.ba__slide').forEach((box) => {
    const range = box.querySelector('.ba__range');
    const set = (v) => {
      const x = Math.min(100, Math.max(0, v));
      range.value = x;
      range.setAttribute('aria-valuetext', `${Math.round(x)}% before, ${100 - Math.round(x)}% after`);
      box.style.setProperty('--x', `${x}%`);
    };
    const at = (e) => { const r = box.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };
    range.hidden = false;
    set(50);
    range.addEventListener('input', () => set(Number(range.value)));
    box.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      box.setPointerCapture(e.pointerId);
      if (e.pointerType === 'mouse') { e.preventDefault(); at(e); range.focus({ preventScroll: true }); }
    });
    box.addEventListener('pointermove', (e) => { if (box.hasPointerCapture(e.pointerId)) at(e); });
    /* a tap on a phone moves the line too; a vertical swipe still scrolls the page */
    box.addEventListener('click', at);
  });
})();
