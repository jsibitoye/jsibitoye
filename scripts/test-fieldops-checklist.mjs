import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const source = await readFile(new URL('../assets/js/fieldops-checklist.js', import.meta.url), 'utf8');
const data = JSON.parse(await readFile(new URL('../data/fieldops_checklist.json', import.meta.url), 'utf8'));

// Exercise the actual browser script with the small DOM surface it uses.
// Native disabled-button behavior is preserved; no browser, storage or network.
function mount({ clipboard = 'available' } = {}) {
  const downloads = [];
  const copied = [];
  const blobs = [];
  const revoked = [];
  function element(tag = 'div') {
    const listeners = new Map();
    return {
      tag, children: [], dataset: {}, checked: false, hidden: false, disabled: false,
      value: '', textContent: '',
      append(...nodes) {
        for (const node of nodes) {
          this.children.push(...(node.tag === 'fragment' ? node.children : [node]));
        }
      },
      replaceChildren(...nodes) { this.children = []; this.append(...nodes); },
      querySelectorAll(selector) {
        assert.equal(selector, 'input');
        return this.children.flatMap(node => node.tag === 'input' ? [node] : node.querySelectorAll(selector));
      },
      addEventListener(type, listener) {
        const events = listeners.get(type) || [];
        events.push(listener); listeners.set(type, events);
      },
      async emit(type, target = this) {
        if (type === 'click' && this.disabled) return;
        for (const listener of listeners.get(type) || []) await listener({ target });
      },
      click() { if (this.tag === 'a') downloads.push({ name: this.download, href: this.href }); },
      remove() {}
    };
  }
  const nodes = Object.fromEntries([
    'data', 'job', 'items', 'status', 'download', 'copy', 'reset'
  ].map(name => [`[data-fieldops-${name}]`, element()]));
  nodes['[data-fieldops-data]'].textContent = JSON.stringify(data);
  nodes['[data-fieldops-job]'].value = data.profiles[0].id;
  for (const selector of ['.fieldops-fallback', '.fieldops-controls', '.fieldops-interactive']) {
    nodes[selector] = element();
    nodes[selector].hidden = selector !== '.fieldops-fallback';
  }
  const playbooks = data.profiles.map(profile => ({ hidden: false, dataset: { playbook: profile.id } }));
  const tool = {
    querySelector(selector) { return nodes[selector] || null; },
    querySelectorAll(selector) { assert.equal(selector, '[data-playbook]'); return playbooks; }
  };
  const context = {
    document: {
      querySelector(selector) { assert.equal(selector, '[data-fieldops]'); return tool; },
      createElement: element,
      createDocumentFragment: () => element('fragment'),
      body: element('body')
    },
    navigator: clipboard === 'unavailable' ? {} : { clipboard: { async writeText(text) {
      if (clipboard === 'rejected') throw new Error('Clipboard denied');
      copied.push(text);
    } } },
    Blob,
    URL: {
      createObjectURL(blob) { blobs.push(blob); return `blob:test-${blobs.length}`; },
      revokeObjectURL(url) { revoked.push(url); }
    },
    setTimeout(callback) { callback(); }
  };
  vm.runInNewContext(source, context, { filename: 'fieldops-checklist.js' });
  const node = name => nodes[`[data-fieldops-${name}]`];
  const boxes = () => node('items').querySelectorAll('input');
  return {
    node, boxes, playbooks, nodes, downloads, copied, blobs, revoked,
    async choose(id) { node('job').value = id; await node('job').emit('change'); },
    async check(index, checked) { const input = boxes()[index]; input.checked = checked; await node('items').emit('change', input); }
  };
}

test('job changes retain separate selections and the corresponding playbook', async () => {
  const ui = mount();
  const [first, second] = data.profiles;
  await ui.check(0, false);
  await ui.choose(second.id);
  assert.ok(ui.boxes().every(input => input.checked));
  await ui.check(1, false);
  await ui.choose(first.id);
  assert.equal(ui.boxes()[0].checked, false);
  assert.equal(ui.boxes()[1].checked, true);
  assert.deepEqual(ui.playbooks.filter(link => !link.hidden).map(link => link.dataset.playbook), [first.id]);
  await ui.choose(second.id);
  assert.equal(ui.boxes()[0].checked, true);
  assert.equal(ui.boxes()[1].checked, false);
});

test('an all-unchecked job stays empty after switching and cannot export', async () => {
  const ui = mount();
  for (let index = 0; index < ui.boxes().length; index++) await ui.check(index, false);
  assert.equal(ui.node('download').disabled, true);
  assert.equal(ui.node('copy').disabled, true);
  await ui.node('download').emit('click');
  assert.equal(ui.blobs.length, 0);
  await ui.choose(data.profiles[1].id);
  await ui.choose(data.profiles[0].id);
  assert.ok(ui.boxes().every(input => !input.checked));
  assert.equal(ui.node('status').textContent, `0 of ${ui.boxes().length} checks included.`);
});

test('select all resets only the active job', async () => {
  const ui = mount();
  await ui.check(0, false);
  await ui.choose(data.profiles[1].id);
  await ui.check(1, false);
  await ui.node('reset').emit('click');
  assert.ok(ui.boxes().every(input => input.checked));
  await ui.choose(data.profiles[0].id);
  assert.equal(ui.boxes()[0].checked, false);
});

test('download and copy export only included checks as an unfinished plan', async () => {
  const ui = mount();
  await ui.choose(data.profiles[1].id);
  const excluded = ui.boxes()[0].value;
  await ui.check(0, false);
  await ui.node('download').emit('click');
  const markdown = await ui.blobs[0].text();
  assert.equal(ui.blobs[0].type, 'text/markdown;charset=utf-8');
  assert.equal(ui.downloads[0].name, `fieldops-${data.profiles[1].id}-preparation.md`);
  assert.match(markdown, /Selected checks to perform\. This is not a completion record\./);
  assert.ok(markdown.includes(`Playbook: ${data.profiles[1].url}`));
  assert.ok(!markdown.includes(excluded));
  assert.equal(markdown.match(/^- \[ \] /gm).length, ui.boxes().length - 1);
  assert.doesNotMatch(markdown, /\[[xX]\]/);
  assert.deepEqual(ui.revoked, ['blob:test-1']);
  await ui.node('copy').emit('click');
  assert.equal(ui.copied[0], markdown);
});

test('clipboard failure leaves download available and gives an actionable status', async () => {
  const unavailable = mount({ clipboard: 'unavailable' });
  assert.equal(unavailable.node('copy').hidden, true);
  assert.equal(unavailable.node('download').disabled, false);
  const rejected = mount({ clipboard: 'rejected' });
  await rejected.node('copy').emit('click');
  assert.equal(rejected.node('status').textContent, 'Copy is unavailable. Use Download checklist instead.');
  assert.equal(rejected.node('download').disabled, false);
});
