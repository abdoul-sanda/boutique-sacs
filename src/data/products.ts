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
  return entree ? entree.credit : "Crédit photo de démonstration à compléter";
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
  "Nouveautés démo",
];

export const products: ProductDemo[] = [
  {
    id: "produit-01",
    slug: "modele-demo-1",
    nom: "Modèle démo 1",
    categorie: "Porté main",
    photo: "/photos/produit-01.jpg",
    creditKey: "produit-01",
    description:
      "Sac porté main de démonstration, lignes simples et finitions sobres. Photo libre illustrative : ce modèle fictif ne correspond à aucun produit réel de la boutique.",
    prixDemo: 45000,
    deviseDemo: "XOF",
  },
  {
    id: "produit-02",
    slug: "modele-demo-2",
    nom: "Modèle démo 2",
    categorie: "Porté épaule",
    photo: "/photos/produit-02.jpg",
    creditKey: "produit-02",
    description:
      "Sac porté épaule de démonstration au format générique. Photo libre illustrative : ce modèle fictif ne correspond à aucun produit réel de la boutique.",
    prixDemo: 39000,
    deviseDemo: "XOF",
  },
  {
    id: "produit-03",
    slug: "modele-demo-3",
    nom: "Modèle démo 3",
    categorie: "Pochette",
    photo: "/photos/produit-03.jpg",
    creditKey: "produit-03",
    description:
      "Pochette de démonstration au format compact et générique. Photo libre illustrative : ce modèle fictif ne correspond à aucun produit réel de la boutique.",
    prixDemo: 28000,
    deviseDemo: "XOF",
  },
  {
    id: "produit-04",
    slug: "modele-demo-4",
    nom: "Modèle démo 4",
    categorie: "Porté main",
    photo: "/photos/produit-04.jpg",
    creditKey: "produit-04",
    description:
      "Sac porté main de démonstration aux volumes génériques. Photo libre illustrative : ce modèle fictif ne correspond à aucun produit réel de la boutique.",
    prixDemo: 62000,
    deviseDemo: "XOF",
  },
  {
    id: "produit-05",
    slug: "modele-demo-5",
    nom: "Modèle démo 5",
    categorie: "Porté épaule",
    photo: "/photos/produit-05.jpg",
    creditKey: "produit-05",
    description:
      "Sac porté épaule de démonstration au style neutre. Photo libre illustrative : ce modèle fictif ne correspond à aucun produit réel de la boutique.",
    prixDemo: 54000,
    deviseDemo: "XOF",
  },
  {
    id: "produit-06",
    slug: "modele-demo-6",
    nom: "Modèle démo 6",
    categorie: "Pochette",
    photo: "/photos/produit-06.jpg",
    creditKey: "produit-06",
    description:
      "Pochette de démonstration aux anses fines et génériques. Photo libre illustrative : ce modèle fictif ne correspond à aucun produit réel de la boutique.",
    prixDemo: 35000,
    deviseDemo: "XOF",
  },
  {
    id: "produit-07",
    slug: "modele-demo-7",
    nom: "Modèle démo 7",
    categorie: "Porté main",
    photo: "/photos/produit-07.jpg",
    creditKey: "produit-07",
    description:
      "Sac porté main de démonstration en grand format générique. Photo libre illustrative : ce modèle fictif ne correspond à aucun produit réel de la boutique.",
    prixDemo: 78000,
    deviseDemo: "XOF",
  },
  {
    id: "produit-08",
    slug: "modele-demo-8",
    nom: "Modèle démo 8",
    categorie: "Porté épaule",
    photo: "/photos/produit-08.jpg",
    creditKey: "produit-08",
    description:
      "Sac porté épaule de démonstration aux détails génériques. Photo libre illustrative : ce modèle fictif ne correspond à aucun produit réel de la boutique.",
    prixDemo: 89000,
    deviseDemo: "XOF",
  },
];
