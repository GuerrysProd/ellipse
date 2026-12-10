// Source unique des informations du cabinet : affichage, données structurées, mentions de pied de page.
// Les valeurs connues proviennent du site actuel (octobre 2026). Les champs vides sont à obtenir du cabinet
// et s'affichent dans un encadré « À compléter » tant qu'ils ne sont pas renseignés.

export const site = {
  name: 'Ellipse Solutions',
  legalName: 'Ellipse Solutions 360',
  url: 'https://www.ellipsefrance.com',
  // Signature du cabinet, telle qu'elle figure sur sa charte graphique.
  tagline: "Nous vous protégeons aujourd'hui pour préparer demain",
  description:
    "Gestion de patrimoine et courtage en assurance à Chalon-sur-Saône : transmission, fiscalité, protection, retraite et épargne des indépendants, chefs d'entreprise, agriculteurs et particuliers, dans un rayon de 100 km.",

  founder: {
    name: 'Yoann Janet',
    role: 'Courtier en assurance, fondateur du cabinet',
    slug: 'yoann-janet',
  },

  phone: { display: '03 85 93 37 64', e164: '+33385933764' },
  email: 'yoann.janet@ellipsefrance.com',
  bookingUrl: 'https://calendly.com/yoann-janet-ellipsefrance',
  // Type de rendez-vous ouvert directement dans l'agenda (« Audit patrimonial » sur Calendly). Si son adresse change sur Calendly, la changer ici.
  bookingEvent: 'https://calendly.com/yoann-janet-ellipsefrance/30min',

  // À COMPLÉTER : adresse affichable et horaires. Omis des données structurées tant qu'ils sont vides.
  address: { streetAddress: '', postalCode: '', addressLocality: 'Chalon-sur-Saône', addressCountry: 'FR' },
  hours: '',

  baseCity: 'Chalon-sur-Saône',
  radiusKm: 100,
  areaServed: ['Saône-et-Loire', "Côte-d'Or", 'Jura', 'Ain'],

  legal: {
    // Forme, capital et siège vérifiés au registre national des entreprises le 9 décembre 2026.
    form: 'SARL au capital de 1 000 €',
    // Siège statutaire, pour les mentions légales. Distinct de `address`, l'adresse d'accueil publiée dans les données structurées.
    headOffice: '1 rue de la Mare Vincent, 71590 Gergy',
    siret: '927 775 502 00010',
    rcs: '927 775 502 R.C.S. Chalon-sur-Saône',
    orias: '24005501',
    oriasCategory: 'courtier en assurance',
    acpr: "Autorité de contrôle prudentiel et de résolution (ACPR), 4 place de Budapest, CS 92459, 75436 Paris Cedex 09",
    mediator: "La Médiation de l'Assurance, TSA 50110, 75441 Paris Cedex 09, www.mediation-assurance.org",
    // À COMPLÉTER : catégorie d'immatriculation à l'ORIAS pour l'intermédiation en crédit (univers « Financer »).
    creditStatus: '',
    // Hébergeurs, d'après leurs conditions générales (décembre 2026). Aucun des deux n'y publie de numéro de téléphone. Base de données : région de Paris.
    host: 'Hostinger International Limited, 61 Lordou Vironos Street, 6023 Larnaca, Chypre. Contact : https://www.hostinger.fr/contact',
    database: 'Supabase Pte. Ltd., 65 Chulia Street #38-02/03, OCBC Centre, Singapour 049513 (supabase.com). Données hébergées à Paris, France',
    publisher: 'Yoann Janet',
  },

  insurersCount: 87,
  network: 'NousAssurons',

  social: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/ellipse-solutions360' },
    { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61556134926553' },
    { name: 'Instagram', url: 'https://www.instagram.com/ellipsesolutionsfrance/' },
  ],
} as const;

/** Tant que le site n'est pas validé, il demande aux moteurs de ne pas l'indexer. */
export const isIndexable = process.env.NEXT_PUBLIC_SITE_INDEXABLE === 'true';

export const showTodos = process.env.NEXT_PUBLIC_SHOW_TODOS !== 'false';
