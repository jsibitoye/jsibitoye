(() => {
  const tool = document.querySelector('[data-fieldops]');
  if (!tool) return;
  let data;
  try { data = JSON.parse(tool.querySelector('[data-fieldops-data]').textContent); } catch { return; }
  if (!Array.isArray(data.profiles) || !Array.isArray(data.common) || !data.profiles.length) return;
  const select = tool.querySelector('[data-fieldops-job]');
  const items = tool.querySelector('[data-fieldops-items]');
  const status = tool.querySelector('[data-fieldops-status]');
  const download = tool.querySelector('[data-fieldops-download]');
  const copy = tool.querySelector('[data-fieldops-copy]');
  const selections = new Map();
  let profile = data.profiles[0];
  const boxes = () => [...items.querySelectorAll('input')];
  const remember = () => selections.set(profile.id, boxes().map(input => input.checked));
  const updateCount = () => {
    const count = boxes().filter(input => input.checked).length;
    download.disabled = count === 0;
    copy.disabled = count === 0;
    status.textContent = `${count} of ${boxes().length} checks included.`;
  };
  const render = () => {
    profile = data.profiles.find(item => item.id === select.value) || data.profiles[0];
    const saved = selections.get(profile.id);
    const fragment = document.createDocumentFragment();
    [...data.common, ...profile.items].forEach((text, index) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      const span = document.createElement('span');
      input.type = 'checkbox'; input.checked = saved ? saved[index] : true;
      input.value = text; span.textContent = text;
      label.append(input, span); fragment.append(label);
    });
    items.replaceChildren(fragment);
    tool.querySelectorAll('[data-playbook]').forEach(link => { link.hidden = link.dataset.playbook !== profile.id; });
    updateCount();
  };
  const exportText = () => [
    `# Preparation plan: ${profile.title}`, '',
    'Selected checks to perform. This is not a completion record.', '',
    ...boxes().filter(input => input.checked).map(input => `- [ ] ${input.value}`), '',
    `Playbook: ${profile.url}`, '',
    "Follow the client's approved procedure. Record actual test results and acceptance separately.",
    'Prepared with Josh Ibitoye’s FieldOps checklist.', ''
  ].join('\n');
  items.addEventListener('change', () => { remember(); updateCount(); });
  select.addEventListener('change', render);
  tool.querySelector('[data-fieldops-reset]').addEventListener('click', () => {
    selections.delete(profile.id); render();
  });
  download.addEventListener('click', () => {
    if (download.disabled) return;
    const url = URL.createObjectURL(new Blob([exportText()], { type: 'text/markdown;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url; link.download = `fieldops-${profile.id}-preparation.md`;
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'Checklist download started.';
  });
  if (!navigator.clipboard?.writeText) copy.hidden = true;
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(exportText()); status.textContent = 'Checklist copied.'; }
    catch { status.textContent = 'Copy is unavailable. Use Download checklist instead.'; }
  });
  render();
  tool.querySelector('.fieldops-fallback').hidden = true;
  tool.querySelector('.fieldops-controls').hidden = false;
  tool.querySelector('.fieldops-interactive').hidden = false;
})();
