import type { MouseEvent } from "react";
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
  return (
    <section>
      <h1 tabIndex={-1}>À propos — démonstration</h1>
      <p>
        Cette page présente une boutique fictive créée pour démontrer un site
        vitrine de sacs : catalogue de modèles démo, fiches produits démo et
        panier simulé, sans vente réelle.
      </p>
      <p>
        Aucune équipe, aucun local et aucun produit réel ne sont présentés ici.
        Les photos utilisées sont des visuels libres illustratifs, crédités
        dans la vue Crédits photos.
      </p>
      <h2>Contact (placeholder démo)</h2>
      <p>
        Aucun formulaire n&apos;est actif dans cette démonstration et aucune
        donnée personnelle n&apos;est collectée. Zone de contact à compléter
        avant toute mise en production réelle.
      </p>
      <p>
        <a
          href="#catalogue"
          className="btn-primary"
          onClick={lienVue("catalogue", onNaviguer)}
        >
          Voir le catalogue démo
        </a>
      </p>
    </section>
  );
}

export function MentionsPage() {
  return (
    <section>
      <h1 tabIndex={-1}>Mentions légales — démo</h1>
      <p>
        Page prévue au niveau juridique 0 pour le MVP de démonstration
        (juridiction Sénégal envisagée). Aucune information d&apos;éditeur
        n&apos;a été fournie et aucun texte juridique n&apos;est rédigé ici :
        les zones ci-dessous restent à compléter avant toute mise en production.
      </p>

      <h2>Éditeur du site</h2>
      <p>
        <strong>À compléter :</strong> informations de l&apos;éditeur à
        compléter avant toute mise en production.
      </p>

      <h2>Conditions générales d&apos;utilisation (CGU)</h2>
      <p>
        <strong>À compléter :</strong> conditions générales d&apos;utilisation à
        compléter avant toute mise en production. Cette démo ne propose aucun
        achat réel.
      </p>

      <h2>Politique de confidentialité</h2>
      <p>
        <strong>À compléter :</strong> politique de confidentialité à compléter
        avant toute mise en production. Dans cette démo, aucun compte n&apos;est
        créé et aucune donnée personnelle n&apos;est collectée ni transmise.
      </p>
    </section>
  );
}

export function Page404({ onNaviguer }: StaticPageProps) {
  return (
    <section>
      <h1 tabIndex={-1}>404 — Page introuvable</h1>
      <p>
        La page demandée n&apos;existe pas dans cette démonstration. Vérifiez
        le lien utilisé, ou repartez de l&apos;accueil.
      </p>
      <p>
        <a
          href="#accueil"
          className="btn-primary"
          onClick={lienVue("accueil", onNaviguer)}
        >
          Retour à l&apos;accueil
        </a>{" "}
        <a
          href="#catalogue"
          className="btn-ghost"
          onClick={lienVue("catalogue", onNaviguer)}
        >
          Voir le catalogue démo
        </a>
      </p>
    </section>
  );
}
