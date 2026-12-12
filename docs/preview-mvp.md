# Aperçu local MVP — boutique-sacs

> Tâche 6 du plan (`docs/plan.md`), bâtiment `devops-infra` en mode preview.
> Ce document décrit uniquement l'aperçu local du build statique. Aucun
> déploiement, aucun achat, aucun secret n'est concerné par cette procédure.

## Environnement constaté le 12/12/2026

| Élément | Valeur |
|---|---|
| Système | Windows, PowerShell |
| Node | v24.22.3 |
| npm | 11.19.1 |
| Vite | 8.4.2 |
| React / React DOM | 19.3.1 / 19.3.1 |
| TypeScript | 7.0.2 |
| `@vitejs/plugin-react` | 6.3.1 |
| Build servi | `dist/` (commit `0d903ae`), hash d'assets `index-Bzk9XyEh.js` / `index-jTlmzOX_.css` |

Risque O3 du plan : la version de Node dépend de la machine d'exécution. Elle
est relevée ici (v24.22.3) ; le lockfile fige les dépendances applicatives.

## Commandes depuis la racine du dépôt

```
cd C:\Users\biosa\Desktop\Code\boutique-sacs
npm ci
npm run build
npm run preview
```

- `npm ci` : installation reproductible depuis `package-lock.json`.
- `npm run build` : `tsc -b && vite build`, produit `dist/` (statique).
- `npm run preview` : `vite preview --host 127.0.0.1 --port 4173`.

URL de l'aperçu : **http://127.0.0.1:4173/**

Le serveur n'écoute que sur `127.0.0.1` ; il n'est pas joignable depuis le
réseau local ni depuis Internet.

## Démarrage détaché (Windows)

Depuis la racine du dépôt :

```powershell
Start-Process -FilePath 'C:\Program Files\nodejs\node.exe' `
  -ArgumentList 'node_modules\vite\bin\vite.js','preview','--host','127.0.0.1','--port','4173' `
  -WorkingDirectory 'C:\Users\biosa\Desktop\Code\boutique-sacs' `
  -WindowStyle Hidden
```

Équivalent en s'appuyant sur le script npm :

```powershell
Start-Process -FilePath 'npm.cmd' -ArgumentList 'run','preview' `
  -WorkingDirectory 'C:\Users\biosa\Desktop\Code\boutique-sacs' -WindowStyle Hidden
```

Un seul serveur d'aperçu peut tourner par projet : Vite refuse un second
démarrage (`vite:command-lock`, message « Found another Vite preview process
for this project »). Arrêter l'instance en cours avant d'en relancer une.

## Vérification HTTP du 12/12/2026

Serveur mesuré : PID 20768, écoute `127.0.0.1:4173`, build servi après
`npm ci` puis `npm run build` (hash d'assets identiques au build déjà committé,
donc build reproductible).

| Chemin | Code | Type | Taille mesurée |
|---|---|---|---|
| `/` | 200 | `text/html` | 773 octets |
| `/photos/hero-boutique.jpg` | 200 | `image/jpeg` | 493 109 octets |
| `/photos/produit-01.jpg` | 200 | `image/jpeg` | 255 454 octets |
| `/assets/index-Bzk9XyEh.js` | 200 | `text/javascript` | 241 801 octets |
| `/assets/index-jTlmzOX_.css` | 200 | `text/css` | 7 475 octets |
| `/favicon.svg` | 200 | `image/svg+xml` | 586 octets |
| `/catalogue` (route inconnue) | 200 | `text/html` | 773 octets (repli SPA) |

Commande de contrôle PowerShell :

```powershell
(Invoke-WebRequest -UseBasicParsing http://127.0.0.1:4173/).StatusCode
```

Attendu : `200` tant que le serveur tourne.

## Arrêt du serveur

Par PID (celui affiché par `netstat`) :

```powershell
Stop-Process -Id 20768 -Force
```

Repérage puis arrêt sans connaître le PID :

```powershell
Stop-Process -Id (netstat -ano | Select-String '127.0.0.1:4173.*LISTENING' | ForEach-Object { ($_ -split '\s+')[-1] }) -Force
```

Vérification que le port est libre :

```powershell
netstat -ano | findstr 4173
```

Aucune sortie : le port est libéré.

## Limites de cet aperçu

- **Repli SPA** : l'application est une page unique pilotée par état. Les
  routes inconnues (`/catalogue`, `/produit/...`, etc.) répondent 200 avec le
  même `index.html` ; ce n'est pas un routage serveur et cela ne doit pas être
  lu comme des URL partageables.
- **Pas de TLS** : trafic HTTP en clair, acceptable seulement sur `127.0.0.1`.
  Aucun HTTPS, aucune redirection, aucun HSTS à ce stade.
- **Usage local uniquement** : `vite preview` sert un build de démonstration,
  il ne remplace ni un hébergement ni un serveur de production (pas de cache,
  pas de compression négociée, pas de supervision).
- **Bundle sans secret** : le build ne contient aucune clé, aucun identifiant
  de paiement, aucun `.env`. Les seuls textes liés à l'achat sont les mentions
  démo imposées par le plan.
- **Serveur de développement et aperçu** : `npm run dev` sert les sources avec
  HMR ; seule la commande `npm run preview` reproduit le build livré.
- **Aucun déploiement** : ni domaine, ni hébergement, ni achat dans ce
  périmètre. Une mise en production réelle exigerait l'accord humain et la
  check-list 17 de `PROJET.md`, hors MVP.
