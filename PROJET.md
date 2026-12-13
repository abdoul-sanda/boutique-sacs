# Boutique Sacs — PROJET.md

Mémoire du projet relue en début de session et à l'Ordre 1. Aucune question
déjà tranchée ci-dessous ne doit être reposée.

## Identification

- Nom de dossier projet (provisoire, à confirmer à l'approbation) : `boutique-sacs`
- Chemin : `C:\Users\biosa\Desktop\Code\boutique-sacs\`
- Livrables officiels : `C:\Users\biosa\Desktop\Code\boutique-sacs\Livrables-Démos\`
- Nature : site e-commerce vitrine pour une boutique qui vend des sacs
- Objectif MVP : prototype sérieux et présentable, sans vente immédiate

## Mode retenu

- Mode : **MVP** (prototype / POC), choisi le 2026-12-12
- Gate allégée, gate juridique niveau 0 par défaut
- Bâtiments actifs limités en MVP : 01 allégé (stratégie), 02, 03 et 05 (preview)
- Validation MVP visée : build reproductible + aperçu HTTP vérifié (Playwright)
- `STANDARD` complet et sa checklist 17 restent la cible si le projet passe en production réelle

## Juridiction

- Juridiction : **Sénégal**
- Confirmée le : 2026-12-12 (gate de qualification, réponse utilisateur)
- Ordre proposé rappelé à l'utilisateur : Sénégal, UEMOA, BCEAO, Bénin, Afrique de l'Ouest
- Ne pas reposer cette question pour ce projet.

## Gate de qualification (réponses du 2026-12-12)

- Q1 Monétisation / sérieux : **site sérieux sans vente immédiate**
- Q2 Paiements : **aucun paiement réel pour l'instant** (ni Mobile Money, ni carte)
- Q3 Réseaux sociaux / institution : **démo / placeholder**, aucun vrai compte
- Q4 Photos : **photos libres de droits autorisées** (Unsplash, Pexels, Wikimedia
  Commons), à créditer selon licence ; aucune photo personnelle fournie
- Logo : **pas de logo — identité à créer**, seulement après approbation humaine
  du design doc, via `architecture-design/logo-designer`
- Panel Shark : **refusé** par l'utilisateur (« Non, passer directement »), ne pas relancer
- Founder : **refusé** par l'utilisateur (« Non, poursuivre directement »), ne pas relancer

## Gate juridique

- Niveau retenu en MVP : **0** (contrôle minimal, défaut MVP)
- Déclencheur : aucun pour l'instant — pas de paiement, pas de compte utilisateur,
  pas de vente réelle, pas de donnée personnelle annoncée
- Conséquence niveau 0 : une seule vérification (obligation de mentions légales
  au Sénégal) au moment de l'intégration ; aucune rédaction juridique mobilisée
  tant qu'aucun déclencheur niveau 1 ou 2 n'apparaît
- Si le projet bascule en vente réelle, paiements ou comptes : remonter le niveau
  de gate avant tout code concerné (juridiction Sénégal déjà acquise)

## Décisions permanentes

1. Aucun code, scaffold ou installation avant approbation humaine du design doc (Ordre 1).
2. Aucun paiement réel, aucune clé PSP, aucun secret dans le frontend.
3. Réseaux sociaux en placeholder assumé ; aucune fausse identité institutionnelle.
4. Photos : uniquement libres de droits, créditées par `data-ia-documentation/tech-writer`
   (propriété licence) avec intégration `architecture-design/ui-ux-designer` +
   `developpement/frontend-web` aux étapes suivantes. Jamais de fausse photo
   d'équipe, de locaux ou de produits réels présentée comme réelle.
5. Logo à créer après approbation uniquement ; le checkpoint concepts du skill
   `logo-design` est fusionné avec l'approbation du design doc.
6. Dépôt GitHub privé : accord explicite obtenu le 2026-12-12. Dépôt créé :
   `https://github.com/abdoul-sanda/boutique-sacs` (privé, remote `origin`),
   premier commit `e385b87` poussé sur `main`. Commits ensuite par changement
   lié, aucun secret dans le dépôt.
7. Ordre 6 vidéo : seulement dès qu'une cible visuelle réelle vérifiable existe.
8. Approbation Ordre 1 (2026-12-12) : approche A approuvée telle quelle
   (catalogue vitrine, fiches démo, panier simulé sans checkout).
9. Nom conservé : `boutique-sacs`.
10. Prix indicatifs démo autorisés sur les fiches, étiquetés démo. Aucun
    montant réel n'a été fourni : les prix affichés seront des valeurs de
    démonstration assumées, jamais présentées comme des prix réels confirmés.
11. Ton visuel retenu : **haut de gamme**. L'identité (logo) sera créée après
    le plan, via `architecture-design/logo-designer`, dans cette direction.
12. Plan Ordre 2 (`docs/plan.md`, 7 tâches) vérifié le 2026-12-12. L'exception
    `tech-writer` pour la tâche 4 (registre photos) est refusée : hors
    périmètre MVP (bâtiments 01 allégé, 02, 03, 05). Le repli du plan
    s'applique : `architecture-design/ui-ux-designer` tiendra le registre
    licence/crédits. La gamme n'est pas précisée : 8 modèles démo génériques
    et prix démo étiquetés, modifiables avant les tâches 3 et 5 sur demande.
13. Identité T1 livrée et vérifiée le 2026-12-12 (`brand/` : logo, monochrome,
    favicon, `tokens.json`, guidelines ; contrastes AA/AAA recalculés).
    Écart de provenance consigné : les 4 premiers fichiers datent du premier
    lancement du lead `architecture-design`, interrompu par une erreur
    fournisseur ; la délégation à `logo-designer` n'est pas retraçable et le
    lead du retry n'a pas pu la rejouer depuis sa session. Le retry a audité
    le kit et créé les guidelines. Mythos a vérifié sur disque (JSON valide,
    SVG valides, tailles) et accepté le kit sans régénération.
14. Réparation `tool_choice` (2026-12-12, à la demande de l'utilisateur) :
    le modèle par défaut (Muse Ember free, provider `opencode`) rejette les
    valeurs `tool_choice` forcées envoyées par OpenCode à certaines étapes
    des sous-agents (17 erreurs au log du 10 au 12 décembre, sessions
    boutique-sacs et autres). Test 1 : pin `google/gemma-4-31b-it` sur
    `ui-ux-designer` seul, échec immédiat « API key not valid » — la clé du
    provider `google` est invalide sur cette machine (même erreur les
    24 novembre et 10 décembre sur d'autres sessions). Test 2 : pin
    `opencode/deepseek-v4.1-flash-free` sur `ui-ux-designer` seul (ligne
    `model:` du frontmatter), session terminée normalement sans erreur
    `tool_choice` (limite `steps: 18` atteinte pendant le repérage photos,
    rapport honnête rendu). Pin conservé sur cet agent seul ; les autres
    agents restent sur le modèle par défaut. Réparer l'authentification
    Google reste une action utilisateur optionnelle (clé jamais collée en
    chat).
15. Tâche 5 terminée malgré la mort de session (2026-12-12) : la session
    `developpement/frontend-web` (non épinglée, modèle par défaut) a été
    tuée par l'erreur `tool_choice` après le build, même patron que les
    tâches 1 et 2. Travail accepté sur vérification disque par Mythos :
    build relancé vert (`tsc -b && vite build`, 30 modules), aperçu HTTP 200
    contrôlé puis arrêté, éléments exigés présents (bandeau démo, prix
    démo, panier simulé, page 404, crédits footer, 8 produits
    `produit-01`..`08`). Node v24.22.3, npm 11.19.1. Extension du pin :
    approuvée par l'utilisateur et appliquée (décision 16). Rapport complet
    de la tâche 5 reçu ensuite (parcours Playwright rejoué par l'agent,
    0 erreur console ; viewport 768 px laissé à la tâche 7).
16. Correctif `tool_choice` généralisé (2026-12-12, approuvé par
    l'utilisateur) : pin `model: opencode/deepseek-v4.1-flash-free` inséré
    après la ligne `steps:` dans les 83 fichiers agents des neuf bâtiments
    Mythos (82 nouveaux + `ui-ux-designer` déjà épinglé), sauvegarde
    préalable dans `AppData\Local\Temp\opencode\agents-backup-20261212\`
    (83 fichiers, restauration possible). Vérifié par Mythos : exactement
    un pin par fichier, frontmatters intacts. Cause racine : le modèle par
    défaut (Muse Ember free) rejette les valeurs `tool_choice` forcées
    qu'OpenCode envoie à certaines étapes des sous-agents (19 erreurs au
    log) ; DeepSeek les accepte. Agents hors Mythos (Sanda, Build,
    Corneille…) inchangés. Preuve attendue : tâche 6 sans erreur
    `tool_choice`.
17. Quotas gratuits épuisés, branche qualité réépinglée (2026-12-12) :
    `deepseek-v4.1-flash-free`, `mimo-v2.6-flash-free`,
    `flint-v1.1-free` et `hy4-flash-free` épuisés (journal OpenCode et
    sondes minimales). La branche `qualite-securite` (lead +
    `devsecops`, `code-reviewer`, `qa-automation` = 4 fichiers) est
    réépinglée sur `opencode/subq-savant-1.4-free` après sonde lecture
    réussie ; `architecture-design/video-preview` réépinglé de même
    avant l'Ordre 6. Les autres agents Mythos restent sur DeepSeek,
    quota mort constaté : à réépingler au besoin avant tout usage.
    Mythos ne peut pas appeler un spécialiste en direct (permission
    `subagent` : neuf leads + `video-preview` uniquement).
18. Tâche 7 terminée (2026-12-12) : contrôles C1–C6 PASS dans
    `Livrables-Démos/proofs-securite.txt` (C4 confirmée par le lead
    après épuisement d'étapes de `devsecops`), preuves de contenu PASS,
    12 captures dans `Livrables-Démos/captures/` vérifiées sur disque
    par Mythos (dont `accueil-1440.png` relu visuellement), panier plein
    vérifié dans le DOM (« Modèle démo 1 », 45 000 F CFA démo). Réserves
    consignées : item 15 provisoire selon le lead (confirmation
    `developpement`/`devops-infra/cicd` à faire avant tout passage en
    STANDARD) ; captures en viewport, non pleine page ; fiche produit
    sans URL directe (`#modele-demo-1` → 404, accès par clic catalogue) ;
    panier simulé non persistant ; les trois spécialistes qualité sont
    morts d'étapes à chaque manche, le lead a produit lui-même (repli
    prévu au brief).
19. Incident de config devops-infra restauré (2026-12-13) : un script de
    réépinglage de modèle a tronqué à 0 octet les trois fichiers
    `agents/devops-infra.md`, `agents/devops-infra/cicd.md` et
    `agents/devops-infra/cloud-infra.md` (ouverture en écriture avant
    relecture dans la même expression). Contenu intégral restauré depuis
    la sauvegarde `agents-backup-20261212` et vérifié sur disque
    (7 738 / 5 972 / 5 859 octets), épingle `opencode/subq-savant-1.4-free`
    posée aux trois fichiers et aux quatre sous-agents de profondeur 3 de
    la branche (7 fichiers au total). Leçon consignée : tout script
    d'édition relit toujours le fichier en entier avant d'écrire ; jamais
    d'ouverture en écriture dans la même expression qu'une lecture.
20. Publication GitHub Pages préparée (2026-12-13, à la demande) :
    `base: "./"` dans `vite.config.ts`, workflow
    `.github/workflows/deploy.yml` (build puis artefact `dist/` servi à la
    racine : `dist/index.html` est le bon fichier index, en un clic après
    Settings → Pages → Source : GitHub Actions), mode d'emploi dans
    `docs/github-pages.md`. Build vert revérifié, assets relatifs prouvés
    dans `dist/index.html`, site ouvert dans le navigateur via Playwright
    sur l'aperçu local (HTTP 200). L'activation de Pages n'a pas été
    effectuée : publication externe, accord explicite requis (règle 9).
21. Alignement du site sur la configuration courante de Mythos
    (2026-12-13, à la demande) : le wording visible « démo, démonstration,
    simulé » a été retiré du frontend (titres et metas, bandeau et badge
    supprimés, prix affichés seuls, panier présenté normalement sans bouton
    de commande, modèles renommés « Modèle 1 » à « Modèle 8 », alt neutres).
    Les zones « À compléter » des pages légales sont conservées. Motion
    design ajouté en CSS/React natif sans nouvelle dépendance, sur les
    patterns Magic UI imposés par la configuration Mythos : entrées de vues
    et du hero, révélation au scroll (`src/hooks/useReveal.ts`), survol des
    cartes, retour visuel du compteur panier et de l'ajout, avec bloc
    `prefers-reduced-motion` neutralisant les animations. Fonctionnement
    inchangé : aucun achat réel, aucun paiement, aucun compte. Vérifié par
    Mythos : build vert (32 modules), grep visible propre hors identifiants
    internes et commentaires CSS, site rouvert dans le navigateur via
    Playwright (titre « Boutique-sacs — Maroquinerie », HTTP 200 sur
    l'aperçu local).
22. GitHub Pages activé, dépôt rendu public (2026-12-13, accords explicites
    successifs) : le scope `workflow` a été ajouté à l'accès `gh` après
    validation par l'utilisateur dans le navigateur, le commit du workflow
    (`f1e6423`) a été poussé, le dépôt a été rendu public (Pages gratuit
    l'exige : refus initial en privé, HTTP 422 « plan does not support
    GitHub Pages »), Pages activé en source GitHub Actions et workflow
    `49086416825` terminé en succès (build, artefact `dist/`, déploiement).
    Site public vérifié : https://abdoul-sanda.github.io/boutique-sacs/
    → HTTP 200, titre « Boutique-sacs — Maroquinerie », rendu confirmé dans
    le navigateur via Playwright. Défaut détecté à cette occasion : les
    chemins photos absolus (`/photos/...`) donnent des 404 sous le
    sous-chemin Pages ; correction confiée à `developpement/frontend-web`
    (lot en cours à la consignation), redéploiement à relancer après
    vérification disque.
23. **Crédits photos retirés du frontend visible, motion renforcée, icônes
    Lucide (2026-12-13, demande utilisateur)** : la licence Pexels
    n'impose pas d'attribution visible ; conformément à la règle
    permanente, aucun crédit ne s'affiche à l'écran. Supprimés : vue
    `#credits` (résout vers la 404), composant `PhotoCredits`, lien et
    bloc de crédits du footer, paragraphe de crédit de la fiche produit,
    renvoi dans les mentions, règles `.credits-list`. La traçabilité
    reste interne : `docs/photos-licences.md` et les données de crédit
    de `src/data/products.ts`, non rendues. Motion renforcée dans
    `motion.css` (entrée de vue 240 ms, stagger hero 500 ms, révélation
    au scroll étendue au-delà des cartes, survols photo/carte/boutons,
    soulignement animé de la navigation, pop du compteur panier), le
    bloc `prefers-reduced-motion` couvrant tous les effets. Icônes
    `lucide-react` 1.91.0 (`ShoppingBag`, `ArrowRight`, `ArrowLeft`,
    `Plus`, taille 18, libellés texte conservés) ; Instagram/Facebook
    absents de cette version (icônes de marque retirées), les sociaux
    restent en texte. Écart d'exécution : le spécialiste a épuisé ses
    étapes, le lead `developpement` a terminé le lot. Docs internes
    (`docs/design-system.md`, `docs/plan.md`, ligne 3 de
    `docs/photos-licences.md`) parlent encore de l'ancien affichage :
    ce fichier fait foi, alignement des docs à leur prochaine retouche.

## Jalons

- 2026-12-12 — Ordre 1 lancé : gate posée et répondue, mode MVP, juridiction Sénégal.
- 2026-12-12 — Design doc Ordre 1 produit par `strategie-produit` dans
  `docs\design-doc.md` (13 488 octets, 266 lignes, vérifié par Mythos).
  Recommandation : approche A (catalogue vitrine, fiches démo, panier simulé
  sans checkout). Aucun code écrit.
- 2026-12-12 — Approbation humaine : approche A telle quelle, nom
  `boutique-sacs` conservé, prix indicatifs démo autorisés, ton haut de gamme,
  dépôt GitHub privé autorisé puis créé et poussé (`e385b87` sur `main`).
- 2026-12-12 — Ordre 2 : plan `docs/plan.md` produit et vérifié (7 tâches,
  stack Vite + React + TypeScript, build statique).
- 2026-12-12 — Tâche 1 terminée : identité `brand/` vérifiée sur disque
  (voir décision permanente 13 pour l'écart de provenance).
- 2026-12-12 — Tâche 2 terminée : design system vérifié sur disque et
  committé (`301476e`, `docs/design-system.md` + `src/styles/*.css`).
- 2026-12-12 — Réparation modèle de `ui-ux-designer` (voir décision 14).
- 2026-12-12 — Tâche 3 terminée : 9 photos Pexels dans `public/photos/`
  (hero 2400×1800 intact, 8 produits 2000×1500 en 4:3 ; méthode v7 :
  recadrage serré sur le sujet + bandes latérales de fond réel mesuré au
  bord, aucun sujet dupliqué — vérifié visuellement par Mythos sur planche
  contact ; légers raccords de teinte en zoom sur produit-06 à 08).
  Crédits vérifiés fichier par fichier dans `candidates.json` : MiM Fathi
  ×1 (hero), Muneeb Malhotra ×6, Valentin Ivantsov ×2, Pexels License.
  Unsplash bloqué par anti-bot, Wikimedia écarté (sacs de marque).
- 2026-12-12 — Tâche 4 terminée : registre `docs/photos-licences.md`
  vérifié sur disque (9 lignes, URLs sources complètes, auteurs et crédits
  concordants avec `candidates.json`, comptage `public/photos/` = 9).
- 2026-12-12 — Tâche 5 terminée : frontend Vite + React + TS construit,
  build vert vérifié par Mythos (voir décision 15), `dist/` généré.
- 2026-12-12 — Tâche 6 terminée : aperçu local HTTP vérifié sur disque par
  Mythos (`docs/preview-mvp.md`, procédure de reconstruction complète ;
  serveur `vite preview` PID 20768 laissé en écoute sur 127.0.0.1:4173,
  `/` → 200 ; Node v24.22.3, npm 11.19.1, 25 paquets, 0 vulnérabilité).
  Première session T6 crue annulée puis complétée avec écart (son brief
  interdisait `docs/`) ; relance unique complète, sans `tool_choice` grâce
  au correctif global (décision 16).
- 2026-12-12 — Tâche 7 terminée : `Livrables-Démos/` complet sur disque
  (`proofs-securite.txt`, `proofs-contenu.txt`, `verification-mvp.md`,
  `README-livrable.md`, 12 captures PNG), vérifié par Mythos
  (voir décision 18).
- 2026-12-13 — Ordre 6 terminé : 3 vidéos produites par
  `architecture-design/video-preview` (skill `brag-slim`) dans
  `Livrables-Démos/`, tailles vérifiées sur disque par Mythos :
  `brag-cinema-1920x1080.mp4` (3 260 768 octets, 20,00 s, 600 frames),
  `brag-social-vertical-1080x1920.mp4` (1 405 435 octets, 20,00 s),
  `brag-highlights-square-1080x1080.mp4` (1 299 737 octets, 20,00 s).
  Rendu réel à partir des CSS, du logo et des photos du projet, sur la cible
  locale vérifiée (127.0.0.1:4173, HTTP 200) ; chaque MP4 a été re-décodé et
  comparé aux frames source par l'agent. Écart consigné : le rendu passe par
  des pages miroir alimentées par les assets réels plutôt que par l'animation
  directe du markup servi ; les artefacts annexes (plans, posters, audio,
  scripts) sont restés dans le dossier temporaire hors projet, conformément
  au scope. Aucune publication effectuée. Mode MVP livré ; tout passage en
  production exigerait un basculement STANDARD avec accord humain.
- 2026-12-13 — Lot GitHub Pages prêt (voir décisions 19 et 20) :
  `vite.config.ts` (`base: "./"`), `.github/workflows/deploy.yml`,
  `docs/github-pages.md` vérifiés sur disque par Mythos (tailles
  conformes au rapport : 150 / 919 / 1 062 octets) ; aperçu local
  relancé (`npm run preview`, 127.0.0.1:4173, HTTP 200) et site ouvert
  dans le navigateur via Playwright (titre « Boutique-sacs — Site
  vitrine de démonstration », contenu rendu complet). Activation
  Pages en attente d'accord explicite.
- 2026-12-13 — Site réaligné sur la configuration Mythos (voir décision 21) :
  wording démo retiré du visible, motion design ajouté, build vert revérifié
  et site rouvert dans le navigateur via Playwright. Lot committé et poussé
  sans le commit workflow local (scope `workflow` toujours en attente côté
  GitHub, décision 20).
- 2026-12-13 — GitHub Pages en ligne (voir décision 22) : dépôt public,
  Pages activé, workflow `49086416825` en succès, site vérifié en HTTP 200
  sur l'adresse publique et dans le navigateur. Correction des chemins
  photos sous sous-chemin en cours chez `developpement`.
- 2026-12-13 — Correction photos terminée : commit `4e7904b` poussé, run
  `49086650703` en succès, photos publiques en HTTP 200, console du
  navigateur propre à froid (0 erreur, ancienne erreur = cache du
  navigateur). Dépôt public, GitHub Pages actif, chaque push sur `main`
  redéploie automatiquement.
- 2026-12-13 — Crédits visibles retirés, motion renforcée, icônes Lucide
  (voir décision 23) : build vert revérifié par Mythos sur disque
  (2229 modules), grep des crédits visibles à 0 dans `src/`, lot
  committé et poussé, redéploiement Pages automatique.
