# Boutique-sacs : plan d'exécution du MVP

> **Pour les agents exécutants :** exécuter les tâches dans l'ordre, une
> tâche à la fois, avec le propriétaire indiqué. Les étapes utilisent la
> syntaxe de cases à cocher pour le suivi. Aucun exécutant ne committe ni ne
> pousse : Mythos vérifie, committe et pousse après chaque lot validé.

**Goal :** construire le MVP vitrine approuvé (approche A) : catalogue démo,
fiches produits démo et panier simulé sans checkout, avec étiquetage démo
visible partout.

**Architecture :** application statique monopage (une seule vue à la fois,
navigation par état dans `App.tsx`), données produits locales, panier simulé
en mémoire. Le build produit un dossier `dist/` servi en HTTP local pour
l'aperçu et les captures.

**Tech Stack :** Vite + React + TypeScript, CSS natif piloté par variables
issues des tokens de marque, aucun backend, aucune bibliothèque d'interface,
aucun routeur externe, aucun service tiers au runtime.

**Spec :** `docs/design-doc.md` (approuvée le 2026-12-12, approche A telle
quelle, nom `boutique-sacs` conservé, prix indicatifs démo autorisés et
étiquetés démo, ton visuel haut de gamme). Contexte projet :
`PROJET.md` et `STATE.json` à la racine `C:\Users\biosa\Desktop\Code\boutique-sacs\`.

**Racine projet pour toutes les commandes :**
`C:\Users\biosa\Desktop\Code\boutique-sacs\` (environnement Windows,
PowerShell, Node LTS disponible sur la machine d'exécution ; la version
exacte de Node est consignée par la tâche 6).

## Global Constraints

- Mode MVP uniquement. Bâtiments actifs : 01 allégé (`strategie-produit`),
  02 (`architecture-design`), 03 (`developpement`), 05 preview
  (`devops-infra` et vérification allégée). Toute exception est nommée
  explicitement dans la tâche concernée, sans élargissement silencieux.
- Aucun paiement réel, aucun checkout, aucune commande, aucun compte
  utilisateur, aucun backend de vente, aucune persistance de données
  personnelles.
- Aucun secret, aucune clé API et aucune clé PSP dans le frontend ni dans le
  dépôt. Aucun fichier `.env` n'est créé pour le MVP.
- Mention « démo » visible sur chaque écran : bandeau site, prix, fiches
  produits et panier. Textes imposés : « Site de démonstration : aucun achat
  réel n'est possible sur cette page. » et, sur le panier, « Panier simulé :
  aucune commande ne sera envoyée. »
- Prix : valeurs de démonstration choisies librement par la tâche 5 (aucun
  montant réel n'a été fourni), toujours affichées avec la mention « Prix
  démo indicatif ». Jamais présentées comme des prix réels.
- Réseaux sociaux : placeholders démo non cliquables vers de vrais comptes
  (aucun lien externe dans l'application). Aucune fausse identité
  institutionnelle, aucune fausse équipe, aucun faux local.
- Photos : uniquement Unsplash, Pexels ou Wikimedia Commons, avec crédit
  conforme à la licence pour chaque fichier. Une photo sans entrée validée
  dans le registre (tâche 4) ne doit pas être intégrée.
- Juridiction Sénégal, gate juridique niveau 0 : la page « Mentions légales »
  est prévue dès le MVP avec des zones « informations de l'éditeur à
  compléter avant toute mise en production » (aucune information inventée,
  aucune rédaction juridique). La vérification niveau 0 est consignée dans le
  rapport de la tâche 7.
- Validation MVP : build reproductible (`npm ci` puis `npm run build`) et
  aperçu HTTP contrôlé avec Playwright sur trois viewports : mobile
  390x844, tablette 768x1024, desktop 1440x900.
- Aucun déploiement production, aucun achat (domaine, hébergement), aucune
  vidéo dans ce plan.
- `PROJET.md` et `STATE.json` restent la propriété de Mythos. Les exécutants
  ne les modifient pas. `docs/design-doc.md` n'est pas modifié.

## Review Focus

1. Un visiteur croit pouvoir acheter pour de vrai. Contrôle par les mentions
   démo imposées ci-dessus, vérifiées sur captures par la tâche 7.
2. Le panier devient incohérent quand on retire le dernier article (total
   erroné ou erreur d'affichage). La tâche 7 rejoue ajout puis retrait
   complet et vérifie un panier vide avec total démo à 0.
3. Le filtre du catalogue produit une liste vide sans explication. La tâche 5
   prévoit un état vide explicite, et la tâche 7 le rejoue.
4. Une photo est intégrée sans crédit de licence vérifiable. La tâche 4
   impose une correspondance exacte fichiers / registre, recoupée en tâche 7.
5. La navigation au clavier perd le focus lors d'un changement de vue, ou un
   viewport mobile masque le panier. La tâche 5 utilise les classes du design
   system prévoyant focus visible et lien d'évitement ; la tâche 7 contrôle
   au clavier sur les trois viewports.

---

## File structure

Squelette cible du projet (les tâches indiquent le propriétaire de chaque
fichier) :

```
boutique-sacs\
  PROJET.md                  (Mythos, inchangé par les exécutants)
  STATE.json                 (Mythos, inchangé par les exécutants)
  docs\
    design-doc.md            (strategie-produit, inchangé)
    plan.md                  (ce document)
    photos-licences.md       (tâche 4)
    design-system.md         (tâche 2)
    preview-mvp.md           (tâche 6)
    qa-mvp.md                (tâche 7)
  brand\                     (tâche 1)
  public\
    photos\                  (tâche 3)
    favicon.svg              (tâche 5, copie de brand\favicon.svg)
  src\
    main.tsx  App.tsx        (tâche 5)
    styles\                  (tâche 2, consommés en lecture par la tâche 5)
    data\products.ts         (tâche 5)
    context\CartContext.tsx  (tâche 5)
    components\              (tâche 5)
  package.json  package-lock.json  vite.config.ts  tsconfig*.json  index.html  .gitignore  README.md
  Livrables-Démos\           (créé seulement en tâche 7)
