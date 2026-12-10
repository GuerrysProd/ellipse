import { site } from './site';
import type { ContentPage } from './types';

/** Pages « Le cabinet ». Les rubriques marquées « todo » attendent des informations du cabinet. */
export const cabinetPages: ContentPage[] = [
  {
    slug: 'demarche',
    name: 'Notre démarche',
    tagline: 'Audit, bilan, mise en place, suivi',
    title: 'Notre démarche en quatre temps : audit, bilan, mise en place, suivi',
    description:
      "Comment travaille le cabinet : écoute et audit de l'existant, bilan et préconisation, mise en place, suivi. Une méthode écrite, identique pour chaque client.",
    h1: 'Notre démarche',
    intro: "Que vous veniez pour préparer votre retraite, organiser une transmission ou revoir vos protections, le déroulement est le même. Vous savez à chaque étape ce qui va suivre.",
    sections: [
      {
        heading: "1. Écoute et audit de l'existant",
        paragraphs: [
          "Un premier échange, au cabinet, chez vous ou en visioconférence, pour comprendre votre situation, vos projets et ce qui vous amène.",
          "Nous passons ensuite en revue votre patrimoine et vos contrats en cours : épargne, prévoyance, garanties, plafonds, frais. Vous recevez un état des lieux écrit, qu'il y ait ou non quelque chose à changer.",
        ],
      },
      {
        heading: '2. Bilan et préconisation',
        paragraphs: [
          `Nous établissons un bilan de votre situation et vous présentons nos préconisations. Les solutions sont comparées sur le marché, notamment auprès des compagnies du réseau ${site.network}, et chaque recommandation est motivée par écrit : pourquoi cette solution, et ce qu'elle ne couvre pas.`,
        ],
      },
      {
        heading: '3. Mise en place',
        paragraphs: ["Nous mettons en œuvre les solutions retenues : souscription, et le cas échéant résiliation ou transfert des anciens contrats. Vous savez à chaque fois ce qui est signé et pourquoi."],
      },
      {
        heading: '4. Suivi',
        paragraphs: ["Un point régulier pour vérifier que votre patrimoine et vos protections suivent l'évolution de votre vie et de votre activité : naissance, cession, départ à la retraite, nouveau projet."],
      },
      {
        heading: 'Nos engagements',
        list: [
          'Une recommandation écrite et motivée avant toute signature',
          'La nature de notre rémunération indiquée avant toute proposition',
          'La liberté de ne rien changer si vos contrats conviennent',
          'Un suivi dans la durée, pas une vente ponctuelle',
        ],
      },
    ],
    faq: [
      { q: 'Combien de temps dure un audit ?', a: "De quelques jours pour une situation simple à quelques semaines pour un patrimoine complet ou un dossier d'entreprise." },
      { q: 'Le premier rendez-vous est-il payant ?', a: "Non. Il est sans engagement." },
      { q: 'Que se passe-t-il si je ne donne pas suite ?', a: "Rien. Vous conservez l'état des lieux de vos contrats." },
    ],
  },
  {
    slug: 'qui-sommes-nous',
    name: 'Qui sommes-nous',
    tagline: 'Un cabinet indépendant à Chalon-sur-Saône',
    title: 'Qui sommes-nous : cabinet indépendant à Chalon-sur-Saône',
    description:
      "Ellipse Solutions est un cabinet de courtage en assurance indépendant, installé à Chalon-sur-Saône, immatriculé à l'ORIAS et membre du réseau NousAssurons.",
    h1: 'Qui sommes-nous',
    intro: `${site.name} est un cabinet indépendant fondé par ${site.founder.name}. Il accompagne les indépendants, les chefs d'entreprise, les agriculteurs et les particuliers de Bourgogne du Sud dans la gestion de leur patrimoine et de leur protection.`,
    sections: [
      {
        heading: 'Le cabinet en quelques faits vérifiables',
        list: [
          `${site.legalName}, ${site.legal.form}, ${site.legal.rcs}`,
          `Immatriculé à l'ORIAS sous le n° ${site.legal.orias} en qualité de ${site.legal.oriasCategory}`,
          "Activité placée sous le contrôle de l'Autorité de contrôle prudentiel et de résolution",
          `Membre du réseau ${site.network}, qui donne accès à plus de ${site.insurersCount} compagnies`,
        ],
      },
      {
        heading: 'Ce que signifie « indépendant »',
        paragraphs: [
          "Le cabinet n'appartient à aucun assureur et n'a aucun lien capitalistique avec une compagnie, une mutuelle ou une banque. Il n'a pas de contrat maison à placer.",
        ],
      },
      {
        heading: 'Notre champ d\'intervention',
        paragraphs: [
          "Le cabinet accompagne le patrimoine de ses clients : épargne, retraite, transmission, protection sociale et protection des personnes. Il exerce en qualité de courtier en assurance.",
          "Il n'est pas conseiller en investissements financiers et ne délivre ni conseil fiscal ni conseil juridique. Sur ces sujets, il travaille avec votre expert-comptable, votre notaire ou votre avocat.",
        ],
      },
      {
        heading: 'Pour qui nous travaillons',
        list: ['Chefs d\'entreprise, indépendants et professions libérales', 'Agriculteurs, vignerons et exploitants', 'Artisans et entreprises du bâtiment', 'Particuliers et familles'],
      },
      {
        heading: 'Notre zone',
        paragraphs: [`${site.baseCity} et ses alentours, dans un rayon d'environ ${site.radiusKm} km : Saône-et-Loire, sud de la Côte-d'Or, ouest du Jura, nord de l'Ain.`],
      },
      {
        heading: 'Statuts réglementaires',
        todo: "À valider avant la mise en ligne : la présentation du cabinet en gestion de patrimoine, et les pages sur la fiscalité, les SCPI et le contrat luxembourgeois, peuvent supposer d'autres statuts que celui de courtier en assurance (conseiller en investissements financiers, intermédiaire en opérations de banque). Statuts à confirmer et à faire figurer ici.",
      },
      { heading: "L'histoire du cabinet", todo: "Date de création, raisons de la fondation, étapes marquantes. À rédiger avec Yoann Janet." },
    ],
    faq: [
      { q: 'Comment vérifier votre immatriculation ?', a: `Sur le site de l'ORIAS, www.orias.fr, avec le numéro ${site.legal.orias} ou le nom du cabinet.` },
      { q: 'Êtes-vous conseiller en gestion de patrimoine ?', a: "Le cabinet est courtier en assurance. Il intervient sur le volet assurantiel du patrimoine : assurance-vie, épargne retraite, prévoyance, transmission par l'assurance." },
    ],
  },
  {
    slug: 'equipe',
    name: "L'équipe",
    tagline: 'Trois personnes, un même cabinet',
    title: `L'équipe d'${site.name} à Chalon-sur-Saône`,
    description: `${site.founder.name}, Benjamin Ferreira et Julie Nicole : l'équipe du cabinet ${site.name}, à Chalon-sur-Saône.`,
    h1: "L'équipe",
    intro: `Le cabinet réunit ${site.founder.name}, son fondateur, Benjamin Ferreira et Julie Nicole.`,
    sections: [
      {
        heading: `${site.founder.name}, fondateur`,
        paragraphs: [`Il exerce au sein d'${site.legalName}, immatriculée à l'ORIAS sous le n° ${site.legal.orias} en qualité de ${site.legal.oriasCategory}. L'immatriculation se vérifie sur www.orias.fr.`],
        todo: "Parcours : formation, expériences précédentes (gestion patrimoniale immobilière, optimisation de l'habitat), capacité professionnelle. À compléter.",
      },
      { heading: 'Benjamin Ferreira, conseiller en gestion patrimoniale', todo: 'Parcours et portrait. À compléter avec le cabinet.' },
      { heading: 'Julie Nicole, conseillère en gestion patrimoniale', todo: 'Parcours et portrait. À compléter avec le cabinet.' },
      {
        heading: 'Notre manière de travailler',
        paragraphs: ["Partir de la situation réelle avant de parler de solution. Se déplacer dans l'entreprise, au domaine ou chez vous quand c'est utile. Écrire ce qui est recommandé, et pourquoi."],
      },
      {
        heading: 'Ce que nous ne faisons pas',
        list: [
          "Nous ne promettons aucun rendement et n'annonçons aucun tarif sans étude",
          'Nous ne délivrons ni conseil fiscal ni conseil juridique',
          'Nous ne recommandons pas de changer un contrat qui convient',
        ],
      },
      { heading: 'Engagements locaux', todo: "Adhésions professionnelles, réseaux d'entrepreneurs, partenariats locaux, interventions. À compléter." },
    ],
  },
  {
    slug: 'remuneration',
    name: 'Notre rémunération',
    tagline: 'Qui nous paie, et comment',
    title: 'Comment le cabinet est-il rémunéré ?',
    description: "Commissions, honoraires : comment un courtier en assurance est rémunéré, et ce que le cabinet vous indique par écrit avant toute proposition.",
    h1: 'Comment nous sommes rémunérés',
    intro: "La question est légitime et la réponse doit être simple. Vous la recevez par écrit avant toute proposition.",
    sections: [
      {
        heading: 'La commission',
        paragraphs: ["Dans la plupart des cas, le cabinet est rémunéré par une commission incluse dans la cotisation et versée par l'assureur. Vous ne payez rien en plus du contrat."],
      },
      {
        heading: 'Les honoraires',
        paragraphs: ["Pour certaines missions d'étude ou d'audit qui ne débouchent pas sur un contrat, des honoraires peuvent être convenus. Ils font toujours l'objet d'un accord écrit préalable."],
      },
      {
        heading: 'Ce que la réglementation prévoit',
        paragraphs: [
          "Avant la conclusion d'un contrat, le courtier doit indiquer la nature de sa rémunération et préciser s'il travaille avec un ou plusieurs assureurs. Ces informations figurent dans le document remis lors du premier rendez-vous.",
        ],
      },
      {
        heading: 'Notre règle',
        paragraphs: ["Un contrat mieux commissionné n'est jamais recommandé s'il vous couvre moins bien. La recommandation écrite expose les raisons du choix, pour que vous puissiez en juger."],
      },
      { heading: 'Barème des honoraires', todo: "Indiquer ici si le cabinet facture des honoraires, dans quels cas et selon quel barème." },
    ],
  },
];

export const cabinetPath = (slug: string) => `/cabinet/${slug}`;
