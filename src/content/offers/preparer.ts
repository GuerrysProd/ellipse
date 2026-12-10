import type { Offer } from '../types';

const epargne = 'Épargne et retraite';
const entreprise = 'Entreprise';
const transmission = 'Transmission';

export const preparer: Offer[] = [
  {
    slug: 'scpi',
    universe: 'preparer',
    group: epargne,
    highlight: true,
    coversTitle: 'Comment fonctionne une SCPI',
    name: 'SCPI',
    tagline: "L'immobilier, sans la gestion",
    title: "SCPI : investir dans l'immobilier sans le gérer",
    description:
      "SCPI : principe, revenus, frais, risques et façons d'investir (comptant, à crédit, en assurance-vie). Un accompagnement patrimonial à Chalon-sur-Saône.",
    h1: 'SCPI',
    intro:
      "Une société civile de placement immobilier achète et gère des bureaux, des commerces, des entrepôts ou des logements. En achetant des parts, vous percevez une part des loyers sans vous occuper des locataires ni des travaux.",
    audience: [
      'Épargnants qui cherchent des revenus complémentaires réguliers',
      "Chefs d'entreprise et indépendants qui diversifient leur patrimoine hors de leur société",
      'Investisseurs qui préparent leur retraite sur un horizon long',
    ],
    covers: [
      { name: 'Des revenus réguliers', text: "Les loyers encaissés par la société sont reversés aux associés après frais, en général chaque trimestre. Ils ne sont pas garantis." },
      { name: "Plusieurs façons d'investir", text: "Comptant, à crédit, en nue-propriété, ou au sein d'un contrat d'assurance-vie ou de capitalisation. Chaque voie a sa propre fiscalité." },
      { name: 'Un placement de long terme', text: "Les frais d'entrée se rentabilisent sur plusieurs années. La revente des parts dépend de la demande et peut prendre du temps." },
      { name: 'Un risque de perte en capital', text: "La valeur des parts suit celle de l'immobilier détenu. Ni le capital ni les revenus ne sont garantis." },
    ],
    checks: [
      'Quels sont les frais de souscription et de gestion ?',
      "Quel est le taux d'occupation des immeubles, et la diversité des locataires ?",
      "Quelle fiscalité s'applique à vos revenus selon la façon d'investir ?",
      'Comment se passe la revente des parts, et dans quels délais ?',
    ],
    role:
      "Nous examinons la place de l'immobilier dans votre patrimoine, la façon d'investir la plus cohérente avec votre fiscalité et votre horizon, puis la sélection des sociétés.",
    todo:
      "Recommander des parts de SCPI détenues en direct suppose en principe le statut de conseiller en investissements financiers. Sans ce statut, le cabinet ne peut proposer les SCPI qu'au sein d'un contrat d'assurance-vie ou de capitalisation. Statut à confirmer avant la mise en ligne.",
    faq: [
      { q: 'Les revenus sont-ils garantis ?', a: "Non. Ils dépendent des loyers encaissés et peuvent baisser, comme la valeur des parts." },
      { q: 'Combien de temps conserver ses parts ?', a: "Une SCPI se conçoit sur un horizon long, en raison des frais d'entrée. La durée conseillée figure dans la documentation de chaque société." },
      { q: 'SCPI en direct ou en assurance-vie ?', a: "En direct, les revenus relèvent en principe de la fiscalité des revenus fonciers. Dans un contrat d'assurance-vie, ils restent dans le contrat et suivent sa fiscalité, avec un choix de sociétés plus restreint." },
    ],
    related: ['preparer/assurance-vie', 'preparer/contrat-luxembourgeois', 'preparer/bilan-patrimonial'],
  },
  {
    slug: 'assurance-vie',
    universe: 'preparer',
    group: epargne,
    name: 'Assurance-vie',
    tagline: 'Épargner, rester libre, transmettre',
    title: 'Assurance-vie : comparer les contrats avec un courtier',
    description:
      "Assurance-vie : fonds en euros, unités de compte, frais, fiscalité, clause bénéficiaire. Comparatif de contrats par un courtier en assurance à Chalon-sur-Saône.",
    h1: 'Assurance-vie',
    intro:
      "C'est une enveloppe souple : vous versez à votre rythme, l'argent reste disponible et le contrat se transmet dans un cadre fiscal propre. Tous les contrats ne se valent pas, surtout sur les frais.",
    audience: [
      'Épargnants qui veulent faire travailler une somme sans la bloquer',
      'Dirigeants et indépendants qui se constituent un patrimoine hors de leur entreprise',
      'Personnes qui préparent la transmission à leurs proches',
    ],
    covers: [
      { name: 'Le fonds en euros', text: "Le capital est garanti par l'assureur, le rendement est modéré." },
      { name: 'Les unités de compte', text: "Des supports investis sur les marchés ou l'immobilier, sans garantie en capital." },
      { name: 'La disponibilité', text: "Rachats partiels ou totaux à tout moment, avances possibles." },
      { name: 'La transmission', text: "Le capital est versé aux bénéficiaires que vous désignez, selon des règles fiscales spécifiques." },
    ],
    checks: [
      'Quels sont les frais sur versement, de gestion et d\'arbitrage ?',
      'La clause bénéficiaire est-elle rédigée pour votre situation, et à jour ?',
      'La répartition entre fonds en euros et unités de compte correspond-elle au risque que vous acceptez ?',
    ],
    role:
      "En tant que courtier en assurance, nous comparons les contrats de plusieurs assureurs, relisons vos contrats existants et rédigeons la clause bénéficiaire avec vous. Aucun rendement n'est promis.",
    faq: [
      { q: 'L\'argent est-il bloqué pendant huit ans ?', a: "Non. Il est disponible à tout moment. Huit ans est la durée après laquelle la fiscalité des gains devient plus favorable." },
      { q: 'Le capital est-il garanti ?', a: "Uniquement sur le fonds en euros. Les unités de compte peuvent perdre de la valeur." },
      { q: 'Faut-il ouvrir plusieurs contrats ?', a: "Cela peut être utile pour séparer des objectifs ou des bénéficiaires, et pour diversifier les assureurs." },
    ],
    simulator: 'assurance-vie',
    related: ['preparer/per', 'preparer/transmission', 'preparer/contrat-de-capitalisation'],
  },
  {
    slug: 'contrat-luxembourgeois',
    universe: 'preparer',
    group: epargne,
    name: 'Contrat luxembourgeois',
    tagline: "L'assurance-vie avec une protection renforcée",
    title: "Contrat d'assurance-vie luxembourgeois : fonctionnement et intérêt",
    description:
      "Contrat d'assurance-vie luxembourgeois : protection des avoirs, choix des supports, devises, mobilité. Pour qui, et dans quels cas ? Accompagnement à Chalon-sur-Saône.",
    h1: 'Contrat luxembourgeois',
    intro:
      "Un contrat d'assurance-vie souscrit auprès d'un assureur établi au Luxembourg. Il fonctionne comme une assurance-vie, avec deux différences qui comptent pour un patrimoine important : la protection des avoirs et l'étendue des supports accessibles.",
    audience: [
      "Épargnants qui disposent d'un patrimoine financier important",
      'Familles susceptibles de changer de pays de résidence',
      "Chefs d'entreprise qui préparent une cession ou une transmission",
    ],
    covers: [
      { name: 'Le triangle de sécurité', text: "Les avoirs sont déposés auprès d'une banque dépositaire, distincte de l'assureur et contrôlée par le régulateur luxembourgeois." },
      { name: 'Le super-privilège', text: "Si l'assureur faisait défaut, les souscripteurs passeraient avant ses autres créanciers sur les actifs qui représentent leurs contrats." },
      { name: 'Un large choix de supports', text: "Fonds externes, fonds dédiés, plusieurs devises : l'offre dépend de l'assureur et du montant investi." },
      { name: 'La fiscalité de votre pays', text: "Pour un résident français, le contrat suit en principe la fiscalité française de l'assurance-vie." },
    ],
    checks: [
      "Quel montant minimum l'assureur demande-t-il ?",
      "Quels frais s'ajoutent à ceux d'un contrat français ?",
      'Quels supports et quelles devises sont réellement accessibles ?',
      "Comment le contrat s'intègre-t-il à votre transmission ?",
    ],
    role:
      "Nous vérifions que le contrat apporte un avantage réel dans votre situation, comparons les assureurs accessibles et organisons sa place à côté de vos contrats existants.",
    todo: "Les assureurs luxembourgeois accessibles par le cabinet ou son réseau, et le montant minimum qu'ils pratiquent.",
    faq: [
      { q: 'Faut-il déclarer le contrat ?', a: "Oui. Un contrat d'assurance-vie souscrit à l'étranger se déclare chaque année avec la déclaration de revenus." },
      { q: 'La fiscalité est-elle plus avantageuse ?', a: "Non. Pour un résident français, elle est en principe la même qu'en France. L'intérêt tient à la protection des avoirs et au choix des supports." },
      { q: 'À partir de quel montant ?', a: "Chaque assureur fixe son propre minimum, souvent élevé. Le contrat se justifie surtout pour un patrimoine financier important." },
    ],
    related: ['preparer/assurance-vie', 'preparer/scpi', 'preparer/transmission'],
  },
  {
    slug: 'per',
    universe: 'preparer',
    group: epargne,
    name: "Plan d'épargne retraite (PER)",
    tagline: 'Préparer sa retraite, réduire son impôt',
    title: 'PER : plan d\'épargne retraite pour dirigeants et particuliers',
    description:
      "Plan d'épargne retraite assurantiel : déduction des versements, sortie en capital ou en rente, cas de déblocage. Comparatif par un courtier à Chalon-sur-Saône.",
    h1: "Plan d'épargne retraite (PER)",
    intro:
      "Les sommes versées sur un PER peuvent être déduites du revenu imposable, dans une limite annuelle. En contrepartie, l'épargne est bloquée jusqu'à la retraite, sauf exceptions.",
    audience: [
      'Contribuables imposés dans les tranches hautes',
      'Travailleurs non salariés, dont la retraite obligatoire est faible',
      'Salariés qui veulent regrouper d\'anciens contrats retraite',
    ],
    covers: [
      { name: "L'avantage à l'entrée", text: "Les versements volontaires sont déductibles, dans la limite d'un plafond qui dépend de vos revenus." },
      { name: 'La gestion', text: "Par défaut, une gestion qui sécurise progressivement l'épargne à l'approche de la retraite." },
      { name: 'La sortie', text: "En capital, en rente ou en combinant les deux, avec une fiscalité propre à chaque option." },
      { name: 'Les déblocages anticipés', text: "Achat de la résidence principale et accidents de la vie prévus par la loi." },
    ],
    checks: [
      "L'économie d'impôt d'aujourd'hui dépasse-t-elle l'impôt à payer à la sortie ?",
      'Quels sont les frais du contrat, et les supports proposés ?',
      "Avez-vous d'abord une épargne disponible suffisante ?",
    ],
    role:
      "Nous calculons votre plafond disponible, comparons les PER assurantiels de plusieurs compagnies et organisons le transfert de vos anciens contrats. Nous ne délivrons pas de conseil fiscal : les calculs sont à valider avec votre expert-comptable.",
    faq: [
      { q: 'Le PER est-il intéressant si je paie peu d\'impôt ?', a: "L'avantage fiscal est proportionnel à votre tranche d'imposition. Dans les tranches basses, l'assurance-vie est souvent plus adaptée." },
      { q: 'Peut-on récupérer son épargne avant la retraite ?', a: "Seulement pour l'achat de la résidence principale ou dans des cas précis : invalidité, décès du conjoint, surendettement, fin de droits au chômage, liquidation judiciaire." },
      { q: 'Que deviennent mes anciens contrats Madelin ou PERP ?', a: "Ils peuvent être transférés vers un PER. Il faut comparer les frais et les garanties avant de le faire." },
    ],
    simulator: 'per',
    related: ['preparer/assurance-vie', 'preparer/bilan-patrimonial'],
  },
  {
    slug: 'contrat-de-capitalisation',
    universe: 'preparer',
    group: entreprise,
    name: 'Contrat de capitalisation',
    tagline: 'Pour les particuliers et les sociétés',
    title: 'Contrat de capitalisation : société et particuliers',
    description:
      "Contrat de capitalisation : fonctionnement, différences avec l'assurance-vie, usage par une société ou une holding. Comparatif par un courtier en assurance.",
    h1: 'Contrat de capitalisation',
    intro:
      "Il ressemble à l'assurance-vie par ses supports et sa fiscalité, mais il n'y a pas d'assuré : le contrat ne se dénoue pas au décès. Il peut être souscrit par une société.",
    audience: [
      'Sociétés et holdings qui placent une trésorerie durable',
      'Particuliers qui veulent transmettre un contrat de leur vivant',
      'Épargnants qui ont déjà largement utilisé l\'assurance-vie',
    ],
    covers: [
      { name: 'Les supports', text: "Fonds en euros, selon les conditions de l'assureur, et unités de compte." },
      { name: 'La souscription par une société', text: "Possible pour certaines personnes morales, avec une fiscalité spécifique." },
      { name: 'La transmission', text: "Le contrat entre dans la succession ou peut être donné, en conservant son antériorité fiscale." },
      { name: 'La disponibilité', text: "Rachats partiels possibles, comme en assurance-vie." },
    ],
    checks: [
      "La société est-elle éligible au contrat et au fonds en euros de l'assureur ?",
      "Cette trésorerie est-elle réellement stable sur plusieurs années ?",
      'Le traitement fiscal a-t-il été validé par votre expert-comptable ?',
    ],
    role:
      "Nous identifions les assureurs qui acceptent votre structure, comparons les conditions et coordonnons la mise en place avec votre expert-comptable.",
    faq: [
      { q: 'Quelle est la différence principale avec l\'assurance-vie ?', a: "Au décès, l'assurance-vie est versée aux bénéficiaires hors succession. Le contrat de capitalisation, lui, fait partie de la succession." },
      { q: 'Une société d\'exploitation peut-elle en souscrire ?', a: "Les assureurs le réservent le plus souvent aux sociétés patrimoniales et aux holdings. Les conditions varient d'une compagnie à l'autre." },
      { q: 'Le capital est-il garanti ?', a: "Seulement pour la part investie en fonds en euros." },
    ],
    simulator: 'tresorerie',
    related: ['preparer/tresorerie-entreprise', 'preparer/assurance-vie', 'preparer/transmission'],
  },
  {
    slug: 'tresorerie-entreprise',
    universe: 'preparer',
    group: entreprise,
    name: "Trésorerie d'entreprise",
    tagline: 'Faire travailler les excédents',
    title: "Placer la trésorerie de son entreprise",
    description:
      "Trésorerie d'entreprise : distinguer ce qui doit rester disponible de ce qui peut être placé, et les solutions assurantielles adaptées. Courtier à Chalon-sur-Saône.",
    h1: "Trésorerie d'entreprise",
    intro:
      "Une trésorerie qui dort sur un compte courant perd de la valeur. Avant de la placer, il faut séparer ce qui sert à l'exploitation de ce qui est réellement excédentaire.",
    audience: [
      'Sociétés dont la trésorerie dépasse durablement le besoin d\'exploitation',
      'Domaines et entreprises à forte saisonnalité',
      'Holdings après une cession ou une distribution',
    ],
    covers: [
      { name: 'La poche de fonctionnement', text: "Les charges de quelques mois et les décalages de paiement : elle reste sur le compte." },
      { name: 'La poche de réserve', text: "Mobilisable en quelques semaines, sur des supports peu risqués." },
      { name: 'La poche stable', text: "Placée sur plusieurs années, notamment par un contrat de capitalisation." },
      { name: 'Le suivi', text: "Un point annuel, calé sur la clôture des comptes." },
    ],
    checks: [
      'Le besoin en fonds de roulement a-t-il été calculé sur une année complète ?',
      'Des investissements ou des remboursements sont-ils prévus dans les deux ans ?',
      'Qui décide des placements dans la société, et sur quelle délégation ?',
    ],
    role:
      "Nous découpons la trésorerie avec vous et votre expert-comptable, puis nous comparons les contrats de capitalisation ouverts aux sociétés.",
    faq: [
      { q: 'À partir de quel montant est-ce utile ?', a: "Dès que l'excédent dépasse nettement le besoin d'exploitation et qu'il est stable. Le montant minimal dépend des contrats." },
      { q: 'L\'argent placé reste-t-il disponible ?', a: "Oui, par rachat, dans des délais et à des conditions à vérifier pour chaque contrat." },
      { q: 'Quel est le risque ?', a: "Il dépend des supports. La part destinée à l'exploitation ne doit jamais être exposée à un risque de perte." },
    ],
    simulator: 'tresorerie',
    related: ['preparer/contrat-de-capitalisation', 'preparer/per'],
  },
  {
    slug: 'indemnites-fin-de-carriere',
    universe: 'preparer',
    group: entreprise,
    name: 'Indemnités de fin de carrière',
    tagline: 'Anticiper les départs à la retraite des salariés',
    title: 'Indemnités de fin de carrière : financer les départs à la retraite des salariés',
    description:
      "Indemnités de fin de carrière : obligation de l'employeur, calcul, contrat d'assurance pour les préfinancer. Accompagnement des entreprises à Chalon-sur-Saône.",
    h1: 'Indemnités de fin de carrière',
    intro:
      "Quand un salarié part à la retraite, l'entreprise lui verse une indemnité prévue par le Code du travail ou par la convention collective. Un contrat d'assurance permet de la constituer progressivement, plutôt que de la payer en une fois.",
    audience: [
      'Entreprises qui emploient des salariés proches de la retraite',
      'Dirigeants qui veulent lisser une charge prévisible',
      "Sociétés en préparation de cession, dont l'engagement pèse sur la valorisation",
    ],
    covers: [
      { name: "L'engagement de l'entreprise", text: "Son montant dépend de l'ancienneté du salarié, de son salaire et de la convention collective applicable." },
      { name: 'Un fonds constitué progressivement', text: "L'entreprise verse des cotisations sur un contrat collectif. Le fonds sert à payer les indemnités au moment des départs." },
      { name: 'Un traitement fiscal spécifique', text: "Les cotisations versées au contrat peuvent être déductibles du résultat, dans les conditions prévues par la loi." },
      { name: 'Une charge lissée', text: "Le coût des départs ne pèse plus sur un seul exercice, et la trésorerie est préservée." },
    ],
    checks: [
      "Quel est le montant de l'engagement aujourd'hui, salarié par salarié ?",
      'Quelle convention collective s\'applique, et que prévoit-elle ?',
      'Comment le fonds est-il placé, et avec quelle garantie ?',
      "Que devient le fonds si un salarié quitte l'entreprise avant la retraite ?",
    ],
    role:
      "Nous chiffrons votre engagement avec votre expert-comptable, puis comparons les contrats sur la gestion du fonds, leurs frais et leur souplesse.",
    todo: "Texte de travail, à valider par le cabinet.",
    faq: [
      { q: "L'indemnité est-elle obligatoire ?", a: "Oui, pour un salarié qui part volontairement à la retraite et remplit les conditions d'ancienneté. Son montant minimum est fixé par la loi ou par la convention collective." },
      { q: "Faut-il un contrat d'assurance ?", a: "Non. L'entreprise peut payer l'indemnité sur sa trésorerie. Le contrat permet de l'anticiper et de lisser la charge." },
      { q: 'Le dirigeant est-il concerné ?', a: "Seulement s'il est salarié de l'entreprise. Pour sa propre retraite, d'autres solutions existent, comme le plan d'épargne retraite." },
    ],
    related: ['preparer/tresorerie-entreprise', 'preparer/contrat-de-capitalisation', 'preparer/per'],
  },
  {
    slug: 'transmission',
    universe: 'preparer',
    group: transmission,
    name: 'Transmission',
    tagline: 'Protéger ses proches, organiser la suite',
    title: 'Transmission : assurance-vie et clause bénéficiaire',
    description:
      "Transmettre par l'assurance-vie : clause bénéficiaire, versements avant et après 70 ans, protection du conjoint. Accompagnement par un courtier en assurance.",
    h1: 'Transmission',
    intro:
      "L'assurance-vie permet de désigner librement qui recevra le capital, dans un cadre fiscal distinct de la succession. Tout repose sur une clause bénéficiaire bien rédigée.",
    audience: [
      'Familles recomposées et couples non mariés',
      'Parents et grands-parents qui veulent aider de leur vivant ou après',
      'Dirigeants et exploitants dont le patrimoine est surtout professionnel',
    ],
    covers: [
      { name: 'La clause bénéficiaire', text: "Qui reçoit quoi, dans quel ordre, et que se passe-t-il si un bénéficiaire décède avant vous." },
      { name: 'Le cadre fiscal', text: "Des abattements propres à l'assurance-vie, différents selon l'âge auquel les versements ont été faits." },
      { name: 'La protection du conjoint', text: "Un capital disponible rapidement, hors des délais de règlement de la succession." },
      { name: "L'articulation", text: "Avec les donations, le testament et le régime matrimonial, en lien avec votre notaire." },
    ],
    checks: [
      'Vos clauses bénéficiaires ont-elles été relues depuis votre dernier changement familial ?',
      'Vos bénéficiaires savent-ils que le contrat existe ?',
      "L'ensemble est-il cohérent avec ce qu'a prévu votre notaire ?",
    ],
    role:
      "Nous relisons vos contrats et leurs clauses, proposons une rédaction adaptée et travaillons avec votre notaire. Nous ne délivrons ni conseil juridique ni conseil fiscal.",
    faq: [
      { q: 'L\'assurance-vie fait-elle partie de la succession ?', a: "En principe non : le capital est versé directement aux bénéficiaires désignés, selon une fiscalité propre." },
      { q: 'Que change l\'âge de 70 ans ?', a: "Les versements effectués avant et après 70 ans ne relèvent pas du même régime fiscal au décès. Les deux ont leur intérêt." },
      { q: 'Une clause standard suffit-elle ?', a: "Elle convient aux situations simples. Dès qu'il y a une famille recomposée, un enfant fragile ou un patrimoine important, une rédaction sur mesure s'impose." },
    ],
    simulator: 'transmission',
    related: ['preparer/assurance-vie', 'preparer/dependance'],
  },
  {
    slug: 'dependance',
    universe: 'preparer',
    group: transmission,
    name: 'Dépendance',
    tagline: 'Financer la perte d\'autonomie',
    title: 'Assurance dépendance : anticiper la perte d\'autonomie',
    description:
      "Assurance dépendance : une rente pour financer l'aide à domicile ou l'hébergement en établissement. Comparatif par un courtier à Chalon-sur-Saône.",
    h1: 'Assurance dépendance',
    intro:
      "L'aide à domicile ou l'hébergement en établissement coûte souvent plus que la pension. Sans préparation, la différence est prélevée sur le patrimoine, ou supportée par les enfants.",
    audience: [
      'Personnes de 50 à 70 ans qui veulent protéger leur patrimoine et leurs enfants',
      'Enfants qui accompagnent un parent âgé',
      'Couples dont l\'un dépend financièrement de l\'autre',
    ],
    covers: [
      { name: 'La rente', text: "Versée chaque mois dès que la dépendance est reconnue, pour la durée de la vie." },
      { name: 'Le capital équipement', text: "Une somme pour adapter le logement." },
      { name: 'Les niveaux garantis', text: "Dépendance totale seule, ou dépendance partielle également." },
      { name: 'Les services', text: "Aide aux démarches, soutien aux aidants, organisation du maintien à domicile." },
    ],
    checks: [
      'Comment le contrat définit-il la dépendance, et qui la constate ?',
      'La dépendance partielle est-elle couverte ?',
      "Que deviennent les cotisations si vous arrêtez de payer ?",
    ],
    role:
      "Nous comparons les définitions de la dépendance, les délais de carence et l'évolution des cotisations, qui diffèrent beaucoup entre assureurs.",
    faq: [
      { q: 'À quel âge souscrire ?', a: "Autour de 55 à 65 ans en général : plus tôt, la cotisation est plus basse ; plus tard, la sélection médicale devient difficile." },
      { q: 'Les aides publiques ne suffisent-elles pas ?', a: "Elles existent mais laissent le plus souvent un reste à charge important, variable selon les revenus et le niveau de dépendance." },
      { q: 'Peut-on utiliser son assurance-vie à la place ?', a: "Oui, en prévoyant des rachats. Les deux approches se complètent : l'une mutualise le risque, l'autre laisse le capital à la famille s'il n'est pas utilisé." },
    ],
    related: ['preparer/transmission', 'proteger/mutuelle-sante', 'preparer/assurance-vie'],
  },
  {
    slug: 'bilan-patrimonial',
    universe: 'preparer',
    group: transmission,
    name: 'Bilan patrimonial',
    tagline: 'Faire le point avant de décider',
    title: 'Bilan patrimonial : faire le point sur vos contrats',
    description:
      "Bilan patrimonial par un courtier en assurance : répartition du patrimoine, protection du foyer, retraite, transmission. Premier rendez-vous sans engagement.",
    h1: 'Bilan patrimonial',
    intro:
      "Un bilan met sur une seule page ce que vous possédez, ce que vous devez et ce qui se passerait en cas d'accident, de retraite ou de décès. On y voit vite où sont les fragilités.",
    audience: [
      'Dirigeants et exploitants dont le patrimoine est mêlé à celui de l\'entreprise',
      'Foyers qui ont accumulé des contrats sans vue d\'ensemble',
      'Personnes à une étape : mariage, naissance, vente, héritage, retraite',
    ],
    covers: [
      { name: "L'inventaire", text: "Biens, épargne, contrats d'assurance, dettes, revenus et charges." },
      { name: 'Les scénarios', text: "Arrêt de travail, décès, retraite : ce que chaque situation produirait pour le foyer." },
      { name: 'Les déséquilibres', text: "Patrimoine trop concentré, épargne indisponible, conjoint mal protégé, clauses obsolètes." },
      { name: 'Les pistes', text: "Les contrats d'assurance à ajuster, et les sujets à porter à votre notaire ou à votre expert-comptable." },
    ],
    checks: [
      'Avez-vous réuni vos derniers relevés de contrats et votre avis d\'imposition ?',
      'Votre régime matrimonial est-il adapté à votre activité ?',
      'Vos objectifs sont-ils classés par ordre de priorité ?',
    ],
    role:
      "Nous réalisons le bilan dans le périmètre d'un courtier en assurance : épargne assurantielle, retraite, prévoyance, transmission par l'assurance-vie. Pour le reste, nous vous orientons vers les professionnels compétents.",
    faq: [
      { q: 'Faut-il un patrimoine important ?', a: "Non. Le bilan est utile dès qu'il y a une famille à protéger, un emprunt ou une entreprise." },
      { q: 'Le bilan est-il payant ?', a: "Le premier rendez-vous est sans engagement. Les modalités de rémunération du cabinet vous sont présentées par écrit avant toute proposition." },
      { q: 'Dois-je transférer mes contrats au cabinet ?', a: "Non. Le bilan peut conclure que vos contrats actuels conviennent." },
    ],
    simulator: 'bilan-patrimonial',
    related: ['preparer/assurance-vie', 'preparer/transmission', 'preparer/per'],
  },
];
