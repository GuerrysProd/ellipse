# Ellipse Solutions — site du cabinet

Site en React (Next.js) : 105 pages, tous les parcours de conversion, et l'identité visuelle du cabinet.

## Lancer le site

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

Stack : Next.js 16 (App Router, pages générées statiquement), React 19, TypeScript, Tailwind CSS v4, icônes Lucide. Déploiement prévu sur Vercel.

## Brancher les demandes

Tous les formulaires (rappel, contact, audit) et les 16 simulateurs passent par `/api/lead` : un seul branchement les rend tous fonctionnels. Chaque demande est enregistrée dans Supabase, envoyée par e-mail au cabinet, et visible sur `/mes-demandes`.

1. **Supabase :** créer un projet réservé au cabinet, région **Paris (eu-west-3)**. Dans l'éditeur SQL, exécuter `supabase/migrations/20261210000000_demandes.sql`.
2. **Comptes :** dans Authentication, désactiver les inscriptions publiques, puis ajouter un utilisateur (e-mail et mot de passe) par personne autorisée.
3. **Messagerie :** choisir la boîte qui envoie et relever ses réglages SMTP (boîte Hostinger : `smtp.hostinger.com`, port 465, mot de passe de la boîte).
4. **Hostinger :** renseigner les variables de `.env.example` (`SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `CRM_ALLOWED_EMAILS`, `SMTP_*`, `LEAD_NOTIFY_TO`), supprimer `LEAD_DEMO_MODE`, redéployer.
5. **Essai :** envoyer une demande de rappel, un message et une simulation ; vérifier l'e-mail et la page `/mes-demandes`. Si la demande apparaît sur la page mais qu'aucun e-mail n'arrive, vérifier le mot de passe de la boîte, puis les journaux du site (l'hébergeur peut bloquer l'envoi SMTP : passer alors par une API d'e-mail).

**Rendez-vous :** avec `CALENDLY_TOKEN` (jeton personnel Calendly, droits `scheduled_events:read` et `users:read`), `/mes-demandes` affiche les rendez-vous à venir, lus en direct dans Calendly sans être copiés dans la base.

## Les 105 pages

| Rubrique | Adresse | Pages |
|---|---|---|
| Accueil | `/` | 1 |
| Protéger | `/proteger` + 12 offres | 13 |
| Préparer | `/preparer` + 10 offres | 11 |
| Financer | `/financer` + 7 offres de financement | 8 |
| Simulateurs | `/simulateurs` + 16 simulateurs | 17 |
| Vous êtes | `/vous-etes` + 6 profils | 7 |
| Métiers du bâtiment | `/metiers` + 7 métiers | 8 |
| Zones d'intervention | `/secteurs` + 12 secteurs | 13 |
| Le cabinet | `/cabinet` + 4 pages | 5 |
| Guides | `/guides` + 11 guides | 12 |
| Conversions | `/etre-rappele`, `/rendez-vous`, `/audit-gratuit`, `/contact` | 4 |
| Ressources | `/faq`, `/lexique` | 2 |
| Légal | `/mentions-legales`, `/confidentialite`, `/cookies`, `/reclamations` | 4 |

S'y ajoutent `/sitemap.xml`, `/robots.txt`, `/llms.txt` et la route `/api/lead`.

Le menu commence par **Le cabinet**, puis **Protéger** (aujourd'hui), **Préparer** (demain), **Financer** et **Vous êtes**. Deux actions sont présentes partout : prendre rendez-vous, être rappelé. Un bandeau de cookies recueille l'accord pour l'agenda Calendly et la mesure d'audience ; une fois accepté, l'agenda s'affiche directement sur `/rendez-vous`. Les simulateurs restent accessibles dans les pages, sans être mis en avant dans les en-têtes. Les adresses des pages retirées en décembre 2026 sont redirigées (`next.config.mjs`).

## Identité visuelle

| Élément | Choix | Où le modifier |
|---|---|---|
| Couleurs | Celles de la charte graphique du cabinet : fond gris très clair, anthracite, bleu ardoise du logo, argent. Aucun doré | `src/app/globals.css`, bloc `@theme` |
| Typographies | Cormorant Garamond pour les titres (dans l'esprit du logotype), Manrope pour le texte | `src/app/layout.tsx` |
| Logo | La sphère fournie (`public/brand/logo-ellipse.png`), le nom composé en texte | `src/components/Logo.tsx` |
| Réseau | Logo NousAssurons blanc, sur fond sombre uniquement | `public/brand/nousassurons-blanc.png` |
| Motif | Ellipses en rotation lente, en écho au logo | `src/components/Orbits.tsx` |
| Photographies | 30 images Unsplash, servies par leur CDN, créditées dans les mentions légales | `src/content/images.ts` |
| Icônes | Une icône par offre, simulateur, profil et métier | `src/components/icons.ts` |
| Animations | Apparition au défilement, survols, étapes du simulateur. Désactivées si le visiteur demande moins de mouvement | `globals.css`, `RevealObserver.tsx` |

Pour changer la photo d'une page, modifier la correspondance dans `src/content/images.ts` (par offre, profil, métier, secteur ou guide).

## Où modifier quoi

Tout le texte est dans `src/content/`. Aucune page n'a de texte en dur, sauf l'accueil et les pages de conversion.

| Pour modifier… | Fichier |
|---|---|
| Coordonnées, mentions, chiffres du cabinet | `src/content/site.ts` |
| Une offre | `src/content/offers/*.ts` |
| Un simulateur (questions, calcul, textes) | `src/content/simulators/*.ts` |
| Les barèmes fiscaux des simulateurs | `src/content/simulators/baremes.ts` |
| Un profil, un métier, un secteur | `profiles.ts`, `trades.ts`, `sectors.ts` |
| Un guide | `guides-activite.ts`, `guides-patrimoine.ts` |
| Les pages du cabinet, les pages légales | `cabinet.ts`, `legal.ts` |
| La FAQ, le lexique | `faq.ts`, `glossary.ts` |
| Le menu | `src/content/navigation.ts` |

Ajouter une offre, un secteur ou un guide revient à ajouter une entrée dans le fichier correspondant : la page, le menu, le pied de page, le sitemap et le maillage se mettent à jour seuls. Une référence vers une page inexistante fait échouer la compilation.

Les gabarits sont dans `src/components/templates/` et dans les routes de `src/app/`.

## Les parcours

**Simulateurs** : deux ou trois étapes de questions, puis demande de coordonnées (prénom, nom, e-mail, mobile, accord), puis résultat. Le résultat n'est jamais affiché avant l'envoi des coordonnées.

**Formulaire de rappel** : prénom, nom, téléphone, créneau facultatif. Présent sur la quasi-totalité des pages.

**Demandes** : tous les formulaires et simulateurs envoient vers `/api/lead`, qui valide, écarte les robots (champ piège, délai minimal), puis enregistre dans Supabase, envoie l'e-mail au cabinet et, s'il est renseigné, appelle le webhook. Un seul canal réussi suffit ; si tous échouent, le visiteur voit le numéro du cabinet. Sans aucun canal, la route accepte en développement et répond 503 en production. Sur une préversion, `LEAD_DEMO_MODE=true` lève ce refus et un encadré « Mode démonstration » le signale.

## Variables d'environnement

Voir `.env.example`. Par défaut, le site demande aux moteurs de ne pas l'indexer (`NEXT_PUBLIC_SITE_INDEXABLE=false`) et affiche les encadrés « À compléter ».

## Ce qui a été vérifié

- Compilation et contrôle de types.
- Les 105 pages répondent, ont un seul titre principal, un titre de page unique, et aucun lien interne cassé.
- Les 16 simulateurs déroulés jusqu'au résultat, calculs recoupés à la main.
- Formulaires de rappel, de contact et d'audit : contrôles de saisie, envoi, confirmation, rejets de la route.
- Menu de bureau et menu mobile, barre d'action mobile.

## Avant toute mise en ligne

1. **Faire valider tous les textes par le cabinet.** Ce sont des rédactions de travail sur un sujet réglementé. Les offres ont été imaginées largement : retirer celles que le cabinet ne distribue pas.
2. **Confirmer le statut du cabinet pour le crédit.** L'univers « Financer » suppose une immatriculation à l'ORIAS pour l'intermédiation en opérations de banque. La catégorie est à renseigner dans `site.ts` (`creditStatus`) et dans les mentions légales ; sans elle, ces pages ne doivent pas être publiées.
3. **Faire vérifier les barèmes** de `baremes.ts` (plafond de la Sécurité sociale, droits de succession, assurance-vie) et les hypothèses des simulateurs.
4. **Compléter les encadrés « À compléter »** : adresse, horaires, téléphone des hébergeurs, parcours de l'équipe, liste des assureurs, barème d'honoraires.
5. **Brancher** les demandes (voir plus haut) et la mesure d'audience (`NEXT_PUBLIC_GTM_ID`).
6. **Ajouter** une limitation de débit sur `/api/lead`.
7. **Prévoir les redirections** des anciennes adresses : `/qui-sommes-nous-` vers `/cabinet/qui-sommes-nous`, `/un-bilan-patrimonial-cest-quoi-` vers `/preparer/bilan-patrimonial`.
8. **Passer** `NEXT_PUBLIC_SITE_INDEXABLE` à `true`.
9. **Remplacer les photos de banque d'images** par des photos du cabinet dès qu'elles existent, et fournir le logo en version vectorielle et un portrait en haute définition.

