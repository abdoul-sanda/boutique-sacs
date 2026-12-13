import type { CSSProperties, MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { CartPanel } from "./components/CartPanel";
import { Catalogue } from "./components/Catalogue";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import type { Vue } from "./components/Header";
import { ProductCard } from "./components/ProductCard";
import { ProductSheet } from "./components/ProductSheet";
import { AproposPage, MentionsPage, Page404 } from "./components/StaticPages";
import { products } from "./data/products";
import type { ProductDemo } from "./data/products";
import { useReveal } from "./hooks/useReveal";

const HASH_VUES: Record<string, Vue> = {
  "#accueil": "accueil",
  "#catalogue": "catalogue",
  "#panier": "panier",
  "#apropos": "apropos",
  "#mentions": "mentions",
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
        titre: "Catalogue — Boutique-sacs",
        description:
          "Catalogue de boutique-sacs : sacs et pochettes, huit modèles, prix indicatifs en F CFA.",
      };
    case "produit":
      return {
        titre: `${produit?.nom ?? "Fiche produit"} | Boutique-sacs`,
        description: `Fiche du ${produit?.nom ?? "modèle"} (${produit?.categorie ?? "maroquinerie"}) : prix indicatif et ajout au panier.`,
      };
    case "panier":
      return {
        titre: "Panier — Boutique-sacs",
        description:
          "Panier de boutique-sacs : consultez votre sélection, ajustez les quantités et suivez le total.",
      };
    case "apropos":
      return {
        titre: "À propos — Boutique-sacs",
        description:
          "À propos de boutique-sacs, maroquinerie : la maison, le contact et les informations du site.",
      };
    case "mentions":
      return {
        titre: "Mentions légales — Boutique-sacs",
        description:
          "Mentions légales de boutique-sacs : éditeur, conditions d'utilisation et politique de confidentialité.",
      };
    case "404":
      return {
        titre: "Page introuvable (404) — Boutique-sacs",
        description:
          "La page demandée n'existe pas : retournez à l'accueil ou parcourez le catalogue.",
      };
    case "accueil":
      return {
        titre: "Boutique-sacs — Maroquinerie",
        description:
          "Boutique-sacs, maroquinerie : catalogue de sacs et pochettes, fiches produits et panier.",
      };
  }
}

type AccueilProps = {
  onNaviguer: (vue: Vue) => void;
  onOuvrir: (produit: ProductDemo) => void;
};

function Accueil({ onNaviguer, onOuvrir }: AccueilProps) {
  const { ref: refSelection, visible: selectionVisible } =
    useReveal<HTMLDivElement>();

  function versVue(vue: Vue) {
    return (evenement: MouseEvent<HTMLAnchorElement>) => {
      evenement.preventDefault();
      onNaviguer(vue);
    };
  }

  return (
    <section className="hero-enter">
      <h1 tabIndex={-1}>Boutique-sacs</h1>
      <p>
        Sacs et pochettes choisis pour leurs lignes sobres : huit modèles, des
        fiches détaillées et un panier pour composer votre sélection.
      </p>
      <img
        src={`${import.meta.env.BASE_URL}photos/hero-boutique.jpg`}
        alt="Sac porté main posé sur une table claire"
        width={2400}
        height={1800}
        fetchPriority="high"
        decoding="async"
        style={STYLE_HERO}
      />
      <p>
        <a href="#catalogue" className="btn-primary" onClick={versVue("catalogue")}>
          Voir le catalogue
          <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
        </a>{" "}
        <a href="#apropos" className="btn-ghost" onClick={versVue("apropos")}>
          À propos
        </a>
      </p>
      <div
        ref={refSelection}
        className={`reveal${selectionVisible ? " is-visible" : ""}`}
      >
        <h2>Sélection de modèles</h2>
        <p>Quatre pièces à découvrir. Prix affichés en F CFA.</p>
      </div>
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
        <div
          key={`${vue}-${produitSelectionne?.id ?? ""}`}
          className="vue-enter"
        >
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
          {vue === "404" && <Page404 onNaviguer={naviguer} />}
        </div>
      </main>
      <Footer onNaviguer={naviguer} />
    </>
  );
}
