/* =====================================================================
   Pratique (suite) : Qibla, Salatou alal Nabi, Hadiths, 99 noms d'Allah,
   calendrier, mémorisation du Tazawudou Sixaar, Ramadan, Mame Cheikh Ibra Fall.
   Chargé après pratique.js.
   Sources vérifiées : Boukhari 3370 (Salât Ibrahimiyya), Tirmidhi 3507 (99 noms),
   Coran 33:56 ; hadiths : fawazahmed0/hadith-api (licence Unlicense).
   ===================================================================== */

// =====================================================================
// 1. QIBLA
// =====================================================================
const KAABA = { lat: 21.4225, lng: 39.8262 };
function directionQibla(lat, lng) {
  const p1 = lat * RAD, p2 = KAABA.lat * RAD, dl = (KAABA.lng - lng) * RAD;
  const b = Math.atan2(Math.sin(dl), Math.cos(p1) * Math.tan(p2) - Math.sin(p1) * Math.cos(dl)) / RAD;
  return fixe(b, 360);
}
function distanceKaaba(lat, lng) {
  const p1 = lat * RAD, p2 = KAABA.lat * RAD, dp = p2 - p1, dl = (KAABA.lng - lng) * RAD;
  const a = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
const pointCardinal = (d) => ["le nord", "le nord-est", "l'est", "le sud-est", "le sud", "le sud-ouest", "l'ouest", "le nord-ouest"][Math.round(d / 45) % 8];

// =====================================================================
// 2. SALATOU ALAL NABI
// Ajoutez ici les salawat récitées par le Daara : { titre, ar, tr, fr, source }
// =====================================================================
const SALAWAT = [
  { titre: "Salât Ibrahimiyya", source: "Sahih al-Boukhari, hadith 3370",
    ar: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ، وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ، وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ، وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",
    tr: "Allâhumma salli 'alâ Muhammad, wa 'alâ âli Muhammad, kamâ sallayta 'alâ Ibrâhîm wa 'alâ âli Ibrâhîm, innaka Hamîdun Majîd. Allâhumma bârik 'alâ Muhammad, wa 'alâ âli Muhammad, kamâ bârakta 'alâ Ibrâhîm wa 'alâ âli Ibrâhîm, innaka Hamîdun Majîd.",
    fr: "Ô Allah, prie sur Muhammad et sur la famille de Muhammad, comme Tu as prié sur Ibrahim et sur la famille d'Ibrahim ; Tu es certes Digne de louange et Glorieux. Ô Allah, bénis Muhammad et la famille de Muhammad, comme Tu as béni Ibrahim et la famille d'Ibrahim ; Tu es certes Digne de louange et Glorieux.",
    dhikr: -1 },
  { titre: "Formule courte", source: "Formule usuelle",
    ar: "ٱللَّٰهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ", tr: "Allâhumma salli 'alâ sayyidinâ Muhammad",
    fr: "Ô Allah, prie sur notre maître Muhammad.", dhikr: 5 },
  { titre: "Après avoir cité le Prophète", source: "Formule usuelle",
    ar: "صَلَّى ٱللَّٰهُ عَلَيْهِ وَسَلَّمَ", tr: "Salla Llâhu 'alayhi wa sallam",
    fr: "Qu'Allah prie sur lui et le salue (PSL).", dhikr: -1 },
];
const VERSET_SALAWAT = {
  ar: "إِنَّ ٱللَّهَ وَمَلَٰٓئِكَتَهُۥ يُصَلُّونَ عَلَى ٱلنَّبِىِّ ۚ يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ صَلُّوا۟ عَلَيْهِ وَسَلِّمُوا۟ تَسْلِيمًا",
  fr: "Certes, Allah et Ses Anges prient sur le Prophète ; ô vous qui croyez priez sur lui et adressez [lui] vos salutations.",
  ref: "Sourate Al-Ahzab (33), verset 56, traduction Hamidullah",
};

// =====================================================================
// 3. HADITHS (fawazahmed0/hadith-api, via jsDelivr)
// =====================================================================
const API_HADITH = "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions";
const RECUEILS = [
  { k: "nawawi", nom: "Les 40 hadiths de Nawawi", court: "Nawawi", d: "Les fondements de la religion, en 42 hadiths", liste: true },
  { k: "qudsi", nom: "Les 40 hadiths Qudsi", court: "Qudsi", d: "Paroles d'Allah rapportées par le Prophète (PSL)", liste: true },
  { k: "malik", nom: "Al-Muwatta de l'imam Malik", court: "Muwatta", d: "Recueil de l'imam du rite malikite" },
  { k: "bukhari", nom: "Sahih al-Boukhari", court: "Boukhari", d: "Le recueil authentique le plus connu" },
  { k: "muslim", nom: "Sahih Mouslim", court: "Mouslim", d: "Le second grand recueil authentique" },
];
const cacheHadith = {};
async function chargerHadith(chemin) {
  if (cacheHadith[chemin]) return cacheHadith[chemin];
  let r = await fetch(`${API_HADITH}/${chemin}.min.json`).catch(() => null);
  if (!r || !r.ok) r = await fetch(`${API_HADITH}/${chemin}.json`);
  if (!r.ok) throw new Error("HTTP " + r.status);
  return (cacheHadith[chemin] = await r.json());
}
const nettoyerHadith = (t) => String(t || "").replace(/<[^>]+>/g, "").trim();
const erreurHadith = `<div class="vide">${ic("alert")}<b>Connexion nécessaire</b><p>Les hadiths se chargent depuis internet. Vérifiez votre connexion, puis réessayez.</p>
  <div class="actions centre"><button class="btn clair" onclick="rendre()">${ic("refresh")} Réessayer</button></div></div>`;

// =====================================================================
// 4. LES 99 NOMS D'ALLAH (liste de Tirmidhi, hadith 3507)
// [arabe, translittération, sens]
// =====================================================================
const NOMS_ALLAH = [
  ["اللَّهُ", "Allah", "Allah, le nom propre de Dieu"],
  ["الرَّحْمَنُ", "Ar-Rahmân", "Le Tout Miséricordieux"], ["الرَّحِيمُ", "Ar-Rahîm", "Le Très Miséricordieux"],
  ["الْمَلِكُ", "Al-Malik", "Le Roi, le Souverain"], ["الْقُدُّوسُ", "Al-Quddûs", "Le Saint, le Pur"],
  ["السَّلاَمُ", "As-Salâm", "La Paix, la Source de paix"], ["الْمُؤْمِنُ", "Al-Mu'min", "Celui qui donne la sécurité"],
  ["الْمُهَيْمِنُ", "Al-Muhaymin", "Le Protecteur vigilant"], ["الْعَزِيزُ", "Al-'Azîz", "Le Tout-Puissant"],
  ["الْجَبَّارُ", "Al-Jabbâr", "Le Contraignant, Celui qui répare"], ["الْمُتَكَبِّرُ", "Al-Mutakabbir", "Le Suprêmement Grand"],
  ["الْخَالِقُ", "Al-Khâliq", "Le Créateur"], ["الْبَارِئُ", "Al-Bâri'", "Celui qui produit à partir du néant"],
  ["الْمُصَوِّرُ", "Al-Musawwir", "Celui qui donne forme"], ["الْغَفَّارُ", "Al-Ghaffâr", "Le Grand Pardonneur"],
  ["الْقَهَّارُ", "Al-Qahhâr", "Le Dominateur suprême"], ["الْوَهَّابُ", "Al-Wahhâb", "Le Donateur généreux"],
  ["الرَّزَّاقُ", "Ar-Razzâq", "Le Pourvoyeur"], ["الْفَتَّاحُ", "Al-Fattâh", "Celui qui ouvre, le Juge"],
  ["الْعَلِيمُ", "Al-'Alîm", "L'Omniscient"], ["الْقَابِضُ", "Al-Qâbid", "Celui qui retient"],
  ["الْبَاسِطُ", "Al-Bâsit", "Celui qui étend ses dons"], ["الْخَافِضُ", "Al-Khâfid", "Celui qui abaisse"],
  ["الرَّافِعُ", "Ar-Râfi'", "Celui qui élève"], ["الْمُعِزُّ", "Al-Mu'izz", "Celui qui honore"],
  ["الْمُذِلُّ", "Al-Mudhill", "Celui qui humilie"], ["السَّمِيعُ", "As-Samî'", "Celui qui entend tout"],
  ["الْبَصِيرُ", "Al-Basîr", "Celui qui voit tout"], ["الْحَكَمُ", "Al-Hakam", "Le Juge"],
  ["الْعَدْلُ", "Al-'Adl", "Le Juste"], ["اللَّطِيفُ", "Al-Latîf", "Le Subtil, le Bienveillant"],
  ["الْخَبِيرُ", "Al-Khabîr", "Le Parfaitement Informé"], ["الْحَلِيمُ", "Al-Halîm", "Le Longanime"],
  ["الْعَظِيمُ", "Al-'Azîm", "L'Immense"], ["الْغَفُورُ", "Al-Ghafûr", "Celui qui pardonne"],
  ["الشَّكُورُ", "Ash-Shakûr", "Le Reconnaissant"], ["الْعَلِيُّ", "Al-'Aliyy", "Le Très-Haut"],
  ["الْكَبِيرُ", "Al-Kabîr", "Le Grand"], ["الْحَفِيظُ", "Al-Hafîz", "Le Gardien"],
  ["الْمُقِيتُ", "Al-Muqît", "Celui qui nourrit et soutient"], ["الْحَسِيبُ", "Al-Hasîb", "Celui qui suffit et tient compte"],
  ["الْجَلِيلُ", "Al-Jalîl", "Le Majestueux"], ["الْكَرِيمُ", "Al-Karîm", "Le Généreux"],
  ["الرَّقِيبُ", "Ar-Raqîb", "L'Observateur vigilant"], ["الْمُجِيبُ", "Al-Mujîb", "Celui qui exauce"],
  ["الْوَاسِعُ", "Al-Wâsi'", "Le Vaste"], ["الْحَكِيمُ", "Al-Hakîm", "Le Sage"],
  ["الْوَدُودُ", "Al-Wadûd", "Le Bien-Aimant"], ["الْمَجِيدُ", "Al-Majîd", "Le Glorieux"],
  ["الْبَاعِثُ", "Al-Bâ'ith", "Celui qui ressuscite"], ["الشَّهِيدُ", "Ash-Shahîd", "Le Témoin"],
  ["الْحَقُّ", "Al-Haqq", "La Vérité"], ["الْوَكِيلُ", "Al-Wakîl", "Le Garant, en qui l'on se confie"],
  ["الْقَوِيُّ", "Al-Qawiyy", "Le Fort"], ["الْمَتِينُ", "Al-Matîn", "L'Inébranlable"],
  ["الْوَلِيُّ", "Al-Waliyy", "Le Protecteur, l'Allié"], ["الْحَمِيدُ", "Al-Hamîd", "Le Digne de louange"],
  ["الْمُحْصِي", "Al-Muhsî", "Celui qui dénombre tout"], ["الْمُبْدِئُ", "Al-Mubdi'", "Celui qui commence la création"],
  ["الْمُعِيدُ", "Al-Mu'îd", "Celui qui la recommence"], ["الْمُحْيِي", "Al-Muhyî", "Celui qui donne la vie"],
  ["الْمُمِيتُ", "Al-Mumît", "Celui qui donne la mort"], ["الْحَىُّ", "Al-Hayy", "Le Vivant"],
  ["الْقَيُّومُ", "Al-Qayyûm", "Celui qui subsiste par Lui-même"], ["الْوَاجِدُ", "Al-Wâjid", "Celui à qui rien ne manque"],
  ["الْمَاجِدُ", "Al-Mâjid", "Le Noble"], ["الْوَاحِدُ", "Al-Wâhid", "L'Unique"],
  ["الصَّمَدُ", "As-Samad", "L'Absolu, dont tout dépend"], ["الْقَادِرُ", "Al-Qâdir", "Le Puissant"],
  ["الْمُقْتَدِرُ", "Al-Muqtadir", "Le Tout-Puissant"], ["الْمُقَدِّمُ", "Al-Muqaddim", "Celui qui fait avancer"],
  ["الْمُؤَخِّرُ", "Al-Mu'akhkhir", "Celui qui retarde"], ["الأَوَّلُ", "Al-Awwal", "Le Premier"],
  ["الآخِرُ", "Al-Âkhir", "Le Dernier"], ["الظَّاهِرُ", "Az-Zâhir", "L'Apparent"],
  ["الْبَاطِنُ", "Al-Bâtin", "Le Caché"], ["الْوَالِي", "Al-Wâlî", "Le Maître"],
  ["الْمُتَعَالِي", "Al-Muta'âlî", "Le Très-Élevé"], ["الْبَرُّ", "Al-Barr", "Le Bienfaisant"],
  ["التَّوَّابُ", "At-Tawwâb", "Celui qui accueille le repentir"], ["الْمُنْتَقِمُ", "Al-Muntaqim", "Celui qui punit les injustes"],
  ["الْعَفُوُّ", "Al-'Afuww", "Celui qui efface les fautes"], ["الرَّءُوفُ", "Ar-Ra'ûf", "Le Compatissant"],
  ["مَالِكُ الْمُلْكِ", "Mâlik al-Mulk", "Le Possesseur du Royaume"], ["ذُو الْجَلاَلِ وَالإِكْرَامِ", "Dhul-Jalâli wal-Ikrâm", "Le Détenteur de la Majesté et de la Générosité"],
  ["الْمُقْسِطُ", "Al-Muqsit", "L'Équitable"], ["الْجَامِعُ", "Al-Jâmi'", "Celui qui rassemble"],
  ["الْغَنِيُّ", "Al-Ghaniyy", "Celui qui se suffit à Lui-même"], ["الْمُغْنِي", "Al-Mughnî", "Celui qui enrichit"],
  ["الْمَانِعُ", "Al-Mâni'", "Celui qui empêche et protège"], ["الضَّارُّ", "Ad-Dârr", "Celui qui peut nuire"],
  ["النَّافِعُ", "An-Nâfi'", "Celui qui est utile"], ["النُّورُ", "An-Nûr", "La Lumière"],
  ["الْهَادِي", "Al-Hâdî", "Le Guide"], ["الْبَدِيعُ", "Al-Badî'", "L'Inventeur sans modèle"],
  ["الْبَاقِي", "Al-Bâqî", "L'Éternel"], ["الْوَارِثُ", "Al-Wârith", "L'Héritier"],
  ["الرَّشِيدُ", "Ar-Rashîd", "Celui qui guide vers le droit chemin"], ["الصَّبُورُ", "As-Sabûr", "Le Patient"],
];

// =====================================================================
// 5. CALENDRIER (dates hégiriennes, calcul Umm al-Qura)
// La date au Sénégal dépend de l'observation du croissant : souvent un jour plus tard.
// fixe : dates annoncées ou projetées par une source sûre (année hégirienne -> date)
// =====================================================================
const FETES = [
  { nom: "Grand Magal de Touba", m: 2, j: 18, d: "Départ en exil de Cheikh Ahmadou Bamba (18 Safar)",
    fixe: { 1449: ["2027-07-23", "projection de Serigne Mor Asta Touré"] }, mouride: true },
  { nom: "Gamou (Mawlid)", m: 3, j: 12, d: "Naissance du Prophète Muhammad (PSL), 12 Rabi al-Awwal" },
  { nom: "Début du Ramadan", m: 9, j: 1, d: "Premier jour de jeûne" },
  { nom: "Goudi Mame Cheikh", m: 9, j: 20, d: "20e nuit du Ramadan : allégeance de Mame Cheikh Ibra Fall à Serigne Touba", mouride: true },
  { nom: "Korité (Aïd el-Fitr)", m: 10, j: 1, d: "Fin du Ramadan, 1er Chawwal" },
  { nom: "Tabaski (Aïd el-Kébir)", m: 12, j: 10, d: "Fête du sacrifice, 10 Dhou al-Hijja" },
  { nom: "Nouvel an musulman", m: 1, j: 1, d: "1er Muharram" },
  { nom: "Tamkharit (Achoura)", m: 1, j: 10, d: "10 Muharram" },
];
const fmtHeg = (() => { try { return new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric" }); } catch { return null; } })();
function partiesHegire(d) {
  if (!fmtHeg) return null;
  const p = Object.fromEntries(fmtHeg.formatToParts(d).map(x => [x.type, x.value]));
  return { j: +p.day, m: +p.month, a: parseInt(p.year, 10) };
}
function prochaineDate(m, j) {
  const auj = new Date(); auj.setHours(12, 0, 0, 0);
  for (let i = 0; i < 400; i++) {
    const d = new Date(auj.getTime() + i * 864e5);
    const h = partiesHegire(d);
    if (h && h.m === m && h.j === j) return { d, a: h.a, dans: i };
  }
  return null;
}
function evenementsAVenir() {
  return FETES.map(f => {
    const p = prochaineDate(f.m, f.j);
    if (!p) return null;
    let d = p.d, note = "estimation, selon le croissant lunaire";
    if (f.fixe && f.fixe[p.a]) { d = new Date(f.fixe[p.a][0] + "T12:00:00"); note = f.fixe[p.a][1]; }
    const auj = new Date(); auj.setHours(12, 0, 0, 0);
    return { ...f, date: d, annee: p.a, note, dans: Math.round((d - auj) / 864e5) };
  }).filter(Boolean).sort((a, b) => a.date - b.date);
}
const dateLongue = (d) => { const t = d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); return t.charAt(0).toUpperCase() + t.slice(1); };

// =====================================================================
// 6. MÉMORISATION DU TAZAWUDOU SIXAAR (article 22 du règlement)
// =====================================================================
const etatMemo = () => ({ total: 10, faits: [], echeance: "", ...stock.get("sixaar_memo", {}) });

// =====================================================================
// ÉCRANS
// =====================================================================
const GROUPES_PRATIQUE = [
  { t: "Prière et dhikr", items: [
    { k: "priere", i: "clock", t: "Heures de prière", d: "Les 5 prières du jour, la prochaine en grand, et le mode Ramadan" },
    { k: "qibla", i: "compass", t: "Direction de la Qibla", d: "Une boussole qui indique La Mecque depuis votre position" },
    { k: "chapelet", i: "beads", t: "Chapelet", d: "Compteur de dhikr : 33, 99, 100 ou libre" },
    { k: "salawat", i: "heart", t: "Salatou alal Nabi", d: "Prières sur le Prophète (PSL), avec le compteur" },
  ]},
  { t: "Lecture et savoir", items: [
    { k: "coran", i: "quran", t: "Le Saint Coran", d: "114 sourates, traduction française et récitation" },
    { k: "hadiths", i: "scroll", t: "Hadiths", d: "Nawawi, Qudsi, Muwatta, Boukhari, Mouslim, en arabe et en français" },
    { k: "noms", i: "star", t: "Les 99 noms d'Allah", d: "Al-Asmâ' al-Husnâ, avec lecture et sens" },
    { k: "arabe", i: "alif", t: "Apprendre à lire l'arabe", d: "Lettres, voyelles, premiers mots et quiz" },
  ]},
  { t: "Vie mouride", items: [
    { k: "calendrier", i: "calendar", t: "Calendrier", d: "Magal, Gamou, Ramadan, Korité, Tabaski : jours restants" },
    { k: "memorisation", i: "check", t: "Mémoriser le Tazawudou Sixaar", d: "Suivez votre progression (article 22 du règlement)" },
    { k: "mamecheikh", i: "user", t: "Mame Cheikh Ibra Fall", d: "Sa vie, le Goudi Mame Cheikh et les Ah Dom" },
  ]},
];
ICONES.star = '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/>';

Object.assign(ECRANS, {
  pratique() {
    const n = prochainePriere();
    const h = nawawiDuJour();
    return `${titre("Pratique", "Prière, Coran, hadiths, dhikr et vie mouride, au même endroit")}
      <a class="p-bandeau" href="#/priere"><span class="carre">${ic("clock")}</span>
        <span class="ck-corps"><small>Prochaine prière à ${esc(n.lieu.nom)}</small><b>${esc(n.p.nom)} à ${hhmm(n.h)}</b></span>
        <span class="pb-reste">dans ${dureeTexte(n.reste)}</span></a>
      ${GROUPES_PRATIQUE.map(g => `<div class="groupe-t"><h4>${esc(g.t)}</h4></div>
        <div class="pratique-cartes">${g.items.map(x => `<a class="p-carte" href="#/${x.k}"><span class="carre">${ic(x.i)}</span>
          <span class="ck-corps"><b>${esc(x.t)}</b><small>${esc(x.d)}</small></span><span class="fleche">${ic("chevron")}</span></a>`).join("")}</div>`).join("")}
      <a class="hadith-jour" href="#/hadiths/nawawi/${h}"><span class="pilule or">${ic("scroll")} Hadith du jour</span>
        <span id="hadithJour" class="hj-texte">Chargement…</span><small>Les 40 hadiths de Nawawi, n° ${h}</small></a>`;
  },

  qibla() {
    const l = lieuPriere();
    const q = directionQibla(l.lat, l.lng), km = distanceKaaba(l.lat, l.lng);
    return `${titre("Direction de la Qibla", `Depuis ${l.nom}`)}
      <div class="qibla">
        <div class="boussole" id="boussole">
          <div class="cadran" id="cadran">
            <span class="cardinal n">N</span><span class="cardinal e">E</span><span class="cardinal s">S</span><span class="cardinal o">O</span>
            <div class="aiguille-qibla" style="transform:rotate(${q.toFixed(1)}deg)"><span class="kaaba" aria-hidden="true"></span></div>
          </div>
          <span class="repere" aria-hidden="true"></span>
        </div>
        <p class="q-angle"><b>${q.toFixed(1).replace(".", ",")}°</b> vers ${pointCardinal(q)}</p>
        <p class="q-info">La Mecque est à ${Math.round(km).toLocaleString("fr-FR")} km. L'angle se mesure depuis le nord, dans le sens des aiguilles d'une montre.</p>
        <p class="q-etat" id="qEtat"></p>
        <div class="actions centre"><button class="btn or" id="btnBoussole">${ic("compass")} Activer la boussole</button>
          <a class="btn clair" href="#/priere">${ic("pin")} Changer de ville</a></div>
        <p class="petit-texte centre">Tenez le téléphone à plat, loin des objets métalliques. Si la boussole hésite, faites un 8 dans l'air avec le téléphone pour la calibrer. Sur ordinateur, seul l'angle est affiché.</p>
      </div>`;
  },

  salawat() {
    return `${titre("Salatou alal Nabi", "Prier sur le Prophète Muhammad (PSL)")}
      <div class="verset-cle"><p class="vc-ar" lang="ar" dir="rtl">${VERSET_SALAWAT.ar}</p><p class="vc-fr">« ${esc(VERSET_SALAWAT.fr)} »</p><small>${esc(VERSET_SALAWAT.ref)}</small></div>
      <div class="salawat">${SALAWAT.map((s, i) => `<article class="salat">
        <div class="sa-tete"><b>${esc(s.titre)}</b><small>${esc(s.source)}</small></div>
        <p class="sa-ar" lang="ar" dir="rtl">${esc(s.ar)}</p>
        <p class="sa-tr">${esc(s.tr)}</p>
        <p class="sa-fr">${esc(s.fr)}</p>
        <div class="actions"><button class="btn or petit" data-compter="${i}">${ic("beads")} Compter avec le chapelet</button>
        ${peutParler() ? `<button class="btn clair petit" data-parler-s="${i}">${ic("volume")} Écouter</button>` : ""}</div>
      </article>`).join("")}</div>
      <p class="petit-texte">Le Daara peut ajouter ses propres salawat : il suffit de les écrire dans la liste SALAWAT du fichier pratique-plus.js.</p>`;
  },

  hadiths(rec, num) {
    if (!rec) return `${titre("Hadiths", "Paroles du Prophète Muhammad (PSL), en arabe et en français")}
      <div class="pratique-cartes">${RECUEILS.map(r => `<a class="p-carte" href="#/hadiths/${r.k}"><span class="carre">${ic("scroll")}</span>
        <span class="ck-corps"><b>${esc(r.nom)}</b><small>${esc(r.d)}</small></span><span class="fleche">${ic("chevron")}</span></a>`).join("")}</div>
      <p class="petit-texte">Textes : projet libre hadith-api (fawazahmed0). Les traductions françaises sont données à titre d'aide : pour une question religieuse, rapprochez-vous d'un érudit.</p>`;
    const r = RECUEILS.find(x => x.k === rec);
    if (!r) return ECRANS.introuvable();
    if (num) return `<div id="hadithZone"><div class="chargement">${ic("scroll")} Chargement du hadith…</div></div>`;
    if (r.liste) return `${titre(r.nom, r.d)}<input id="rechHadith" class="recherche" type="search" placeholder="Rechercher un mot ou un numéro" aria-label="Rechercher un hadith">
      <div class="registre" id="listeHadiths"><div class="chargement">${ic("scroll")} Chargement…</div></div>`;
    return `${titre(r.nom, r.d)}
      <form class="panneau form" id="formNumero"><label>Numéro du hadith<input name="n" type="number" min="1" required inputmode="numeric" placeholder="Par exemple 1"></label>
        <button class="btn or" type="submit">${ic("search")} Afficher le hadith</button></form>
      <p class="petit-texte">Ce recueil est très long : entrez le numéro du hadith que vous cherchez (numérotation standard).</p>`;
  },

  noms() {
    return `${titre("Les 99 noms d'Allah", "Al-Asmâ' al-Husnâ")}
      <input id="rechNom" class="recherche" type="search" placeholder="Rechercher un nom ou un sens" aria-label="Rechercher un nom">
      <div class="noms" id="listeNoms"></div>
      <p class="petit-texte">Liste rapportée par at-Tirmidhi (hadith 3507). Les savants du hadith jugent la chaîne de cette liste faible ; c'est pourtant la liste la plus connue. Les sens en français sont des aides à la compréhension.</p>`;
  },

  calendrier() {
    const ev = evenementsAVenir();
    const auj = new Date();
    const h = dateHegire(auj);
    return `${titre("Calendrier", h ? `Aujourd'hui : ${h}` : "")}
      ${ev.length ? `<div class="registre">${ev.map((e, i) => `<div class="rang bloc evt ${i === 0 ? "actif" : ""} ${e.mouride ? "mouride" : ""}">
        <span class="jours"><b>${e.dans}</b><small>jour${e.dans > 1 ? "s" : ""}</small></span>
        <span class="corps"><b>${esc(e.nom)}</b><small>${esc(e.d)}</small><small class="date">${esc(dateLongue(e.date))}, ${esc(e.note)}</small></span></div>`).join("")}</div>`
      : `<div class="vide">${ic("calendar")}<b>Calendrier indisponible</b><p>Votre navigateur ne connaît pas le calendrier hégirien. Mettez-le à jour pour voir les dates.</p></div>`}
      <p class="petit-texte">Les dates suivent le calendrier hégirien de calcul (Umm al-Qura). Au Sénégal, elles sont fixées par l'observation du croissant lunaire et arrivent souvent un jour plus tard : suivez l'annonce officielle de la commission.</p>`;
  },

  memorisation() {
    const e = etatMemo();
    return `${titre("Mémoriser le Tazawudou Sixaar", "Article 22 : il est obligatoire de mémoriser le livre dans un délai fixé par le Dieuwrine.")}
      <div class="memo-haut panneau">
        <div class="memo-anneau" id="memoAnneau"></div>
        <div class="memo-reglages form">
          <label>Nombre de parties à mémoriser<input id="memoTotal" type="number" min="1" max="200" value="${e.total}"></label>
          <label>Délai fixé par le Dieuwrine<input id="memoEcheance" type="date" value="${esc(e.echeance)}"></label>
          <p class="petit-texte" id="memoReste"></p>
        </div>
      </div>
      ${sect("Mes parties", "Cochez une partie quand vous la récitez sans regarder.")}
      <div class="memo-grille" id="memoGrille"></div>
      <div class="actions centre"><a class="btn clair" href="#/bibliotheque">${ic("book")} Ouvrir le livre dans la Bibliothèque</a></div>
      <p class="petit-texte centre">Votre progression reste sur ce téléphone.</p>`;
  },

  mamecheikh() {
    return `${titre("Mame Cheikh Ibra Fall", "1855 – 1930")}
      <article class="texte">
        <h3>Qui était-il ?</h3>
        <p>Cheikh Ibrahima Fall fut le disciple de Cheikh Ahmadou Bamba, fondateur du mouridisme. Il est à l'origine du mouvement Baye Fall, qui unit la prière et le travail au service du Cheikh.</p>
        <h3>Son allégeance</h3>
        <p>C'est le 20e jour du Ramadan de l'an 1301 de l'Hégire (1883), à Mbacké Kadjoor, qu'il prêta allégeance à Serigne Touba. Chaque année, le Goudi Mame Cheikh célèbre cette nuit, la 20e du Ramadan.</p>
        <h3>Son œuvre</h3>
        <p>Il a aussi écrit un livre en arabe, Jazbul Mouride.</p>
      </article>
      <div class="ahdom panneau">
        <span class="pilule or">${ic("volume")} Ah Dom</span>
        <h3>Les Ah Dom de Mame Cheikh</h3>
        <p>Les Ah Dom sont disponibles dans l'application Kaggu PDF, rubrique « AH DOOM ». Leurs textes appartiennent à Kaggu PDF : nous renvoyons vers leur application plutôt que de les recopier.</p>
        <div class="actions">
          <a class="btn or" target="_blank" rel="noopener" href="https://play.google.com/store/apps/details?id=com.kaggupdf">${ic("download")} Kaggu PDF sur Android</a>
          <a class="btn clair" target="_blank" rel="noopener" href="https://apps.apple.com/sn/app/kaggu-pdf-durus-khassida-s-t/id6463448495">${ic("download")} Kaggu PDF sur iPhone</a>
        </div>
      </div>
      <a class="p-carte" href="#/calendrier"><span class="carre">${ic("calendar")}</span><span class="ck-corps"><b>Prochain Goudi Mame Cheikh</b><small id="prochainGoudi"></small></span><span class="fleche">${ic("chevron")}</span></a>`;
  },
});

// Hadith du jour : un hadith de Nawawi différent chaque jour (1 à 42)
function nawawiDuJour() {
  const j = Math.floor((Date.now() + 0) / 864e5);
  return (j % 42) + 1;
}

// ---------------------------------------------------------------- mode Ramadan dans la page Prière
const ecranPriere = ECRANS.priere;
ECRANS.priere = (...a) => ecranPriere(...a).replace('<div class="registre" id="listePrieres"></div>', '<div class="registre" id="listePrieres"></div><div id="ramadan"></div>');

// =====================================================================
// COMPORTEMENTS
// =====================================================================
const apresPriere = APRES.priere;
Object.assign(APRES, {
  pratique() {
    const n = nawawiDuJour();
    chargerHadith(`fra-nawawi/${n}`).then(j => {
      const t = nettoyerHadith(j.hadiths[0].text);
      if ($("hadithJour")) $("hadithJour").textContent = t.length > 260 ? t.slice(0, 257).trim() + "…" : t;
    }).catch(() => { if ($("hadithJour")) $("hadithJour").textContent = "Connectez-vous à internet pour lire le hadith du jour."; });
  },

  priere(...a) {
    apresPriere(...a);
    const z = $("ramadan"); if (!z) return;
    const c = calculJour(0);
    const h = partiesHegire(new Date());
    if (h && h.m === 9) {
      z.innerHTML = `<div class="ramadan-carte"><span class="pilule or">${ic("moon")} Ramadan, jour ${h.j}</span>
        <div class="rc-heures"><div><small>Souhour, jusqu'à</small><b>${hhmm(c.t.fajr)}</b></div><div><small>Ndogou</small><b>${hhmm(c.t.maghrib)}</b></div></div>
        <p class="petit-texte">Arrêtez de manger avant l'appel du Fajr, par précaution quelques minutes avant.</p></div>`;
    } else {
      const p = prochaineDate(9, 1);
      if (p) z.innerHTML = `<a class="ramadan-carte petit" href="#/calendrier"><span class="carre">${ic("moon")}</span>
        <span class="ck-corps"><b>Ramadan ${p.a}</b><small>Début estimé : ${esc(dateLongue(p.d))}, dans ${p.dans} jours</small></span><span class="fleche">${ic("chevron")}</span></a>`;
    }
  },

  qibla() {
    const l = lieuPriere();
    const q = directionQibla(l.lat, l.lng);
    let actif = false;
    const tourner = (cap) => {
      const c = $("cadran"); if (!c) return;
      c.style.transform = `rotate(${-cap}deg)`;
      const ecart = Math.abs(((q - cap + 540) % 360) - 180);
      $("boussole").classList.toggle("aligne", ecart < 4);
      $("qEtat").textContent = ecart < 4 ? "Vous êtes face à la Qibla." : `Tournez-vous encore de ${Math.round(ecart)}°.`;
    };
    const surOrientation = (ev) => {
      let cap = null;
      if (typeof ev.webkitCompassHeading === "number") cap = ev.webkitCompassHeading;           // iPhone
      else if (ev.absolute && typeof ev.alpha === "number") cap = 360 - ev.alpha;               // Android
      if (cap !== null) { actif = true; tourner(fixe(cap, 360)); }
    };
    $("btnBoussole").onclick = async () => {
      try {
        if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
          const r = await DeviceOrientationEvent.requestPermission();
          if (r !== "granted") { $("qEtat").textContent = "Autorisation refusée : seul l'angle est affiché."; return; }
        }
        window.addEventListener("deviceorientationabsolute", surOrientation);
        window.addEventListener("deviceorientation", surOrientation);
        $("btnBoussole").hidden = true;
        $("qEtat").textContent = "Boussole activée : tournez lentement sur vous-même.";
        setTimeout(() => { if (!actif && $("qEtat")) $("qEtat").textContent = "Cet appareil n'a pas de boussole : utilisez l'angle indiqué."; }, 3000);
      } catch { $("qEtat").textContent = "Boussole non disponible : utilisez l'angle indiqué."; }
    };
    const avant = window.avantRendu;
    window.avantRendu = () => {
      window.removeEventListener("deviceorientationabsolute", surOrientation);
      window.removeEventListener("deviceorientation", surOrientation);
      window.avantRendu = avant; avant();
    };
  },

  salawat() {
    document.querySelectorAll("[data-compter]").forEach(b => b.onclick = () => {
      const s = SALAWAT[+b.dataset.compter];
      const e = etatChapelet();
      e.d = s.dhikr >= 0 ? s.dhikr : 5; e.obj = 100; e.compte = 0; e.tours = 0;
      stock.set("sixaar_chapelet", e); location.hash = "#/chapelet";
    });
    document.querySelectorAll("[data-parler-s]").forEach(b => b.onclick = () => parler(SALAWAT[+b.dataset.parlerS].ar));
  },

  async hadiths(rec, num) {
    const r = RECUEILS.find(x => x.k === rec);
    if (!r) return;
    if (num) {
      const n = parseInt(num, 10);
      try {
        const [fr, ar] = await Promise.all([chargerHadith(`fra-${rec}/${n}`), chargerHadith(`ara-${rec}/${n}`).catch(() => null)]);
        if (!$("hadithZone")) return;
        const h = fr.hadiths[0];
        const ta = ar && ar.hadiths[0] ? nettoyerHadith(ar.hadiths[0].text) : "";
        const grades = (h.grades && h.grades.length ? h.grades : (ar && ar.hadiths[0] && ar.hadiths[0].grades) || []).map(g => `${g.name} : ${g.grade}`).join(", ");
        const max = r.liste ? (rec === "nawawi" ? 42 : 40) : null;
        $("hadithZone").innerHTML = `${titre(`${r.court}, hadith ${n}`, r.nom)}
          <article class="hadith">
            ${ta ? `<p class="h-ar" lang="ar" dir="rtl">${esc(ta)}</p>` : ""}
            <p class="h-fr">${esc(nettoyerHadith(h.text))}</p>
            ${grades ? `<p class="h-grade">${ic("check")} ${esc(grades)}</p>` : ""}
          </article>
          <div class="s-nav">${n > 1 ? `<a class="btn clair" href="#/hadiths/${rec}/${n - 1}">${ic("back")} Précédent</a>` : "<span></span>"}
            <a class="btn clair" href="#/hadiths/${rec}">${r.liste ? "Tous les hadiths" : "Autre numéro"}</a>
            ${!max || n < max ? `<a class="btn clair" href="#/hadiths/${rec}/${n + 1}">Suivant ${ic("chevron")}</a>` : "<span></span>"}</div>`;
      } catch {
        if ($("hadithZone")) $("hadithZone").innerHTML = titre(r.nom) + `<div class="vide">${ic("alert")}<b>Hadith introuvable</b><p>Vérifiez le numéro et votre connexion, puis réessayez.</p><div class="actions centre"><a class="btn clair" href="#/hadiths/${rec}">Retour</a></div></div>`;
      }
      return;
    }
    if (r.liste) {
      let data;
      try { data = await chargerHadith(`fra-${rec}`); } catch { if ($("listeHadiths")) $("listeHadiths").outerHTML = erreurHadith; return; }
      const dessiner = () => {
        if (!$("listeHadiths")) return;
        const q = ($("rechHadith").value || "").toLowerCase().trim();
        const l = data.hadiths.filter(h => h.text && (!q || String(h.hadithnumber) === q || nettoyerHadith(h.text).toLowerCase().includes(q)));
        $("listeHadiths").innerHTML = l.map(h => { const t = nettoyerHadith(h.text); return `<a class="rang bloc" href="#/hadiths/${rec}/${h.hadithnumber}">
          <span class="etoile"><span>${h.hadithnumber}</span></span><span class="corps"><small class="h-extrait">${esc(t.length > 170 ? t.slice(0, 167).trim() + "…" : t)}</small></span>
          <span class="fleche">${ic("chevron")}</span></a>`; }).join("") || `<div class="vide">${ic("search")}<b>Aucun hadith trouvé</b><p>Essayez un autre mot.</p></div>`;
      };
      if ($("rechHadith")) { $("rechHadith").oninput = dessiner; dessiner(); }
      return;
    }
    $("formNumero").onsubmit = (e) => { e.preventDefault(); const n = parseInt(new FormData(e.target).get("n"), 10); if (n > 0) location.hash = `#/hadiths/${rec}/${n}`; };
  },

  noms() {
    const dessiner = () => {
      const q = ($("rechNom").value || "").toLowerCase().trim();
      $("listeNoms").innerHTML = NOMS_ALLAH.map((n, i) => [n, i]).filter(([n]) => !q || (n[1] + " " + n[2]).toLowerCase().includes(q) || n[0].includes(q))
        .map(([n, i]) => `<button class="nom" data-nom="${i}"><span class="nom-n">${i + 1}</span><span class="nom-ar" lang="ar" dir="rtl">${n[0]}</span>
          <b>${esc(n[1])}</b><small>${esc(n[2])}</small></button>`).join("") || `<div class="vide">${ic("search")}<b>Aucun nom trouvé</b><p>Essayez un autre mot.</p></div>`;
      document.querySelectorAll("[data-nom]").forEach(b => b.onclick = () => parler(NOMS_ALLAH[+b.dataset.nom][0]));
    };
    $("rechNom").oninput = dessiner; dessiner();
  },

  memorisation() {
    let e = etatMemo();
    const sauver = () => stock.set("sixaar_memo", e);
    const dessiner = () => {
      const faits = e.faits.filter(x => x <= e.total).length;
      const r = e.total ? faits / e.total : 0;
      const P = 2 * Math.PI * 52;
      $("memoAnneau").innerHTML = `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="piste"/><circle cx="60" cy="60" r="52" class="progres" style="stroke-dasharray:${P};stroke-dashoffset:${P * (1 - r)}"/></svg>
        <span><b>${Math.round(r * 100)} %</b><small>${faits} / ${e.total}</small></span>`;
      $("memoGrille").innerHTML = Array.from({ length: e.total }, (_, i) => i + 1).map(n =>
        `<button class="memo-case ${e.faits.includes(n) ? "fait" : ""}" data-p="${n}" aria-pressed="${e.faits.includes(n)}">${e.faits.includes(n) ? ic("check") : ""}<span>Partie ${n}</span></button>`).join("");
      document.querySelectorAll("[data-p]").forEach(b => b.onclick = () => {
        const n = +b.dataset.p; e.faits = e.faits.includes(n) ? e.faits.filter(x => x !== n) : [...e.faits, n]; sauver(); dessiner();
      });
      let reste = "";
      if (e.echeance) {
        const j = Math.ceil((new Date(e.echeance + "T23:59:59") - new Date()) / 864e5);
        const manque = e.total - faits;
        reste = j >= 0 ? `Il reste ${j} jour${j > 1 ? "s" : ""} et ${manque} partie${manque > 1 ? "s" : ""}.` + (manque > 0 && j > 0 ? ` Rythme conseillé : une partie tous les ${Math.max(1, Math.floor(j / manque))} jour${Math.floor(j / manque) > 1 ? "s" : ""}.` : "")
          : "Le délai est dépassé : parlez-en à votre Dieuwrine.";
      }
      $("memoReste").textContent = reste;
    };
    $("memoTotal").onchange = (ev) => { e.total = Math.max(1, Math.min(200, parseInt(ev.target.value, 10) || 1)); sauver(); dessiner(); };
    $("memoEcheance").onchange = (ev) => { e.echeance = ev.target.value; sauver(); dessiner(); };
    dessiner();
  },

  mamecheikh() {
    const p = evenementsAVenir().find(e => e.nom === "Goudi Mame Cheikh");
    if (p && $("prochainGoudi")) $("prochainGoudi").textContent = `${dateLongue(p.date)}, dans ${p.dans} jours (estimation)`;
  },
});

// Les nouvelles pages appartiennent à l'onglet « Pratique »
["qibla", "salawat", "hadiths", "noms", "calendrier", "memorisation", "mamecheikh"].forEach(k => { ONGLET_NAV[k] = "pratique"; });
