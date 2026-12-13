export type ProductDemo = {
  id: string;
  slug: string;
  nom: string;
  categorie: string;
  photo: string;
  creditKey: string;
  description: string;
  prixDemo: number;
  deviseDemo: "XOF";
};

export type PhotoCreditDemo = {
  creditKey: string;
  fichier: string;
  credit: string;
};

/**
 * Crédits repris mot pour mot de `docs/photos-licences.md` (tâche 4).
 * Aucune URL source ici : les adresses des pages sources vivent uniquement
 * dans le registre, jamais dans l'application servie (critère 6 du plan).
 */
export const PHOTO_CREDITS: PhotoCreditDemo[] = [
  {
    creditKey: "hero-boutique",
    fichier: "public/photos/hero-boutique.jpg",
    credit: "Photo : MiM Fathi sur Pexels (Pexels License)",
  },
  {
    creditKey: "produit-01",
    fichier: "public/photos/produit-01.jpg",
    credit: "Photo : Muneeb Malhotra sur Pexels (Pexels License)",
  },
  {
    creditKey: "produit-02",
    fichier: "public/photos/produit-02.jpg",
    credit: "Photo : Muneeb Malhotra sur Pexels (Pexels License)",
  },
  {
    creditKey: "produit-03",
    fichier: "public/photos/produit-03.jpg",
    credit: "Photo : Muneeb Malhotra sur Pexels (Pexels License)",
  },
  {
    creditKey: "produit-04",
    fichier: "public/photos/produit-04.jpg",
    credit: "Photo : Muneeb Malhotra sur Pexels (Pexels License)",
  },
  {
    creditKey: "produit-05",
    fichier: "public/photos/produit-05.jpg",
    credit: "Photo : Muneeb Malhotra sur Pexels (Pexels License)",
  },
  {
    creditKey: "produit-06",
    fichier: "public/photos/produit-06.jpg",
    credit: "Photo : Muneeb Malhotra sur Pexels (Pexels License)",
  },
  {
    creditKey: "produit-07",
    fichier: "public/photos/produit-07.jpg",
    credit: "Photo : Valentin Ivantsov sur Pexels (Pexels License)",
  },
  {
    creditKey: "produit-08",
    fichier: "public/photos/produit-08.jpg",
    credit: "Photo : Valentin Ivantsov sur Pexels (Pexels License)",
  },
];

export function creditPour(cle: string): string {
  const entree = PHOTO_CREDITS.find((item) => item.creditKey === cle);
  return entree ? entree.credit : "Crédit photo à compléter";
}

export function formaterPrixDemo(prixDemo: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "XOF",
    maximumFractionDigits: 0,
  }).format(prixDemo);
}

export const CATEGORIES_DEMO: string[] = [
  "Porté main",
  "Porté épaule",
  "Pochette",
  "Nouveautés",
];

export const products: ProductDemo[] = [
  {
    id: "produit-01",
    slug: "modele-demo-1",
    nom: "Modèle 1",
    categorie: "Porté main",
    photo: `${import.meta.env.BASE_URL}photos/produit-01.jpg`,
    creditKey: "produit-01",
    description:
      "Sac porté main, lignes simples et finitions sobres.",
    prixDemo: 45000,
    deviseDemo: "XOF",
  },
  {
    id: "produit-02",
    slug: "modele-demo-2",
    nom: "Modèle 2",
    categorie: "Porté épaule",
    photo: `${import.meta.env.BASE_URL}photos/produit-02.jpg`,
    creditKey: "produit-02",
    description:
      "Sac porté épaule au format épuré.",
    prixDemo: 39000,
    deviseDemo: "XOF",
  },
  {
    id: "produit-03",
    slug: "modele-demo-3",
    nom: "Modèle 3",
    categorie: "Pochette",
    photo: `${import.meta.env.BASE_URL}photos/produit-03.jpg`,
    creditKey: "produit-03",
    description:
      "Pochette au format compact.",
    prixDemo: 28000,
    deviseDemo: "XOF",
  },
  {
    id: "produit-04",
    slug: "modele-demo-4",
    nom: "Modèle 4",
    categorie: "Porté main",
    photo: `${import.meta.env.BASE_URL}photos/produit-04.jpg`,
    creditKey: "produit-04",
    description:
      "Sac porté main aux volumes généreux.",
    prixDemo: 62000,
    deviseDemo: "XOF",
  },
  {
    id: "produit-05",
    slug: "modele-demo-5",
    nom: "Modèle 5",
    categorie: "Porté épaule",
    photo: `${import.meta.env.BASE_URL}photos/produit-05.jpg`,
    creditKey: "produit-05",
    description:
      "Sac porté épaule au style neutre.",
    prixDemo: 54000,
    deviseDemo: "XOF",
  },
  {
    id: "produit-06",
    slug: "modele-demo-6",
    nom: "Modèle 6",
    categorie: "Pochette",
    photo: `${import.meta.env.BASE_URL}photos/produit-06.jpg`,
    creditKey: "produit-06",
    description:
      "Pochette aux anses fines.",
    prixDemo: 35000,
    deviseDemo: "XOF",
  },
  {
    id: "produit-07",
    slug: "modele-demo-7",
    nom: "Modèle 7",
    categorie: "Porté main",
    photo: `${import.meta.env.BASE_URL}photos/produit-07.jpg`,
    creditKey: "produit-07",
    description:
      "Sac porté main en grand format.",
    prixDemo: 78000,
    deviseDemo: "XOF",
  },
  {
    id: "produit-08",
    slug: "modele-demo-8",
    nom: "Modèle 8",
    categorie: "Porté épaule",
    photo: `${import.meta.env.BASE_URL}photos/produit-08.jpg`,
    creditKey: "produit-08",
    description:
      "Sac porté épaule aux détails soignés.",
    prixDemo: 89000,
    deviseDemo: "XOF",
  },
];
