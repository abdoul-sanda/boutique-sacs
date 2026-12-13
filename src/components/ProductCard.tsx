import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";
import type { ProductDemo } from "../data/products";
import { useReveal } from "../hooks/useReveal";
import { PrixDemo } from "./DemoBadge";

type ProductCardProps = {
  produit: ProductDemo;
  onOuvrir: (produit: ProductDemo) => void;
};

export function texteAlternatif(produit: ProductDemo): string {
  return `Photo libre du ${produit.nom.toLowerCase()} (${produit.categorie.toLowerCase()}) : ${produit.description}`;
}

export function ProductCard({ produit, onOuvrir }: ProductCardProps) {
  const { ajouter } = useCart();
  const { ref, visible } = useReveal<HTMLElement>();
  const [ajoute, setAjoute] = useState<boolean>(false);
  const minuteur = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (minuteur.current !== null) {
        window.clearTimeout(minuteur.current);
      }
    };
  }, []);

  function ouvrirFiche(evenement: MouseEvent<HTMLAnchorElement>) {
    evenement.preventDefault();
    onOuvrir(produit);
  }

  function ajouterAuPanier() {
    ajouter(produit.id);
    setAjoute(true);
    if (minuteur.current !== null) {
      window.clearTimeout(minuteur.current);
    }
    minuteur.current = window.setTimeout(() => {
      setAjoute(false);
      minuteur.current = null;
    }, 1400);
  }

  return (
    <article
      ref={ref}
      className={`product-card reveal${visible ? " is-visible" : ""}`}
    >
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
          aria-label={`Voir la fiche du ${produit.nom.toLowerCase()}`}
        >
          {produit.nom}
        </a>
      </h3>
      <p>{produit.categorie} — pièce de la collection.</p>
      <PrixDemo prixDemo={produit.prixDemo} />
      <p>
        <button
          type="button"
          className={`btn-primary${ajoute ? " is-added" : ""}`}
          onClick={ajouterAuPanier}
          aria-label={
            ajoute
              ? "Ajouté au panier"
              : `Ajouter le ${produit.nom.toLowerCase()} au panier`
          }
        >
          <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
          {ajoute ? "Ajouté" : "Ajouter au panier"}
        </button>{" "}
        <a
          href={`#${produit.slug}`}
          className="btn-ghost"
          onClick={ouvrirFiche}
          aria-label={`Voir la fiche du ${produit.nom.toLowerCase()}`}
        >
          Voir la fiche
          <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </p>
    </article>
  );
}
