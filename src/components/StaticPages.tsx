import type { MouseEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import type { Vue } from "./Header";

type StaticPageProps = {
  onNaviguer: (vue: Vue) => void;
};

function lienVue(vue: Vue, onNaviguer: (vue: Vue) => void) {
  return (evenement: MouseEvent<HTMLAnchorElement>) => {
    evenement.preventDefault();
    onNaviguer(vue);
  };
}

export function AproposPage({ onNaviguer }: StaticPageProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section ref={ref} className={`reveal${visible ? " is-visible" : ""}`}>
      <h1 tabIndex={-1}>À propos</h1>
      <p>
        Boutique-sacs est une maroquinerie : sacs et pochettes choisis pour
        leurs lignes sobres, présentés avec des fiches détaillées et un panier
        pour composer votre sélection.
      </p>
      <p>
        Les photos utilisées sont des visuels libres illustratifs et ne
        représentent pas des produits réels de la boutique.
      </p>
      <h2>Contact</h2>
      <p>
        Aucun formulaire n&apos;est actif sur ce site et aucune donnée
        personnelle n&apos;est collectée. Zone de contact à compléter avant
        toute mise en production.
      </p>
      <p>
        <a
          href="#catalogue"
          className="btn-primary"
          onClick={lienVue("catalogue", onNaviguer)}
        >
          Voir le catalogue
          <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </p>
    </section>
  );
}

export function MentionsPage() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section ref={ref} className={`reveal${visible ? " is-visible" : ""}`}>
      <h1 tabIndex={-1}>Mentions légales</h1>
      <p>
        Page prévue au niveau juridique 0 pour le MVP (juridiction Sénégal
        envisagée). Aucune information d&apos;éditeur n&apos;a été fournie et
        aucun texte juridique n&apos;est rédigé ici : les zones ci-dessous
        restent à compléter avant toute mise en production.
      </p>

      <h2>Éditeur du site</h2>
      <p>
        <strong>À compléter :</strong> informations de l&apos;éditeur à
        compléter avant toute mise en production.
      </p>

      <h2>Conditions générales d&apos;utilisation (CGU)</h2>
      <p>
        <strong>À compléter :</strong> conditions générales d&apos;utilisation à
        compléter avant toute mise en production. Aucun achat réel n&apos;est
        possible sur ce site.
      </p>

      <h2>Politique de confidentialité</h2>
      <p>
        <strong>À compléter :</strong> politique de confidentialité à compléter
        avant toute mise en production. Aucun compte n&apos;est créé et aucune
        donnée personnelle n&apos;est collectée ni transmise.
      </p>
    </section>
  );
}

export function Page404({ onNaviguer }: StaticPageProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section ref={ref} className={`reveal${visible ? " is-visible" : ""}`}>
      <h1 tabIndex={-1}>404 — Page introuvable</h1>
      <p>
        La page demandée n&apos;existe pas. Vérifiez le lien utilisé, ou
        repartez de l&apos;accueil.
      </p>
      <p>
        <a
          href="#accueil"
          className="btn-primary"
          onClick={lienVue("accueil", onNaviguer)}
        >
          <ArrowLeft size={18} strokeWidth={1.75} aria-hidden="true" />
          Retour à l&apos;accueil
        </a>{" "}
        <a
          href="#catalogue"
          className="btn-ghost"
          onClick={lienVue("catalogue", onNaviguer)}
        >
          Voir le catalogue
          <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </p>
    </section>
  );
}
