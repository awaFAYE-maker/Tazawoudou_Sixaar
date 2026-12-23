/* =====================================================================
   Partie « Pratique » : Coran, heures de prière, chapelet, apprendre l'arabe.
   Ce fichier est chargé après script.js et ajoute ses écrans à l'application.
   ===================================================================== */

// ---------------------------------------------------------------- outils communs
let minuteur = null;
let lecteur = null; // lecteur audio du Coran
window.avantRendu = () => {
  if (minuteur) { clearInterval(minuteur); minuteur = null; }
  if (lecteur) { lecteur.pause(); lecteur = null; }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
};
const chiffresArabes = (n) => Number(n).toLocaleString("ar-EG");
const deux = (n) => String(n).padStart(2, "0");

// =====================================================================
// 1. HEURES DE PRIÈRE (calcul astronomique, sans internet)
// =====================================================================
// Villes du Sénégal (fuseau UTC+0). Ajoutez une ville : { nom, lat, lng }.
const VILLES_PRIERE = [
  { nom: "Dakar", lat: 14.6928, lng: -17.4467 },
  { nom: "Thiès", lat: 14.7910, lng: -16.9359 },
  { nom: "Touba", lat: 14.8500, lng: -15.8833 },
  { nom: "Saint-Louis", lat: 16.0326, lng: -16.4818 },
  { nom: "Kaolack", lat: 14.1460, lng: -16.0726 },
  { nom: "Diourbel", lat: 14.6550, lng: -16.2314 },
  { nom: "Louga", lat: 15.6187, lng: -16.2244 },
  { nom: "Tivaouane", lat: 14.9500, lng: -16.8167 },
  { nom: "Mbour", lat: 14.4200, lng: -16.9600 },
  { nom: "Fatick", lat: 14.3396, lng: -16.4111 },
  { nom: "Kaffrine", lat: 14.1059, lng: -15.5508 },
  { nom: "Bambey", lat: 14.7000, lng: -16.4500 },
  { nom: "Kébémer", lat: 15.3700, lng: -16.4500 },
  { nom: "Ziguinchor", lat: 12.5833, lng: -16.2719 },
  { nom: "Kolda", lat: 12.8833, lng: -14.9500 },
  { nom: "Tambacounda", lat: 13.7700, lng: -13.6670 },
  { nom: "Matam", lat: 15.6559, lng: -13.2554 },
  { nom: "Kédougou", lat: 12.5579, lng: -12.1743 },
];
const PRIERES = [
  { k: "fajr", nom: "Fajr", wolof: "Souba", icone: "sunrise" },
  { k: "sunrise", nom: "Lever du soleil", wolof: "Fin du Fajr", icone: "sun", info: true },
  { k: "dhuhr", nom: "Dhuhr", wolof: "Tisbar", icone: "sun" },
  { k: "asr", nom: "Asr", wolof: "Takussan", icone: "sun" },
  { k: "maghrib", nom: "Maghrib", wolof: "Timis", icone: "sunset" },
  { k: "isha", nom: "Isha", wolof: "Guéwé", icone: "moon" },
];

const RAD = Math.PI / 180;
const dsin = (d) => Math.sin(d * RAD), dcos = (d) => Math.cos(d * RAD), dtan = (d) => Math.tan(d * RAD);
const dasin = (x) => Math.asin(x) / RAD, dacos = (x) => Math.acos(Math.max(-1, Math.min(1, x))) / RAD;
const datan2 = (y, x) => Math.atan2(y, x) / RAD, dacot = (x) => Math.atan(1 / x) / RAD;
const fixe = (a, b) => { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; };
function julien(y, m, d) {
  if (m <= 2) { y -= 1; m += 12; }
  const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
}
function soleil(jd) {
  const D = jd - 2451545.0;
  const g = fixe(357.529 + 0.98560028 * D, 360), q = fixe(280.459 + 0.98564736 * D, 360);
  const L = fixe(q + 1.915 * dsin(g) + 0.020 * dsin(2 * g), 360);
  const e = 23.439 - 0.00000036 * D;
  const RA = fixe(datan2(dcos(e) * dsin(L), dcos(L)) / 15, 24);
  let eqt = q / 15 - RA; if (eqt > 12) eqt -= 24; if (eqt < -12) eqt += 24;
  return { decl: dasin(dsin(e) * dsin(L)), eqt };
}
// Angles : Fajr 18°, Isha 17° (Ligue islamique mondiale), Asr : ombre = 1 (rite malikite)
function heuresPriere(date, lat, lng, tz) {
  const jd = julien(date.getFullYear(), date.getMonth() + 1, date.getDate()) - lng / (15 * 24);
  const midi = (t) => fixe(12 - soleil(jd + t / 24).eqt, 24);
  const angle = (a, t, avant) => {
    const s = soleil(jd + t / 24);
    const T = dacos((-dsin(a) - dsin(s.decl) * dsin(lat)) / (dcos(s.decl) * dcos(lat))) / 15;
    return midi(t) + (avant ? -T : T);
  };
  const asr = (f, t) => { const s = soleil(jd + t / 24); return angle(-dacot(f + dtan(Math.abs(lat - s.decl))), t); };
  let t = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, maghrib: 18, isha: 18 };
  for (let i = 0; i < 2; i++) {
    t = { fajr: angle(18, t.fajr, true), sunrise: angle(0.833, t.sunrise, true), dhuhr: midi(t.dhuhr),
          asr: asr(1, t.asr), maghrib: angle(0.833, t.maghrib), isha: angle(17, t.isha) };
  }
  for (const k in t) t[k] = fixe(t[k] + tz - lng / 15, 24);
  t.dhuhr += 2 / 60;   // petite marge après le zénith
  t.maghrib += 2 / 60; // petite marge après le coucher
  return t;
}
const hhmm = (h) => { const m = Math.round(h * 60) % 1440; return `${deux(Math.floor(m / 60))}:${deux(m % 60)}`; };

