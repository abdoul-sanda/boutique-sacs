import type { MouseEvent } from "react";
import { useCart } from "../context/CartContext";
import { formaterPrixDemo, products } from "../data/products";
import { DemoBadge } from "./DemoBadge";
import type { Vue } from "./Header";

type CartPanelProps = {
  onNaviguer: (vue: Vue) => void;
};

export function CartPanel({ onNaviguer }: CartPanelProps) {
  const { items, retirer, vider, totalDemo } = useCart();

  function versCatalogue(evenement: MouseEvent<HTMLAnchorElement>) {
    evenement.preventDefault();
    onNaviguer("catalogue");
  }

  const lignes = items
    .map((item) => ({
      item,
      produit: products.find((produit) => produit.id === item.productId),
    }))
    .filter((ligne) => ligne.produit !== undefined);

  return (
    <section className="cart-panel">
      <h1 tabIndex={-1}>
        Panier simulé <DemoBadge />
      </h1>
      <p>Panier simulé : aucune commande ne sera envoyée.</p>
      <p>
        Les prix sont des valeurs de démonstration (prix démo indicatif,
        boutique fictive). Ce panneau ne transmet rien et ne permet aucun achat
        réel.
      </p>

      {lignes.length === 0 ? (
        <>
          <p>Votre panier simulé est vide.</p>
          <p className="price-demo">
            <DemoBadge />
            <span>{formaterPrixDemo(0)}</span>
            <span>Prix démo indicatif — total démo : 0</span>
          </p>
          <p>
            <a href="#catalogue" className="btn-primary" onClick={versCatalogue}>
              Voir le catalogue démo
            </a>
          </p>
        </>
      ) : (
        <>
          <ul>
            {lignes.map(({ item, produit }) => {
              if (!produit) {
                return null;
              }
              return (
                <li key={item.productId}>
                  <span>
                    <strong>{produit.nom}</strong> ({produit.categorie}) ×{" "}
                    {item.quantite} — {formaterPrixDemo(produit.prixDemo)}{" "}
                    <DemoBadge />
                  </span>
                  <span>
                    Sous-total démo :{" "}
                    {formaterPrixDemo(produit.prixDemo * item.quantite)}{" "}
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => retirer(item.productId)}
                      aria-label={`Retirer un exemplaire du ${produit.nom.toLowerCase()} du panier simulé`}
                    >
                      Retirer un article
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>

          <p className="price-demo">
            <DemoBadge />
            <span>Total démo : {formaterPrixDemo(totalDemo)}</span>
            <span>Prix démo indicatif</span>
          </p>

          <p>
            <button type="button" className="btn-ghost" onClick={vider}>
              Vider le panier simulé
            </button>{" "}
            <a href="#catalogue" className="btn-primary" onClick={versCatalogue}>
              Continuer vers le catalogue
            </a>
          </p>
        </>
      )}
    </section>
  );
}
