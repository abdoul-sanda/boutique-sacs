import { useState } from "react";
import { CATEGORIES_DEMO, products } from "../data/products";
import type { ProductDemo } from "../data/products";
import { ProductCard } from "./ProductCard";

type CatalogueProps = {
  onOuvrir: (produit: ProductDemo) => void;
};

const FILTRES: string[] = ["Toutes", ...CATEGORIES_DEMO];

export function Catalogue({ onOuvrir }: CatalogueProps) {
  const [categorie, setCategorie] = useState<string>("Toutes");

  const visibles =
    categorie === "Toutes"
      ? products
      : products.filter((produit) => produit.categorie === categorie);

  return (
    <section>
      <h1 tabIndex={-1}>Catalogue</h1>
      <p>
        Huit modèles photographiés avec des visuels libres illustratifs, prix
        indicatifs en F CFA.
      </p>

      <div className="catalog-filters" role="group" aria-label="Filtrer par catégorie">
        {FILTRES.map((filtre) => (
          <button
            key={filtre}
            type="button"
            onClick={() => setCategorie(filtre)}
            aria-pressed={categorie === filtre}
          >
            {filtre}
          </button>
        ))}
      </div>

      <p role="status" aria-live="polite">
        {visibles.length} modèle{visibles.length > 1 ? "s" : ""}
        {categorie === "Toutes" ? "" : ` en catégorie « ${categorie} »`}
      </p>

      {visibles.length === 0 ? (
        <p>Aucun modèle dans cette catégorie pour l&apos;instant.</p>
      ) : (
        <ul className="product-grid">
          {visibles.map((produit) => (
            <li key={produit.id}>
              <ProductCard produit={produit} onOuvrir={onOuvrir} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
