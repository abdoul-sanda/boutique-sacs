import { useState } from "react";
import type { MouseEvent } from "react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";
import type { ProductDemo } from "../data/products";
import { PrixDemo } from "./DemoBadge";
import { texteAlternatif } from "./ProductCard";
import type { Vue } from "./Header";

type ProductSheetProps = {
  produit: ProductDemo;
  onNaviguer: (vue: Vue) => void;
};

export function ProductSheet({ produit, onNaviguer }: ProductSheetProps) {
  const { ajouter } = useCart();
  const [ajoute, setAjoute] = useState<boolean>(false);

  function retourCatalogue(evenement: MouseEvent<HTMLAnchorElement>) {
    evenement.preventDefault();
    onNaviguer("catalogue");
  }

  function voirPanier(evenement: MouseEvent<HTMLAnchorElement>) {
    evenement.preventDefault();
    onNaviguer("panier");
  }

  function ajouterAuPanier() {
    ajouter(produit.id);
    setAjoute(true);
  }

  return (
    <article>
      <p>
        <a href="#catalogue" className="btn-ghost" onClick={retourCatalogue}>
          <ArrowLeft size={18} strokeWidth={1.75} aria-hidden="true" />
          Retour au catalogue
        </a>
      </p>
      <h1 tabIndex={-1}>{produit.nom}</h1>
      <img
        src={produit.photo}
        alt={texteAlternatif(produit)}
        width={2000}
        height={1500}
        fetchPriority="high"
        decoding="async"
        style={{ width: "100%", maxWidth: "var(--content-max)", height: "auto" }}
      />
      <p>Catégorie : {produit.categorie}.</p>
      <p>{produit.description}</p>
      <PrixDemo prixDemo={produit.prixDemo} />
      <p>Prix affichés en F CFA, à titre indicatif.</p>
      <p>
        <button
          type="button"
          className={`btn-primary${ajoute ? " is-added" : ""}`}
          onClick={ajouterAuPanier}
        >
          <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
          Ajouter au panier
        </button>{" "}
        <a href="#panier" className="btn-ghost" onClick={voirPanier}>
          Voir le panier
          <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </p>
      <p role="status" aria-live="polite">
        {ajoute ? `${produit.nom} ajouté au panier.` : ""}
      </p>
    </article>
  );
}
