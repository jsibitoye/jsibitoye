// Run with node scripts/engineering-tools-test.cjs. No network or dependencies required.
"use strict";
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { calculate, specs, cidr, show4, show6, controls, mount } = require("../static/engineering-tools.js");

function run(key, values = {}) {
  const spec = specs[key];
  const defaults = Object.fromEntries(spec.fields.map(f => [f.key, f.value]));
  return calculate(spec, { ...defaults, ...values });
}
const facts = result => Object.fromEntries(result.facts);
const subnet = block => run("subnet", { block });
const stamp = (type, value) => run("timestamp", { type, value });

test("IPv4 normal and point-to-point address ranges", () => {
  assert.equal(run("subnet").title, "192.0.2.64/26");
  assert.equal(facts(run("subnet"))["Conventional host slots"], "62");
  assert.equal(facts(subnet("0.0.0.0/0"))["Last address"], "255.255.255.255");
  assert.equal(facts(subnet("192.0.2.3/31"))["Host range"], "192.0.2.2 – 192.0.2.3");
  assert.equal(facts(subnet("192.0.2.3/32"))["Host range"], "192.0.2.3");
  assert.equal(facts(subnet("255.255.255.255/32"))["Broadcast"], "None");
});

test("IPv6 canonical compression, full-width boundaries, mixed address input", () => {
  assert.equal(subnet("2001:db8:4::20/64").title, "2001:db8:4::/64");
  assert.equal(subnet("2001:0000:0000:3:4:0:0:ABCD/128").title, "2001::3:4:0:0:abcd/128");
  assert.equal(subnet("::ffff:192.0.2.73/120").title, "::ffff:c000:200/120");
  assert.equal(subnet("::1/0").title, "::/0");
  assert.equal(facts(subnet("::/0"))["Last address"], "ffff:ffff:ffff:ffff:ffff:ffff:ffff:ffff");
  assert.equal(facts(subnet("::/64"))["Total addresses"], "18,446,744,073,709,551,616");
  assert.equal(facts(subnet("::1/127"))["Total addresses"], "2");
  assert.equal(facts(subnet("::1/128"))["Total addresses"], "1");
  assert.equal(facts(subnet("::1/128")).Broadcast, undefined);
});

test("address arithmetic round trips through every prefix length", () => {
  for (const [address, bits, repr] of [["203.0.113.201", 32, show4], ["2001:db8:1:2::ff", 128, show6]]) {
    for (let prefix = 0; prefix <= bits; prefix++) {
      const b = cidr(address + "/" + prefix);
      assert.ok(b.start <= b.addr && b.addr <= b.end);
      assert.equal(b.start % b.count, 0n);
      assert.equal(b.end - b.start + 1n, 2n ** BigInt(bits - prefix));
      assert.equal(cidr(repr(b.start) + "/" + prefix).addr, b.start);
      assert.equal(cidr(repr(b.end) + "/" + prefix).addr, b.end);
    }
  }
  for (const bad of ["", "1.1.1.1", "0.0.0.0/33", "1.1.1.1/07", "010.0.0.0/8", "256.1.1.1/1", "2:3/1",
    "1:2:3:4:5:6:7:8::/0", "1::2::3/40", ":::1/5", "::/129", "gggg::/1", "::ffff:1.2.3.999/120"])
    assert.throws(() => subnet(bad));
});

test("VLAN planning includes gateways, sorts by size and rejects invalid allocations", () => {
  const result = run("vlan");
  assert.equal(result.title, "816 unallocated addresses");
  assert.deepEqual(result.table[1], [
    ["20 · Guest", "10.77.0.0/25", "10.77.0.1", 120, 5],
    ["10 · Staff", "10.77.0.128/26", "10.77.0.129", 40, 21],
    ["30 · Equipment", "10.77.0.192/28", "10.77.0.193", 12, 1]
  ]);
  assert.equal(run("vlan", { pool: "10.0.0.0/30", zones: "2, Lab, 1" }).title, "0 unallocated addresses");
  assert.throws(() => run("vlan", { pool: "10.0.0.0/30", zones: "2, Lab, 2" }), /need 8/);
  assert.throws(() => run("vlan", { pool: "10.0.0.1/26" }), /network address/);
  assert.throws(() => run("vlan", { zones: "10, A, 1\n010, B, 1" }), /appears twice/);
  for (const zones of ["0,Lab,10", "4095,Lab,10", "A, ,10", "1, A, 0", "5, A, 1.2"])
    assert.throws(() => run("vlan", { zones }));
});

test("optical budget includes passive loss, receive power and reserve", () => {
  const result = run("fiber");
  assert.equal(result.title, "7.1 dB remaining");
  assert.equal(facts(result)["Power budget"], "15 dB");
  assert.equal(facts(result)["Path loss"], "4.9 dB");
  assert.equal(facts(result)["Estimated receive power"], "-7.9 dBm");
  assert.equal(run("fiber", { reserve: 10.1 }).title, "0 dB remaining");
  assert.equal(run("fiber", { reserve: 11 }).title, "0.9 dB shortfall");
  for (const invalid of [{ pairs: 1.2 }, { joints: "" }, { km: -1 }, { tx: "NaN" }, { rx: "Infinity" }])
    assert.throws(() => run("fiber", invalid));
});

