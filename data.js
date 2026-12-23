// =====================================================================
//  DONNÉES DU SITE — c'est le SEUL fichier que tu modifies.
//  Tout ce qui est « À définir » / « Exemple » est à remplacer.
//  Règles : garde les guillemets "..." et les virgules , entre les blocs.
//  Numéros : sans + ni espaces, avec l'indicatif du pays (221...).
//  Lien de groupe WhatsApp : colle le lien complet https://chat.whatsapp.com/...
// =====================================================================

const SITE = {
  nom: "Daara Tazawudou Sixaar",
  nomCourt: "Tazawudou Sixaar",
  slogan: "Une seule application, une même vision : le savoir, la foi et l'unité",
  sloganReglement: "Ensemble pour un Daara fort et uni",
  devise: ["Unité", "Discipline", "Solidarité", "Connaissance"],
  version: "2.0",
  whatsappGeneral: "221770000000", // numéro sans + ni espaces
  email: "tazawoudusixaar70@gmail.com",
  chaineYoutube: "https://www.youtube.com/@SIXAARVISUELTV", // à vérifier / remplacer
  photoAccueil: "", // ex: "img/accueil.jpg" (vraie photo, avec l'accord de la personne)
  // Paiement des cotisations (ne mets PAS de totaux sur le site public)
  paiement: {
    wave: "77 000 00 00",
    orangeMoney: "77 000 00 00",
    responsable: "Nom du trésorier",
    whatsappTresorier: "221770000000", // pour envoyer la preuve de paiement
    montantsDon: ["2 000", "5 000", "10 000", "25 000", "50 000"], // FCFA, suggestions de don
  },
};

// ---------- PRÉSENTATION (page « Le Daara ») ----------
const APROPOS = {
  mission:
    "Le Daara Tazawudou Sixaar rassemble des disciples de Cheikh Ahmadou Bamba Khadimou Rassoul autour de la récitation des Khassida, de l'apprentissage du Coran et du livre Tazawudou Sixaar, dans l'unité, la discipline, la solidarité et la connaissance.",
  cheikh:
    "Fondateur de la confrérie mouride (1853–1927), auteur de nombreux écrits en arabe, Cheikh Ahmadou Bamba est le guide spirituel que nous suivons. Sa devise : servir Dieu par la science, la prière et le travail.",
  histoire:
    "À compléter : l'année de création du Daara, ses fondateurs, les grandes étapes (naissance, premières cellules, expansion).",
  valeurs: [
    { titre: "Unité", texte: "Toutes les cellules avancent ensemble, avec une même vision.", icone: "users" },
    { titre: "Discipline", texte: "Respect du règlement intérieur et des bonnes mœurs.", icone: "shield" },
    { titre: "Solidarité", texte: "Entraide entre disciples, dans la joie comme dans l'épreuve.", icone: "heart" },
    { titre: "Connaissance", texte: "Lire le Coran et les Khassida, mémoriser Tazawudou Sixaar.", icone: "book" },
  ],
};

