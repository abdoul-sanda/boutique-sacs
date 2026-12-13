import type { MouseEvent } from "react";
import { PHOTO_CREDITS } from "../data/products";
import type { Vue } from "./Header";

type FooterProps = {
  onNaviguer: (vue: Vue) => void;
};

export function Footer({ onNaviguer }: FooterProps) {
  function versVue(vue: Vue) {
    return (evenement: MouseEvent<HTMLAnchorElement>) => {
      evenement.preventDefault();
      onNaviguer(vue);
    };
  }

  function placeholderDemo(evenement: MouseEvent<HTMLAnchorElement>) {
    evenement.preventDefault();
  }

  return (
    <footer className="site-footer">
      <nav aria-label="Pied de page">
        <a href="#catalogue" onClick={versVue("catalogue")}>
          Catalogue
        </a>
        <a href="#apropos" onClick={versVue("apropos")}>
          À propos
        </a>
        <a href="#mentions" onClick={versVue("mentions")}>
          Mentions légales
        </a>
        <a href="#credits" onClick={versVue("credits")}>
          Crédits photos
        </a>
      </nav>

      <p>Réseaux sociaux :</p>
      <p>
        <a
          href="#"
          onClick={placeholderDemo}
          aria-label="Instagram"
        >
          Instagram
        </a>{" "}
        <a
          href="#"
          onClick={placeholderDemo}
          aria-label="Facebook"
        >
          Facebook
        </a>{" "}
        <a
          href="#"
          onClick={placeholderDemo}
          aria-label="TikTok"
        >
          TikTok
        </a>
      </p>

      <h2>Crédits photos</h2>
      <ul className="credits-list">
        {PHOTO_CREDITS.map((entree) => (
          <li key={entree.creditKey}>
            <strong>{entree.fichier}</strong> — {entree.credit}
          </li>
        ))}
      </ul>

      <p>
        Boutique-sacs, maroquinerie. Les photos libres illustrent la collection
        et ne représentent pas des produits réels de la boutique.
      </p>
    </footer>
  );
}