function lieuPriere() {
  const l = stock.get("sixaar_lieu", null);
  if (l && typeof l.lat === "number") return l;
  return { ...VILLES_PRIERE[0], tz: 0 };
}
function calculJour(decalageJours = 0) {
  const l = lieuPriere();
  const tz = typeof l.tz === "number" ? l.tz : 0;
  const maintenant = new Date(Date.now() + tz * 3600000); // heure du lieu
  const d = new Date(Date.UTC(maintenant.getUTCFullYear(), maintenant.getUTCMonth(), maintenant.getUTCDate() + decalageJours));
  const jour = new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  const h = maintenant.getUTCHours() + maintenant.getUTCMinutes() / 60 + maintenant.getUTCSeconds() / 3600;
  return { lieu: l, tz, t: heuresPriere(jour, l.lat, l.lng, tz), heure: h, jour };
}
function prochainePriere() {
  const c = calculJour(0);
  for (const p of PRIERES) if (!p.info && c.t[p.k] > c.heure) return { p, h: c.t[p.k], reste: c.t[p.k] - c.heure, lieu: c.lieu };
  const d = calculJour(1);
  return { p: PRIERES[0], h: d.t.fajr, reste: d.t.fajr + 24 - c.heure, lieu: c.lieu, demain: true };
}
const dureeTexte = (h) => { const m = Math.max(0, Math.round(h * 60)); return m >= 60 ? `${Math.floor(m / 60)} h ${deux(m % 60)}` : `${m} min`; };
function dateHegire(d) {
  try { return new Intl.DateTimeFormat("fr-FR-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" }).format(d); }
  catch { return ""; }
}

// =====================================================================
// 2. CHAPELET
// =====================================================================
const DHIKRS = [
  { ar: "سُبْحَانَ ٱللَّٰهِ", tr: "Subhânallâh", fr: "Gloire à Allah", obj: 33 },
  { ar: "ٱلْحَمْدُ لِلَّٰهِ", tr: "Alhamdulillâh", fr: "Louange à Allah", obj: 33 },
  { ar: "ٱللَّٰهُ أَكْبَرُ", tr: "Allâhu akbar", fr: "Allah est le plus grand", obj: 34 },
  { ar: "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ", tr: "Lâ ilâha illallâh", fr: "Il n'y a de divinité qu'Allah", obj: 100 },
  { ar: "أَسْتَغْفِرُ ٱللَّٰهَ", tr: "Astaghfirullâh", fr: "Je demande pardon à Allah", obj: 100 },
  { ar: "ٱللَّٰهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ", tr: "Allâhumma salli 'alâ sayyidinâ Muhammad", fr: "Prière sur le Prophète (PSL)", obj: 100 },
  { ar: "", tr: "Compte libre", fr: "Pour tout autre dhikr ou décompte", obj: 0 },
];
const OBJECTIFS = [33, 34, 99, 100, 1000, 0];
const etatChapelet = () => {
  const e = stock.get("sixaar_chapelet", null);
  return e && typeof e.compte === "number" ? e : { d: 0, compte: 0, obj: 33, tours: 0, total: 0 };
};