```

## Dépendances entre tâches

- T1 (identité) bloque T2. Le checkpoint concepts de `logo-design` est
  fusionné à l'approbation du design doc déjà obtenue : la direction
  « haut de gamme » est tranchée, aucun nouveau checkpoint n'est prévu.
- T2 (design system) bloque T5 (code). T2 consomme les tokens de T1.
- T3 (sélection photos) alimente T4 (registre). T4 bloque l'intégration des
  photos dans T5.
- T5 (frontend) nécessite T1 et T2 terminés, et T4 validé pour intégrer les
  photos. Aucune tâche de code frontend ne démarre avant l'identité et le
  design system livrés.
- T6 (preview devops) nécessite T5. La tâche 6 est l'outillage preview du
  brief : elle est exécutée avant la tâche 7 car la vérification a besoin de
  l'URL HTTP locale. Cet ordre d'exécution ne change aucun périmètre.
- T7 (vérification) nécessite T5 et T6, et relit T4.

---

### Task 1: Identité visuelle haut de gamme

**Propriétaire :** `architecture-design/logo-designer` (bâtiment 02).
Déléguée par Mythos après ce plan. Propriété du dossier `brand/` déjà
consignée dans `STATE.json`.

**Files:**
- Create: `brand/logo.svg`
- Create: `brand/logo-monochrome.svg`
- Create: `brand/favicon.svg`
- Create: `brand/tokens.json`
- Create: `brand/brand-guidelines.md`

**Interfaces:**
- Consumes : direction « haut de gamme » approuvée le 2026-12-12, nom
  `boutique-sacs`. Aucune approbation de concepts supplémentaire.
- Produces : `brand/tokens.json` (source de vérité des couleurs, typographies,
  espacements et rayons, avec les couples texte/fond utilisés et leurs
  contrastes), `brand/logo.svg` (version principale), `brand/brand-guidelines.md`
  (usage, zones de protection, tailles minimales, interdits). La tâche 2
  dérive ses variables CSS de `tokens.json` sans inventer d'autres valeurs.

- [ ] **Step 1 : Créer le logo et ses variantes dans `brand/`**

Direction haut de gamme : sobre, sans illustration de sac littérale attendue
comme obligation, lisible en petit (favicon) comme en en-tête. Livrer les
trois SVG listés ci-dessus.

- [ ] **Step 2 : Écrire `brand/tokens.json` et `brand/brand-guidelines.md`**

`tokens.json` contient au minimum : couleurs (fond papier, encre, accent,
accent secondaire, bordures), typographies (titres et texte, avec repli
système si aucune police externe n'est retenue : le MVP ne charge aucune
police distante), échelle d'espacement, rayons, largeurs maximales de
contenu. `brand-guidelines.md` consigne les contrastes mesurés des couples
texte/fond principaux.

- [ ] **Step 3 : Vérifier**

Run (depuis la racine, PowerShell) :
`python -m json.tool brand\tokens.json > $null; Get-ChildItem brand`
Expected : aucune erreur JSON, les 5 fichiers listés sont présents.

**Critère d'acceptation (traçabilité design doc) :** identité créée seulement
après approbation (décision permanente 5 de `PROJET.md`), direction haut de
gamme tranchée à l'approbation. Socle des critères 2 et 8 du design doc.

---

### Task 2: Design system

**Propriétaire :** `architecture-design/ui-ux-designer` (bâtiment 02).

**Files:**
- Create: `src/styles/tokens.css`
- Create: `src/styles/global.css`
- Create: `src/styles/components.css`
- Create: `docs/design-system.md`

**Interfaces:**
- Consumes : `brand/tokens.json` et `brand/brand-guidelines.md` (tâche 1).
- Produces : variables CSS nommées `--color-paper`, `--color-ink`,
  `--color-accent`, `--color-accent-2`, `--color-line`, `--font-display`,
  `--font-body`, `--space-1` à `--space-6`, `--radius-card`, `--radius-btn`,
  `--content-max` ; classes composants `.skip-link`, `.site-header`,
  `.demo-banner`, `.badge-demo`, `.price-demo`, `.btn-primary`, `.btn-ghost`,
  `.product-card`, `.product-grid`, `.catalog-filters`, `.cart-panel`,
  `.site-footer`, `.credits-list`, avec états (`:focus-visible`, survol,
  désactivé) et règles `prefers-reduced-motion`. Breakpoints documentés :
  mobile 390, tablette 768, desktop 1440.

- [ ] **Step 1 : Dériver `src/styles/tokens.css` de `brand/tokens.json`**

Chaque variable reprend la valeur du token correspondant. Aucune valeur
hors tokens, sauf le repli système de polices déjà écrit dans la tâche 1.

- [ ] **Step 2 : Écrire `global.css` et `components.css`**

Base sobre et haut de gamme cohérente avec l'identité : hiérarchie
typographique, boutons, cartes produits (ratio photo 4:3), bandeau démo
visible sans être agressif, panier, pied de page. Focus visible obligatoire,
contrastes repris de la tâche 1.

- [ ] **Step 3 : Documenter dans `docs/design-system.md`**

Liste des classes, usage de chaque composant, breakpoints, règles
d'accessibilité (cibles tactiles, focus, navigation au clavier, textes
alternatifs des photos produits), et consigne : la tâche 5 consomme ces
fichiers en lecture et ne les modifie pas sans retour à ce propriétaire.

- [ ] **Step 4 : Vérifier**

Run : `Select-String -Path src\styles\tokens.css -Pattern 'var\(--' -Quiet`
complété par une relecture croisée tokens.json / tokens.css.
Expected : variables présentes avec les noms convenus, aucun composant hors
liste introduit sans documentation.

**Critère d'acceptation :** socle des critères 2 (aperçu sans page blanche)
et 8 (responsive, clavier, contrastes) du design doc.

---

### Task 3: Recherche et sélection des photos libres de droits

**Propriétaire :** `architecture-design/ui-ux-designer` (bâtiment 02).

**Files:**
- Create: `public/photos/hero-boutique.jpg`
- Create: `public/photos/produit-01.jpg`
- Create: `public/photos/produit-02.jpg`
- Create: `public/photos/produit-03.jpg`
- Create: `public/photos/produit-04.jpg`
- Create: `public/photos/produit-05.jpg`
- Create: `public/photos/produit-06.jpg`
- Create: `public/photos/produit-07.jpg`
- Create: `public/photos/produit-08.jpg`

**Interfaces:**
- Consumes : ratios et traitements de la tâche 2 (cartes 4:3, hero large),
  sources autorisées : Unsplash, Pexels, Wikimedia Commons uniquement.
- Produces : 9 fichiers publiés sous les noms exacts ci-dessus (hero >= 1600 px
  de large, produits >= 1000 px de large ; si la source est dans un autre
  format, la conversion vers ces noms est faite ici et tracée en tâche 4).
  Le catalogue démo compte 8 produits, répartis en trois catégories de
  démonstration par silhouette (par exemple porté main, porté épaule,
  pochette) : aucune gamme réelle n'est affirmée, les fiches diront
  « Modèle démo ».

- [ ] **Step 1 : Sélectionner les 9 photos**

Hero sobre et haut de gamme, 8 visuels produits cohérents entre eux. Aucune
photo ne doit représenter une équipe, des locaux ou un produit réel de la
boutique, puisqu'il n'y a ni photo fournie ni produit réel.

- [ ] **Step 2 : Publier les fichiers sous les noms exacts**

Recadrer à 4:3 pour les produits si besoin, sans texte ajouté sur l'image.

- [ ] **Step 3 : Vérifier**

Run : `Get-ChildItem public\photos | Select-Object Name, Length`
Expected : exactement les 9 fichiers listés, tailles supérieures à 0.

**Critère d'acceptation :** entrées des critères 4 et 5 du design doc
(catalogue démo de 8 produits, sources libres autorisées seulement).

---

### Task 4: Registre licence et crédits photos

**Propriétaire :** `data-ia-documentation/tech-writer`, en exception bornée
et explicite hors des bâtiments actifs MVP (01, 02, 03, 05). Justification :
`PROJET.md` (décision permanente 4) attribue la propriété des licences à ce
spécialiste. L'activation est limitée à cette tâche unique ; elle n'ouvre
aucun autre livrable de ce bâtiment. Si Mythos refuse cette exception avant
l'exécution, la propriété du registre est transférée à
`architecture-design/ui-ux-designer` (tâche 3) et le présent plan est amendé
par Mythos sur ce seul point.

**Files:**
- Create: `docs/photos-licences.md`

**Interfaces:**
- Consumes : les 9 fichiers de la tâche 3.
- Produces : un tableau avec, pour chaque fichier : chemin local exact, page
  source (URL), auteur, licence exacte, crédit à afficher tel quel,
  modification éventuelle (conversion, recadrage). La tâche 5 affiche ces
  crédits mot pour mot via `src/components/PhotoCredits.tsx` (vue Crédits,
  accessible depuis le pied de page).

- [ ] **Step 1 : Renseigner le registre pour les 9 photos**

Une ligne par fichier, dans le même ordre que la tâche 3.

- [ ] **Step 2 : Vérifier**

Run : `(Select-String -Path docs\photos-licences.md -Pattern 'public/photos/').Count`
Expected : 9. Toute photo publiée sans ligne correspondante bloque la
tâche 5 pour cette photo.

**Critère d'acceptation :** critère 5 du design doc (100 % des photos avec
crédit conforme à la licence, vérifiable dans le livrable).

---

### Task 5: Implémentation frontend du MVP

**Propriétaire :** `developpement/frontend-web` (bâtiment 03), propriétaire
unique de tous les fichiers de cette tâche. Les fichiers de la tâche 2 sont
consommés en lecture seule.

**Files:**
- Create: `package.json`
- Create: `package-lock.json` (généré par npm, jamais édité à la main)
- Create: `.gitignore` (`node_modules/`, `dist/`, `.env`, `.env.*`)
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `tsconfig.app.json`
- Create: `tsconfig.node.json`
- Create: `index.html`
- Create: `src/vite-env.d.ts`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/data/products.ts`
- Create: `src/context/CartContext.tsx`
- Create: `src/components/Header.tsx`
- Create: `src/components/Footer.tsx`
- Create: `src/components/DemoBadge.tsx`
- Create: `src/components/ProductCard.tsx`
- Create: `src/components/Catalogue.tsx`
- Create: `src/components/ProductSheet.tsx`
- Create: `src/components/CartPanel.tsx`
- Create: `src/components/StaticPages.tsx`
- Create: `src/components/PhotoCredits.tsx`
- Create: `public/favicon.svg` (copie de `brand/favicon.svg`)
- Create: `README.md` (installation, `npm run dev`, `npm run build`,
  `npm run preview`, limites démo)

