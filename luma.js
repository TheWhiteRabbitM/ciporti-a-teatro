/* Prenotazione con Luma senza uscire dal sito.
   Lo script di Luma si carica solo quando si preme «Prenota su Luma»: finche' nessuno clicca, la pagina non contatta Luma.
   Se qualcosa non va (script bloccato, niente rete), il pulsante apre normalmente la pagina dell'evento su Luma. */
(() => {
  "use strict";
  const btns = [...document.querySelectorAll("[data-luma-event-id]")];
  if (!btns.length) return;
  let stato = "da-caricare"; /* da-caricare | in-corso | pronto | fallito */
  const apri = (b) => window.open(b.href, "_blank", "noopener");
  const carica = (b) => {
    stato = "in-corso";
    const s = document.createElement("script");
    s.id = "luma-checkout"; s.src = "https://embed.lu.ma/checkout-button.js"; s.async = true;
    const guardia = setTimeout(() => { if (stato === "in-corso") { stato = "fallito"; apri(b); } }, 6000);
    s.onload = () => {
      clearTimeout(guardia); stato = "pronto";
      try { window.luma && window.luma.initCheckout && window.luma.initCheckout(); } catch (e) {}
      setTimeout(() => b.click(), 50); /* secondo click: ora lo gestisce Luma e apre la finestra di registrazione */
    };
    s.onerror = () => { clearTimeout(guardia); stato = "fallito"; apri(b); };
    document.head.appendChild(s);
  };
  btns.forEach((b) => b.addEventListener("click", (e) => {
    if (stato === "pronto") return;           /* lo script di Luma gestisce il click */
    e.preventDefault();
    if (stato === "da-caricare") carica(b);
    else if (stato === "fallito") apri(b);
  }));
})();