// =====================================================================
// 3. APPRENDRE L'ARABE
// =====================================================================
// [lettre, nom, nom arabe, son, conseil, se lie à la lettre suivante ?]
const LETTRES = [
  ["ا", "Alif", "أَلِف", "a / â", "Support des voyelles ; allonge le son « a ».", false],
  ["ب", "Ba", "بَاء", "b", "Comme le « b » français.", true],
  ["ت", "Ta", "تَاء", "t", "Comme le « t » français.", true],
  ["ث", "Tha", "ثَاء", "th", "Comme « th » dans l'anglais « think », langue entre les dents.", true],
  ["ج", "Jim", "جِيم", "j", "Comme « dj » dans « djembé ».", true],
  ["ح", "Ha", "حَاء", "ḥ", "« h » soufflé du fond de la gorge, sans raclement.", true],
  ["خ", "Kha", "خَاء", "kh", "Comme la « jota » espagnole, un raclement léger.", true],
  ["د", "Dal", "دَال", "d", "Comme le « d » français.", false],
  ["ذ", "Dhal", "ذَال", "dh", "Comme « th » dans l'anglais « this ».", false],
  ["ر", "Ra", "رَاء", "r", "« r » roulé, comme en wolof.", false],
  ["ز", "Zay", "زَاي", "z", "Comme le « z » français.", false],
  ["س", "Sin", "سِين", "s", "Comme le « s » de « salut ».", true],
  ["ش", "Shin", "شِين", "sh", "Comme « ch » dans « chemin ».", true],
  ["ص", "Sad", "صَاد", "ṣ", "« s » emphatique : bouche arrondie, son plein.", true],
  ["ض", "Dad", "ضَاد", "ḍ", "« d » emphatique, langue appuyée sur les côtés.", true],
  ["ط", "Ta", "طَاء", "ṭ", "« t » emphatique, son grave et appuyé.", true],
  ["ظ", "Dha", "ظَاء", "ẓ", "« dh » emphatique, langue entre les dents.", true],
  ["ع", "Ayn", "عَيْن", "ʿ", "Son serré du milieu de la gorge, propre à l'arabe.", true],
  ["غ", "Ghayn", "غَيْن", "gh", "Comme le « r » grasseyé parisien.", true],
  ["ف", "Fa", "فَاء", "f", "Comme le « f » français.", true],
  ["ق", "Qaf", "قَاف", "q", "« k » prononcé très au fond de la gorge.", true],
  ["ك", "Kaf", "كَاف", "k", "Comme le « k » français.", true],
  ["ل", "Lam", "لَام", "l", "Comme le « l » français.", true],
  ["م", "Mim", "مِيم", "m", "Comme le « m » français.", true],
  ["ن", "Noun", "نُون", "n", "Comme le « n » français.", true],
  ["ه", "Ha", "هَاء", "h", "« h » léger et expiré, comme en anglais « hello ».", true],
  ["و", "Waw", "وَاو", "w / ou", "Comme « w » dans « wolof » ; allonge le son « ou ».", false],
  ["ي", "Ya", "يَاء", "y / i", "Comme « y » dans « yoff » ; allonge le son « i ».", true],
];
const ZWJ = "‍";
const formes = (l, lie) => ({
  isolee: l,
  debut: lie ? l + ZWJ : l,
  milieu: lie ? ZWJ + l + ZWJ : ZWJ + l,
  fin: ZWJ + l,
});
const VOYELLES = [
  { s: "بَ", n: "Fatha", t: "ba", d: "Petit trait au-dessus de la lettre : son « a »." },
  { s: "بِ", n: "Kasra", t: "bi", d: "Petit trait en dessous de la lettre : son « i »." },
  { s: "بُ", n: "Damma", t: "bou", d: "Petit « waw » au-dessus : son « ou »." },
  { s: "بْ", n: "Soukoun", t: "b", d: "Petit rond : la lettre se prononce sans voyelle." },
  { s: "بّ", n: "Chadda", t: "bb", d: "Petit « w » au-dessus : la lettre est doublée." },
  { s: "بً", n: "Tanwin fatha", t: "ban", d: "Double fatha : « a » suivi d'un « n »." },
  { s: "بٍ", n: "Tanwin kasra", t: "bin", d: "Double kasra : « i » suivi d'un « n »." },
  { s: "بٌ", n: "Tanwin damma", t: "boun", d: "Double damma : « ou » suivi d'un « n »." },
  { s: "بَا", n: "Voyelle longue a", t: "bâ", d: "Fatha suivie de alif : « a » allongé." },
  { s: "بِي", n: "Voyelle longue i", t: "bî", d: "Kasra suivie de ya : « i » allongé." },
  { s: "بُو", n: "Voyelle longue ou", t: "boû", d: "Damma suivie de waw : « ou » allongé." },
];
const MOTS = [
  { a: "بَابٌ", t: "bâbun", f: "porte" },
  { a: "كِتَابٌ", t: "kitâbun", f: "livre" },
  { a: "قَلَمٌ", t: "qalamun", f: "calame, stylo" },
  { a: "بَيْتٌ", t: "baytun", f: "maison" },
  { a: "نُورٌ", t: "nûrun", f: "lumière" },
  { a: "مَاءٌ", t: "mâ'un", f: "eau" },
  { a: "شَمْسٌ", t: "shamsun", f: "soleil" },
  { a: "قَمَرٌ", t: "qamarun", f: "lune" },
  { a: "عِلْمٌ", t: "'ilmun", f: "science, savoir" },
  { a: "صَبْرٌ", t: "sabrun", f: "patience" },
  { a: "رَحْمَةٌ", t: "rahmatun", f: "miséricorde" },
  { a: "مَسْجِدٌ", t: "masjidun", f: "mosquée" },
];
function parler(texte) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(texte);
  u.lang = "ar-SA"; u.rate = 0.75;
  const v = speechSynthesis.getVoices().find(x => /^ar/i.test(x.lang));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