**Interfaces:**
- Consumes : tâches 1 (logo, favicon, tokens), 2 (classes et variables CSS),
  3 et 4 (photos et crédits, intégration seulement après validation de la
  tâche 4).
- Produces : `src/data/products.ts` exporte
  `type ProductDemo = { id: string; slug: string; nom: string; categorie: string; photo: string; creditKey: string; description: string; prixDemo: number; deviseDemo: "XOF" }`
  et `products: ProductDemo[]` (8 entrées alignées sur les photos de la tâche
  3, noms de type « Modèle démo 1 », prix démo librement choisis).
  `src/context/CartContext.tsx` expose
  `items: { productId: string; quantite: number }[]`, `ajouter(id)`,
  `retirer(id)`, `vider()`, `totalDemo: number`, en mémoire seulement (aucun
  stockage persistant, aucun appel réseau). `src/App.tsx` gère les vues
  `accueil | catalogue | produit | panier | apropos | mentions | credits`
  et déplace le focus sur le titre de la nouvelle vue à chaque navigation.
  Scripts npm imposés dans `package.json` : `dev` (`vite`), `build`
  (`tsc -b && vite build`), `preview`
  (`vite preview --host 127.0.0.1 --port 4173`). Dépendances limitées à
  `react` et `react-dom` en runtime ; `vite`, `@vitejs/plugin-react`,
  `typescript`, `@types/react`, `@types/react-dom` en développement.

