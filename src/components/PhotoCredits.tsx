import { PHOTO_CREDITS } from "../data/products";

export function PhotoCredits() {
  return (
    <section>
      <h1 tabIndex={-1}>Crédits photos</h1>
      <p>
        Les neuf photos de la démonstration proviennent de Pexels, sous Pexels
        License. Les crédits ci-dessous sont repris mot pour mot du registre
        des licences du projet (docs/photos-licences.md).
      </p>
      <ul className="credits-list">
        {PHOTO_CREDITS.map((entree) => (
          <li key={entree.creditKey}>
            <strong>{entree.fichier}</strong> — {entree.credit}
          </li>
        ))}
      </ul>
    </section>
  );
}