// ---------- CELLULES ----------
// Chaque cellule a automatiquement 2 groupes : Gor Yalla et Sokhna (avec le même contact).
// Pour donner un contact / lien WhatsApp différent à chaque groupe, ajoute (facultatif) :
//   groupes: [
//     { type: "Gor Yalla", responsable: "Nom", telephone: "221...", groupe: "https://chat.whatsapp.com/...", reunion: "..." },
//     { type: "Sokhna",    responsable: "Nom", telephone: "221...", groupe: "", reunion: "..." },
//   ],
// Pour ajouter une photo : photo: "img/thies.jpg"
const CELLULES = [
  {
    nom: "Cellule Dakar",
    ville: "Dakar",
    responsable: "Nom du responsable",
    telephone: "221770000001",
    reunion: "À préciser",
    lieu: "Adresse / quartier",
    description: "La cellule mère, qui coordonne les activités du Daara.",
  },
  {
    nom: "Cellule Thiès",
    ville: "Thiès",
    responsable: "Nom du responsable",
    telephone: "221770000002",
    reunion: "À préciser",
    lieu: "Adresse / quartier",
    description: "Activités du Daara et appui aux membres de la région.",
  },
  {
    nom: "Cellule Ngoundiane",
    ville: "Ngoundiane",
    responsable: "Nom du responsable",
    telephone: "221770000003",
    reunion: "À préciser",
    lieu: "Adresse / quartier",
    description: "Cellule locale du Daara.",
  },
  {
    nom: "Cellule Touba",
    ville: "Touba",
    responsable: "Nom du responsable",
    telephone: "221770000003",
    reunion: "À préciser",
    lieu: "Adresse / quartier",
    description: "Cellule locale du Daara.",
  },
  {
    nom: "Cellule Ndiagne",
    ville: "Ndiagne",
    responsable: "Nom du responsable",
    telephone: "221770000003",
    reunion: "À préciser",
    lieu: "Adresse / quartier",
    description: "Cellule locale du Daara.",
  },
  {
    nom: "Cellule Diourbel",
    ville: "Diourbel",
    responsable: "Nom du responsable",
    telephone: "221770000003",
    reunion: "À préciser",
    lieu: "Adresse / quartier",
    description: "Cellule locale du Daara.",
  },
  {
    nom: "Cellule Kaolack",
    ville: "Kaolack",
    responsable: "Nom du responsable",
    telephone: "221770000003",
    reunion: "À préciser",
    lieu: "Adresse / quartier",
    description: "Cellule locale du Daara.",
  },
  {
    nom: "Cellule Louga",
    ville: "Louga",
    responsable: "Nom du responsable",
    telephone: "221770000003",
    reunion: "À préciser",
    lieu: "Adresse / quartier",
    description: "Cellule locale du Daara.",
  },
  {
    nom: "Cellule Bambey",
    ville: "Bambey",
    responsable: "Nom du responsable",
    telephone: "221770000003",
    reunion: "À préciser",
    lieu: "Adresse / quartier",
    description: "Cellule locale du Daara.",
  },
  {
    nom: "Cellule Fatick",
    ville: "Fatick",
    responsable: "Nom du responsable",
    telephone: "221770000003",
    reunion: "À préciser",
    lieu: "Adresse / quartier",
    description: "Cellule locale du Daara.",
  },
  {
    nom: "Cellule Casamance",
    ville: "Casamance",
    responsable: "Nom du responsable",
    telephone: "221770000003",
    reunion: "À préciser",
    lieu: "Adresse / quartier",
    description: "Cellule locale du Daara.",
  },
  {
    nom: "Cellule Kaffrine",
    ville: "Kaffrine",
    responsable: "Nom du responsable",
    telephone: "221770000003",
    reunion: "À préciser",
    lieu: "Adresse / quartier",
    description: "Cellule locale du Daara.",
  },
  {
    nom: "Cellule Kebemer",
    ville: "Kebemer",
    responsable: "Nom du responsable",
    telephone: "221770000003",
    reunion: "À préciser",
    lieu: "Adresse / quartier",
    description: "Cellule locale du Daara.",
  },
  {
    nom: "Cellule Ngaye",
    ville: "Ngaye",
    responsable: "Nom du responsable",
    telephone: "221770000003",
    reunion: "À préciser",
    lieu: "Adresse / quartier",
    description: "Cellule locale du Daara.",
  },
  {
    nom: "Cellule Saint-Louis",
    ville: "Saint-Louis",
    responsable: "Nom du responsable",
    telephone: "221770000003",
    reunion: "À préciser",
    lieu: "Adresse / quartier",
    description: "Cellule locale du Daara.",
  },
  {
    nom: "Cellule Tivaoune",
    ville: "Tivaoune",
    responsable: "Nom du responsable",
    telephone: "221770000003",
    reunion: "À préciser",
    lieu: "Adresse / quartier",
    description: "Cellule locale du Daara.",
  },
  // Pour ajouter une cellule, copie un bloc { ... } ci-dessus, ajoute une virgule, et modifie.
];

// ---------- REGROUPEMENTS NATIONAUX ----------
const DIWANOU = [
  { id: "lamp", nom: "DIWAANOU Mame Lamp", icone: "users", desc: "Regroupe les Gor Yalla au niveau national", cible: "Gor Yalla", groupe: "" },
  { id: "sokhna-diarra", nom: "DIWANOU Sokhna Diarra", icone: "user", desc: "Regroupe l'ensemble des Sokhna au niveau national", cible: "Sokhna", groupe: "" },
];

