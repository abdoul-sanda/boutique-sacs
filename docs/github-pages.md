# Publication sur GitHub Pages

## Activation (un seul clic)

Dans le dépôt GitHub `abdoul-sanda/boutique-sacs` :

1. **Settings** → **Pages**
2. **Build and deployment** → **Source** : choisir **GitHub Actions**

C'est la seule action manuelle. Aucune branche à sélectionner, aucun dossier à indiquer : le workflow `.github/workflows/deploy.yml` s'occupe de tout.

## Fonctionnement

- Le workflow se déclenche à chaque push sur `main` (et manuellement via `workflow_dispatch`).
- Il installe les dépendances (`npm ci`), lance `npm run build`, puis publie le dossier `dist` comme artefact Pages.
- Site servi à : https://abdoul-sanda.github.io/boutique-sacs/

## Structure de l'artefact

`dist/index.html` se trouve à la racine de l'artefact Pages, et les assets sont référencés de façon relative (`./assets/...`) grâce à `base: "./"` dans `vite.config.ts`. Le site fonctionne donc sous le sous-chemin `/boutique-sacs/` sans configuration supplémentaire. Le routage de l'application étant en hash, aucun rewrite serveur n'est nécessaire.
