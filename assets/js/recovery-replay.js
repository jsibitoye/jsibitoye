// A view switcher for server-rendered evidence, not a CLI simulator.
// Without JavaScript both recorded snapshots and all disclosures remain available.
(() => {
  document.querySelectorAll('[data-recovery-replay]').forEach(replay => {
    const controls = replay.querySelector('[data-recovery-controls]');
    const status = replay.querySelector('[data-recovery-status]');
    const choices = [...replay.querySelectorAll('[data-recovery-choice]')];
    const panels = [...replay.querySelectorAll('[data-recovery-panel]')];
    const comparison = choices.find(choice => choice.value === 'compare');
    if (!controls || !status || !comparison || !panels.length) return;
    if (choices.some(choice => choice.value !== 'compare' &&
      !panels.some(panel => panel.dataset.recoveryPanel === choice.value))) return;

    const show = choice => {
      if (!choices.includes(choice)) return;
      panels.forEach(panel => {
        panel.hidden = choice.value !== 'compare' &&
          panel.dataset.recoveryPanel !== choice.value;
      });
      replay.dataset.recoveryView = choice.value;
      status.textContent = choice.dataset.announcement;
    };

    choices.forEach(choice => {
      choice.addEventListener('change', () => {
        if (choice.checked) show(choice);
      });
    });
    controls.hidden = false;
    status.hidden = false;
    show(choices.find(choice => choice.checked) || comparison);
  });
})();
