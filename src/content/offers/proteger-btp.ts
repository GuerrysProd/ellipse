import type { Offer } from '../types';

const group = 'Bâtiment et travaux publics';

export const protegerBtp: Offer[] = [
  {
    slug: 'decennale',
    universe: 'proteger',
    group,
    name: 'Assurance décennale',
    tagline: 'Obligatoire avant le premier chantier',
    title: 'Assurance décennale artisan : étude par un courtier',
    description:
      "Assurance décennale pour artisans et entreprises du bâtiment : obligations, activités garanties, attestation. Étude comparative par un courtier à Chalon-sur-Saône.",
    h1: 'Assurance décennale',
    intro:
      "Elle couvre pendant dix ans les dommages qui menacent la solidité de l'ouvrage ou le rendent inutilisable. Sans elle, vous ne pouvez ni ouvrir un chantier ni remettre un devis conforme.",
    mandatory: true,
    audience: [
      "Tout professionnel qui réalise des travaux de construction, quel que soit son statut",
      "Créateurs d'entreprise qui ont besoin d'une attestation pour démarrer",
      'Entreprises résiliées ou dont le contrat arrive à échéance',
    ],
    covers: [
      { name: "Les dommages à l'ouvrage", text: "Fissures, infiltrations, défauts de structure ou d'étanchéité qui apparaissent dans les dix ans suivant la réception." },
      { name: 'Vos activités déclarées', text: "Seuls les travaux correspondant aux activités inscrites sur l'attestation sont garantis." },
      { name: 'Le bon fonctionnement', text: "La garantie de deux ans sur les éléments d'équipement dissociables, souvent incluse." },
      { name: 'Les garanties complémentaires', text: "Dommages immatériels, dommages aux existants, responsabilité du sous-traitant : selon les contrats." },
    ],
    checks: [
      "Chaque activité exercée figure-t-elle sur l'attestation, avec la bonne définition ?",
      "Le contrat couvre-t-il les chantiers ouverts avant la souscription (reprise du passé) ?",
      'Quel est le montant maximal de chantier accepté par le contrat ?',
    ],
    role:
      "Nous présentons votre dossier à plusieurs assureurs : expérience, diplômes, chiffre d'affaires, historique. Nous relisons l'attestation avec vous avant signature et à chaque évolution de votre activité.",
    faq: [
      { q: "La décennale est-elle obligatoire pour un micro-entrepreneur ?", a: "Oui. L'obligation dépend de la nature des travaux, pas du statut ni du chiffre d'affaires. Elle doit être souscrite avant l'ouverture du chantier." },
      { q: 'Que risque-t-on sans assurance décennale ?', a: "Le défaut d'assurance est un délit, puni d'une amende et d'une peine d'emprisonnement. Surtout, vous répondez seul, sur vos biens, des réparations pendant dix ans." },
      { q: "Peut-on s'assurer après une résiliation ?", a: "Souvent, oui. Certains assureurs acceptent les dossiers résiliés pour non-paiement ou après plusieurs déclarations. Les conditions dépendent du motif et de votre historique." },
      { q: 'Combien coûte une décennale ?', a: "Le tarif dépend du métier, du chiffre d'affaires, de l'expérience et de l'historique. Il n'existe pas de prix public : c'est la raison d'être d'une étude comparative." },
    ],
    simulator: 'decennale',
    related: ['proteger/dommages-ouvrage', 'proteger/engins-de-chantier', 'proteger/prevoyance'],
  },
  {
    slug: 'dommages-ouvrage',
    universe: 'proteger',
    group,
    name: 'Dommages-ouvrage',
    tagline: "L'assurance de celui qui fait construire",
    title: 'Assurance dommages-ouvrage : promoteurs et particuliers',
    description:
      "Assurance dommages-ouvrage pour constructeurs, promoteurs, marchands de biens et particuliers qui font construire. Étude par un courtier à Chalon-sur-Saône.",
    h1: 'Assurance dommages-ouvrage',
    intro:
      "Elle est souscrite par celui qui fait construire. En cas de désordre de nature décennale, elle paie les réparations sans attendre que les responsabilités soient établies, puis se retourne contre les constructeurs.",
    mandatory: true,
    audience: [
      'Constructeurs de maisons individuelles, promoteurs et marchands de biens',
      'Entreprises qui font construire ou agrandir leurs locaux',
      'Particuliers qui font construire, rénovent lourdement ou vendent avant dix ans',
    ],
    covers: [
      { name: 'Le préfinancement des réparations', text: "Les travaux de réparation des dommages de nature décennale, sans recherche préalable de responsabilité." },
      { name: 'Des délais encadrés', text: "L'assureur doit prendre position puis présenter une offre d'indemnité dans des délais fixés par la loi." },
      { name: 'La revente', text: "La garantie suit l'ouvrage : elle bénéficie aux acquéreurs successifs pendant dix ans." },
      { name: 'Les garanties associées', text: "Tous risques chantier et responsabilité du maître d'ouvrage, souvent proposées dans le même contrat." },
    ],
    checks: [
      "Les attestations décennale de toutes les entreprises du chantier sont-elles valides à la date d'ouverture ?",
      "Le contrat est-il souscrit avant le début des travaux ?",
      "Une étude de sol et un contrôle technique sont-ils exigés par l'assureur ?",
    ],
    role:
      "Nous montons le dossier technique, collectons les attestations des entreprises et consultons les assureurs spécialisés. Un dossier complet dès le départ réduit le délai et le tarif.",
    faq: [
      { q: 'Qui doit souscrire la dommages-ouvrage ?', a: "Le maître d'ouvrage, c'est-à-dire celui qui fait réaliser les travaux : promoteur, constructeur, entreprise ou particulier." },
      { q: 'Que se passe-t-il si un particulier ne la souscrit pas ?', a: "Il devra agir lui-même contre les constructeurs en cas de désordre, ce qui peut prendre des années. À la revente dans les dix ans, l'absence de garantie doit être signalée et pèse sur le prix." },
      { q: 'Peut-on la souscrire en cours de chantier ?', a: "C'est beaucoup plus difficile et plus cher. Peu d'assureurs l'acceptent, et sous conditions." },
    ],
    simulator: 'decennale',
    related: ['proteger/decennale', 'proteger/engins-de-chantier'],
  },
  {
    slug: 'engins-de-chantier',
    universe: 'proteger',
    group,
    name: 'Engins et matériel de chantier',
    tagline: 'Bris, vol et responsabilité des engins',
    title: 'Assurance engins de chantier et bris de machine',
    description:
      "Assurance des engins de chantier : bris de machine, vol, incendie, responsabilité en circulation et en fonctionnement. Courtier à Chalon-sur-Saône.",
    h1: 'Assurance des engins et du matériel de chantier',
    intro:
      "Une mini-pelle immobilisée, c'est un chantier arrêté. Le contrat doit couvrir la machine, la responsabilité qu'elle engage et, si besoin, le coût de son remplacement.",
    audience: [
      'Entreprises de terrassement, de travaux publics et de démolition',
      'Maçons, couvreurs et paysagistes équipés de mini-pelles, nacelles ou chariots',
      'Entreprises qui louent ou empruntent du matériel',
    ],
    covers: [
      { name: 'Le bris de machine', text: "Casse accidentelle, fausse manœuvre, renversement, y compris en cours d'utilisation." },
      { name: 'Le vol et l\'incendie', text: "Sur chantier, au dépôt et pendant le transport, selon les protections prévues." },
      { name: 'La responsabilité', text: "En circulation, comme un véhicule, et en fonctionnement, comme un outil." },
      { name: 'Le matériel loué', text: "Les engins pris en location, dont vous êtes responsable envers le loueur." },
    ],
    checks: [
      "L'indemnisation se fait-elle en valeur à neuf, et jusqu'à quel âge de la machine ?",
      "Les frais de location d'un engin de remplacement sont-ils prévus ?",
      "Le vol sur chantier non clos est-il garanti ?",
    ],
    role:
      "Nous dressons l'inventaire du parc avec ses valeurs, puis nous comparons les contrats sur la vétusté appliquée, les franchises et la garantie du matériel loué.",
    faq: [
      { q: 'Un engin doit-il être assuré comme un véhicule ?', a: "Oui dès qu'il est automoteur : l'assurance de responsabilité en circulation est obligatoire, même s'il ne roule que sur le chantier." },
      { q: "L'outillage portatif est-il couvert ?", a: "Par une garantie distincte, souvent proposée en option, avec un plafond par objet et par événement." },
      { q: 'Et pour un engin loué quelques jours ?', a: "Vérifiez si votre contrat couvre le matériel loué. Sinon, l'assurance proposée par le loueur est une solution ponctuelle, généralement plus chère." },
    ],
    simulator: 'couverture-btp',
    related: ['proteger/decennale', 'proteger/dommages-ouvrage'],
  },
];