// ---------- DIRECTION ----------
const DIRECTION = [
  {
    id: "nationale",
    nom: "Direction nationale",
    icone: "landmark",
    desc: "Assure la gestion générale et le bon fonctionnement de l'organisation.",
    membres: [
      { role: "Dieuwrine général", nom: "À définir", telephone: "" },
      { role: "Adjoint", nom: "À définir", telephone: "" },
    ],
  },
  {
    id: "pilotage",
    nom: "Comité de pilotage national",
    icone: "compass",
    desc: "Assure le suivi, la coordination et la mise en œuvre des décisions stratégiques.",
    membres: [{ role: "Coordinateur", nom: "À définir", telephone: "" }],
  },
  {
    id: "secretariat",
    nom: "Secrétariat national",
    icone: "pen",
    desc: "Assure la gestion administrative, la correspondance et le suivi des dossiers.",
    membres: [{ role: "Secrétaire général", nom: "À définir", telephone: "" }],
  },
];

// ---------- COMMISSIONS ----------
// Rubriques marquées prive:true = réservées aux membres (verrouillées tant qu'il n'y a pas de comptes).
const RUBRIQUES_TYPE = [
  { cle: "actualites", titre: "Actualités", icone: "megaphone", desc: "Les dernières informations" },
  { cle: "evenements", titre: "Événements", icone: "calendar", desc: "Activités et rencontres" },
  { cle: "documents", titre: "Documents", icone: "file", desc: "Fichiers et documents partagés" },
  { cle: "bilan", titre: "Bilan & Rapports", icone: "chart", desc: "Suivi et rapports", prive: true },
  { cle: "budget", titre: "Budget & Projets", icone: "calculator", desc: "Prévisions et projets", prive: true },
  { cle: "echanges", titre: "Échanges", icone: "chat", desc: "Discussions et informations" },
];

const COMMISSIONS = [
  {
    id: "financiere",
    nom: "Commission financière",
    icone: "coins",
    desc: "Gestion des ressources et finances du Daara",
    dieuwrine: "À définir",
    adjoint: "À définir",
    representants: "4 membres (2 Sokhna + 2 Gor Yalla)",
    groupeWhatsapp: "",
    devise: "Ensemble pour une gestion transparente et efficace.",
    contenu: {
      actualites: [{ titre: "Exemple : réunion de la commission", texte: "Remplace ce texte par une vraie actualité.", date: "20 nov. 2026" }],
      evenements: [], documents: [], echanges: [],
    },
  },
  {
    id: "kourel",
    nom: "Kourel de Khassida",
    icone: "book",
    desc: "Répétitions, prestations et récitation des Khassida",
    dieuwrine: "À définir",
    adjoint: "À définir",
    representants: "2 membres par cellule",
    groupeWhatsapp: "",
    devise: "Réciter, comprendre, transmettre.",
    contenu: { actualites: [], evenements: [], documents: [], echanges: [] },
  },
  {
    id: "enseignement",
    nom: "Commission enseignement",
    icone: "book",
    desc: "Cours, mémorisation du livre Tazawudou Sixaar, lecture du Coran",
    dieuwrine: "À définir",
    adjoint: "À définir",
    representants: "2 membres par cellule",
    groupeWhatsapp: "",
    devise: "Le savoir, la foi et l'unité.",
    contenu: { actualites: [], evenements: [], documents: [], echanges: [] },
  },
  {
    id: "social",
    nom: "Commission sociale",
    icone: "heart",
    desc: "Soutien aux membres : mariages, baptêmes, décès, entraide",
    dieuwrine: "À définir",
    adjoint: "À définir",
    representants: "2 membres par cellule",
    groupeWhatsapp: "",
    devise: "Solidarité entre disciples.",
    contenu: { actualites: [], evenements: [], documents: [], echanges: [] },
  },
  {
    id: "communication",
    nom: "Commission communication",
    icone: "tv",
    desc: "Site, application, réseaux sociaux et SIXAARVISUEL TV",
    dieuwrine: "À définir",
    adjoint: "À définir",
    representants: "2 membres par cellule",
    groupeWhatsapp: "",
    devise: "Informer, éduquer, servir.",
    contenu: { actualites: [], evenements: [], documents: [], echanges: [] },
  },
  {
    id: "discipline",
    nom: "Conseil de discipline",
    icone: "scale",
    desc: "Examine les cas de non-respect du règlement intérieur",
    dieuwrine: "À définir",
    adjoint: "À définir",
    representants: "À définir",
    groupeWhatsapp: "",
    devise: "Discipline et bonnes mœurs.",
    contenu: { actualites: [], evenements: [], documents: [], echanges: [] },
  },
  {
    id: "bureau",
    nom: "Bureau du Daara",
    icone: "landmark",
    desc: "Reçoit les membres traduits après deux avertissements sans suite",
    dieuwrine: "À définir",
    adjoint: "À définir",
    representants: "À définir",
    groupeWhatsapp: "",
    devise: "Un Daara fort et uni.",
    contenu: { actualites: [], evenements: [], documents: [], echanges: [] },
  },
  {
    id: "conservatoire",
    nom: "Bureau Conservatoire",
    icone: "scroll",
    desc: "Traite les comportements contraires aux exigences du Dieuwrine du Kourel",
    dieuwrine: "À définir",
    adjoint: "À définir",
    representants: "À définir",
    groupeWhatsapp: "",
    devise: "Préserver les valeurs du Kourel.",
    contenu: { actualites: [], evenements: [], documents: [], echanges: [] },
  },
];

