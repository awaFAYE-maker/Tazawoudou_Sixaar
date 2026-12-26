/* =====================================================================
   Liseuse : lit les khassidas (PDF du dossier pdf/) dans le site même,
   avec PDF.js hébergé dans lib/pdfjs. Chargé après script.js.
   Adresse : #/lire/<nom du fichier sans .pdf>, par exemple #/lire/jawartu
   ===================================================================== */

const slugLivre = (l) => (l.fichier || "").replace(/^pdf\//, "").replace(/\.pdf$/i, "");
const livrePdf = (l) => /^pdf\/.+\.pdf$/i.test(l.fichier || "");
/** Partage le lien du khassida : menu du téléphone s'il existe, sinon WhatsApp. */
const partagerKhassida = async (x) => {
  const lien = location.href.split("#")[0] + "#/lire/" + encodeURIComponent(slugLivre(x));
  const texte = `${x.titre}${x.arabe ? " (" + x.arabe + ")" : ""}, à lire sur le site du ${SITE.nom}`;
  if (navigator.share) { try { await navigator.share({ title: x.titre, text: texte, url: lien }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
  window.open(`https://wa.me/?text=${encodeURIComponent(texte + " : " + lien)}`, "_blank", "noopener");
};
let liseuse = null; // { doc, obs, ... } de la page ouverte

ONGLET_NAV.lire = "bibliotheque";

ECRANS.lire = (slug) => {
  const x = LIVRES.find(l => livrePdf(l) && slugLivre(l) === slug);
  if (!x) return ECRANS.introuvable();
  return `${titre(x.titre, x.auteur + ", " + x.categorie)}
    ${x.arabe ? `<p class="ar-titre-liseuse" lang="ar" dir="rtl">${esc(x.arabe)}</p>` : ""}
    <div class="liseuse-barre" role="toolbar" aria-label="Outils de lecture">
      <button class="btn clair petit" id="lzMoins" aria-label="Réduire">${ic("minus")}</button>
      <span class="liseuse-page" id="lzPage" aria-live="polite">…</span>
      <button class="btn clair petit" id="lzPlus" aria-label="Agrandir">${ic("plus")}</button>
      <span class="liseuse-espace"></span>
      ${x.traduction ? `<a class="btn clair petit" target="_blank" rel="noopener" href="${esc(KEP + x.traduction)}" aria-label="Traduction française">FR</a>` : ""}
      <button class="btn clair petit" id="lzPartager" aria-label="Partager ce khassida">${ic("share")}</button>
      <a class="btn clair petit" href="${esc(sur(x.fichier))}" download aria-label="Télécharger">${ic("download")}</a>
    </div>
    <div class="liseuse" id="lzPages"><div class="vide" id="lzEtat">${ic("book")}<b>Ouverture du khassida…</b></div></div>
    ${x.enLigne ? `<p class="source-kep">Texte : <a href="https://khassidaenpdf.net" target="_blank" rel="noopener">khassidaenpdf.net</a>, avec l'autorisation du site.</p>` : ""}`;
};

APRES.lire = async (slug) => {
  const x = LIVRES.find(l => livrePdf(l) && slugLivre(l) === slug);
  if (!x) return;
  const etat = { zoom: stock.get("sixaar_zoom", 1), pages: [], fini: false };
  liseuse = etat;
  const avant = window.avantRendu;
  window.avantRendu = () => {
    etat.fini = true;
    if (etat.obs) etat.obs.disconnect();
    if (etat.suivi) etat.suivi.disconnect();
    if (etat.doc) etat.doc.destroy();
    if (liseuse === etat) liseuse = null;
    window.avantRendu = avant; if (avant) avant();
  };
  $("lzPartager").onclick = () => partagerKhassida(x);
  const boite = $("lzPages");
  const echec = () => {
    if (etat.fini) return;
    boite.innerHTML = `<div class="vide">${ic("book")}<b>Le khassida n'a pas pu s'ouvrir</b>
      <p>Vérifiez votre connexion internet, puis réessayez.</p>
      <div class="actions centre"><button class="btn" onclick="rendre()">Réessayer</button>
      ${x.enLigne ? `<a class="btn clair" target="_blank" rel="noopener" href="${esc(KEP + x.enLigne)}">Ouvrir sur khassidaenpdf.net</a>` : ""}</div></div>`;
  };
  try {
    const pdfjs = await import("./lib/pdfjs/pdf.min.mjs");
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("lib/pdfjs/pdf.worker.min.mjs", location.href).href;
    etat.doc = await pdfjs.getDocument({ url: sur(x.fichier), disableRange: true, disableStream: true }).promise;
  } catch (e) { return echec(); }
  if (etat.fini) return;
  const doc = etat.doc, n = doc.numPages;
  const p1 = await doc.getPage(1);
  const v1 = p1.getViewport({ scale: 1 });
  boite.innerHTML = "";
  boite.style.setProperty("--ratio", (v1.height / v1.width).toFixed(4));
  for (let i = 1; i <= n; i++) {
    const d = document.createElement("div");
    d.className = "liseuse-feuille"; d.dataset.p = i;
    d.setAttribute("aria-label", `Page ${i} sur ${n}`);
    boite.appendChild(d); etat.pages.push(d);
  }
  const largeur = () => boite.clientWidth * etat.zoom;
  const appliquerZoom = () => { boite.style.setProperty("--zoom", etat.zoom); };
  const peindre = async (d) => {
    if (d.dataset.rendu === String(etat.zoom) || etat.fini) return;
    d.dataset.rendu = String(etat.zoom);
    try {
      const page = await doc.getPage(+d.dataset.p);
      const base = page.getViewport({ scale: 1 });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vp = page.getViewport({ scale: (largeur() / base.width) * dpr });
      const c = document.createElement("canvas");
      c.width = Math.round(vp.width); c.height = Math.round(vp.height);
      await page.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
      if (etat.fini || d.dataset.rendu !== String(etat.zoom)) return;
      d.style.setProperty("--ratio", (base.height / base.width).toFixed(4));
      d.replaceChildren(c);
    } catch (e) { d.dataset.rendu = ""; }
  };
  etat.obs = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) peindre(e.target); }), { rootMargin: "600px 0px" });
  const cle = "sixaar_page_" + slug;
  const indic = $("lzPage");
  etat.suivi = new IntersectionObserver((es) => {
    es.forEach(e => { if (e.isIntersecting) { const p = +e.target.dataset.p; indic.textContent = `Page ${p} / ${n}`; stock.set(cle, p); } });
  }, { rootMargin: "-45% 0px -45% 0px" });
  etat.pages.forEach(d => { etat.obs.observe(d); etat.suivi.observe(d); });
  indic.textContent = `Page 1 / ${n}`;
  appliquerZoom();
  const changerZoom = (f) => {
    const p = +(stock.get(cle, 1));
    etat.zoom = Math.min(2.5, Math.max(1, Math.round((etat.zoom * f) * 100) / 100));
    stock.set("sixaar_zoom", etat.zoom); appliquerZoom();
    etat.pages.forEach(d => { if (d.dataset.rendu) { d.dataset.rendu = ""; } });
    etat.pages[p - 1]?.scrollIntoView({ block: "start" });
    etat.pages.forEach(d => { const r = d.getBoundingClientRect(); if (r.bottom > -600 && r.top < innerHeight + 600) peindre(d); });
  };
  $("lzPlus").onclick = () => changerZoom(1.25);
  $("lzMoins").onclick = () => changerZoom(0.8);
  const repris = +(stock.get(cle, 1));
  if (repris > 1 && repris <= n) setTimeout(() => etat.pages[repris - 1].scrollIntoView({ block: "start" }), 50);
};
