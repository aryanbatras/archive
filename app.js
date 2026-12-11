(() => {
  const stage = document.querySelector("[data-stage]");
  if (!stage) return;

  const frame = stage.querySelector("[data-stage-frame]");
  const empty = stage.querySelector("[data-stage-empty]");
  const label = stage.querySelector("[data-stage-label]");
  const open = stage.querySelector("[data-stage-open]");
  const entries = [...document.querySelectorAll(".entry[data-embed]")];

  function load(entry) {
    const src = entry.dataset.embed;
    const title = entry.dataset.title || "Archived project";

    entries.forEach((candidate) => {
      candidate.setAttribute("aria-current", String(candidate === entry));
    });

    empty?.remove();
    frame.querySelector("iframe")?.remove();

    const iframe = document.createElement("iframe");
    iframe.src = src;
    iframe.title = title;
    iframe.loading = "eager";
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    iframe.allow = "fullscreen; clipboard-write";
    frame.append(iframe);

    label.textContent = title;
    open.href = entry.href;
    open.hidden = false;

    const hash = entry.getAttribute("href").replace(/^https?:\/\//, "");
    history.replaceState(null, "", `#${hash}`);

    if (window.matchMedia("(max-width: 900px)").matches) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      stage.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  }

  entries.forEach((entry) => {
    entry.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      load(entry);
    });
  });

  if (location.hash.length > 1) {
    const target = entries.find(
      (entry) => entry.getAttribute("href").replace(/^https?:\/\//, "") === location.hash.slice(1),
    );
    if (target) load(target);
  }

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