// ---------- PROJETS ----------
const PROJETS = [
  { id: "foot", nom: "Sixaar Foot", sous: "Restaurant", icone: "utensils", photo: "",
    desc: "Le restaurant du Daara. Présente ici le menu, les horaires et l'adresse.", telephone: "221770000020", lieu: "À préciser" },
  { id: "decoration", nom: "Sixaar Décoration", sous: "Décoration & événements", icone: "sofa", photo: "",
    desc: "Décoration de salles et d'événements (baptêmes, mariages, cérémonies).", telephone: "221770000021", lieu: "À préciser" },
  { id: "traiteur", nom: "Sixaar Traiteur", sous: "Restauration pour événements", icone: "cloche", photo: "",
    desc: "Service traiteur pour cérémonies et grands rassemblements.", telephone: "221770000022", lieu: "À préciser" },
  { id: "visuel", nom: "SIXAARVISUEL TV", sous: "Chaîne YouTube", icone: "tv", photo: "",
    desc: "La chaîne de médias du Daara : Informer, Éduquer, Servir.", telephone: "", lieu: "En ligne", lien: SITE.chaineYoutube },
];

// ---------- VIDÉOS ----------
// id = la partie après "v=" dans le lien YouTube (https://www.youtube.com/watch?v=ABC123 -> "ABC123")
// Laisse id: "" si tu n'as pas encore l'identifiant : le bouton ouvrira alors la chaîne.
const CATEGORIES_VIDEO = ["Toutes", "Actualités du Daara", "Sogne", "Reportages", "Événements", "Kourels", "Daara Vacances", "JAZBOUL XOULÔB TV"];
const VIDEOS = [
  { id: "", titre: "Exemple : Sogne du Dieuwrine", description: "Remplace par le vrai titre de la vidéo.", categorie: "Sogne", date: "À renseigner", duree: "" },
  { id: "", titre: "Exemple : Grande rencontre du Daara", description: "Moments forts de la rencontre annuelle.", categorie: "Événements", date: "À renseigner", duree: "" },
  { id: "", titre: "Exemple : Kourel Xassida", description: "Prestation du Kourel lors d'une soirée Xassida.", categorie: "Kourels", date: "À renseigner", duree: "" },
  { id: "", titre: "Exemple : Actualités du Daara", description: "Retour sur les activités et projets.", categorie: "Actualités du Daara", date: "À renseigner", duree: "" },
];

// ---------- GALERIE ----------
// Mets tes photos dans le dossier img/ puis ajoute des lignes :
// { src: "img/magal-1.jpg", legende: "Magal 2026" },
const GALERIE = [];

