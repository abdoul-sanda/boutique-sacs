import type { CSSProperties, MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { CartPanel } from "./components/CartPanel";
import { Catalogue } from "./components/Catalogue";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import type { Vue } from "./components/Header";
import { PhotoCredits } from "./components/PhotoCredits";
import { ProductCard } from "./components/ProductCard";
import { ProductSheet } from "./components/ProductSheet";
import { AproposPage, MentionsPage, Page404 } from "./components/StaticPages";
import { products } from "./data/products";
import type { ProductDemo } from "./data/products";

const HASH_VUES: Record<string, Vue> = {
  "#accueil": "accueil",
  "#catalogue": "catalogue",
  "#panier": "panier",
  "#apropos": "apropos",
  "#mentions": "mentions",
  "#credits": "credits",
};

const STYLE_CONTENU: CSSProperties = {
  maxWidth: "var(--content-max)",
  margin: "0 auto",
  padding: "var(--space-5) var(--space-3)",
  width: "100%",
};

const STYLE_HERO: CSSProperties = {
  width: "100%",
  height: "auto",
  marginBottom: "var(--space-4)",
};

function vueDepuisHash(hash: string): Vue {
  if (hash === "" || hash === "#contenu") {
    return "accueil";
  }
  return HASH_VUES[hash] ?? "404";
}

function metaPourPage(
  vue: Vue,
  produit: ProductDemo | null,
): { titre: string; description: string } {
  switch (vue) {
    case "catalogue":
      return {
        titre: "Catalogue démo — Boutique-sacs",
        description:
          "Catalogue démo de boutique-sacs : huit modèles démo génériques, prix démo indicatifs, boutique fictive sans achat réel.",
      };
    case "produit":
      return {
        titre: `${produit?.nom ?? "Modèle démo"} — Fiche démo | Boutique-sacs`,
        description: `Fiche démo du ${produit?.nom ?? "modèle démo"} (${produit?.categorie ?? "catégorie démo"}) : prix démo indicatif, panier simulé, aucun achat réel.`,
      };
    case "panier":
      return {
        titre: "Panier simulé — Boutique-sacs",
        description:
          "Panier simulé de démonstration : ajout et retrait d'articles démo, total démo indicatif, aucune commande ne sera envoyée.",
      };
    case "apropos":
      return {
        titre: "À propos (démo) — Boutique-sacs",
        description:
          "À propos de la boutique fictive boutique-sacs : site vitrine de démonstration, sans équipe, local ni produit réel présentés.",
      };
    case "mentions":
      return {
        titre: "Mentions légales (démo) — Boutique-sacs",
        description:
          "Mentions légales de démonstration au niveau 0 : zones éditeur, CGU et confidentialité à compléter avant toute mise en production.",
      };
    case "credits":
      return {
        titre: "Crédits photos — Boutique-sacs",
        description:
          "Crédits des photos libres Pexels utilisées par la démonstration boutique-sacs, repris du registre des licences du projet.",
      };
    case "404":
      return {
        titre: "Page introuvable (404) — Boutique-sacs",
        description:
          "Page 404 de la démonstration boutique-sacs : la page demandée n'existe pas, retournez à l'accueil ou au catalogue démo.",
      };
    case "accueil":
      return {
        titre: "Boutique-sacs — Site vitrine de démonstration",
        description:
          "Boutique-sacs, site vitrine de démonstration : catalogue de modèles démo et panier simulé. Prix démo indicatifs, aucun achat réel n'est possible sur cette page.",
      };
  }
}

type AccueilProps = {
  onNaviguer: (vue: Vue) => void;
  onOuvrir: (produit: ProductDemo) => void;
};

function Accueil({ onNaviguer, onOuvrir }: AccueilProps) {
  function versVue(vue: Vue) {
    return (evenement: MouseEvent<HTMLAnchorElement>) => {
      evenement.preventDefault();
      onNaviguer(vue);
    };
  }

  return (
    <section>
      <h1 tabIndex={-1}>Boutique-sacs — vitrine de démonstration</h1>
      <p>
        Une boutique fictive présentée comme un site vitrine haut de gamme :
        huit modèles démo génériques, des fiches démo et un panier simulé.
        Aucun achat réel n&apos;est possible sur cette page.
      </p>
      <img
        src="/photos/hero-boutique.jpg"
        alt="Photo libre illustrative d'un sac porté main posé sur une table claire (visuel de démonstration, pas un produit réel de la boutique)"
        width={2400}
        height={1800}
        fetchPriority="high"
        decoding="async"
        style={STYLE_HERO}
      />
      <p>
        <a href="#catalogue" className="btn-primary" onClick={versVue("catalogue")}>
          Voir le catalogue démo
        </a>{" "}
        <a href="#apropos" className="btn-ghost" onClick={versVue("apropos")}>
          À propos de la démo
        </a>
      </p>
      <h2>Sélection de modèles démo</h2>
      <p>
        Aperçu de quatre modèles démo. Prix démo indicatif — boutique fictive.
      </p>
      <ul className="product-grid">
        {products.slice(0, 4).map((produit) => (
          <li key={produit.id}>
            <ProductCard produit={produit} onOuvrir={onOuvrir} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function App() {
  const [vue, setVue] = useState<Vue>(() => vueDepuisHash(window.location.hash));
  const [produitSelectionne, setProduitSelectionne] =
    useState<ProductDemo | null>(null);
  const premierRendu = useRef<boolean>(true);

  function naviguer(prochaine: Vue) {
    if (prochaine !== "produit") {
      setProduitSelectionne(null);
    }
    setVue(prochaine);
  }

  function ouvrirProduit(produit: ProductDemo) {
    setProduitSelectionne(produit);
    setVue("produit");
  }

  useEffect(() => {
    function gererHash() {
      if (window.location.hash === "#contenu") {
        return;
      }
      naviguer(vueDepuisHash(window.location.hash));
    }
    window.addEventListener("hashchange", gererHash);
    return () => window.removeEventListener("hashchange", gererHash);
  }, []);

  useEffect(() => {
    const meta = metaPourPage(vue, produitSelectionne);
    document.title = meta.titre;
    let balise = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    if (!balise) {
      balise = document.createElement("meta");
      balise.setAttribute("name", "description");
      document.head.appendChild(balise);
    }
    balise.setAttribute("content", meta.description);
  }, [vue, produitSelectionne]);

  useEffect(() => {
    if (premierRendu.current) {
      premierRendu.current = false;
      return;
    }
    window.scrollTo(0, 0);
    document
      .querySelector<HTMLElement>("main h1")
      ?.focus({ preventScroll: true });
  }, [vue, produitSelectionne]);

  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <Header vueCourante={vue} onNaviguer={naviguer} />
      <main id="contenu" tabIndex={-1} style={STYLE_CONTENU}>
        {vue === "accueil" && (
          <Accueil onNaviguer={naviguer} onOuvrir={ouvrirProduit} />
        )}
        {vue === "catalogue" && <Catalogue onOuvrir={ouvrirProduit} />}
        {vue === "produit" &&
          (produitSelectionne ? (
            <ProductSheet
              key={produitSelectionne.id}
              produit={produitSelectionne}
              onNaviguer={naviguer}
            />
          ) : (
            <Page404 onNaviguer={naviguer} />
          ))}
        {vue === "panier" && <CartPanel onNaviguer={naviguer} />}
        {vue === "apropos" && <AproposPage onNaviguer={naviguer} />}
        {vue === "mentions" && <MentionsPage />}
        {vue === "credits" && <PhotoCredits />}
        {vue === "404" && <Page404 onNaviguer={naviguer} />}
      </main>
      <Footer onNaviguer={naviguer} />
    </>
  );
}
