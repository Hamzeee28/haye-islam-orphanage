// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");
toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
});

// Updates feed: show newest posts first, reveal older ones as the reader scrolls.
// Without JavaScript every post is simply shown.
const feed = document.querySelector("[data-feed]");
if (feed) {
  const items = [...feed.querySelectorAll(".feed-item")];
  const size = Number(feed.dataset.pageSize) || 5;
  const sentinel = document.querySelector("[data-feed-sentinel]");
  const end = document.querySelector("[data-feed-end]");
  let shown = 0;
  items.forEach((el) => el.classList.add("is-hidden"));
  const reveal = () => {
    items.slice(shown, shown + size).forEach((el) => {
      el.classList.remove("is-hidden");
      if (shown > 0) el.classList.add("is-new");
    });
    shown += size;
    if (shown >= items.length) {
      sentinel?.remove();
      if (end && items.length > size) end.hidden = false;
      observer?.disconnect();
    }
  };
  const observer = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) reveal();
      }, { rootMargin: "400px" })
    : null;
  // Backup check on scroll, in case the observer doesn't fire
  const nearBottom = () => {
    if (!sentinel?.isConnected) return window.removeEventListener("scroll", nearBottom);
    if (sentinel.getBoundingClientRect().top < window.innerHeight + 400) reveal();
  };
  sentinel?.querySelector("button")?.addEventListener("click", reveal);
  reveal();
  if (shown < items.length) {
    observer?.observe(sentinel);
    window.addEventListener("scroll", nearBottom, { passive: true });
  }
}

// Lightbox for photos
document.addEventListener("click", (e) => {
  const link = e.target.closest("[data-lightbox]");
  if (!link) return;
  e.preventDefault();
  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  const img = document.createElement("img");
  img.src = link.getAttribute("href");
  img.alt = link.dataset.caption || "";
  box.append(img);
  if (link.dataset.caption) {
    const p = document.createElement("p");
    p.textContent = link.dataset.caption;
    box.append(p);
  }
  const close = () => { box.remove(); document.removeEventListener("keydown", onKey); };
  const onKey = (ev) => ev.key === "Escape" && close();
  box.addEventListener("click", close);
  document.addEventListener("keydown", onKey);
  document.body.append(box);
});

// Donate page: remember which project or amount the visitor picked
const params = new URLSearchParams(location.search);
const note = document.querySelector("[data-project-note]");
if (note && params.get("project")) {
  const name = params.get("project").replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  note.textContent = `You're giving to: ${name}. Please mention it in the note field.`;
  note.hidden = false;
}
if (params.get("amount")) {
  document.querySelector(`.amount[data-amount="${CSS.escape(params.get("amount"))}"]`)?.classList.add("is-selected");
}
