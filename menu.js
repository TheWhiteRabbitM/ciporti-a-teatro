/* Menu del sito, uguale su tutte le pagine. Su telefono e tablet diventa un pannello che si apre dal pulsante "Menu". */
(() => {
  "use strict";
  const root = document.documentElement;
  const btn = document.querySelector(".bar__toggle");
  const nav = document.getElementById("menu");
  if (!btn || !nav) return;
  root.classList.add("has-menu");
  btn.hidden = false;
  const mq = window.matchMedia("(max-width: 1099px)");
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
  const grps = [...nav.querySelectorAll(".bar__grp")];
  const chiudiGrp = (except) => grps.forEach((g) => { if (g !== except) { g.classList.remove("is-open"); g.querySelector(".bar__grpbtn").setAttribute("aria-expanded", "false"); } });
  grps.forEach((g) => g.querySelector(".bar__grpbtn").addEventListener("click", () => {
    if (mq.matches) return;
    chiudiGrp(g); const o = g.classList.toggle("is-open"); g.querySelector(".bar__grpbtn").setAttribute("aria-expanded", String(o));
  }));
  document.addEventListener("click", (e) => { if (!e.target.closest(".bar__grp")) chiudiGrp(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") chiudiGrp(); });
  const sync = () => {
    if (mq.matches) nav.toggleAttribute("inert", !nav.classList.contains("is-open")); else nav.removeAttribute("inert");
    grps.forEach((g) => { const b = g.querySelector(".bar__grpbtn"); b.tabIndex = mq.matches ? -1 : 0; b.setAttribute("aria-expanded", String(mq.matches)); });
  };
  btn.addEventListener("click", () => { set(!nav.classList.contains("is-open")); sync(); });
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) { set(false); sync(); } });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { set(false, true); sync(); } });
  document.addEventListener("click", (e) => { if (nav.classList.contains("is-open") && !e.target.closest(".bar")) { set(false); sync(); } });
  const onMq = () => { if (!mq.matches) set(false); sync(); };
  if (mq.addEventListener) mq.addEventListener("change", onMq); else mq.addListener(onMq);
  sync();

  /* tema chiaro/scuro: tutte le pagine */
  {
    const SOLE = '<svg class="i-sole" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>';
    const LUNA = '<svg class="i-luna" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="currentColor"/></svg>';
    const b = document.createElement("button");
    b.type = "button"; b.className = "tema-btn"; b.innerHTML = SOLE + LUNA;
    const meta = document.querySelector('meta[name="theme-color"]');
    let apply = (chiaro, salva) => {
      if (chiaro) root.dataset.tema = "chiaro"; else delete root.dataset.tema;
      b.setAttribute("aria-pressed", String(chiaro));
      b.setAttribute("aria-label", chiaro ? "Passa al tema scuro" : "Passa al tema chiaro");
      b.title = chiaro ? "Tema scuro" : "Tema chiaro";
      if (meta) meta.content = chiaro ? "#F6EFDF" : "#0B0705";
      if (salva) { try { localStorage.setItem("tema", chiaro ? "chiaro" : "scuro"); } catch (e) {} }
    };
    apply(root.dataset.tema === "chiaro", false);
    b.addEventListener("click", () => apply(root.dataset.tema !== "chiaro", true));
    document.body.appendChild(b);
    /* il logo color crema sparirebbe sul fondo chiaro: si usa quello scuro (non sul sipario, che e' sempre rosso) */
    const loghi = [...document.querySelectorAll('img[src$="simbolo-negativo.svg"]')].filter((i) => !i.closest(".crest"));
    const logo = (chiaro) => loghi.forEach((i) => { i.src = chiaro ? i.src.replace("simbolo-negativo.svg", "simbolo.svg") : i.src.replace("simbolo.svg", "simbolo-negativo.svg"); });
    const applyOrig = apply;
    apply = (chiaro, salva) => { applyOrig(chiaro, salva); logo(chiaro); };
    logo(root.dataset.tema === "chiaro");
  }
})();