- [ ] **Step 1 : Scaffold Vite + React + TypeScript à la racine**

Conserver tels quels `docs/`, `brand/`, `public/photos/`, `PROJET.md`,
`STATE.json`. Installer uniquement les dépendances listées ci-dessus.
Aucun fichier `.env`, aucun service externe.

- [ ] **Step 2 : Données démo (`src/data/products.ts`)**

8 produits démo avec `photo` pointant sur `/photos/produit-01.jpg` à
`/photos/produit-08.jpg` et `creditKey` reprenant la clé du registre (tâche
4). Chaque prix affiché sera précédé du badge démo et de la mention « Prix
démo indicatif ».

- [ ] **Step 3 : Panier simulé (`src/context/CartContext.tsx`)**

Ajout depuis la carte ou la fiche, retrait unitaire, vidage, total démo
calculé depuis `prixDemo`. Aucun bouton « payer » ni « commander » ; le
panneau affiche le texte imposé en Global Constraints, plus un rappel que les
prix sont des valeurs de démonstration.

- [ ] **Step 4 : Vues et composants**

`Header` (logo, navigation, bandeau démo avec le texte imposé), `Footer`
(liens internes vers mentions légales et crédits, réseaux sociaux en
placeholders non cliquables avec `aria-label` indiquant la démo), `Catalogue`
(filtre simple par catégorie démo avec état vide explicite « Aucun modèle
démo dans cette catégorie pour l'instant. »), `ProductSheet` (photo, nom
démo, description courte, prix démo étiqueté, ajout au panier), `CartPanel`,
`StaticPages` (à propos et contact placeholders assumés ; page Mentions
légales avec les zones « informations de l'éditeur à compléter avant toute
mise en production », sans contenu juridique rédigé ni identité inventée),
`PhotoCredits` (crédits du registre affichés mot pour mot). Navigation au
clavier, focus visible et responsive via les classes de la tâche 2.

