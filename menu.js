/* Menu del sito, uguale su tutte le pagine. Su telefono e tablet diventa un pannello che si apre dal pulsante "Menu". */
(() => {
  "use strict";
  const root = document.documentElement;
  const btn = document.querySelector(".bar__toggle");
  const nav = document.getElementById("menu");
  if (!btn || !nav) return;
  root.classList.add("has-menu");
  btn.hidden = false;
  const mq = window.matchMedia("(max-width: 1019px)");
  const bar = document.getElementById("bar");
  const setH = () => bar.style.setProperty("--bar-h", bar.offsetHeight + "px");
  setH(); window.addEventListener("resize", setH);

  const set = (open, focusBtn) => {
    nav.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.querySelector(".bar__toggle-t").textContent = open ? "Chiudi" : "Menu";
    if (open) bar.classList.add("is-open-menu"); else bar.classList.remove("is-open-menu");
    if (!open && focusBtn) btn.focus();
  };
  /* chiuso, il pannello non deve prendere il fuoco da tastiera */
  const sync = () => { if (mq.matches) nav.toggleAttribute("inert", !nav.classList.contains("is-open")); else nav.removeAttribute("inert"); };
  btn.addEventListener("click", () => { set(!nav.classList.contains("is-open")); sync(); });
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) { set(false); sync(); } });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { set(false, true); sync(); } });
  document.addEventListener("click", (e) => { if (nav.classList.contains("is-open") && !e.target.closest(".bar")) { set(false); sync(); } });
  const onMq = () => { if (!mq.matches) set(false); sync(); };
  if (mq.addEventListener) mq.addEventListener("change", onMq); else mq.addListener(onMq);
  sync();
})();