const peutParler = () => "speechSynthesis" in window;

// =====================================================================
// 4. CORAN (texte : api.alquran.cloud ; audio : Mishary Alafasy)
// =====================================================================
const API_CORAN = "https://api.alquran.cloud/v1";
const AUDIO_CORAN = (n) => `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${n}.mp3`;
let listeSourates = null;
async function chargerJSON(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error("HTTP " + r.status);
  const j = await r.json();
  if (j.code !== 200) throw new Error("API");
  return j.data;
}
const prefCoran = () => ({ trad: true, taille: 1, ...stock.get("sixaar_coran", {}) });
const erreurCoran = `<div class="vide">${ic("alert")}<b>Connexion nécessaire</b>
  <p>Le texte du Coran se charge depuis internet la première fois. Vérifiez votre connexion, puis réessayez.
  Les sourates déjà ouvertes restent lisibles hors ligne.</p><div class="actions centre"><button class="btn clair" onclick="rendre()">${ic("refresh")} Réessayer</button></div></div>`;

// =====================================================================
// ÉCRANS
// =====================================================================
Object.assign(ECRANS, {
  pratique() {
    const n = prochainePriere();
    const C = [
      { k: "coran", i: "quran", t: "Le Saint Coran", d: "Les 114 sourates en arabe, avec la traduction française et la récitation audio." },
      { k: "priere", i: "clock", t: "Heures de prière", d: `Prochaine : ${n.p.nom} à ${hhmm(n.h)} à ${n.lieu.nom}.` },
      { k: "chapelet", i: "beads", t: "Chapelet", d: "Comptez vos dhikr : 33, 99, 100 ou en compte libre. Le compte est gardé sur votre téléphone." },
      { k: "arabe", i: "alif", t: "Apprendre à lire l'arabe", d: "Les 28 lettres et leurs formes, les voyelles, les premiers mots et un quiz." },
    ];
    return `${titre("Pratique", "Coran, prière, dhikr et lecture de l'arabe, au même endroit")}
      <div class="pratique-cartes">${C.map(x => `<a class="p-carte" href="#/${x.k}"><span class="carre">${ic(x.i)}</span>
        <span class="ck-corps"><b>${esc(x.t)}</b><small>${esc(x.d)}</small></span><span class="fleche">${ic("chevron")}</span></a>`).join("")}</div>`;
  },

  priere() {
    const l = lieuPriere();
    return `${titre("Heures de prière", "")}
      <div class="priere-lieu">
        <label class="sel">${ic("pin")}<select id="villePriere" aria-label="Ville">
          ${VILLES_PRIERE.map(v => `<option ${v.nom === l.nom ? "selected" : ""}>${esc(v.nom)}</option>`).join("")}
          ${l.gps ? `<option selected>${esc(l.nom)}</option>` : ""}
        </select></label>
        <button class="btn clair petit" id="maPosition">${ic("compass")} Ma position</button>
      </div>
      <div class="priere-haut" id="priereHaut"></div>
      <div class="registre" id="listePrieres"></div>
      <p class="petit-texte">Heures calculées pour ${esc(l.nom)} (Fajr 18°, Isha 17°, Asr selon le rite malikite). Elles peuvent différer de quelques minutes de celles de votre mosquée : en cas de doute, suivez l'appel de votre mosquée.</p>`;
  },

  chapelet() {
    const e = etatChapelet();
    return `${titre("Chapelet", "Touchez le grand cercle à chaque dhikr")}
      <div class="chips ouvert" id="choixDhikr">${DHIKRS.map((d, i) =>
        `<button class="chip ${i === e.d ? "actif" : ""}" data-d="${i}">${esc(d.tr)}</button>`).join("")}</div>
      <div class="chapelet">
        <div class="dhikr-texte" id="dhikrTexte"></div>
        <button class="compteur-rond" id="btnCompter" aria-label="Compter">
          <svg viewBox="0 0 200 200" aria-hidden="true"><circle class="piste" cx="100" cy="100" r="88"/><circle class="progres" id="anneau" cx="100" cy="100" r="88"/></svg>
          <span class="nb" id="nbCompte">0</span><span class="sur" id="nbObjectif"></span>
        </button>
        <p class="tours" id="tours"></p>
        <div class="obj-ligne"><span>Objectif</span><div class="chips ouvert serre" id="choixObj">${OBJECTIFS.map(o =>
          `<button class="chip ${o === e.obj ? "actif" : ""}" data-o="${o}">${o ? o : "Libre"}</button>`).join("")}</div></div>
        <div class="actions centre">
          <button class="btn clair" id="btnMoins">${ic("minus")} Retirer 1</button>
          <button class="btn clair" id="btnZero">${ic("refresh")} Remettre à zéro</button>
        </div>
        <p class="petit-texte centre" id="totalDhikr"></p>
      </div>`;
  },

  arabe(onglet = "lettres") {
    const O = [["lettres", "Lettres"], ["voyelles", "Voyelles"], ["mots", "Mots"], ["quiz", "Quiz"]];
    let corps = "";
    if (onglet === "voyelles") {
      corps = `<p class="intro">Les voyelles courtes sont de petits signes placés au-dessus ou en dessous des lettres. Exemple avec la lettre ب (b) :</p>
        <div class="voyelles">${VOYELLES.map(v => `<button class="voyelle" data-parler="${esc(v.s)}">
          <span class="vo-ar" lang="ar" dir="rtl">${v.s}</span><b>${esc(v.n)}</b><span class="v-son">« ${esc(v.t)} »</span><small>${esc(v.d)}</small></button>`).join("")}</div>`;
    } else if (onglet === "mots") {
      corps = `<p class="intro">L'arabe se lit de droite à gauche. Lisez chaque mot lettre par lettre, puis vérifiez avec la prononciation.</p>
        <div class="mots">${MOTS.map(m => `<button class="mot" data-parler="${esc(m.a)}"><span class="m-ar" lang="ar" dir="rtl">${m.a}</span>
          <span class="m-tr">${esc(m.t)}</span><small>${esc(m.f)}</small></button>`).join("")}</div>`;
    } else if (onglet === "quiz") {
      corps = `<div class="quiz panneau" id="quiz"></div>`;
    } else {
      corps = `<p class="intro">L'alphabet arabe compte 28 lettres. Touchez une lettre pour voir ses 4 formes (seule, au début, au milieu et à la fin d'un mot)${peutParler() ? " et l'écouter" : ""}.</p>
        <div class="alphabet">${LETTRES.map((l, i) => `<button class="lettre" data-l="${i}"><span lang="ar">${l[0]}</span><small>${esc(l[1])}</small></button>`).join("")}</div>`;
    }
    return `${titre("Apprendre à lire l'arabe", "Pas à pas, des lettres jusqu'aux premiers mots")}
      <div class="onglets">${O.map(([k, t]) => `<a class="onglet ${k === onglet ? "actif" : ""}" href="#/arabe/${k}">${t}</a>`).join("")}</div>
      ${corps}`;
  },

  coran(n) {
    if (!n) return `${titre("Le Saint Coran", "114 sourates, texte arabe et traduction de Muhammad Hamidullah")}
      <input id="rechSourate" class="recherche" type="search" placeholder="Rechercher une sourate (nom ou numéro)" aria-label="Rechercher une sourate">
      <div class="registre sourates" id="listeSourates"><div class="chargement">${ic("quran")} Chargement des sourates…</div></div>`;
    return `<div id="sourate"><div class="chargement">${ic("quran")} Chargement de la sourate…</div></div>`;
  },
});

