/* LC WEB CODE V2 — Revisi 7: optional detail on demand; only one stage open. */
(() => {
  'use strict';
  const root = document.getElementById('processInteractive');
  if (!root) return;
  const buttons = Array.from(root.querySelectorAll('[data-process-step]'));
  const panels = new Map(Array.from(root.querySelectorAll('.process-detail[id]')).map(panel => [panel.id.replace('process-panel-', ''), panel]));

  function showStage(selected) {
    for (const button of buttons) {
      const active = button.dataset.processStep === selected;
      button.setAttribute('aria-expanded', String(active));
      const panel = panels.get(button.dataset.processStep);
      if (panel) panel.hidden = !active;
    }
  }

  buttons.forEach(button => button.addEventListener('click', () => {
    const selected = button.dataset.processStep;
    showStage(button.getAttribute('aria-expanded') === 'true' ? null : selected);
  }));
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && buttons.some(button => button.getAttribute('aria-expanded') === 'true')) {
      showStage(null);
    }
  });
  showStage(null);
})();
