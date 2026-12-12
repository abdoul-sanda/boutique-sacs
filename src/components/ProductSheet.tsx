import { useState } from "react";
import type { MouseEvent } from "react";
import { useCart } from "../context/CartContext";
import type { ProductDemo } from "../data/products";
import { creditPour } from "../data/products";
import { DemoBadge, PrixDemo } from "./DemoBadge";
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
          Retour au catalogue
        </a>
      </p>
      <h1 tabIndex={-1}>
        {produit.nom} <DemoBadge />
      </h1>
      <img
        src={produit.photo}
        alt={texteAlternatif(produit)}
        width={2000}
        height={1500}
        fetchPriority="high"
        decoding="async"
        style={{ width: "100%", maxWidth: "var(--content-max)", height: "auto" }}
      />
      <p>
        Catégorie démo : {produit.categorie}. Modèle démo générique, sans marque
        réelle.
      </p>
      <p>{produit.description}</p>
      <PrixDemo prixDemo={produit.prixDemo} />
      <p>
        Prix démo — boutique fictive : la valeur ci-dessus est indicative et ne
        correspond à aucun tarif réel.
      </p>
      <p>
        <button type="button" className="btn-primary" onClick={ajouterAuPanier}>
          Ajouter au panier simulé
        </button>{" "}
        <a href="#panier" className="btn-ghost" onClick={voirPanier}>
          Voir le panier simulé
        </a>
      </p>
      <p role="status" aria-live="polite">
        {ajoute
          ? `${produit.nom} ajouté au panier simulé. Aucune commande ne sera envoyée.`
          : ""}
      </p>
      <p>{creditPour(produit.creditKey)}</p>
    </article>
  );
}