// =====================================================================
// COMPORTEMENTS
// =====================================================================
const accueilAvant = APRES.accueil;
Object.assign(APRES, {
  accueil(...a) {
    accueilAvant(...a);
    const z = $("hPriere");
    const maj = () => {
      const n = prochainePriere();
      z.innerHTML = `${ic("clock")} Prochaine prière : ${esc(n.p.nom)} à ${hhmm(n.h)} (${esc(n.lieu.nom)})`;
      z.hidden = false;
    };
    maj(); minuteur = setInterval(maj, 30000);
  },

  priere() {
    const dessiner = () => {
      const c = calculJour(0);
      const n = prochainePriere();
      const dateTxt = c.jour.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      const heg = dateHegire(c.jour);
      $("priereHaut").innerHTML = `<div class="p-prochaine">
          <span class="pilule or">${ic("clock")} Prochaine prière${n.demain ? " (demain)" : ""}</span>
          <b class="p-nom">${esc(n.p.nom)} <span>${esc(n.p.wolof)}</span></b>
          <span class="p-heure">${hhmm(n.h)}</span>
          <span class="p-reste">dans ${dureeTexte(n.reste)}</span>
        </div>
        <p class="p-date">${esc(dateTxt.charAt(0).toUpperCase() + dateTxt.slice(1))}${heg ? `<br><span>${esc(heg)}</span>` : ""}</p>`;
      $("listePrieres").innerHTML = PRIERES.map(p => {
        const passe = c.t[p.k] <= c.heure && !(n.demain);
        const actif = p.k === n.p.k && !n.demain;
        return `<div class="rang priere ${p.info ? "info-ligne" : ""} ${actif ? "actif" : ""} ${passe && !actif ? "passee" : ""}">
          <span class="carre petit">${ic(p.icone)}</span>
          <span class="corps"><b>${esc(p.nom)}</b><small>${esc(p.wolof)}</small></span>
          <span class="p-h">${hhmm(c.t[p.k])}</span></div>`;
      }).join("");
    };
    $("villePriere").onchange = (e) => {
      const v = VILLES_PRIERE.find(x => x.nom === e.target.value);
      if (v) { stock.set("sixaar_lieu", { ...v, tz: 0 }); rendre(); }
    };
    $("maPosition").onclick = () => {
      if (!navigator.geolocation) return;
      $("maPosition").disabled = true;
      navigator.geolocation.getCurrentPosition((pos) => {
        stock.set("sixaar_lieu", { nom: "Ma position", lat: +pos.coords.latitude.toFixed(4), lng: +pos.coords.longitude.toFixed(4),
          tz: -new Date().getTimezoneOffset() / 60, gps: true });
        rendre();
      }, () => { $("maPosition").disabled = false; ouvrirModal(`<h4 class="modal-t">Position non disponible</h4><p>Autorisez la localisation dans votre navigateur, ou choisissez votre ville dans la liste.</p>`); },
      { timeout: 10000 });
    };
    dessiner(); minuteur = setInterval(dessiner, 30000);
  },

  chapelet() {
    let e = etatChapelet();
    const P = 2 * Math.PI * 88;
    const sauver = () => stock.set("sixaar_chapelet", e);
    const dessiner = (anim) => {
      const d = DHIKRS[e.d];
      $("dhikrTexte").innerHTML = `${d.ar ? `<p class="d-ar" lang="ar" dir="rtl">${d.ar}</p>` : ""}<p class="d-tr">${esc(d.tr)}</p><p class="d-fr">${esc(d.fr)}</p>`;
      $("nbCompte").textContent = e.compte;
      $("nbObjectif").textContent = e.obj ? `sur ${e.obj}` : "compte libre";
      const r = e.obj ? Math.min(1, e.compte / e.obj) : (e.compte % 100) / 100;
      const a = $("anneau"); a.style.strokeDasharray = P; a.style.strokeDashoffset = P * (1 - r);
      $("tours").textContent = e.tours ? `${e.tours} tour${e.tours > 1 ? "s" : ""} terminé${e.tours > 1 ? "s" : ""}` : "";
      $("totalDhikr").textContent = `Total depuis le début : ${e.total}`;
      if (anim) { const b = $("btnCompter"); b.classList.remove("pulse"); void b.offsetWidth; b.classList.add("pulse"); }
    };
    $("btnCompter").onclick = () => {
      e.compte++; e.total++;
      if (e.obj && e.compte >= e.obj) {
        e.tours++; e.compte = 0;
        if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
        $("btnCompter").classList.add("fini"); setTimeout(() => $("btnCompter") && $("btnCompter").classList.remove("fini"), 700);
      } else if (navigator.vibrate) navigator.vibrate(15);
      sauver(); dessiner(true);
    };
    $("btnMoins").onclick = () => { if (e.compte > 0) { e.compte--; e.total = Math.max(0, e.total - 1); sauver(); dessiner(); } };
    $("btnZero").onclick = () => { e.compte = 0; e.tours = 0; sauver(); dessiner(); };
    document.querySelectorAll("#choixDhikr [data-d]").forEach(b => b.onclick = () => {
      e.d = +b.dataset.d; e.obj = DHIKRS[e.d].obj; e.compte = 0; e.tours = 0; sauver(); rendre();
    });
    document.querySelectorAll("#choixObj [data-o]").forEach(b => b.onclick = () => {
      e.obj = +b.dataset.o; e.compte = 0; e.tours = 0; sauver();
      document.querySelectorAll("#choixObj [data-o]").forEach(x => x.classList.toggle("actif", x === b)); dessiner();
    });
    // la barre d'espace ou Entrée comptent aussi (ordinateur)
    dessiner();
  },

  arabe(onglet = "lettres") {
    document.querySelectorAll("[data-parler]").forEach(b => b.onclick = () => parler(b.dataset.parler));
    document.querySelectorAll("[data-l]").forEach(b => b.onclick = () => {
      const l = LETTRES[+b.dataset.l]; const f = formes(l[0], l[5]);
      ouvrirModal(`<div class="l-detail">
        <span class="l-grande" lang="ar">${l[0]}</span>
        <h4 class="modal-t">${esc(l[1])} <span lang="ar" dir="rtl">${l[2]}</span></h4>
        <p class="l-son">Son : <b>${esc(l[3])}</b></p><p class="l-conseil">${esc(l[4])}</p>
        <div class="l-formes">
          <div><span lang="ar">${f.fin}</span><small>Fin</small></div>
          <div><span lang="ar">${f.milieu}</span><small>Milieu</small></div>
          <div><span lang="ar">${f.debut}</span><small>Début</small></div>
          <div><span lang="ar">${f.isolee}</span><small>Seule</small></div>
        </div>
        ${l[5] ? "" : `<p class="petit-texte">Cette lettre ne s'attache jamais à la lettre qui la suit.</p>`}
        ${peutParler() ? `<div class="actions centre"><button class="btn" id="ecouterLettre">${ic("volume")} Écouter</button></div>` : ""}
      </div>`);
      const bt = $("ecouterLettre"); if (bt) bt.onclick = () => parler(l[2]);
    });
    if (onglet === "quiz") {
      let q = 0, score = 0;
      const TOTAL = 10;
      const melange = (a) => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
      const question = () => {
        if (q >= TOTAL) {
          $("quiz").innerHTML = `<div class="q-fin"><b>${score} / ${TOTAL}</b><p>${score >= 8 ? "Excellent, Machallah !" : score >= 5 ? "Bien, continuez à réviser les lettres." : "Revoyez les lettres, puis recommencez."}</p>
            <div class="actions centre"><button class="btn or" id="rejouer">${ic("refresh")} Recommencer</button><a class="btn clair" href="#/arabe/lettres">Revoir les lettres</a></div></div>`;
          $("rejouer").onclick = () => { q = 0; score = 0; question(); };
          return;
        }
        const bonne = Math.floor(Math.random() * LETTRES.length);
        const choix = melange([bonne, ...melange(LETTRES.map((_, i) => i).filter(i => i !== bonne && LETTRES[i][1] !== LETTRES[bonne][1])).slice(0, 3)]);
        $("quiz").innerHTML = `<p class="q-num">Question ${q + 1} sur ${TOTAL}</p>
          <span class="q-lettre" lang="ar">${LETTRES[bonne][0]}</span><p class="q-texte">Quelle est cette lettre ?</p>
          <div class="q-choix">${choix.map(i => `<button class="chip" data-c="${i}">${esc(LETTRES[i][1])} (${esc(LETTRES[i][3])})</button>`).join("")}</div>`;
        document.querySelectorAll("[data-c]").forEach(b => b.onclick = () => {
          const ok = +b.dataset.c === bonne;
          if (ok) score++;
          document.querySelectorAll("[data-c]").forEach(x => { x.disabled = true; if (+x.dataset.c === bonne) x.classList.add("bon"); });
          if (!ok) b.classList.add("faux");
          setTimeout(() => { q++; question(); }, 900);
        });
      };
      question();
    }
  },

  async coran(n) {
    if (!n) {
      try {
        if (!listeSourates) listeSourates = await chargerJSON(API_CORAN + "/surah");
      } catch { if ($("listeSourates")) $("listeSourates").outerHTML = erreurCoran; return; }
      const dessiner = () => {
        const q = ($("rechSourate").value || "").toLowerCase().trim();
        const l = listeSourates.filter(s => !q || String(s.number) === q || s.englishName.toLowerCase().includes(q) || s.name.includes(q));
        $("listeSourates").innerHTML = l.map(s => `<a class="rang sourate" href="#/coran/${s.number}">
          <span class="etoile"><span>${s.number}</span></span>
          <span class="corps"><b>${esc(s.englishName)}</b><small>${s.numberOfAyahs} versets, ${s.revelationType === "Meccan" ? "mecquoise" : "médinoise"}</small></span>
          <span class="s-ar" lang="ar" dir="rtl">${esc(s.name.replace(/^سُورَةُ\s*/, ""))}</span></a>`).join("")
          || `<div class="vide">${ic("search")}<b>Aucune sourate trouvée</b><p>Essayez un autre nom ou un numéro de 1 à 114.</p></div>`;
      };
      if (!$("rechSourate")) return;
      $("rechSourate").oninput = dessiner; dessiner();
      return;
    }
    const num = Math.max(1, Math.min(114, parseInt(n, 10) || 1));
    let data;
    try { data = await chargerJSON(`${API_CORAN}/surah/${num}/editions/quran-uthmani,fr.hamidullah`); }
    catch { if ($("sourate")) $("sourate").innerHTML = titre("Le Saint Coran") + erreurCoran; return; }
    if (!$("sourate")) return;
    const [ar, fr] = data;
    const pref = prefCoran();
    const bism = num !== 1 && num !== 9;
    const versets = ar.ayahs.map((a, i) => {
      let t = a.text;
      if (bism && i === 0 && t.startsWith("بِسْمِ")) t = t.split(" ").slice(4).join(" ");
      return { n: a.numberInSurah, g: a.number, ar: t, fr: fr.ayahs[i] ? fr.ayahs[i].text : "" };
    });
    $("sourate").innerHTML = `${titre(ar.englishName, `Sourate ${num}, ${ar.numberOfAyahs} versets, ${ar.revelationType === "Meccan" ? "mecquoise" : "médinoise"}`)}
      <div class="s-entete"><span class="s-nom" lang="ar" dir="rtl">${esc(ar.name)}</span>
        ${bism ? `<p class="s-bism" lang="ar" dir="rtl">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>` : ""}</div>
      <div class="s-outils">
        <button class="btn or petit" id="lireTout">${ic("play")} Écouter</button>
        <button class="chip ${pref.trad ? "actif" : ""}" id="btnTrad">Traduction</button>
        <span class="taille"><button class="chip" id="moinsGros" aria-label="Texte plus petit">A−</button><button class="chip" id="plusGros" aria-label="Texte plus grand">A+</button></span>
      </div>
      <ol class="versets ${pref.trad ? "" : "sans-trad"}" id="versets" style="--taille:${pref.taille}">${versets.map((v, i) => `
        <li class="verset" id="v${v.n}">
          <div class="v-tete"><span class="etoile"><span>${v.n}</span></span><button class="v-play" data-i="${i}" aria-label="Écouter le verset ${v.n}">${ic("play")}</button></div>
          <p class="v-ar" lang="ar" dir="rtl">${esc(v.ar)} <span class="v-fin">﴿${chiffresArabes(v.n)}﴾</span></p>
          <p class="v-fr">${esc(v.fr)}</p></li>`).join("")}</ol>
      <div class="s-nav">${num > 1 ? `<a class="btn clair" href="#/coran/${num - 1}">${ic("back")} Sourate ${num - 1}</a>` : "<span></span>"}
        <a class="btn clair" href="#/coran">Toutes les sourates</a>
        ${num < 114 ? `<a class="btn clair" href="#/coran/${num + 1}">Sourate ${num + 1} ${ic("chevron")}</a>` : "<span></span>"}</div>
      <p class="petit-texte centre">Récitation : Mishary Rashid Alafasy. Texte et traduction : alquran.cloud.</p>`;
    // audio
    let courant = -1, enchainer = false;
    const marquer = () => document.querySelectorAll(".verset").forEach((el, i) => el.classList.toggle("lecture", i === courant));
    const icones = () => {
      document.querySelectorAll(".v-play").forEach((b, i) => b.innerHTML = ic(i === courant && lecteur && !lecteur.paused ? "pause" : "play"));
      $("lireTout").innerHTML = `${ic(enchainer && lecteur && !lecteur.paused ? "pause" : "play")} ${enchainer && lecteur && !lecteur.paused ? "Pause" : "Écouter"}`;
    };
    const jouer = (i) => {
      if (!lecteur) lecteur = new Audio();
      courant = i;
      lecteur.src = AUDIO_CORAN(versets[i].g);
      lecteur.play().catch(() => {});
      lecteur.onended = () => { if (enchainer && courant + 1 < versets.length) jouer(courant + 1); else { courant = -1; enchainer = false; marquer(); icones(); } };
      lecteur.onplay = lecteur.onpause = icones;
      marquer(); icones();
      const el = $("v" + versets[i].n); if (el && enchainer) el.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    document.querySelectorAll(".v-play").forEach(b => b.onclick = () => {
      const i = +b.dataset.i;
      if (lecteur && courant === i) { lecteur.paused ? lecteur.play() : lecteur.pause(); return; }
      enchainer = false; jouer(i);
    });
    $("lireTout").onclick = () => {
      if (lecteur && enchainer) { lecteur.paused ? lecteur.play() : lecteur.pause(); return; }
      enchainer = true; jouer(courant >= 0 ? courant : 0);
    };
    $("btnTrad").onclick = () => {
      const p = prefCoran(); p.trad = !p.trad; stock.set("sixaar_coran", p);
      $("versets").classList.toggle("sans-trad", !p.trad); $("btnTrad").classList.toggle("actif", p.trad);
    };
    const taille = (d) => { const p = prefCoran(); p.taille = Math.max(.8, Math.min(1.8, +(p.taille + d).toFixed(1))); stock.set("sixaar_coran", p); $("versets").style.setProperty("--taille", p.taille); };
    $("moinsGros").onclick = () => taille(-.1);
    $("plusGros").onclick = () => taille(.1);
  },
});

// Le chapelet se compte aussi avec la barre d'espace ou la touche Entrée (sur ordinateur)
document.addEventListener("keydown", (ev) => {
  if ((ev.key === " " || ev.key === "Enter") && $("btnCompter") && document.activeElement === document.body) {
    ev.preventDefault(); $("btnCompter").click();
  }
});
