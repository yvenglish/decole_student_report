document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.skill-card').forEach(card => {
    const percent = Number(card.dataset.percent || 0);
    const bar = card.querySelector('.bar span');
    if (bar) {
      requestAnimationFrame(() => {
        bar.style.width = `${Math.max(0, Math.min(100, percent))}%`;
      });
    }
  });

  const printBtn = document.querySelector('#printBtn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
});
