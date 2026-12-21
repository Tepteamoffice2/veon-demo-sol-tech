// Homepage behaviour: header state, active anchor, menu and call popovers, one segment choice that drives
// hero → cases → solutions (R-103), case preview, bars on enter, mobile call bar. Everything degrades to static content.
type Segment = "flat" | "house" | "business";
const SEGMENTS: Segment[] = ["business", "house", "flat"];
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel as string) as T | null;
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel as string)) as T[];

/* ---------- header over hero, mobile call bar ---------- */
const header = $("[data-header]");
const hero = $("#hero");
const callbar = $("[data-callbar]");
function onScroll(): void {
  if (!hero) return;
  const bottom = hero.getBoundingClientRect().bottom;
  const h = header?.offsetHeight ?? 0;
  header?.classList.toggle("is-over-hero", bottom > h);
  const shown = bottom < 0;
  callbar?.classList.toggle("is-shown", shown);
  if (callbar) callbar.inert = !shown;
}
let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { onScroll(); ticking = false; });
}, { passive: true });
onScroll();

/* ---------- active anchor in the nav ---------- */
const navLinks = $$<HTMLAnchorElement>("[data-nav]");
if ("IntersectionObserver" in window && navLinks.length) {
  const byId = new Map(navLinks.map((a) => [a.hash.slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      navLinks.forEach((a) => a.removeAttribute("aria-current"));
      byId.get(e.target.id)?.setAttribute("aria-current", "true");
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  byId.forEach((_a, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

/* ---------- menu and call popovers (native <details>) ---------- */
const menu = $<HTMLDetailsElement>("[data-menu]");
$$<HTMLAnchorElement>("[data-menu-link]").forEach((a) => a.addEventListener("click", () => { if (menu) menu.open = false; }));
const popovers = $$<HTMLDetailsElement>("[data-call]");
popovers.forEach((d) => d.addEventListener("toggle", () => {
  if (d.open) popovers.forEach((o) => { if (o !== d) o.open = false; });
}));
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  [menu, ...popovers].forEach((d) => {
    if (d?.open) { d.open = false; $<HTMLElement>("summary", d)?.focus(); }
  });
});
document.addEventListener("click", (e) => {
  const t = e.target as Node;
  popovers.forEach((d) => { if (d.open && !d.contains(t)) d.open = false; });
});

/* ---------- one segment choice for the whole page ---------- */
const scale = $("[data-scale]");
const heroRows = $$<HTMLButtonElement>("[data-scale] [data-segment]");
const filters = $$<HTMLButtonElement>("[data-filter]");
const caseRows = $$<HTMLElement>("[data-case]");
const tabs = $$<HTMLButtonElement>("[data-tab]");
const panels = $$<HTMLElement>("[data-panel]");
const status = $("[data-cases-status]");
const solLink = $<HTMLAnchorElement>("[data-sol-link]");
const SOL_LABEL: Record<Segment, string> = { business: "Рішення для бізнесу", house: "Рішення для будинку", flat: "Рішення для квартири" };

function selectTab(seg: Segment, focus = false): void {
  tabs.forEach((t) => {
    const on = t.dataset.tab === seg;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    if (on && focus) t.focus();
  });
  panels.forEach((p) => { p.hidden = p.dataset.panel !== seg; });
  const idx = SEGMENTS.indexOf(seg);
  $("[data-tabs]")?.style.setProperty("--tab-i", String(idx));
}

function apply(seg: Segment | null): void {
  heroRows.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.segment === seg)));
  scale?.classList.toggle("has-choice", seg !== null);
  filters.forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.filter === "all" && !seg) || b.dataset.filter === seg)));
  let shown = 0;
  caseRows.forEach((r) => { const on = !seg || r.dataset.segment === seg; r.hidden = !on; if (on) shown++; });
  if (status) status.textContent = `Показано об'єктів: ${shown}`;
  if (seg) selectTab(seg);
  if (solLink) {
    solLink.hidden = !seg;
    if (seg) solLink.textContent = SOL_LABEL[seg];
  }
  const first = caseRows.find((r) => !r.hidden);
  if (first) preview(first.dataset.case ?? "");
}

heroRows.forEach((b) => b.addEventListener("click", () => {
  const seg = b.dataset.segment as Segment;
  const next = b.getAttribute("aria-pressed") === "true" ? null : seg;
  apply(next);
  if (next) document.getElementById("cases")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}));
filters.forEach((b) => b.addEventListener("click", () => {
  const f = b.dataset.filter;
  apply(f === "all" ? null : (f as Segment));
}));

/* tabs: click and arrow keys */
if (tabs.length) {
  selectTab("business");
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => apply(t.dataset.tab as Segment));
    t.addEventListener("keydown", (e) => {
      let j = -1;
      if (e.key === "ArrowRight") j = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = tabs.length - 1;
      if (j < 0) return;
      e.preventDefault();
      const seg = tabs[j].dataset.tab as Segment;
      apply(seg);
      selectTab(seg, true);
    });
  });
}

/* ---------- case preview (hover, focus, tap) ---------- */
const figures = $$<HTMLElement>("[data-preview]");
function preview(id: string): void {
  if (!figures.length) return;
  figures.forEach((f) => f.classList.toggle("is-active", f.dataset.preview === id));
  caseRows.forEach((r) => r.classList.toggle("is-current", r.dataset.case === id));
}
caseRows.forEach((r) => {
  const id = r.dataset.case ?? "";
  r.addEventListener("mouseenter", () => preview(id));
  r.addEventListener("focusin", () => preview(id));
  r.addEventListener("click", () => preview(id));
});
if (caseRows[0]) preview(caseRows[0].dataset.case ?? "");

/* ---------- bars grow when the cases index enters the screen ---------- */
const barGroups = $$("[data-bars]");
if (reduce || !("IntersectionObserver" in window)) {
  barGroups.forEach((g) => g.classList.add("is-in"));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }, { threshold: 0.15 });
  barGroups.forEach((g) => io.observe(g));
}
