import type { MouseEvent } from "react";
import { useCart } from "../context/CartContext";
import type { ProductDemo } from "../data/products";
import { DemoBadge, PrixDemo } from "./DemoBadge";

type ProductCardProps = {
  produit: ProductDemo;
  onOuvrir: (produit: ProductDemo) => void;
};

export function texteAlternatif(produit: ProductDemo): string {
  return `Photo libre du ${produit.nom.toLowerCase()} (${produit.categorie.toLowerCase()}) : ${produit.description}`;
}

export function ProductCard({ produit, onOuvrir }: ProductCardProps) {
  const { ajouter } = useCart();

  function ouvrirFiche(evenement: MouseEvent<HTMLAnchorElement>) {
    evenement.preventDefault();
    onOuvrir(produit);
  }

  return (
    <article className="product-card">
      <img
        src={produit.photo}
        alt={texteAlternatif(produit)}
        width={2000}
        height={1500}
        loading="lazy"
        decoding="async"
      />
      <h3>
        <a
          href={`#${produit.slug}`}
          onClick={ouvrirFiche}
          aria-label={`Voir la fiche démo du ${produit.nom.toLowerCase()}`}
        >
          {produit.nom}
        </a>
      </h3>
      <p>
        <DemoBadge /> {produit.categorie} — modèle démo générique.
      </p>
      <PrixDemo prixDemo={produit.prixDemo} />
      <p>
        <button
          type="button"
          className="btn-primary"
          onClick={() => ajouter(produit.id)}
          aria-label={`Ajouter le ${produit.nom.toLowerCase()} au panier simulé`}
        >
          Ajouter au panier simulé
        </button>{" "}
        <a
          href={`#${produit.slug}`}
          className="btn-ghost"
          onClick={ouvrirFiche}
          aria-label={`Voir la fiche du ${produit.nom.toLowerCase()}`}
        >
          Voir la fiche
        </a>
      </p>
    </article>
  );
}
