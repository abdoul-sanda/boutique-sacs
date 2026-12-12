# Boutique-sacs : design system (Task 2)

Dérivé de `brand/tokens.json` et `brand/brand-guidelines.md` (Task 1).
Aucune valeur de couleur, police, espacement, rayon ou largeur n'est
inventée hors des tokens : tout changement passe d'abord par
`brand/tokens.json`, puis est répercuté dans `src/styles/tokens.css`.

Fichiers :

| Fichier | Rôle |
| --- | --- |
| `src/styles/tokens.css` | Variables CSS, fidèles aux tokens de marque |
| `src/styles/global.css` | Base (fond, typographie, focus, mouvement réduit) |
| `src/styles/components.css` | Les 13 classes composants ci-dessous |

Consigne pour la Task 5 : ces fichiers sont consommés en lecture seule.
Toute modification passe par le propriétaire de la Task 2
(`architecture-design/ui-ux-designer`), sans ajout silencieux de classe.

## Variables CSS (`tokens.css`)

| Variable | Valeur (token) | Usage |
| --- | --- | --- |
| `--color-paper` | `#FAF7F2` | Fond principal |
| `--color-surface` | `#F1EAE0` | Fond secondaire, cartes en alternance, pied de page |
| `--color-ink` | `#1C1917` | Texte principal, bouton principal |
| `--color-ink-soft` | `#57534E` | Texte secondaire, états désactivés |
| `--color-accent` | `#7C5A36` | Liens, focus, survol du bouton principal |
| `--color-accent-2` | `#4F5D4A` | Badge démo |
| `--color-line` | `#D9CFBF` | Bordures décoratives uniquement, jamais de texte |
| `--color-on-ink` | `#FAF7F2` | Texte sur fond encre |
| `--color-on-accent` | `#FAF7F2` | Texte sur fond accent / accent-2 |
| `--font-display` | Georgia, « Times New Roman », Times, serif | Titres, prix démo |
| `--font-body` | -apple-system, « Segoe UI », Roboto, Arial, sans-serif | Texte courant, interfaces |
| `--space-1` … `--space-6` | 0.25 / 0.5 / 1 / 1.5 / 2 / 3 rem | Marges, espacements |
| `--radius-card` | 8px | Cartes produits, panneau panier |
| `--radius-btn` | 4px | Boutons, lien d'évitement |
| `--radius-sm` | 2px | Photo dans la carte produit |
| `--radius-pill` | 999px | Badge démo, filtres |
| `--content-max` | 72rem | Contenu principal, panneau panier, crédits |
| `--content-narrow` | 42rem | Textes longs, formulaires |
| `--content-wide` | 80rem | Grille catalogue |

Contrastes (détail dans `brand/brand-guidelines.md`) : encre sur papier
16,37:1 (AAA), encre adoucie sur papier 7,14:1 (AAA), accent sur papier
5,83:1 (AA, liens et focus), accent-2 sur papier 6,56:1 (AA). La couleur
`line` (1,44:1) et l'accent sur encre (2,81:1) sont interdits pour du
texte ou toute information portée par la seule couleur.

## Classes composants (`components.css`)

| Classe | Usage |
| --- | --- |
| `.skip-link` | Lien d'évitement « Aller au contenu », masqué jusqu'au focus clavier |
| `.site-header` | En-tête : fond papier, bordure basse décorative, liens à cible 44 px |
| `.demo-banner` | Bandeau démo imposé, fond encre / texte clair, visible sur chaque écran |
| `.badge-demo` | Badge « démo » en pastille, fond accent-2 / texte clair |
| `.price-demo` | Prix démo étiqueté (valeur + badge), jamais affiché sans mention |
| `.btn-primary` | Bouton principal (ajout au panier simulé), fond encre |
| `.btn-ghost` | Bouton secondaire, bordure encre sur fond transparent |
| `.product-card` | Carte produit : photo 4:3 (espace réservé, pas de décalage), nom, prix démo |
| `.product-grid` | Grille catalogue responsive (voir breakpoints) |
| `.catalog-filters` | Filtres par catégorie démo, boutons pastilles |
| `.cart-panel` | Panneau panier simulé sur fond surface |
| `.site-footer` | Pied de page sur fond surface |
| `.credits-list` | Liste des crédits photos, textes du registre affichés mot pour mot |

Les styles internes (`.product-card img`, `.cart-panel li`, etc.) utilisent
des sélecteurs d'éléments descendants, sans classe supplémentaire.

### États

- `:focus-visible` : anneau plein 3px `accent` décalé de 2px, jamais supprimé
  sans remplacement (voir `global.css`). Il s'applique aux boutons, liens
  d'en-tête, de pied de page, filtres et au lien d'évitement.
- Survol : bouton principal encre → accent, bouton fantôme → fond surface,
  liens accent → encre avec soulignement conservé. Aucune action ne dépend
  du seul survol.
- Désactivé (`:disabled` ou `[aria-disabled="true"]`) : fond surface,
  bordure `line`, texte `ink-soft`, curseur `not-allowed`. Le texte
  désactivé reste lisible (6,39:1 sur surface, AA) et l'état est aussi
  porté par l'attribut HTML, pas par la seule couleur.
- Lien d'évitement : translateY(-300%) au repos, translateY(0) au focus.

### Mouvement réduit

`@media (prefers-reduced-motion: reduce)` dans `global.css` neutralise
transitions et animations ; `components.css` supprime en plus les
transitions des boutons et filtres dans ce contexte.

## Breakpoints

Approche mobile-first : la base vise le mobile, puis deux seuils.

| Seuil CSS | Équivalent | Contexte | Effet principal |
| --- | --- | --- | --- |
| base | mobile 390 px | `product-grid` 1 colonne | Cartes pleine largeur |
| `min-width: 48rem` | 768 px | tablette | Grille 2 colonnes |
| `min-width: 90rem` | 1440 px | desktop | Grille 4 colonnes |

Les rem supposent la base navigateur de 16px. Aucun autre seuil n'est
introduit ; la Task 5 contrôle les captures aux viewports 390x844,
768x1024 et 1440x900.

## Règles d'accessibilité

- Contrastes AA/AAA uniquement pour le texte (voir tableau des tokens).
  `--color-line` ne porte jamais d'information seule.
- Cibles tactiles minimales de 44px (`min-height: 2.75rem`) sur boutons,
  liens d'en-tête et de pied de page, filtres du catalogue.
- Navigation au clavier : focus visible permanent, lien d'évitement en
  première position du DOM, ordre de tabulation issu du HTML. La Task 5
  déplace le focus sur le titre de la nouvelle vue à chaque navigation.
- Textes alternatifs des photos produits : chaque `<img>` produit reçoit
  un `alt` descriptif du modèle démo (jamais vide, jamais « image » seul) ;
  la photo hero reçoit un `alt` descriptif ou `alt=""` si elle est purement
  décorative devant un titre déjà lu. Le ratio 4:3 + `object-fit: cover`
  réserve l'espace de la photo et évite tout décalage de mise en page.
- Mouvement : respect de `prefers-reduced-motion` (voir ci-dessus).
- Texte jamais inférieur à 12px effectif : le plus petit corps du système
  est 0.75rem pour le badge démo en capitales grasses, les crédits et le
  bandeau démo sont en 0.875rem.

## Limites assumées du MVP

- Aucune police distante : serif et sans-serif systèmes uniquement.
- Aucun mode sombre : les tokens ne définissent pas de variante sombre,
  le fond papier clair est le seul fond prévu par l'identité.
- Aucune bibliothèque d'interface : CSS natif piloté par variables.
