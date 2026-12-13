import type { MouseEvent } from "react";
import { ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formaterPrixDemo, products } from "../data/products";
import { useReveal } from "../hooks/useReveal";
import type { Vue } from "./Header";

type CartPanelProps = {
  onNaviguer: (vue: Vue) => void;
};

export function CartPanel({ onNaviguer }: CartPanelProps) {
  const { items, retirer, vider, totalDemo } = useCart();
  const { ref: refVide, visible: videVisible } = useReveal<HTMLDivElement>();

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
      <h1 tabIndex={-1}>Panier</h1>

      {lignes.length === 0 ? (
        <div
          ref={refVide}
          className={`reveal${videVisible ? " is-visible" : ""}`}
        >
          <p>Votre panier est vide.</p>
          <p className="price-demo">
            <span>Total : {formaterPrixDemo(0)}</span>
          </p>
          <p>
            <a href="#catalogue" className="btn-primary" onClick={versCatalogue}>
              Voir le catalogue
              <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </p>
        </div>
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
                    {item.quantite}
                  </span>
                  <span>
                    Sous-total :{" "}
                    {formaterPrixDemo(produit.prixDemo * item.quantite)}{" "}
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => retirer(item.productId)}
                      aria-label={`Retirer un exemplaire du ${produit.nom.toLowerCase()} du panier`}
                    >
                      Retirer un article
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>

          <p className="price-demo">
            <span>Total : {formaterPrixDemo(totalDemo)}</span>
          </p>

          <p>
            <button type="button" className="btn-ghost" onClick={vider}>
              Vider le panier
            </button>{" "}
            <a href="#catalogue" className="btn-primary" onClick={versCatalogue}>
              Continuer vers le catalogue
              <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </p>
        </>
      )}
    </section>
  );
}
