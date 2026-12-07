import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const data = JSON.parse(await readFile(new URL('../data/recovery_replay.json', import.meta.url), 'utf8'));
const original = data.snapshots.find(snapshot => snapshot.id === 'baseline');
const corrected = data.snapshots.find(snapshot => snapshot.id === 'corrected');

// Protect the important distinction in the published experiment: successful
// recovery and passing characterization do not imply the newer requirement passed.
test('original checks pass while the newer capacity requirement remains unmet', () => {
  assert.equal(original.hashes_and_modes_match, true);
  assert.equal(original.tests_passed, 4);
  assert.equal(original.test_role, 'characterization');
  assert.equal(original.capacity_contract_satisfied, false);
  assert.equal(original.oversized_task_rejected, false);
  assert.match(original.checks_summary, /characterization/);
  assert.match(original.outcome_title, /not met/);
  assert.match(original.announcement, /capacity requirement was not met/);
});

test('corrected checks require rejection without overstating input coverage', () => {
  assert.equal(corrected.hashes_and_modes_match, true);
  assert.equal(corrected.tests_passed, 4);
  assert.equal(corrected.test_role, 'acceptance');
  assert.equal(corrected.capacity_contract_satisfied, true);
  assert.equal(corrected.oversized_task_rejected, true);
  assert.match(corrected.outcome, /ValueError/);
  assert.equal(data.scenario.task_minutes, 21);
  assert.equal(data.scenario.capacity_minutes, 20);
});

test('saved-state staleness remains separate from unchecked workspace freshness', () => {
  assert.equal(data.latest_requirement.revision, 2);
  assert.equal(original.snapshot_state_revision, 1);
  assert.equal(corrected.snapshot_state_revision, 2);
  for (const snapshot of data.snapshots) {
    assert.equal(snapshot.latest_state_revision, data.latest_requirement.revision);
    assert.equal(snapshot.snapshot_is_stale, snapshot.snapshot_state_revision < snapshot.latest_state_revision);
    assert.equal(snapshot.workspace_freshness, 'not_checked');
  }
  assert.match(data.freshness_note, /does not verify uncaptured edits/);
});

test('recorded inventory and byte totals retain the published source boundary', () => {
  assert.equal(data.snapshots.length, 2);
  assert.equal(data.files.length, 8);
  assert.equal(new Set(data.files.map(file => file.path)).size, 8);
  assert.equal(original.file_count, 8);
  assert.equal(corrected.file_count, 8);
  assert.equal(original.bytes, 12397);
  assert.equal(corrected.bytes, 12547);
  for (const snapshot of data.snapshots) {
    assert.equal(snapshot.bytes_display.replaceAll(',', ''), String(snapshot.bytes));
  }
  assert.deepEqual(data.files.slice(-2).map(file => file.path), ['acceptance.py', 'PILOT_SOURCE.json']);
});

test('evidence is tied to reviewed public revisions, not a changing main branch', () => {
  assert.equal(data.qualified_commit, '1d255a5b6cfd8080294e08ff132702ee68cb5ac6');
  assert.equal(data.evidence_blob, '0c0a21ef8717d50ba645db13ffc8149e6c4bb269');
  assert.equal(data.report_blob, 'fc07fe565963ed84a40487fbe88a02da096d3de8');
  for (const source of [...data.sources, data.latest_requirement]) {
    const url = new URL(source.url);
    assert.equal(url.origin, 'https://github.com');
    assert.match(url.pathname, /^\/jsibitoye\/continuity-checkpoint-cli\/blob\/[a-f0-9]{40}\//);
  }
});
