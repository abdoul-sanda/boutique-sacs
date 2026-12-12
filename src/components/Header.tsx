import type { MouseEvent } from "react";
import logoUrl from "../../brand/logo.svg";
import { useCart } from "../context/CartContext";

export type Vue =
  | "accueil"
  | "catalogue"
  | "produit"
  | "panier"
  | "apropos"
  | "mentions"
  | "credits"
  | "404";

type HeaderProps = {
  vueCourante: Vue;
  onNaviguer: (vue: Vue) => void;
};

export function Header({ vueCourante, onNaviguer }: HeaderProps) {
  const { items } = useCart();
  const nombreArticles = items.reduce((total, item) => total + item.quantite, 0);

  function versVue(vue: Vue) {
    return (evenement: MouseEvent<HTMLAnchorElement>) => {
      evenement.preventDefault();
      onNaviguer(vue);
    };
  }

  return (
    <>
      <div className="demo-banner">
        <p>Site de démonstration : aucun achat réel n&apos;est possible sur cette page.</p>
      </div>
      <header className="site-header">
        <a
          href="#accueil"
          onClick={versVue("accueil")}
          aria-label="boutique-sacs — retour à l'accueil"
          aria-current={vueCourante === "accueil" ? "page" : undefined}
        >
          <img src={logoUrl} alt="" aria-hidden="true" width={196} height={64} />
        </a>
        <nav aria-label="Navigation principale">
          <a
            href="#accueil"
            onClick={versVue("accueil")}
            aria-current={vueCourante === "accueil" ? "page" : undefined}
          >
            Accueil
          </a>
          <a
            href="#catalogue"
            onClick={versVue("catalogue")}
            aria-current={vueCourante === "catalogue" ? "page" : undefined}
          >
            Catalogue
          </a>
          <a
            href="#apropos"
            onClick={versVue("apropos")}
            aria-current={vueCourante === "apropos" ? "page" : undefined}
          >
            À propos
          </a>
          <a
            href="#panier"
            onClick={versVue("panier")}
            aria-current={vueCourante === "panier" ? "page" : undefined}
          >
            Panier simulé ({nombreArticles})
          </a>
        </nav>
      </header>
    </>
  );
}
