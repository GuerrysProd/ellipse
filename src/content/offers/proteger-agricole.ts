import type { Offer } from '../types';

const group = 'Vigne et agriculture';

export const protegerAgricole: Offer[] = [
  {
    slug: 'assurance-viticole',
    universe: 'proteger',
    group,
    name: 'Assurance du domaine viticole',
    tagline: 'De la vigne à la cave',
    title: 'Assurance viticole en Bourgogne : courtier indépendant',
    description:
      "Assurance des domaines viticoles : récolte, chai, stocks, matériel, responsabilité. Un courtier compare les assureurs pour les vignerons de Bourgogne.",
    h1: 'Assurance du domaine viticole',
    intro:
      "Un domaine expose trois valeurs très différentes : la récolte sur pied, l'outil de production et des années de stock en cave. Chacune appelle une garantie propre.",
    audience: [
      'Vignerons indépendants qui vinifient et vendent leur production',
      'Viticulteurs qui livrent leur raisin à une cave coopérative ou au négoce',
      'Domaines qui reçoivent du public : caveau, dégustation, œnotourisme',
    ],
    covers: [
      { name: 'La récolte', text: "Grêle, gel, sécheresse, excès d'eau : l'assurance des aléas climatiques sur la production de l'année." },
      { name: "L'outil de production", text: "Bâtiments, chai, cuverie, pressoir, groupe de froid, matériel de culture et de vendange." },
      { name: 'Le vin', text: "En cuve, en fût et en bouteilles : fuite, casse, incendie, accident de vinification, transport." },
      { name: 'Votre responsabilité', text: "Envers les clients, les visiteurs, les saisonniers et les acheteurs, en France et à l'export." },
    ],
    checks: [
      'La valeur déclarée des stocks suit-elle vos volumes et vos prix de vente actuels ?',
      'Le contrat distingue-t-il le vin en cours de vinification du vin fini ?',
      "L'accueil du public et la vente à l'export sont-ils déclarés ?",
    ],
    role:
      "Nous visitons le domaine, reprenons les contrats empilés au fil des années et vérifions que chaque valeur est assurée une seule fois, au bon montant. Puis nous comparons les assureurs spécialisés.",
    faq: [
      { q: "L'assurance récolte est-elle obligatoire ?", a: "Non. Mais le niveau d'indemnisation publique en cas d'aléa exceptionnel dépend désormais du fait d'être assuré ou non." },
      { q: 'Mon contrat couvre-t-il le vin en cuve ?', a: "Pas toujours. La garantie des stocks est souvent une option, avec un plafond à ajuster au volume et à la valeur de vos vins." },
      { q: 'Faut-il un contrat par risque ou un contrat global ?', a: "Les deux existent. Un contrat global simplifie la gestion ; des contrats séparés permettent parfois de meilleures garanties sur la récolte ou les stocks. Nous comparons." },
    ],
    simulator: 'recolte',
    related: ['proteger/aleas-climatiques', 'proteger/assurance-agricole'],
  },
  {
    slug: 'assurance-agricole',
    universe: 'proteger',
    group,
    name: "Assurance de l'exploitation agricole",
    tagline: 'Élevage, cultures, polyculture',
    title: 'Assurance exploitation agricole : courtier en Saône-et-Loire',
    description:
      "Assurance des exploitations agricoles : bâtiments, cheptel, récoltes, matériel, responsabilité. Comparatif par un courtier en Bourgogne du Sud.",
    h1: "Assurance de l'exploitation agricole",
    intro:
      "Bâtiments d'élevage, fourrage, cheptel, cultures, tracteurs : l'exploitation concentre beaucoup de valeur sur un seul site. Un incendie ou une tempête peut arrêter l'activité pendant des mois.",
    audience: [
      'Éleveurs bovins, ovins et avicoles',
      'Exploitations de grandes cultures et de polyculture-élevage',
      'Exploitations qui diversifient : vente directe, gîte, méthanisation, photovoltaïque',
    ],
    covers: [
      { name: 'Les bâtiments et leur contenu', text: "Stabulations, hangars, silos, fourrage, aliments et récoltes engrangées : incendie, tempête, neige, dégâts des eaux." },
      { name: 'Le cheptel', text: "Mortalité accidentelle, foudre, électrocution, étouffement, vol, selon les contrats." },
      { name: 'Les cultures', text: "Aléas climatiques sur les récoltes sur pied, par culture ou à l'échelle de l'exploitation." },
      { name: 'La responsabilité', text: "Animaux échappés, pollution accidentelle, produits vendus, salariés et saisonniers." },
    ],
    checks: [
      'Les activités de diversification sont-elles déclarées au contrat ?',
      "Les bâtiments sont-ils assurés en valeur de reconstruction ou en valeur d'usage ?",
      "Les panneaux photovoltaïques en toiture ont-ils une garantie propre ?",
    ],
    role:
      "Nous faisons le tour de l'exploitation, actualisons les valeurs et vérifions les activités déclarées. Nous comparons ensuite les contrats sur les mêmes bases.",
    faq: [
      { q: 'La vente directe à la ferme est-elle couverte ?', a: "Seulement si elle est déclarée. La responsabilité liée aux produits vendus et à l'accueil du public doit figurer au contrat." },
      { q: "Que couvre l'assurance du cheptel ?", a: "Selon les formules : accident, foudre, incendie, parfois certaines maladies. Les pertes liées aux épizooties relèvent de dispositifs spécifiques." },
      { q: 'Peut-on assurer une installation photovoltaïque ?', a: "Oui, par une garantie dédiée couvrant le bris, l'incendie et la perte de recettes en cas d'arrêt de production." },
    ],
    simulator: 'couverture-exploitation',
    related: ['proteger/aleas-climatiques', 'proteger/assurance-viticole', 'proteger/prevoyance'],
  },
  {
    slug: 'aleas-climatiques',
    universe: 'proteger',
    group,
    name: 'Aléas climatiques et récolte',
    tagline: 'Grêle, gel, sécheresse',
    title: 'Assurance récolte et aléas climatiques : vigne et cultures',
    description:
      "Assurance récolte : grêle, gel, sécheresse, excès d'eau. Fonctionnement, franchise, capital assuré. Étude par un courtier pour les vignerons et agriculteurs.",
    h1: 'Assurance des aléas climatiques',
    intro:
      "Un gel de printemps ou un orage de grêle peut emporter une récolte en une nuit. L'assurance compense la perte de production, au-delà d'une franchise que vous choisissez.",
    audience: [
      'Vignerons et viticulteurs',
      'Producteurs de grandes cultures, arboriculteurs et maraîchers',
      'Jeunes installés, dont la trésorerie supporte mal une année blanche',
    ],
    covers: [
      { name: 'Les événements garantis', text: "Grêle, gel, sécheresse, excès d'eau, tempête, coup de chaleur, selon le contrat." },
      { name: 'Le capital assuré', text: "Calculé à partir de la surface, de votre rendement de référence et d'un prix par unité produite." },
      { name: 'La franchise', text: "Le pourcentage de perte qui reste à votre charge. Plus elle est basse, plus la cotisation augmente." },
      { name: "L'aide publique", text: "Une partie de la cotisation des contrats éligibles est prise en charge par une subvention." },
    ],
    checks: [
      'Le rendement de référence retenu correspond-il à vos récoltes réelles des dernières années ?',
      'Le prix assuré reflète-t-il la valorisation de vos appellations ?',
      'La franchise est-elle appliquée à la parcelle, à la culture ou à l\'exploitation ?',
    ],
    role:
      "Nous calculons le capital à assurer avec vos déclarations de récolte, chiffrons plusieurs niveaux de franchise et vérifions l'éligibilité du contrat à la subvention.",
    faq: [
      { q: 'Quand faut-il souscrire ?', a: "Avant une date limite fixée chaque année pour chaque type de culture, en début de campagne. Passé ce délai, la récolte de l'année ne peut plus être assurée." },
      { q: 'La grêle seule suffit-elle ?', a: "Un contrat grêle seul coûte moins cher mais laisse le gel et la sécheresse à votre charge. Le choix dépend de l'exposition de vos parcelles et de votre trésorerie." },
      { q: 'Que se passe-t-il si je ne suis pas assuré ?', a: "En cas de perte exceptionnelle, une indemnisation publique existe, mais elle est nettement plus faible pour les exploitants non assurés." },
    ],
    simulator: 'recolte',
    related: ['proteger/assurance-viticole', 'proteger/assurance-agricole'],
  },
];
