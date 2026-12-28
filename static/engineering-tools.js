/* Browser-only engineering exercises. Inputs and results live in this page. */
(() => {
  "use strict";

  const fail = message => { throw new Error(message); };
  const fmt = n => n.toLocaleString("en-US", { maximumFractionDigits: 5 });
  const pad = (s, width) => String(s).padStart(width, "0");
  function number(raw, label, low, high, whole = false) {
    const s = String(raw).trim();
    const ok = whole ? /^\d+$/ : /^-?(?:\d+(?:\.\d{1,5})?|\.\d{1,5})$/;
    if (!ok.test(s) || +s < low || +s > high)
      fail(`${label} needs ${whole ? "a whole number" : "a number"} from ${low} to ${high}.${whole ? "" : " Use up to five decimal places."}`);
    return +s;
  }

  // All address arithmetic uses unsigned BigInt, including /0 and /128.
  function ipv4(s) {
    const parts = s.split(".");
    if (parts.length !== 4 || parts.some(p => !/^(0|[1-9]\d{0,2})$/.test(p) || +p > 255))
      fail("Use four decimal octets from 0 to 255 without leading zeroes.");
    return parts.reduce((a, p) => a * 256n + BigInt(p), 0n);
  }

  function ipv6(s) {
    if (s.includes(".")) {
      const i = s.lastIndexOf(":");
      const tail = ipv4(s.slice(i + 1));
      s = s.slice(0, i + 1) + (tail >> 16n).toString(16) + ":" + (tail & 65535n).toString(16);
    }
    const halves = s.split("::");
    const groups = half => half ? half.split(":") : [];
    const left = groups(halves[0]), right = groups(halves[1]);
    const gap = 8 - left.length - right.length;
    if (halves.length > 2 || (halves.length === 2 ? gap < 1 : gap !== 0) ||
        [...left, ...right].some(p => !/^[0-9a-f]{1,4}$/i.test(p)))
      fail("Use eight hexadecimal groups. You can compress one run of zeroes with ::.");
    return [...left, ...Array(gap).fill("0"), ...right].reduce((a, p) => a * 65536n + BigInt("0x" + p), 0n);
  }

  function show4(n) {
    return [24n, 16n, 8n, 0n].map(shift => (n >> shift) & 255n).join(".");
  }
  function show6(n) {
    const groups = n.toString(16).padStart(32, "0").match(/.{4}/g).map(x => parseInt(x, 16).toString(16));
    let first = -1, longest = 1;
    for (let i = 0; i < 8;) {
      if (groups[i] !== "0") { i++; continue; }
      const start = i;
      while (groups[i] === "0") i++;
      if (i - start > longest) { first = start; longest = i - start; }
    }
    return first < 0 ? groups.join(":") :
      groups.slice(0, first).join(":") + "::" + groups.slice(first + longest).join(":");
  }
  function cidr(raw) {
    const m = /^([^\s/]+)\/(0|[1-9]\d{0,2})$/.exec(raw.trim());
    if (!m) fail("Include a slash and a prefix length, such as 192.0.2.73/26 or 2001:db8::1/64.");
    const v6 = m[1].includes(":"), bits = v6 ? 128 : 32;
    const addr = v6 ? ipv6(m[1]) : ipv4(m[1]);
    const prefix = number(m[2], "Prefix length", 0, bits, true);
    const count = 1n << BigInt(bits - prefix), start = addr - addr % count;
    return { addr, v6, prefix, count, start, end: start + count - 1n };
  }
  function subnet({ block }) {
    const { v6, prefix, count, start, end } = cidr(block);
    const show = v6 ? show6 : show4;
    const out = {
      title: show(start) + "/" + prefix,
      facts: [["Total addresses", fmt(count)], ["Last address", show(end)]]
    };
    if (v6) {
      out.facts.push(["Prefix bits", prefix], ["Remaining bits", 128 - prefix]);
      out.note = "IPv6 has no broadcast address. This is the size of the entire block. Address assignment depends on the link and its reserved addresses.";
    } else {
      const special = prefix >= 31;
      out.facts.push(["Subnet mask", show4((1n << 32n) - count)],
        ["Broadcast", special ? "None" : show4(end)],
        [special ? "Addresses in range" : "Conventional host slots", fmt(special ? count : count - 2n)],
        ["Host range", prefix === 32 ? show4(start) :
          show4(special ? start : start + 1n) + " – " + show4(special ? end : end - 1n)]);
      out.note = prefix === 32 ? "A /32 specifies one IPv4 address." :
        prefix === 31 ? "Both addresses are endpoints on an RFC 3021 point-to-point link." :
        "Conventional sizing reserves the network and broadcast addresses. Special-use ranges and local policies can limit assignments further.";
    }
    return out;
  }

  function vlan({ pool, zones }) {
    const b = cidr(pool);
    if (b.v6) fail("Use an IPv4 pool for this planner.");
    if (b.addr !== b.start) fail(`Use the pool’s network address, ${show4(b.start)}/${b.prefix}.`);
    const rows = zones.trim().split(/\r?\n/);
    if (rows.length > 32) fail("Limit the plan to 32 VLANs.");
    const ids = new Set();
    const list = rows.map((line, i) => {
      const parts = line.split(",").map(s => s.trim());
      const [id, zone, raw] = parts;
      if (parts.length !== 3 || !zone || zone.length > 36)
        fail(`Line ${i + 1} needs an ID, a short name (1–36 characters) and the endpoint count separated by commas.`);
      const tag = number(id, "VLAN ID on line " + (i + 1), 1, 4094, true);
      if (ids.has(tag)) fail(`VLAN ${tag} appears twice. Give each zone a different ID.`);
      ids.add(tag);
      const hosts = number(raw, "Endpoint count on line " + (i + 1), 1, 4294967293, true);
      const size = 2 ** Math.ceil(Math.log2(hosts + 3));
      return { tag, zone, hosts, size };
    }).sort((a, b) => b.size - a.size || a.tag - b.tag);
    const needed = list.reduce((n, row) => n + row.size, 0);
    if (needed > b.count) fail(`These zones need ${fmt(needed)} addresses after rounding. Your pool has ${fmt(b.count)}. Enlarge it or reduce the plan.`);
    // Largest blocks first keeps each allocation aligned to its own prefix.
    let next = b.start;
    const plan = list.map(({ tag, zone, hosts, size }) => {
      const base = next;
      next += BigInt(size);
      return [tag + " · " + zone, show4(base) + "/" + (32 - Math.log2(size)), show4(base + 1n), hosts, size - hosts - 3];
    });
    return {
      title: fmt(b.count - BigInt(needed)) + " unallocated addresses",
      facts: [["Pool size", fmt(b.count)], ["Assigned to VLANs", fmt(needed)]],
      table: [["VLAN", "Subnet", "Gateway", "Endpoints", "Spare slots"], plan],
      note: "Each subnet reserves its network, gateway and broadcast addresses. Spare slots are inside assigned subnets. Validate local VLAN reservations and approved inter-zone policies before deployment."
    };
  }

  function fiber(v) {
    const cable = v.km * v.rate, connections = v.pairs * v.pairLoss, splices = v.joints * v.jointLoss;
    const budget = v.tx - v.rx, loss = cable + connections + splices;
    const headroom = +(budget - loss - v.reserve).toFixed(5);
    return {
      title: fmt(Math.abs(headroom)) + (headroom < 0 ? " dB shortfall" : " dB remaining"),
      facts: [["Power budget", fmt(budget) + " dB"], ["Path loss", fmt(loss) + " dB"],
        ["Estimated receive power", fmt(v.tx - loss) + " dBm"], ["Reserve", fmt(v.reserve) + " dB"]],
      table: [["Path element", "Calculation", "Loss"], [
        ["Fiber", v.km + " km × " + v.rate + " dB/km", fmt(cable) + " dB"],
        ["Mated pairs", v.pairs + " × " + v.pairLoss + " dB", fmt(connections) + " dB"],
        ["Splices", v.joints + " × " + v.jointLoss + " dB", fmt(splices) + " dB"]
      ]],
      note: "Remaining margin equals minimum launch power minus receiver sensitivity, path loss and reserve. Check overload, dispersion, wavelength and measured insertion loss separately."
    };
  }

  function latency({ packets, base, jitter, loss, seed }) {
    if (jitter > base) fail("Keep the jitter at or below the base round-trip time to avoid negative delays.");
    let state = seed;
    // Fixed-seed linear congruential generator for reproducible teaching samples.
    function draw() {
      state = (Math.imul(1664525, state) + 1013904223) >>> 0;
      return state / 4294967296;
    }
    const trace = Array.from({ length: packets }, () => {
      const missed = draw() < loss / 100;
      const rtt = base + jitter * (2 * draw() - 1);
      return missed ? null : rtt;
    });
    const received = trace.filter(t => t !== null).sort((a, b) => a - b);
    const n = received.length;
    const ms = t => n ? fmt(+t.toFixed(2)) + " ms" : "No replies";
    const facts = [
      ["Lost", (packets - n) + " of " + packets], ["Replies", fmt(n)],
      ["Mean RTT", ms(received.reduce((s, x) => s + x, 0) / n)],
      ["95th percentile RTT", ms(received[Math.ceil(.95 * n) - 1])]
    ];
    return {
      title: fmt(+((packets - n) / packets * 100).toFixed(2)) + "% observed loss",
      facts, trace: trace.slice(0, 100),
      note: "Each simulated packet has the same loss probability. Delay varies uniformly around the base. Only replies count toward the mean and nearest-rank 95th percentile. Change the seed for a different sample."
    };
  }

  const riskBand = score => score >= 16 ? "urgent" : score >= 10 ? "high" : score >= 5 ? "moderate" : "low";
  function risk({ likelihood, impact }) {
    const score = likelihood * impact;
    return {
      title: score + " / 25",
      facts: [["Likelihood × impact", likelihood + " × " + impact],
        ["Illustrative priority", riskBand(score)]],
      matrix: { likelihood, impact },
      note: "1–4 low, 5–9 moderate, 10–15 high, 16–25 urgent. These example bands help order a discussion. Consider severe consequences separately, even for rare events."
    };
  }

  // Signed 100-nanosecond ticks relative to 1970 stay exact even before the epoch.
  const WIN_EPOCH = 116444736000000000n, SECOND = 10000000n, MS = 10000n;
  const decimal = (ticks, scale) => {
    const v = ticks < 0n ? -ticks : ticks;
    const fraction = pad(v % scale, String(scale).length - 1).replace(/0+$/, "");
    return (ticks < 0n ? "-" : "") + String(v / scale) + (fraction ? "." + fraction : "");
  };
  function isoTicks(raw) {
    const m = /^(\d{4}-\d\d-\d\d)T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(?:\.(\d{1,7}))?(Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/i.exec(raw);
    if (!m || m[6] === "-00:00") fail("Use a date and time with seconds, up to seven fractional digits, and Z or a known offset such as −06:00 (use a plain minus sign).");
    const clock = m[1] + "T" + m[2] + ":" + m[3] + ":" + m[4];
    const local = Date.parse(clock + "Z");
    if (!Number.isFinite(local) || new Date(local).toISOString().slice(0, 19) !== clock) fail("Check the calendar date.");
    return BigInt(Date.parse(clock + m[6].toUpperCase())) * MS + BigInt((m[5] || "").padEnd(7, "0"));
  }
  function utc(ticks) {
    const fraction = ((ticks % SECOND) + SECOND) % SECOND;
    const ms = (ticks - fraction) / MS;
    if (ms < -62167219200000n || ms >= 253402300800000n) fail("Use a UTC year between 0000 and 9999.");
    const main = new Date(Number(ms)).toISOString().slice(0, 19);
    return main + (fraction ? "." + pad(fraction, 7).replace(/0+$/, "") : "") + "Z";
  }
  function parseTime(type, value) {
    const raw = value.trim();
    if (type === "iso") return isoTicks(raw);
    if (type === "filetime") {
      if (!/^\d{1,20}$/.test(raw) || BigInt(raw) > 18446744073709551615n)
        fail("Use an unsigned 64-bit integer for FILETIME.");
      return BigInt(raw) - WIN_EPOCH;
    }
    const digits = type === "seconds" ? 7 : 4;
    const m = /^(-?)(\d{1,18})(?:\.(\d+))?$/.exec(raw);
    if (!m || (m[3] || "").length > digits) fail(`Use a Unix number with up to ${digits} digits after the decimal point.`);
    return (m[1] ? -1n : 1n) * BigInt(m[2] + (m[3] || "").padEnd(digits, "0"));
  }
  function timestamp({ type, value }) {
    const ticks = parseTime(type, value);
    return {
      title: utc(ticks),
      facts: [["Unix seconds", decimal(ticks, SECOND)], ["Unix milliseconds", decimal(ticks, MS)],
        ["Windows FILETIME", ticks < -WIN_EPOCH ? "Before 1601" : String(ticks + WIN_EPOCH)]],
      note: "FILETIME counts 100 ns intervals from 1601-01-01 UTC. Some systems reserve zero or other values for missing times. Verify source semantics before treating any conversion as an event."
    };
  }

  function timeline({ events }) {
    const lines = events.trim().split(/\r?\n/);
    if (lines.length > 100) fail("Use up to 100 events at a time.");
    const ordered = lines.map((line, i) => {
      const cut = line.indexOf("|"), name = line.slice(cut + 1).trim();
      if (cut < 1 || !name || name.length > 120) fail(`Line ${i + 1} needs a timestamp, a | separator and a label of up to 120 characters.`);
      try {
        const t = isoTicks(line.slice(0, cut).trim());
        return { t, when: utc(t), name, i };
      } catch (err) { fail(`Line ${i + 1}. ${err.message}`); }
    }).sort((a, b) => a.t === b.t ? a.i - b.i : a.t < b.t ? -1 : 1);
    const span = ordered[ordered.length - 1].t - ordered[0].t;
    return {
      title: ordered.length === 1 ? "1 event" : ordered.length + " events",
      facts: [["Elapsed time", decimal(span, SECOND) + " s"]],
      table: [["Source line", "UTC time", "Event", "Gap (s)"], ordered.map((e, i) => [
        e.i + 1, e.when, e.name, i ? decimal(e.t - ordered[i - 1].t, SECOND) : "—"
      ])],
      note: "Equal timestamps retain the input order. A shared timestamp cannot establish causality. Check clock drift, time precision and delays in collection."
    };
  }

  const controls = {
    "Identity and access": [
      "Privileged accounts use multi-factor authentication.",
      "A named owner reviews roles and removes unused privileges.",
      "Workloads use short-lived identities where supported."
    ],
    "Data protection": [
      "Owners have reviewed public access and documented exceptions.",
      "Storage and transport encryption match the data classification.",
      "Access to encryption keys is limited and reviewed."
    ],
    "Logging and response": [
      "Administrative activity reaches a protected audit log.",
      "Retention matches the investigation window and applicable policy.",
      "A test alert reached the person responsible for responding."
    ],
    "Recovery": [
      "Critical data has a backup protected from routine changes.",
      "A recent restore was tested against recovery goals.",
      "A named owner keeps the incident plan and contact list current."
    ]
  };
  function cloud(checked) {
    const groups = Object.entries(controls);
    const count = groups.flatMap(([, items]) => items).length;
    const done = checked.filter(Boolean).length;
    const next = groups.flatMap(([, items]) => items).find((_, i) => !checked[i]);
    return {
      title: done + " of " + count + " verified",
      progress: [done, count],
      note: next ? "Next to review — " + next : "Record evidence and set a review date in your own system. Completing a checklist cannot certify a secure configuration."
    };
  }

  const text = (key, label, value, hint, area = false) =>
    ({ key, label, value, hint, kind: area ? "area" : "text" });
  const num = (key, label, value, min, max, whole = false) =>
    ({ key, label, value, min, max, whole, kind: "num" });
  const select = (key, label, value, choices) => ({ key, label, value, choices, kind: "select" });
  const scales = (key, label, value, entries) =>
    select(key, label, value, entries.map((s, i) => [String(i + 1), (i + 1) + " · " + s]));
  const specs = {
    subnet: { action: "Calculate subnet", run: subnet, fields: [
      text("block", "IP address and prefix length", "192.0.2.73/26", "For IPv6, try 2001:db8:4::20/64.")
    ] },
    vlan: { action: "Plan subnets", run: vlan, fields: [
      text("pool", "IPv4 address pool", "10.77.0.0/22", "Use the base network address and prefix."),
      text("zones", "VLANs", "10, Staff, 40\n20, Guest, 120\n30, Equipment, 12", "One zone per line. Enter the VLAN ID, label and endpoint count separated by commas. Use fictional labels.", true)
    ] },
    fiber: { action: "Calculate margin", run: fiber, fields: [
      num("tx", "Minimum transmit power (dBm)", -3, -100, 100),
      num("rx", "Receiver sensitivity (dBm)", -18, -100, 100),
      num("km", "Fiber length (km)", 10, 0, 10000),
      num("rate", "Attenuation (dB/km)", 0.35, 0, 100),
      num("pairs", "Mated connector pairs", 2, 0, 10000, true),
      num("pairLoss", "Loss per pair (dB)", 0.5, 0, 100),
      num("joints", "Splice count", 4, 0, 10000, true),
      num("jointLoss", "Loss per splice (dB)", 0.1, 0, 100),
      num("reserve", "Engineering reserve (dB)", 3, 0, 100)
    ] },
    latency: { action: "Run simulation", run: latency, fields: [
      num("packets", "Packets sent", 100, 1, 10000, true),
      num("base", "Base round-trip time (ms)", 30, 0, 60000),
      num("jitter", "Delay variation (± ms)", 8, 0, 60000),
      num("loss", "Loss probability (%)", 2, 0, 100),
      num("seed", "Sample seed", 42, 0, 4294967295, true)
    ] },
    risk: { action: "Calculate priority", run: risk, fields: [
      scales("likelihood", "Likelihood", 3, ["Rare", "Unlikely", "Possible", "Likely", "Almost certain"]),
      scales("impact", "Impact", 4, ["Negligible", "Minor", "Moderate", "Major", "Severe"])
    ] },
    timeline: { action: "Order events", run: timeline, fields: [
      text("events", "Events", "2025-01-01T00:00:08Z | Review started\n2024-12-31T18:00:00-06:00 | Alert created\n2025-01-01T01:00:03+01:00 | Alert delivered", "Use one timestamp and label per line with a | separator. Include seconds and an explicit offset. Use invented examples only.", true)
    ] },
    timestamp: { action: "Convert timestamp", run: timestamp, fields: [
      select("type", "Source format", "seconds", [
        ["seconds", "Unix seconds"], ["millis", "Unix milliseconds"], ["filetime", "Windows FILETIME"], ["iso", "ISO 8601 with offset"]
      ]),
      text("value", "Source timestamp", "1735689600", "Use decimal numbers or an ISO date with seconds and a time zone.")
    ] },
    cloud: { run: cloud }
  };

  function calculate(spec, values) {
    if (!spec.fields) return spec.run(values);
    const v = {};
    for (const field of spec.fields) {
      const raw = String(values[field.key] ?? "").trim();
      if (field.kind === "num") v[field.key] = number(raw, field.label, field.min, field.max, field.whole);
      else if (field.kind === "select") {
        if (!field.choices.some(([id]) => id === raw)) fail("Choose a valid " + field.label.toLowerCase() + ".");
        v[field.key] = raw;
      } else {
        if (!raw) fail("Enter a value for " + field.label.toLowerCase() + ".");
        if (raw.length > (field.kind === "area" ? 18000 : 128)) fail("Shorten the value in " + field.label.toLowerCase() + ".");
        v[field.key] = raw;
      }
    }
    return spec.run(v);
  }

  function el(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = "et-" + className;
    if (content !== undefined) node.textContent = String(content);
    return node;
  }
  function drawTable(headers, rows, title, highlight) {
    const scroll = el("div", "scroller"), tbl = el("table");
    scroll.tabIndex = 0;
    scroll.setAttribute("role", "region");
    scroll.setAttribute("aria-label", title);
    const head = el("thead"), heading = el("tr"), body = el("tbody");
    for (const name of headers) {
      const th = el("th", "", name);
      th.scope = "col";
      heading.append(th);
    }
    head.append(heading);
    for (const [i, data] of rows.entries()) {
      const row = el("tr");
      for (const [j, cell] of data.entries()) {
        const td = el(j ? "td" : "th", "", cell);
        if (!j) td.scope = "row";
        if (highlight && j) {
          const current = highlight.likelihood === 5 - i && highlight.impact === j;
          td.className = current ? "et-selected" : "et-band-" + riskBand(cell);
          if (current) td.setAttribute("aria-current", "true");
        }
        row.append(td);
      }
      body.append(row);
    }
    tbl.append(head, body);
    scroll.append(tbl);
    return scroll;
  }
  function drawTrace(trace) {
    const figure = el("figure", "trace");
    const shown = trace.length;
    figure.append(el("figcaption", "", "First " + shown + (shown === 1 ? " packet" : " packets") + " · bars show RTT, crosses mark loss"));
    const svg = (tag, attrs) => {
      const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
      for (const [key, val] of Object.entries(attrs)) node.setAttribute(key, String(val));
      return node;
    };
    const chart = svg("svg", { viewBox: "0 0 600 110", "aria-hidden": "true" });
    const max = Math.max(1, ...trace), step = 600 / shown;
    trace.forEach((v, i) => {
      const x = (i + .5) * step;
      if (v === null) {
        chart.append(svg("path", { d: `M${x - 2} 98l4 8m-4 0l4 -8`, class: "et-miss" }));
      } else {
        const width = Math.min(16, step * .7), height = 1 + 99 * v / max;
        chart.append(svg("rect", { x: x - width / 2, y: 106 - height, width, height, rx: 1 }));
      }
    });
    figure.append(chart);
    return figure;
  }
  function render(target, result) {
    const contents = [el("strong", "answer", result.title)];
    if (result.facts) {
      const list = el("dl", "stats");
      for (const [label, value] of result.facts) {
        const pair = el("div");
        pair.append(el("dt", "", label), el("dd", "", value));
        list.append(pair);
      }
      contents.push(list);
    }
    if (result.table) contents.push(drawTable(...result.table, "Detailed calculation"));
    if (result.trace) contents.push(drawTrace(result.trace));
    if (result.matrix) {
      const axes = [1, 2, 3, 4, 5];
      contents.push(el("p", "hint", "Likelihood down the rows · impact across the columns"),
        drawTable(["L / I", ...axes], [5, 4, 3, 2, 1].map(l => [l, ...axes.map(i => l * i)]), "Priority matrix", result.matrix));
    }
    if (result.progress) {
      const bar = el("progress");
      bar.max = result.progress[1];
      bar.value = result.progress[0];
      bar.setAttribute("aria-label", "Checklist completion");
      contents.push(bar);
    }
    contents.push(el("p", "hint", result.note));
    target.className = "et-output";
    target.replaceChildren(...contents);
  }
  function makeInput(field, container) {
    const box = el("div", field.kind === "area" || field.kind === "text" ? "wide" : "field");
    const id = "et-" + field.key, label = el("label", "", field.label);
    const input = el(field.kind === "select" ? "select" : field.kind === "area" ? "textarea" : "input");
    label.htmlFor = id;
    input.id = id;
    if (field.kind === "select") {
      for (const [value, name] of field.choices) {
        const option = el("option", "", name);
        option.value = value;
        input.append(option);
      }
    } else {
      input.autocomplete = "off";
      input.spellcheck = false;
      input.setAttribute("autocapitalize", "off");
      input.maxLength = field.kind === "area" ? 18000 : 128;
      if (field.kind === "area") input.rows = 5;
      if (field.kind === "num" && field.min >= 0) input.inputMode = field.whole ? "numeric" : "decimal";
    }
    input.value = String(field.value);
    box.append(label, input);
    if (field.hint) {
      const note = el("small", "hint", field.hint);
      note.id = id + "-hint";
      input.setAttribute("aria-describedby", note.id);
      box.append(note);
    }
    container.append(box);
    return input;
  }
  function makeChecklist(form) {
    const inputs = [];
    for (const [name, items] of Object.entries(controls)) {
      const group = el("fieldset");
      group.append(el("legend", "", name));
      for (const item of items) {
        const box = el("input"), label = el("label", "check");
        box.type = "checkbox";
        box.autocomplete = "off";
        label.append(box, el("span", "", item));
        group.append(label);
        inputs.push(box);
      }
      form.append(group);
    }
    return inputs;
  }

  function mount(root) {
    const spec = specs[root.dataset.tool];
    if (!spec) return;
    const form = el("form", "form"), output = el("div", "output"), actions = el("div", "actions");
    form.autocomplete = "off";
    output.setAttribute("role", "region");
    output.setAttribute("aria-label", "Result");
    output.setAttribute("aria-live", "polite");
    output.tabIndex = -1;
    const inputs = {}, checklist = !spec.fields;
    let checks;
    const reset = el("button", "reset", checklist ? "Clear checks" : "Reset example");
    reset.type = "button";
    function run() {
      const values = checklist ? checks.map(c => c.checked) :
        Object.fromEntries(spec.fields.map(f => [f.key, inputs[f.key].value]));
      try {
        render(output, calculate(spec, values));
      } catch (err) {
        output.className = "et-error";
        output.replaceChildren(el("strong", "", "Check your input"), el("p", "", err.message));
      }
    }
    if (checklist) {
      form.append(output);
      checks = makeChecklist(form);
      form.addEventListener("change", run);
    } else {
      const grid = el("div", "fields");
      for (const field of spec.fields) inputs[field.key] = makeInput(field, grid);
      form.append(grid);
      const primary = el("button", "run", spec.action);
      primary.type = "submit";
      actions.append(primary);
      form.addEventListener("input", () => {
        if (output.className === "et-pending") return;
        output.className = "et-pending";
        output.textContent = "Inputs changed. Choose “" + spec.action + "” to refresh the result.";
      });
      if (inputs.type) inputs.type.addEventListener("change", () => {
        const examples = { seconds: "1735689600", millis: "1735689600000", filetime: "133801632000000000", iso: "2025-01-01T00:00:00Z" };
        if (Object.values(examples).includes(inputs.value.value)) inputs.value.value = examples[inputs.type.value];
        inputs.value.placeholder = examples[inputs.type.value];
      });
    }
    form.addEventListener("submit", event => {
      event.preventDefault();
      run();
      output.focus();
    });
    reset.addEventListener("click", () => {
      if (checklist) checks.forEach(c => { c.checked = false; });
      else {
        for (const f of spec.fields) inputs[f.key].value = String(f.value);
        if (inputs.type) inputs.value.placeholder = "";
      }
      run();
      if (checklist) output.focus();
    });
    actions.append(reset);
    form.append(actions);
    if (!checklist) form.append(output);
    root.replaceChildren(form);
    run();
  }
  if (typeof module === "object" && module.exports) module.exports = { calculate, specs, controls, cidr, show4, show6, mount };
  if (typeof document !== "undefined") {
    const start = () => {
      const root = document.getElementById("engineering-tool");
      if (root) mount(root);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
    else start();
  }
})();