test("loss sampling matches the displayed seed, including all and no replies", () => {
  const result = run("latency");
  assert.deepEqual(result, run("latency"));
  assert.equal(result.title, "1% observed loss");
  assert.equal(facts(result)["Mean RTT"], "30.22 ms");
  assert.equal(facts(result)["95th percentile RTT"], "37.6 ms");
  assert.notDeepEqual(result.trace, run("latency", { seed: 43 }).trace);
  assert.equal(facts(run("latency", { loss: 100 }))["Mean RTT"], "No replies");
  assert.equal(facts(run("latency", { loss: 0, jitter: 0 }))["Mean RTT"], "30 ms");
  assert.equal(run("latency", { packets: 10000 }).trace.length, 100);
  assert.throws(() => run("latency", { jitter: 31 }));
  assert.throws(() => run("latency", { packets: 0 }));
});

test("risk matrix accepts only defined categories", () => {
  const result = run("risk");
  assert.equal(result.title, "12 / 25");
  assert.equal(facts(result)["Illustrative priority"], "high");
  for (let likelihood = 1; likelihood <= 5; likelihood++) for (let impact = 1; impact <= 5; impact++) {
    assert.equal(run("risk", { likelihood, impact }).title, likelihood * impact + " / 25");
  }
  assert.throws(() => run("risk", { impact: 6 }));
});

test("FILETIME and Unix conversions retain every 100 ns tick including negative Unix times", () => {
  assert.equal(stamp("filetime", "0").title, "1601-01-01T00:00:00Z");
  assert.equal(stamp("filetime", "133801632000000000").title, "2025-01-01T00:00:00Z");
  assert.equal(stamp("millis", "1735689600000").title, run("timestamp").title);
  assert.equal(stamp("iso", "2025-01-01T05:30:00+05:30").title, run("timestamp").title);
  assert.equal(stamp("seconds", "-0.0000001").title, "1969-12-31T23:59:59.9999999Z");
  assert.equal(facts(stamp("millis", "-0.0001"))["Windows FILETIME"], "116444735999999999");
  assert.equal(facts(stamp("iso", "1600-01-01T00:00:00Z"))["Windows FILETIME"], "Before 1601");
  for (const tick of ["1", "116444735999999999", "116444736000000000", "133801632000000001", "2650467743999999999"]) {
    const r = stamp("filetime", tick);
    assert.equal(facts(stamp("iso", r.title))["Windows FILETIME"], tick);
    assert.equal(stamp("seconds", facts(r)["Unix seconds"]).title, r.title);
    assert.equal(stamp("millis", facts(r)["Unix milliseconds"]).title, r.title);
  }
  for (const bad of ["2025-02-29T00:00:00Z", "2025-02-03T00:00:00", "2025-02-03T00:00:00+25:30", "2025-12-31T23:59:60Z"])
    assert.throws(() => stamp("iso", bad));
  assert.throws(() => stamp("filetime", "-1"));
  assert.throws(() => stamp("filetime", "18446744073709551616"));
  assert.throws(() => stamp("seconds", "1.12345678"));
});

test("incident timeline normalizes offsets and preserves the input order of ties", () => {
  assert.deepEqual(run("timeline").table[1].map(r => r[0]), [2, 3, 1]);
  const r = run("timeline", { events: "2025-01-01T00:00:00.0000001Z | Last\n2025-01-01T00:00:00Z | A\n2025-01-01T04:00:00+04:00 | B" });
  assert.deepEqual(r.table[1].map(row => row[2]), ["A", "B", "Last"]);
  assert.equal(r.table[1][2][3], "0.0000001");
  assert.throws(() => run("timeline", { events: "2025-01-01T00:00:00Z | A\n2025-01-01 | B" }), /Line 2/);
});

test("checklist exposes the next unchecked item and an accurate completion count", () => {
  const total = Object.values(controls).flat().length;
  assert.equal(total, 12);
  assert.deepEqual(calculate(specs.cloud, Array(total).fill(true)).progress, [12, 12]);
  assert.match(calculate(specs.cloud, Array(total).fill(false)).note, /multi-factor/);
});

// Tiny DOM stand-in exercises the same render path used by each of the eight pages.
test("every widget mounts, handles edits, recalculates, and resets using text-safe output", () => {
  class Element {
    constructor(tag) { this.tag = tag; this.children = []; this.events = {}; this.textContent = ""; }
    append(...nodes) { this.children.push(...nodes); }
    replaceChildren(...nodes) { this.children = nodes; }
    setAttribute(key, value) { this[key] = value; }
    addEventListener(name, handler) { this.events[name] = handler; }
    focus() {}
    get all() { return [this, ...this.children.flatMap(c => c.all)]; }
    find(key) { return this.all.find(c => c.id === key || c.className === key); }
  }
  global.document = { createElement: tag => new Element(tag), createElementNS: (_ns, tag) => new Element(tag) };
  try {
    for (const tool of Object.keys(specs)) {
      const root = new Element("div");
      root.dataset = { tool };
      mount(root);
      const form = root.find("et-form"), original = root.find("et-answer").textContent;
      if (tool === "cloud") {
        form.all.find(c => c.type === "checkbox").checked = true;
        form.events.change();
        assert.equal(root.find("et-answer").textContent, "1 of 12 verified");
      } else {
        const submit = () => form.events.submit({ preventDefault() {} });
        if (tool === "timeline") {
          root.find("et-events").value = "2025-01-01T00:00:00Z | <b>Example</b>";
          submit();
          assert.ok(form.all.some(c => c.tag === "td" && c.textContent === "<b>Example</b>"));
        }
        form.all.find(c => c.id && c.id.startsWith("et-")).value = "";
        form.events.input();
        assert.ok(root.find("et-pending"));
        submit();
        assert.ok(root.find("et-error"));
      }
      form.find("et-reset").events.click();
      assert.equal(root.find("et-answer").textContent, original);
    }
  } finally { delete global.document; }
});
