import type { Offer } from '../types';

const group = 'Entreprise et dirigeant';

export const protegerEntreprise: Offer[] = [
  {
    slug: 'protection-juridique',
    universe: 'proteger',
    group,
    name: 'Protection juridique',
    tagline: 'Litiges, impayés, contrôles',
    title: 'Protection juridique professionnelle',
    description:
      "Protection juridique des professionnels : litiges clients et fournisseurs, impayés, prud'hommes, contrôles. Comparatif par un courtier à Chalon-sur-Saône.",
    h1: 'Protection juridique professionnelle',
    intro:
      "Un client qui ne paie pas, un fournisseur défaillant, un contrôle fiscal : la protection juridique vous fait accompagner par des juristes et prend en charge les frais de procédure.",
    audience: [
      'Artisans et entreprises du bâtiment, exposés aux impayés et aux réserves',
      'Exploitants agricoles et viticoles : baux, voisinage, acheteurs',
      'Dirigeants de TPE sans service juridique',
    ],
    covers: [
      { name: "L'information juridique", text: "Des juristes répondent à vos questions par téléphone, avant tout litige." },
      { name: 'La recherche d\'un accord', text: "L'assureur intervient auprès de la partie adverse pour trouver une solution amiable." },
      { name: 'Les frais de procédure', text: "Honoraires d'avocat, d'expert et d'huissier, dans la limite de plafonds." },
      { name: 'Les domaines garantis', text: "Clients, fournisseurs, salariés, bailleur, administration, selon l'étendue du contrat." },
    ],
    checks: [
      "Le recouvrement des impayés est-il inclus, et à partir de quel montant ?",
      'Les litiges avec les salariés sont-ils couverts ?',
      "Pouvez-vous choisir librement votre avocat ?",
    ],
    role:
      "Nous comparons les domaines garantis, les plafonds et les seuils d'intervention, qui varient fortement d'un contrat à l'autre.",
    faq: [
      { q: "N'est-elle pas déjà dans ma multirisque ?", a: "Parfois, sous une forme limitée à la défense et au recours après un dommage. Une protection juridique autonome couvre beaucoup plus de situations." },
      { q: 'Couvre-t-elle un litige déjà en cours ?', a: "Non. Le litige doit naître après la souscription, et parfois après un délai de carence." },
      { q: 'Puis-je garder mon avocat ?', a: "Oui. Le libre choix de l'avocat est un droit ; le contrat fixe en revanche les plafonds d'honoraires pris en charge." },
    ],
    related: ['proteger/decennale', 'proteger/responsabilite-dirigeant'],
  },
  {
    slug: 'cyber-risques',
    universe: 'proteger',
    group,
    name: 'Cyber-risques',
    tagline: 'Piratage, rançongiciel, fraude',
    title: 'Assurance cyber-risques pour TPE et PME',
    description:
      "Assurance cyber : rançongiciel, fraude au virement, fuite de données, arrêt d'activité. Étude par un courtier pour les TPE et PME de Bourgogne du Sud.",
    h1: 'Assurance des cyber-risques',
    intro:
      "Une messagerie piratée ou un logiciel de gestion bloqué arrête une entreprise aussi sûrement qu'un incendie. Les petites structures sont les premières visées, parce qu'elles sont les moins protégées.",
    audience: [
      'Entreprises qui dépendent d\'un logiciel de devis, de facturation ou de gestion',
      'Domaines et commerces qui vendent en ligne',
      'Entreprises qui conservent des données de clients ou de salariés',
    ],
    covers: [
      { name: "L'assistance d'urgence", text: "Une cellule technique disponible à toute heure pour stopper l'attaque et restaurer les systèmes." },
      { name: "La perte d'exploitation", text: "La marge perdue pendant l'interruption de l'activité." },
      { name: 'La fraude', text: "Faux ordres de virement, usurpation d'identité d'un fournisseur ou du dirigeant, selon les contrats." },
      { name: 'La responsabilité', text: "Frais de notification, de défense et d'indemnisation en cas de fuite de données personnelles." },
    ],
    checks: [
      "La fraude au virement est-elle incluse ou en option ?",
      "Quelles mesures de sécurité l'assureur exige-t-il (sauvegardes, double authentification) ?",
      "L'assistance intervient-elle aussi le week-end ?",
    ],
    role:
      "Nous évaluons votre exposition avec un questionnaire simple, vous aidons à remplir les prérequis de sécurité et comparons les contrats sur l'assistance et la fraude.",
    faq: [
      { q: 'Une petite entreprise est-elle vraiment visée ?', a: "Oui. Les attaques sont le plus souvent automatisées et frappent sans distinction de taille." },
      { q: 'La rançon est-elle remboursée ?', a: "Le sujet est encadré par la loi et varie selon les assureurs. La valeur du contrat tient surtout à l'assistance technique et à la perte d'exploitation." },
      { q: 'Que faut-il mettre en place avant de souscrire ?', a: "Au minimum des sauvegardes régulières et déconnectées, des mots de passe robustes et des mises à jour. Les assureurs le vérifient." },
    ],
    related: ['proteger/protection-juridique', 'proteger/responsabilite-dirigeant'],
  },
  {
    slug: 'responsabilite-dirigeant',
    universe: 'proteger',
    group,
    name: 'Responsabilité du dirigeant',
    tagline: 'Votre patrimoine personnel',
    title: 'Responsabilité civile du dirigeant (RCMS)',
    description:
      "Responsabilité civile des mandataires sociaux : protéger le patrimoine personnel du dirigeant en cas de mise en cause. Étude par un courtier indépendant.",
    h1: 'Responsabilité civile du dirigeant',
    intro:
      "Un dirigeant peut être poursuivi sur ses biens personnels pour une faute de gestion, y compris dans une société à responsabilité limitée. Ce contrat prend en charge sa défense et les condamnations civiles.",
    audience: [
      'Gérants de SARL et présidents de SAS',
      'Dirigeants d\'entreprises en croissance, endettées ou avec des associés extérieurs',
      'Dirigeants bénévoles d\'associations et de coopératives',
    ],
    covers: [
      { name: 'Les frais de défense', text: "Avocats et experts, devant les juridictions civiles, pénales et administratives." },
      { name: 'Les conséquences financières', text: "Les dommages et intérêts mis à la charge personnelle du dirigeant." },
      { name: 'Les personnes assurées', text: "Dirigeants de droit et de fait, passés, présents et futurs, et souvent leur conjoint." },
      { name: 'Les situations visées', text: "Faute de gestion, non-respect des statuts ou de la réglementation, mise en cause par un associé, un salarié ou un créancier." },
    ],
    checks: [
      'Les réclamations liées aux rapports sociaux (salariés) sont-elles incluses ?',
      "Le contrat couvre-t-il les faits antérieurs à la souscription, non connus à cette date ?",
      'Le plafond est-il partagé entre tous les dirigeants ou propre à chacun ?',
    ],
    role:
      "Nous présentons les comptes et la gouvernance de la société aux assureurs spécialisés et comparons les contrats sur les exclusions, qui font toute la différence.",
    faq: [
      { q: 'La responsabilité civile de l\'entreprise ne suffit-elle pas ?', a: "Non. Elle couvre l'entreprise, pas la responsabilité personnelle de son dirigeant." },
      { q: 'Les amendes sont-elles couvertes ?', a: "Les sanctions pénales ne sont pas assurables. Le contrat prend en charge la défense et les condamnations civiles." },
      { q: 'Le coût est-il élevé pour une petite société ?', a: "Il dépend surtout de la santé financière de l'entreprise et du plafond choisi. Pour une TPE saine, la cotisation reste modérée." },
    ],
    related: ['proteger/protection-juridique', 'proteger/prevoyance', 'proteger/cyber-risques'],
  },
];