- [ ] **Step 5 : Build de vérification**

Run : `npm run build`
Expected : succès, `dist/index.html` présent. Puis relecture rapide :
`rg -i "sk_live|pk_live|api_key|secret_key|paystack|stripe|checkout" src index.html`
Expected : aucun résultat. Les mots « paiement » ou « achat » n'apparaissent
que dans les mentions démo imposées.

**Critère d'acceptation :** critères 1 (commande de build livrée), 3
(parcours panier simulé), 4 (catalogue vers fiches, prix démo étiquetés), 6
(réseaux placeholder), 7 (aucun paiement ni clé), 8 (responsive et clavier
via design system), 9 (page mentions légales présente, niveau 0).

---

### Task 6: Preview local HTTP (devops)

**Propriétaire :** `devops-infra` (bâtiment 05, preview).

**Files:**
- Create: `docs/preview-mvp.md`

**Interfaces:**
- Consumes : build de la tâche 5 (`npm run build`).
- Produces : procédure reproductible d'aperçu local uniquement : URL
  `http://127.0.0.1:4173/`, commandes exactes depuis la racine
  (`npm ci`, `npm run build`, `npm run preview`), version de Node relevée
  (`node -v`), arrêt du serveur, et rappel : aucun déploiement production,
  aucun achat, aucun secret. C'est cette URL que la tâche 7 contrôle avec
  Playwright.

