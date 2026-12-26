/* =====================================================================
   Annonces et agenda depuis Google Sheets.
   Le Daara remplit un tableau (onglets « Annonces » et « Agenda »), le publie
   en CSV, et colle les deux adresses dans data.js (SITE.feuilleAnnonces,
   SITE.feuilleAgenda). Le site lit le tableau à chaque ouverture.
   Colonnes Annonces : date | type | titre | texte | lien
   Colonnes Agenda   : date | heure | titre | lieu | description
   ===================================================================== */

let AGENDA = []; // dates à venir lues dans le tableau

/** Lit un texte CSV (guillemets et retours à la ligne compris). */
function lireCSV(t) {
  const lignes = []; let ligne = [], champ = "", guill = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (guill) {
      if (c === '"') { if (t[i + 1] === '"') { champ += '"'; i++; } else guill = false; }
      else champ += c;
    } else if (c === '"') guill = true;
    else if (c === ",") { ligne.push(champ); champ = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && t[i + 1] === "\n") i++;
      ligne.push(champ); lignes.push(ligne); ligne = []; champ = "";
    } else champ += c;
  }
  if (champ !== "" || ligne.length) { ligne.push(champ); lignes.push(ligne); }
  return lignes.filter(l => l.some(x => x.trim() !== ""));
}

/** Transforme le CSV en objets, d'après la première ligne (en-têtes). */
function enObjets(t) {
  const l = lireCSV(t);
  if (l.length < 2) return [];
  const sansAccent = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const tetes = l[0].map(sansAccent);
  return l.slice(1).map(r => Object.fromEntries(tetes.map((h, i) => [h, (r[i] || "").trim()])));
}

/** « 15/01/2027 », « 15-01-2027 » ou « 2027-01-15 » → Date (ou null). */
function lireDate(x) {
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(x || "");
  if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
  m = /^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/.exec(x || "");
  if (m) return new Date(+m[3], +m[2] - 1, +m[1]);
  return null;
}
// dateLongue (pratique-plus.js) et deux (pratique.js) viennent des fichiers chargés avant celui-ci.

/** Lien « Ajouter à mon agenda » (Google Agenda, rien à installer). */
function lienAgenda(e) {
  const d = e.jour, j = `${d.getFullYear()}${deux(d.getMonth() + 1)}${deux(d.getDate())}`;
  let dates;
  const h = /^(\d{1,2})[:hH](\d{2})?/.exec(e.heure || "");
  if (h) {
    const debut = `${j}T${deux(+h[1])}${deux(+(h[2] || 0))}00`;
    const f = new Date(d); f.setHours(+h[1] + 2, +(h[2] || 0));
    dates = `${debut}/${f.getFullYear()}${deux(f.getMonth() + 1)}${deux(f.getDate())}T${deux(f.getHours())}${deux(f.getMinutes())}00`;
  } else {
    const f = new Date(d); f.setDate(f.getDate() + 1);
    dates = `${j}/${f.getFullYear()}${deux(f.getMonth() + 1)}${deux(f.getDate())}`;
  }
  const p = new URLSearchParams({ action: "TEMPLATE", text: e.titre, dates, ctz: "Africa/Dakar", details: e.description || "", location: e.lieu || "" });
  return "https://calendar.google.com/calendar/render?" + p.toString();
}

async function lireFeuille(url, cle) {
  if (!url) return null;
  try {
    const r = await fetch(url, { cache: "no-cache" });
    if (r.ok) { const t = await r.text(); if (!/^\s*</.test(t)) { stock.set(cle, t); return t; } }
  } catch (e) { /* hors ligne : on garde la dernière version */ }
  return stock.get(cle, null);
}

function appliquerAnnonces(t) {
  const l = enObjets(t).filter(a => a.titre);
  if (!l.length) return false;
  const types = Object.keys(TYPES_NOTIF);
  const liste = l.map(a => {
    const d = lireDate(a.date);
    const type = types.includes((a.type || "").toLowerCase()) ? a.type.toLowerCase() : "annonce";
    return { id: "f-" + (a.date || "") + "-" + a.titre, type, titre: a.titre, texte: a.texte || "", date: d ? d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : (a.date || ""), lien: a.lien || "", _t: d ? d.getTime() : 0 };
  }).sort((a, b) => b._t - a._t);
  NOTIFICATIONS.splice(0, NOTIFICATIONS.length, ...liste);
  return true;
}

function appliquerAgenda(t) {
  const auj = new Date(); auj.setHours(0, 0, 0, 0);
  AGENDA = enObjets(t).map(e => ({ ...e, jour: lireDate(e.date) }))
    .filter(e => e.titre && e.jour && e.jour >= auj)
    .sort((a, b) => a.jour - b.jour || (a.heure || "").localeCompare(b.heure || ""));
  return true;
}

// Écran « Rendez-vous » : les prochaines dates du tableau, puis les rendez-vous réguliers.
ECRANS.evenements = () => {
  const prochain = SITE.feuilleAgenda ? (AGENDA.length
    ? `<div class="registre">${AGENDA.map((e, i) => `<div class="rang bloc">${ico("calendar")}<span class="corps"><b>${esc(e.titre)}</b>
        <small class="date">${esc(dateLongue(e.jour))}${e.heure ? ", " + esc(e.heure) : ""}${e.lieu ? ", " + esc(e.lieu) : ""}</small>
        ${e.description ? `<small>${esc(e.description)}</small>` : ""}
        <a class="btn clair petit lien-agenda" target="_blank" rel="noopener" href="${esc(lienAgenda(e))}">${ic("calendar")} Ajouter à mon agenda</a></span></div>`).join("")}</div>`
    : `<div class="vide">${ic("calendar")}<b>Aucune date annoncée pour l'instant</b><p>Les prochains événements du Daara apparaîtront ici.</p></div>`) : "";
  return `${titre("Rendez-vous", "Les dates à venir et les jours de présence du Daara")}
    ${SITE.feuilleAgenda ? `${sect("Prochaines dates")}${prochain}` : ""}
    ${sect("Rendez-vous réguliers")}
    <div class="registre">${EVENEMENTS.map(e => `<div class="rang bloc">${ico("calendar")}<span class="corps"><b>${esc(e.titre)}</b>
      <small class="date">${esc(e.date)}${e.lieu ? ", " + esc(e.lieu) : ""}</small><small>${esc(e.description)}</small></span></div>`).join("")}</div>`;
};

(async () => {
  if (!SITE.feuilleAnnonces && !SITE.feuilleAgenda) return;
  const [a, g] = await Promise.all([lireFeuille(SITE.feuilleAnnonces, "sixaar_feuille_annonces"), lireFeuille(SITE.feuilleAgenda, "sixaar_feuille_agenda")]);
  let change = false;
  if (a) change = appliquerAnnonces(a) || change;
  if (g) change = appliquerAgenda(g) || change;
  if (!change) return;
  majBadge();
  const page = (location.hash.replace(/^#\/?/, "").split("/")[0]) || "accueil";
  if (["notifications", "evenements", "accueil"].includes(page)) rendre();
})();
