# Boutique-sacs : guidelines d'identité visuelle

Version 1.0.0, alignée sur `tokens.json`. Direction « haut de gamme » approuvée le 2026-12-12 pour le MVP (approche A du plan).

`tokens.json` est la source de vérité pour les couleurs, les typographies, les espacements, les rayons et les largeurs de contenu. La tâche 2 du plan en dérive les variables CSS. Aucune valeur nouvelle ne doit être inventée dans le code : toute modification de token passe par ce fichier et par ces guidelines.

## Logotype et variantes

Le symbole est une anse abstraite posée sur un filet horizontal. Il n'y a pas de sac dessiné de façon littérale. Le wordmark est « boutique-sacs » en serif système, trait d'union en bronze dans la version principale.

| Fichier | Usage | Fond recommandé |
| --- | --- | --- |
| `logo.svg` | En-tête, pied de page, documents, tout contexte où la marque doit être lue en couleur | Papier `#FAF7F2` ou surface `#F1EAE0` |
| `logo-monochrome.svg` | Reproduction en une seule couleur, impression monochrome | Fond clair uniquement |
| `favicon.svg` | Onglet du navigateur, marque-page, toute déclinaison en très petite taille | Le fichier porte son propre fond encre arrondi |

Ne pas poser le logotype principal sur un fond encre ou sur une photo sombre. Le wordmark et le filet sont en encre foncée, donc illisibles dans ce cas. Le kit du MVP ne contient pas de version inversée claire sur fond sombre. Si un fond sombre devient nécessaire, cette version doit être créée comme un fichier séparé, pas improvisée en recoloriant le fichier principal.

## Zone de protection

Laisser un espace libre d'au moins 24 unités du viewBox tout autour du logotype, soit environ 13 % de sa hauteur (184 unités). Aucun texte, aucune image et aucun élément d'interface ne doit entrer dans cette zone. Pour le favicon, l'espace libre est déjà intégré au carré arrondi de 60 unités sur un viewBox de 64 unités.

## Tailles minimales

`logo.svg` et `logo-monochrome.svg` : largeur minimale d'affichage de 140 px. À 140 px, le wordmark fait environ 11 px et le trait du symbole environ 1,5 px, ce qui reste lisible. En en-tête, viser entre 180 px et 280 px de large. En dessous de 140 px, ne pas compresser le logotype : utiliser `favicon.svg` à la place.

`favicon.svg` : conçu pour un viewBox de 64 unités et lisible dès 16 px d'affichage. À 16 px, la lettre « b » reste reconnaissable sur le carré encre. Le filet bronze mesure alors environ 6 x 0,75 px : il est décoratif et ne porte aucune information à cette taille.

## Couleurs

| Token | Valeur | Rôle |
| --- | --- | --- |
| `paper` | `#FAF7F2` | Fond papier principal |
| `surface` | `#F1EAE0` | Fond secondaire, sections et cartes en alternance |
| `ink` | `#1C1917` | Encre : texte principal, logotype, boutons principaux |
| `inkSoft` | `#57534E` | Texte secondaire |
| `accent` | `#7C5A36` | Bronze profond : accent principal, trait d'union du logotype |
| `accent2` | `#4F5D4A` | Olive profond : accent secondaire |
| `line` | `#D9CFBF` | Bordures décoratives uniquement |
| `onInk` | `#FAF7F2` | Texte clair sur fond encre |
| `onAccent` | `#FAF7F2` | Texte clair sur fond `accent` ou `accent2` |

## Typographies

Le MVP ne charge aucune police distante. Les deux piles sont des replis système.

- Titres et logotype (`--font-display`) : Georgia, « Times New Roman », Times, serif.
- Texte courant (`--font-body`) : -apple-system, « Segoe UI », Roboto, « Helvetica Neue », Arial, sans-serif.

Le serif système est réservé aux titres et au logotype. Le texte courant reste en sans-serif système. Le wordmark du SVG est écrit en texte, avec la pile serif ci-dessus : si Georgia est absent sur le poste du lecteur, le repli Times serif s'applique. Le rendu reste proche, mais l'espacement exact des lettres peut varier légèrement d'une machine à l'autre. C'est un compromis accepté du MVP, puisque le plan interdit les polices distantes.

## Contrastes mesurés

Ratios calculés avec la formule WCAG de luminance relative, puis revérifiés par recalcul indépendant le 2026-12-12. Les valeurs ci-dessous sont celles de `tokens.json` (`contrastPairs`).

| Texte | Fond | Ratio | Niveau | Usage |
| --- | --- | --- | --- | --- |
| encre `#1C1917` | papier `#FAF7F2` | 16,37 | AAA | Texte principal sur papier |
| clair `#FAF7F2` | encre `#1C1917` | 16,37 | AAA | Texte sur bouton ou bandeau encre |
| encre adoucie `#57534E` | papier `#FAF7F2` | 7,14 | AAA | Texte secondaire sur papier |
| encre `#1C1917` | surface `#F1EAE0` | 14,64 | AAA | Texte principal sur surface |
| encre adoucie `#57534E` | surface `#F1EAE0` | 6,39 | AA | Texte secondaire sur surface, au corps courant au minimum |
| accent `#7C5A36` | papier `#FAF7F2` | 5,83 | AA | Liens et texte accent sur papier |
| clair `#FAF7F2` | accent `#7C5A36` | 5,83 | AA | Texte sur bouton accent |
| accent2 `#4F5D4A` | papier `#FAF7F2` | 6,56 | AA | Texte accent secondaire sur papier |
| clair `#FAF7F2` | accent2 `#4F5D4A` | 6,56 | AA | Texte sur fond accent secondaire |
| bordure `#D9CFBF` | papier `#FAF7F2` | 1,44 | Insuffisant pour du texte | Bordures décoratives, jamais de texte |
| accent `#7C5A36` | encre `#1C1917` | 2,81 | Insuffisant pour du texte | Décoratif seulement, jamais de texte |

Règle à retenir pour les écrans du MVP : tout texte doit utiliser l'un des couples AA ou AAA du tableau. Les deux derniers couples sont réservés au décoratif. La couleur `line` ne doit jamais porter une information seule, par exemple une bordure de champ obligatoire distinguée uniquement par sa couleur claire.

## Usages interdits

- Étirer, compresser ou faire pivoter le logotype.
- Changer les couleurs du logotype hors des fichiers fournis, ou ajouter un dégradé, une ombre portée ou un contour.
- Modifier le symbole, par exemple transformer l'anse abstraite en dessin de sac littéral, ou ajouter un slogan dans le logotype.
- Changer la police du wordmark ou remplacer le trait d'union bronze par un autre caractère.
- Poser le logotype principal sur un fond sombre, une photo chargée ou la couleur `accent`.
- Utiliser le logotype complet en dessous de 140 px de large, ou utiliser `favicon.svg` comme logo d'en-tête.
- Utiliser `line` sur papier ou `accent` sur encre pour du texte ou pour un élément porteur d'information.
- Recadrer un fichier au point de couper le symbole ou le wordmark.

## Accessibilité des fichiers

Les trois SVG portent un rôle `img` et un titre interne (« boutique-sacs »). Si le logotype est placé juste à côté d'un nom de marque déjà présent en texte visible, l'intégration frontend doit masquer le doublon aux technologies d'assistance pour éviter que le nom soit lu deux fois. Le favicon est décoratif dans la barre d'onglet : il ne remplace pas un texte alternatif.