- [ ] **Step 1 : Écrire `docs/preview-mvp.md`**

Inclure la commande de contrôle PowerShell :
`(Invoke-WebRequest -UseBasicParsing http://127.0.0.1:4173/).StatusCode`
Expected : 200 pendant que le serveur tourne.

- [ ] **Step 2 : Vérifier de bout en bout**

Run : `npm ci; npm run build; npm run preview` (serveur en tâche de fond),
puis la commande de contrôle ci-dessus depuis un autre terminal.
Expected : build sans erreur, HTTP 200, puis serveur arrêté proprement.

**Critère d'acceptation :** critères 1 et 2 du design doc (build
reproductible, URL HTTP locale de démonstration).

---

### Task 7: Vérification allégée MVP et socle de livraison

**Propriétaire :** `qualite-securite` (vérification allégée MVP).

**Files:**
- Create: `docs/qa-mvp.md`
- Create: `Livrables-Démos/` (dossier créé par cette tâche seulement)
- Create: `Livrables-Démos/README-livrable.md`
- Create: `Livrables-Démos/captures/mobile-390-accueil.png`
- Create: `Livrables-Démos/captures/mobile-390-catalogue.png`
- Create: `Livrables-Démos/captures/mobile-390-produit.png`
- Create: `Livrables-Démos/captures/mobile-390-panier.png`
- Create: `Livrables-Démos/captures/tablette-768-accueil.png`
- Create: `Livrables-Démos/captures/tablette-768-catalogue.png`
- Create: `Livrables-Démos/captures/tablette-768-produit.png`
- Create: `Livrables-Démos/captures/tablette-768-panier.png`
- Create: `Livrables-Démos/captures/desktop-1440-accueil.png`
- Create: `Livrables-Démos/captures/desktop-1440-catalogue.png`
- Create: `Livrables-Démos/captures/desktop-1440-produit.png`
- Create: `Livrables-Démos/captures/desktop-1440-panier.png`

**Interfaces:**
- Consumes : build et URL de la tâche 6, registre de la tâche 4, code de la
  tâche 5.
- Produces : `docs/qa-mvp.md` (commandes exécutées, résultats observés,
  tableau critère 1 à 9 du design doc vers preuve, vérification niveau 0
  consignée) et les livrables officiels dans `Livrables-Démos/`. Les captures
  sont prises avec Playwright sur l'URL HTTP (jamais en `file://`), d'abord
  dans le dossier temporaire habituel, puis copiées dans
  `Livrables-Démos/captures/` (leur emplacement officiel de livraison).

- [ ] **Step 1 : Rebuild propre**

Run : `npm ci; npm run build`
Expected : succès depuis l'arbre de fichiers courant, `dist/` régénéré.

- [ ] **Step 2 : Contrôle Playwright HTTP**

Pour chaque viewport (390x844, 768x1024, 1440x900) : charger accueil,
catalogue, une fiche produit et le panier ; vérifier l'absence de page
blanche et la présence du bandeau démo ; jouer le parcours ajout au panier
depuis une fiche, retrait jusqu'au panier vide (total démo à 0) ; tester le
filtre sur une catégorie vide ; naviguer au clavier (focus visible après
changement de vue). Capturer les 12 images listées.

- [ ] **Step 3 : Contrôles statiques du socle**

Run :
`rg -i "sk_live|pk_live|api_key|secret_key|paystack|stripe" src index.html package.json`
Expected : aucun résultat.
Run : `rg -n "https?://" src`
Expected : aucun lien externe dans l'application (les URLs sources des
photos vivent uniquement dans `docs/photos-licences.md`).
Recoupement : 9 fichiers `public/photos/` contre 9 entrées du registre,
crédits affichés en vue Crédits.

- [ ] **Step 4 : Vérification juridique niveau 0 consignée**

Dans `docs/qa-mvp.md` : confirmer la présence de la page Mentions légales,
l'absence de paiement, de compte, de formulaire de données personnelles et
de vente réelle dans les parcours testés, et noter que les informations
d'éditeur restent « à compléter avant toute mise en production » (juridiction
Sénégal, aucun texte juridique rédigé dans ce MVP).