// ---------- NOTIFICATIONS / ANNONCES ----------
// type : annonce | evenement | adhesion | maj | rappel | cours | direction
// lien (facultatif) : page à ouvrir, ex "#/evenements"
// Pas de vraies notifications sur téléphone en phase 1 : c'est un fil que tu mets à jour ici.
const NOTIFICATIONS = [
  { id: "n1", type: "annonce", titre: "Annonce importante", texte: "Exemple : la grande rencontre annuelle du Daara se tiendra à une date à confirmer.", date: "Aujourd'hui" },
  { id: "n2", type: "evenement", titre: "Événement à venir", texte: "Exemple : conférence religieuse, lieu et date à préciser.", date: "Hier", lien: "#/evenements" },
  { id: "n3", type: "rappel", titre: "Rappel", texte: "La présence aux jours de Daara est obligatoire (article 3 du règlement).", date: "Cette semaine", lien: "#/reglement" },
  { id: "n4", type: "cours", titre: "Cours et enseignements", texte: "De nouveaux Khassaïdes sont disponibles dans la bibliothèque.", date: "Cette semaine", lien: "#/bibliotheque" },
  { id: "n5", type: "direction", titre: "Message de la direction", texte: "Qu'Allah accepte nos efforts et facilite notre chemin.", date: "Cette semaine" },
];
const TYPES_NOTIF = {
  annonce: "megaphone", evenement: "calendar", adhesion: "users", maj: "file", rappel: "alert", cours: "book", direction: "heart",
};

// ---------- RENDEZ-VOUS DU DAARA (tirés du règlement) ----------
const EVENEMENTS = [
  { titre: "Goudi Aldiouma", date: "Chaque vendredi soir", lieu: "À préciser",
    description: "Présence obligatoire. En cas d'absence, prévenir le Responsable morale." },
  { titre: "Daara Sokhna Mame Diarra", date: "À préciser", lieu: "À préciser",
    description: "Présence obligatoire. En cas d'absence, prévenir le Responsable morale." },
  { titre: "Daara Drouss", date: "À préciser", lieu: "À préciser", description: "Séance d'enseignement du Daara." },
  { titre: "Sam Fall", date: "À préciser", lieu: "À préciser", description: "Rendez-vous du Daara." },
  { titre: "Répétitions du Kourel de Khassida", date: "Jours fixés par le Dieuwrine", lieu: "À préciser",
    description: "Ponctualité exigée, récitation des Khassida à chaque répétition." },
];

