/* The underlying case studies, chronology and evidence links work without JS. */
(() => {
  "use strict";
  const on = (el, event, fn) => el.addEventListener(event, fn);
  const panels = document.querySelectorAll("[data-pf-timeline]");
  for (const root of panels) {
    const filters = root.querySelector(".pf-filter");
    const items = [...root.querySelectorAll("[data-track]")];
    const buttons = [...filters.querySelectorAll("button")];
    filters.hidden = false;
    for (const button of buttons) on(button, "click", () => {
      for (const b of buttons) b.setAttribute("aria-pressed", String(b === button));
      const topic = button.dataset.topic;
      let shown = 0;
      for (const item of items) {
        item.hidden = topic !== "all" && !item.dataset.track.split(" ").includes(topic);
        if (!item.hidden) shown++;
      }
      root.querySelector("[role=status]").textContent = shown + " milestones";
    });
  }
  const index = document.querySelector("[data-pf-index]");
  if (index) {
    const search = index.querySelector("input");
    const area = index.querySelector("[data-area]");
    const status = index.querySelector("[data-outcome]");
    const more = index.querySelector("[data-more]");
    const restore = index.querySelector("[data-reset-reviews]");
    const cards = [...index.querySelectorAll(".pf-record")].map(card => ({
      card,
      haystack: (card.textContent + " " + card.dataset.repo).toLowerCase().replace(/\s+/g, " ")
    }));
    const batch = 8;
    let limit = batch;
    function show(expand = false) {
      const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let count = 0;
      let next = null;
      for (const {card, haystack} of cards) {
        const match = (!area.value || card.dataset.category === area.value) &&
          (!status.value || card.dataset.status === status.value) &&
          words.every(word => haystack.includes(word));
        if (match) count++;
        card.hidden = !match || count > limit;
        if (expand && match && count === limit - batch + 1) next = card;
      }
      index.querySelector("[role=status]").textContent = count ?
        "Showing " + Math.min(limit, count) + " of " + count + (count === 1 ? " review" : " reviews") :
        "No matching reviews. Try another term or clear the filters.";
      more.hidden = count <= limit;
      if (!more.hidden) more.textContent = "Show " + Math.min(count - limit, batch) + " more";
      if (next) next.querySelector("a")?.focus({preventScroll:true});
      if (next) next.scrollIntoView({block:"nearest"});
    }
    index.querySelector(".pf-tools").hidden = false;
    const restart = () => { limit = batch; show(); };
    on(search, "input", restart);
    on(area, "change", restart);
    on(status, "change", restart);
    on(more, "click", () => { limit += batch; show(true); });
    on(restore, "click", () => { search.value = area.value = status.value = ""; restart(); search.focus(); });
    restart();
  }
  const demo = document.querySelector("[data-pf-case]");
  if (demo) {
    const evidence = [...demo.querySelectorAll("details")];
    const choices = [...demo.querySelectorAll("[data-choice]")];
    const decision = demo.querySelector("[data-decision]");
    const history = new Set();
    const answers = {
      release: "The invoice amount alone cannot establish who requested the destination change. Before release, confirm the instruction with a vendor contact already on file.",
      verify: "That is the next step. Keep the payment on hold and call a known vendor contact. Record who confirmed the new destination and whether the access change was authorized.",
      fraud: "The timing is worth investigating, but it does not establish fraud. Keep the payment on hold, confirm the vendor instruction and ask the account owner about the access change."
    };
    demo.querySelector("[data-interactive]").hidden = false;
    function progress() {
      demo.querySelector("[data-seen]").textContent = history.size + " of " + evidence.length + " records inspected";
    }
    for (const item of evidence) on(item, "toggle", () => {
      if (item.open) history.add(item);
      progress();
    });
    for (const button of choices) on(button, "click", () => {
      for (const b of choices) b.setAttribute("aria-pressed",String(b === button));
      decision.textContent = answers[button.dataset.choice];
      for (const item of evidence) item.open = true;
    });
    on(demo.querySelector("[data-restart]"), "click", () => {
      decision.textContent = "";
      for (const b of choices) b.setAttribute("aria-pressed","false");
      for (const item of evidence) item.open = false;
      history.clear();
      progress();
      evidence[0].querySelector("summary").focus();
    });
    const toggle = demo.querySelector("[data-score-toggle]");
    const chart = demo.querySelector("meter");
    const result = demo.querySelector("output");
    function update() {
      const count = toggle.checked ? 147 : 131;
      chart.value = count;
      chart.textContent = count + " of 234";
      result.textContent = count + " of 234 planted cases surfaced · " +
        (count / 234 * 100).toFixed(1) + "% recall" + (toggle.checked ? " · 16 extra cases" : "");
    }
    toggle.closest("label").hidden = false;
    on(toggle,"change",update);
    update();
  }
})();
