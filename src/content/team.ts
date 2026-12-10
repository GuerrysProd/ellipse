import { site } from './site';

export interface TeamMember {
  slug: string;
  name: string;
  /** Fonction au cabinet. Vide tant que le cabinet ne l'a pas précisée. */
  role?: string;
  /** Portrait dans public/. Sans portrait, la carte affiche les initiales. */
  photo?: string;
}

/** L'équipe du cabinet. Portraits et parcours de Benjamin Ferreira et Julie Nicole : à compléter avec le cabinet. */
export const team: TeamMember[] = [
  { slug: site.founder.slug, name: site.founder.name, role: 'Fondateur du cabinet', photo: '/brand/portrait-fondateur.jpg' },
  { slug: 'benjamin-ferreira', name: 'Benjamin Ferreira', role: 'Conseiller en gestion patrimoniale' },
  { slug: 'julie-nicole', name: 'Julie Nicole', role: 'Conseillère en gestion patrimoniale' },
];