- [ ] **Step 5 : Livrables officiels**

Écrire `Livrables-Démos/README-livrable.md` (comment relancer l'aperçu,
limites démo, renvoi au registre de licences) et ranger les 12 captures.

**Critère d'acceptation :** les 9 critères du design doc, prouvés selon le
tableau ci-dessous. Socle de livraison MVP applicable seulement : la
check-list 17 complète de `PROJET.md` reste la cible d'un passage en
production réelle, pas du MVP.

---

## Couverture des critères du design doc

| Critère du design doc | Tâches | Preuve attendue |
|---|---|---|
| 1. Build reproductible sans erreur | 5, 6, 7 | `npm ci` puis `npm run build` réussis, consignés en tâches 6 et 7 |
| 2. Aperçu HTTP Playwright sans page blanche | 6, 7 | HTTP 200 sur `127.0.0.1:4173`, 12 captures |
| 3. Parcours panier simulé ajout/retrait complet | 5, 7 | rejeu Playwright, panier vide, total démo à 0, aucun envoi |
| 4. Catalogue vers fiches, prix démo étiquetés si affichés | 5, 7 | 8 fiches atteignables, badge « Prix démo indicatif » |
| 5. Photos 100 % libres autorisées et créditées | 3, 4, 7 | 9 fichiers contre 9 lignes de registre, vue Crédits |
| 6. Aucun vrai réseau social | 5, 7 | `rg "https?://" src` sans lien externe, placeholders au pied de page |
| 7. Aucun paiement ni clé dans le code | 5, 7 | recherches `rg` de la tâche 7 sans résultat |
| 8. Responsive et accessibilité clavier | 2, 5, 7 | captures 390 / 768 / 1440, parcours clavier en tâche 7 |
| 9. Mentions légales niveau 0 vérifiées | 5, 7 | page présente, vérification consignée en tâche 7, sans rédaction juridique |

## Choix de stack (tranché pour le MVP)

Vite + React + TypeScript + CSS natif (variables issues des tokens de
marque), données locales, panier en mémoire, build statique `dist/` servi en
HTTP local. Justification : le build est reproductible par le lockfile, les
composants couvrent catalogue, fiche et panier sans code dupliqué, la
vérification de types du build attrape les erreurs de contrat entre la tâche
5 et le design system, et l'aperçu reste un simple serveur HTTP local.

Écartés : HTML/CSS/JS vanilla (état du panier et navigation à écrire à la
main, aucun contrôle de types sur les contrats de données) ; tout framework
avec backend, routeur serveur ou base de données (hors périmètre :
aucun compte, aucune commande, aucun paiement) ; toute bibliothèque de
paiement ou d'interface (aucun besoin démo, surface d'attaque et de confusion
en plus).

## Risques et points ouverts (non bloquants pour Mythos)

- O1 (dépendance critique) : l'exception bornée `data-ia-documentation/tech-writer`
  pour la seule tâche 4 doit être activée par Mythos. Repli prévu si refus :
  transfert de propriété à `architecture-design/ui-ux-designer` avant le
  lancement de la tâche 4, avec amendement du plan par Mythos.
- O2 : la gamme réelle n'est toujours pas précisée. Le plan fige 8 modèles
  démo génériques par silhouette et des prix démo librement choisis,
  étiquetés comme tels. Un changement de gamme demandé par l'utilisateur
  s'appliquerait aux tâches 3 et 5 avant exécution, sans changer le
  périmètre.
- O3 : la version exacte de Node dépend de la machine d'exécution. La tâche 6
  consigne `node -v` avec la procédure ; le lockfile fige les dépendances.
- O4 : les informations d'éditeur des mentions légales sont absentes par
  construction (rien n'a été fourni). La page du MVP affiche des zones « à
  compléter » ; toute mise en production réelle exigera ces informations et
  une rédaction adaptée, hors MVP et hors gate niveau 0.

## Clôture

Après la tâche 7, Mythos relit le rapport de vérification, committe et pousse
le lot sur la branche `main` du dépôt privé existant, puis met à jour
`PROJET.md` et `STATE.json` (sa propriété). Aucun exécutant ne committe, ne
pousse, ne déploie ni n'achète quoi que ce soit dans ce plan.