// ---------- BIBLIOTHÈQUE (PDF) ----------
// Mets tes PDF dans le dossier "pdf/" et écris le nom exact (majuscules comprises) ici.
// arabe (facultatif) : titre en arabe, affiché sous le titre dans la Bibliothèque.
// enLigne / traduction (facultatifs) : identifiant de la fiche sur khassidaenpdf.net (avec autorisation du site).
const LIVRES = [
  { titre: "Kaggu", auteur: "Collection de textes mourides", categorie: "Kaggu", fichier: "pdf/kaggu.pdf" },
  { titre: "Jawabou Sokhna Penda Diop", arabe: "جواب سخن بندا جوب", auteur: "Cheikh Ahmadou Bamba", categorie: "Lettres", fichier: "pdf/JawabouSokhnaPendaDiop.pdf", enLigne: "cm7hpi71b006vtmb55p2cccf7" },
  { titre: "Tazawudou Sixaar", arabe: "تزوّد الصّغار", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/tazawudou-sixaar.pdf", enLigne: "cm7hpi7pd00gvtmb5lqdncdif", traduction: "cm7hpi7ps00gztmb5ktkvunwg" },
  { titre: "Jawartu", arabe: "جاورت الله", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/jawartu.pdf", enLigne: "cm7hpi71c006wtmb53j17f7o1" },
  { titre: "Mawahibu Nafi", arabe: "مواهب النافع", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/mawahibu-nafi.pdf", enLigne: "cm7hpi79h00aotmb516euk3cb", traduction: "cm7hpi79j00aptmb5eo35n8as" },
  { titre: "Règlement intérieur", auteur: "Daara Tazawudou Sixaar", categorie: "Documents du Daara", fichier: "img/reglement.png" },
  { titre: "Sindindi", arabe: "الصّنديد", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/sindindi.pdf", enLigne: "cm7hpi7n000gatmb53ekge0qz", traduction: "cm8y63c8t006ox3fwc1ate5k4" },
  { titre: "Jazbou", arabe: "جذب القلوب", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/jazbou.pdf", enLigne: "cm7hpi71l0074tmb5pnrglun5", traduction: "cm8elntih0000wbbkuadwon1r" },
  { titre: "Touhfatu", arabe: "تحفة المتضرعين", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/Touhfatou.pdf", enLigne: "cm7hpi7qn00h2tmb5m7x8wypo" },
  { titre: "Moukhadimatoul Amda", arabe: "مقدّمات الأمداح", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/moukhadimate.pdf", enLigne: "cm7hpi7bx00c2tmb5uci45t6s", traduction: "cm7hpi7by00c3tmb5aztzgerg" },
  { titre: "Bismillahi ikfini", arabe: "بسم الإله اكفني", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/ikfini.pdf", enLigne: "cm7hpi6jk002wtmb5xcw8mcke" },
  { titre: "Matlaboul Chifa-i", arabe: "مطلب الشِّفاء", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/chifa-i.pdf", enLigne: "cm7hpi79900altmb5ciquq40m", traduction: "cm7hpi79700aktmb5kha8xq2s" },
  { titre: "Matlaboul fawzeyni", arabe: "مطلب الفوزين", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/fawzeyni.pdf", enLigne: "cm7hpi79300aitmb5zlyb288j", traduction: "cm7hpi78z00agtmb5oq4lgnun" },
  { titre: "Kun kaatiman", arabe: "كن كاتماً", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/kun.pdf", enLigne: "cm7hpi74b007ztmb5y8e7nkla", traduction: "cm7hpi74c0080tmb5sc1u2z2d" },
  { titre: "Lamyabdou", arabe: "لم يبد مثل المصطفى", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/lamyabdou.pdf", enLigne: "cm7hpi75f008ktmb56a4s4alj" },
  { titre: "Raditou Hanil Mawlaa", arabe: "رضيت", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/raditou.pdf", enLigne: "cm7hpi7fo00dltmb5r9pz0qlb" },
  { titre: "Salaatou Rahiim", arabe: "صلاة رحيم", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/rahiim.pdf", enLigne: "cm7hpi7ia00extmb592ut7i8a" },
  { titre: "Kufiitu", arabe: "كفيتُ", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/kufiitu.pdf", enLigne: "cm7hpi74a007ytmb5yzg6bqbm" },
  { titre: "Ila Ghayrinaa", arabe: "إلى غيرنا قد وجّه", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/ila.pdf", enLigne: "cm7hpi6yq005stmb5g8k5jbcx" },
  { titre: "Bakh Bakhaa", arabe: "بخ بخا", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/bah.pdf", enLigne: "cm7hpi6gx002htmb5bxadok0b" },
  { titre: "Ash Shiinu", arabe: "الشين معجمة", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/ashiinu.pdf", enLigne: "cm7hpi6en0021tmb5bupnn2vz" },
  { titre: "Faaqa Jamiiha", arabe: "فاق جميع", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/fakha.pdf", enLigne: "cm7hpi6t20048tmb56u3ets41" },
  { titre: "Halal Mustapha", arabe: "على المنتقى خير البرايا", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/halal.pdf", enLigne: "cm7hpi6x70052tmb5jdjzbw0h" },
  { titre: "Hamidtu", arabe: "نزهة العاشق", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/hamidtu.pdf", enLigne: "cm7hpi6xx0056tmb5sbkr7834" },
  { titre: "Jamsashin", arabe: "جمسش", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/jamsashin.pdf", enLigne: "cm7hpi6l0003btmb5sj5g0533" },
  { titre: "Liyan Qaada", arabe: "لي انقاد ممّن", auteur: "Cheikh Ahmadou Bamba", categorie: "Khassaïdes", fichier: "pdf/liyan.pdf", enLigne: "cm7hpi76d009atmb5u1t68jlo" },
  // Catégories libres : Kaggu, Khassaïdes, Prières, Documents du Daara...
];

// ---------- RÈGLEMENT INTÉRIEUR ----------
const REGLEMENT = [
  {
    chapitre: "Chapitre I : Généralités",
    articles: [
      { n: "1", t: "Est obligatoire pour tout membre du Daara ainsi que les adhérents d'avoir une carte de membre." },
      { n: "2", t: "Tout adhérent au Daara doit obligatoirement connaître et disposer du règlement intérieur sur la base duquel il devra s'engager." },
      { n: "3", t: "La présence lors du jour des Dahira (Goudi Aldiouma - Daara Sokhna Mame Diarra - Daara Drouss - Sam Fall) est obligatoire. En cas d'absence, il faut en faire part au Responsable morale." },
      { n: "4", t: "Chaque membre doit respecter les bonnes mœurs au sein du Daara comme en dehors du Daara. Discipline." },
      { n: "5", t: "Ceux qui ne seront pas en mesure de les respecter seront traduits en conseil de discipline. En cas de non-respect des bonnes mœurs à entretenir au sein du Dahira comme en dehors du Daara, la personne ayant fait la remarque devra en parler avec le concerné afin de l'amener à la raison." },
      { n: "6", t: "Après 2 absences lors du Goudi Aldiouma ou Daara Mame Diarra sans faire part au Responsable morale, une commission spécialisée s'en ira s'enquérir de la situation." },
      { n: "7", t: "Ne pas quitter les séances de Daara sans contraintes." },
    ],
  },
  {
    chapitre: "Chapitre II : Culture",
    articles: [
      { n: "12", t: "Tous les membres du Kourel de Khassida doivent respecter l'heure fixée pour la répétition." },
      { n: "13", t: "Le membre qui arrive en retard lors des répétitions ne doit pas rejoindre le Kourel sans l'autorisation du Dieuwrine." },
      { n: "14", t: "Chaque absence doit être justifiée." },
      { n: "15", t: "En cas de deux (2) absences successives, le membre concerné ne doit pas prester le jeudi qui suit." },
      { n: "16", t: "Tout membre du Daara détenant un Diouki Alkhouran doit impérativement le lire intégralement chaque semaine." },
      { n: "17", t: "Tout membre du Kourel doit impérativement s'habiller conformément aux styles mourides." },
      { n: "18", t: "En cas de non-respect de ces règles ci-dessus, le Dieuwrine du Kourel se chargera d'avertir le membre concerné. Au bout de deux (2) avertissements sans suite valable, le concerné sera traduit devant le bureau du Daara." },
      { n: "19", t: "Toute personne qui aimerait intégrer un Kourel doit impérativement être un membre actif du Daara." },
      { n: "20", t: "Tout comportement contraire à ces différents points exigés par le Dieuwrine du Kourel sera traduit devant le Bureau Conservatoire. Parmi ces points : il est interdit de se coiffer sans se conformer aux exigences de l'islam ; éviter les Danethiouné ; récitation des Khassida chaque jour de répétition ; éviter certains comportements : sourire, parler à autrui, regarder ailleurs, etc." },
      { n: "21", t: "Toute membre du Daara Tazawudou Sixaar doit impérativement être en mesure de lire le Coran ainsi que les Khassida." },
      { n: "22", t: "Il est obligatoire de mémoriser le livre Tazawudou Sixaar dans un délai bien déterminé fixé par le Dieuwrine." },
    ],
  },
];

// ---------- AIDE (FAQ) ----------
const FAQ = [
  { q: "Comment rejoindre le Daara ?", r: "Ouvrez « Rejoindre » depuis l'accueil et remplissez le formulaire : votre demande part par WhatsApp à votre cellule. Une carte de membre est obligatoire (article 1)." },
  { q: "Où trouver les Khassaïdes et le Kaggu ?", r: "Dans la Bibliothèque : vous pouvez lire les PDF en ligne ou les télécharger." },
  { q: "Comment contacter ma cellule ?", r: "Accueil → choisissez votre cellule → votre groupe (Gor Yalla ou Sokhna) → bouton WhatsApp." },
];
