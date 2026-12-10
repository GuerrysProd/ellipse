// Pages retirées en décembre 2026 : chaque ancienne adresse renvoie vers la page la plus proche.
const moved = [
  ['/proteger/assurance-btp', '/proteger/decennale'],
  ['/proteger/tous-risques-chantier', '/proteger/dommages-ouvrage'],
  ['/proteger/rc-pro-batiment', '/proteger/decennale'],
  ['/proteger/multirisque-exploitation', '/proteger/assurance-agricole'],
  ['/proteger/assurance-elevage', '/proteger/assurance-agricole'],
  ['/proteger/stocks-de-vin', '/proteger/assurance-viticole'],
  ['/proteger/materiel-agricole', '/proteger/assurance-agricole'],
  ['/proteger/homme-cle', '/proteger/prevoyance'],
  ['/proteger/sante-prevoyance-collective', '/proteger/mutuelle-sante'],
  ['/proteger/perte-exploitation', '/proteger'],
  ['/proteger/auto-habitation', '/proteger'],
  ['/preparer/retraite-dirigeant', '/preparer/per'],
  ['/preparer/epargne-projets', '/preparer/assurance-vie'],
  ['/preparer/immobilier-en-assurance-vie', '/preparer/scpi'],
  ['/preparer/protection-des-associes', '/preparer'],
  ['/sinistre', '/contact'],
  ['/guides/declarer-un-sinistre', '/guides'],
  ['/cabinet/compagnies-partenaires', '/cabinet/qui-sommes-nous'],
  ['/cabinet/yoann-janet', '/cabinet/equipe'],
  ['/proteger/multirisque-professionnelle', '/proteger'],
  ['/proteger/flotte-automobile', '/proteger'],
  ['/cabinet/avis-clients', '/cabinet'],
  ['/cabinet/partenaires', '/cabinet'],
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return moved.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  // Les photographies sont servies et redimensionnées par le CDN d'Unsplash : voir src/lib/image-loader.ts.
  images: { loader: 'custom', loaderFile: './src/lib/image-loader.ts' },
};

export default nextConfig;
