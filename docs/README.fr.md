<p align="center">
  <img src="../app-icon.png" alt="ProxyGuard" width="128" />
</p>

<p align="center">
  <a href="README.en.md">English</a> ·
  <a href="../README.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.tr.md">Türkçe</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.vi.md">Tiếng Việt</a> ·
  <a href="README.th.md">ไทย</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.uk.md">Українська</a> ·
  <a href="README.pl.md">Polski</a> ·
  <a href="README.pt-BR.md">Português (Brasil)</a> ·
  <a href="README.ar.md">العربية</a> ·
  <a href="README.fa.md">فارسی</a> ·
  <a href="README.id.md">Bahasa Indonesia</a> ·
  <a href="README.it.md">Italiano</a> ·
  <a href="README.el.md">Ελληνικά</a> ·
  <a href="README.ml.md">മലയാളം</a> ·
  <a href="README.ur-ROM.md">Roman Urdu</a> ·
  <a href="README.ro.md">Română</a> ·
  <a href="README.bg.md">Български</a>
</p>

<p align="center">
  <a href="https://github.com/bliessKX/proxyguard/releases"><img src="https://img.shields.io/github/v/release/bliessKX/proxyguard?style=flat-square" alt="Latest release" /></a>
  <img src="https://img.shields.io/github/stars/bliessKX/proxyguard?style=flat-square" alt="Stars" />
  <img src="https://img.shields.io/badge/platform-Windows-0078D6?style=flat-square&logo=windows" alt="Platform: Windows" />
  <img src="https://img.shields.io/badge/stack-Tauri%202%20%7C%20Rust%20%7C%20React-orange?style=flat-square" alt="Tech stack" />
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="License: MIT" />
</p>

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

# ProxyGuard

**Garde-corps réseau au niveau du programme lorsque les sorties sont anormales. **

ProxyGuard est un démon de bureau Windows. Il détecte en permanence le pays d'exportation du réseau public local. Une fois qu'il constate que l'exportation n'est pas dans la plage autorisée (généralement en raison d'une déconnexion VPN ou d'un échec de détection), il écrit immédiatement les règles de blocage sortant du pare-feu Windows pour le programme cible spécifié et affiche une invite ; une fois l'exportation restaurée, les règles sont automatiquement révoquées et le programme est reconnecté à Internet.

`codex.exe` et `claude.exe` sont protégés par défaut. À partir de la version 0.5.0, n'importe quel `.exe` peut être ajouté et un « démarrage par cohérence de fuseau horaire » est fourni ; à partir de la version 0.5.1, les mises à jour automatiques avec vérification de signature sont prises en charge.

> [!IMPORTANT]
> Il s'agit d'un garde-corps fermé en cas de défaillance **au niveau du programme**, et non d'un commutateur au niveau du noyau sans fuite. L'intervalle de détection est de 5 secondes, l'écriture des règles prend du temps et les connexions établies ne peuvent pas être interrompues immédiatement. Veuillez lire les limites connues avant utilisation.

---

## Fonctionnalités

- **Quitter la surveillance et le blocage automatique** — Détectez l'adresse IP d'exportation du réseau public toutes les 5 secondes et interrogez le pays uniquement lorsque l'adresse IP change. Si l'exportation ne provient pas d'un pays autorisé ou ne peut pas être confirmée deux fois de suite, elle sera traitée comme un échec et le programme cible sera bloqué.
- **Règles de pare-feu au niveau du programme** - Écrivez des règles de blocage sortant pour `codex.exe`, `claude.exe` et les programmes facultatifs en fonction du chemin du fichier exécutable ; supprimez-les automatiquement une fois l'exportation restaurée pour éviter une déconnexion réseau « à taille unique ».
- **Programme cible auto-sélectionné** - Ajoutez n'importe quel `.exe` via le sélecteur de fichiers, la liste des processus en cours d'exécution ou la saisie manuelle. Chaque programme peut commuter indépendamment "Bloquer lors de la déconnexion" et "Démarrage du camouflage du fuseau horaire".
- **Démarrage cohérent avec le fuseau horaire** — Une fois la sortie stable, lors du démarrage du programme cible via ProxyGuard, seule la variable d'environnement `TZ` est définie pour son processus enfant, de sorte que le fuseau horaire local soit cohérent avec l'emplacement de l'adresse IP de sortie. Ne modifie pas le fuseau horaire du système, n'injecte pas de DLL et ne réécrit pas le trafic réseau.
- **Faible interférence permanente** — Autorisation UAC unique lors de l'installation, exécutée en arrière-plan par la tâche planifiée disposant du privilège le plus élevé ; fermer la fenêtre la cache simplement dans le bac.
- **Mise à jour automatique de la signature** — Commencez à vérifier silencieusement les versions de GitHub. Une fois une nouvelle version trouvée, téléchargez, vérifiez, installez et redémarrez en un seul clic ; garder fermé pendant la mise à niveau.

## Démarrage rapide

### 1.Installation

Téléchargez `ProxyGuard_0.5.1_x64-setup.exe` depuis [Releases](https://github.com/bliessKX/proxyguard/releases/latest) et exécutez-le, cliquez sur « Oui » dans la fenêtre contextuelle UAC. Il s'agit de la seule autorisation d'administrateur requise pour écrire des règles de pare-feu et enregistrer les tâches planifiées à démarrage automatique.

Une fois l'installation terminée, le processus démon s'exécute automatiquement et l'icône de la barre d'état est permanente.

> Utilisateurs qui ont installé la version 0.5.0 : 0.5.0 **n'a pas de programme de mise à jour intégré**, veuillez installer la version 0.5.1 manuellement une fois, puis elle sera automatiquement mise à jour. La désinstallation de l'ancienne version ne perdra pas la configuration (`guard.json` se trouve dans AppData).

### 2. Définir les pays d'exportation autorisés

Sélectionnez « Pays d'exportation autorisés » dans le panneau (par défaut `US`). Si l’adresse IP de sortie ne figure pas dans cette liste, elle est considérée comme une exception.

### 3. Enregistrez le programme cible

Une fois que vous démarrez Codex ou Claude, les chemins des programmes seront automatiquement enregistrés, puis les règles de blocage prendront effet même s'ils ne sont pas en cours d'exécution.

Lorsque vous devez protéger d'autres programmes, dans le panneau « Programme cible » :

- Cliquez sur **Parcourir...** pour sélectionner exe ;
- Ou cliquez sur **Sélectionner parmi les processus en cours**, filtrez et cliquez ;
- Ou saisissez directement le chemin complet et appuyez sur Entrée.

Chaque programme optionnel peut être paramétré indépendamment :

| changer | fonction |
| --- | --- |
| Bloquer lorsque le réseau est déconnecté | Écrivez la règle de blocage sortant du pare-feu lorsque l'exportation ne provient pas d'un pays autorisé (ou ne peut pas être confirmée) ; il sera automatiquement supprimé après la récupération. La désactivation du commutateur ou la suppression du programme révoque immédiatement ses règles. |
| Lancement de la mascarade du fuseau horaire | Permet de lancer le programme avec le fuseau horaire de sortie via ProxyGuard. |

Les `codex.exe` / `claude.exe` intégrés sont toujours bloqués et ne peuvent pas être supprimés. Le chemin doit être un chemin absolu existant `.exe` et ne peut pas contenir de caractères tels que `" % & | < > ^ !` qui endommageraient la ligne de commande.

### 4. (Facultatif) Démarrez le programme avec le fuseau horaire de sortie

Une fois la détermination de la stabilité de l'exportation réussie, le panneau affiche « Camouflage de fuseau horaire prêt ». A ce moment, le bouton « Démarrer avec xxx » peut être utilisé pour démarrer le programme cible. Voir le principe de fonctionnement pour plus de détails.

## Principe de fonctionnement

**Détermination des exportations. ** Demandez `api.ipify.org` toutes les 5 secondes pour obtenir l'adresse IP publique ; demandez uniquement à `ipwho.is` d'interroger le pays et le fuseau horaire IANA lorsque l'adresse IP change. Lorsque le pays d'exportation ne figure pas dans la liste autorisée ou que la requête échoue deux fois de suite, les règles de blocage sortant du pare-feu Windows sont immédiatement écrites pour le programme cible ; les règles sont automatiquement effacées après la récupération. GeoIP est une attribution de base de données, pas la même chose qu'un emplacement physique.

**Stabilité des exportations. ** La cohérence des fuseaux horaires n'est activée qu'après que l'adresse IP d'exportation du même pays autorisé est détectée trois fois de suite. Le décompte est réinitialisé lorsque la sortie est en dehors de la plage autorisée, que la détection échoue ou que l'adresse IP change.

** Cohérence des fuseaux horaires activée. ** Lors du démarrage du programme cible via ProxyGuard, définissez uniquement la variable d'environnement `TZ` pour le sous-processus, et la valeur est le fuseau horaire où se trouve l'adresse IP de sortie (`timezone.id` de `ipwho.is` ; si elle est manquante, elle reviendra au fuseau horaire principal du pays, tel que US → `America/New_York`). Le démon s'exécute avec les privilèges les plus élevés, donc le programme cible est démarré avec `runas /trustlevel:0x20000` (droits d'utilisateur de base) et n'héritera pas des droits d'administrateur ; il ne reviendra pas silencieusement au démarrage privilégié en cas d'échec. Les programmes qui ont été démarrés après les modifications IP ne seront pas modifiés passivement et la liste sera marquée « La sortie a changé et doit être redémarrée ».

**Cycle de vie. ** La fermeture de la fenêtre la cache simplement dans la barre d'état et le démon continue de s'exécuter. "Quitter" le plateau arrêtera la protection, mais les règles de blocage écrites seront conservées jusqu'à ce que la redétermination soit lancée la prochaine fois. Lors de la désinstallation, le programme d'installation supprime d'abord toutes les règles de pare-feu créées par ce programme, puis supprime les tâches planifiées.

## Mise à jour automatique

À partir de la version 0.5.1, l'application vérifie silencieusement les mises à jour au démarrage et vous pouvez également cliquer manuellement sur « Rechercher les mises à jour » en haut du panneau. Après avoir découvert la nouvelle version, cliquez sur « Mettre à jour maintenant » pour terminer automatiquement le téléchargement, la vérification de la signature, l'installation et le redémarrage.

- Source de mise à jour : `https://github.com/bliessKX/proxyguard/releases/latest/download/latest.json`
- Utilisez la vérification de signature minisign du programme de mise à jour Tauri, la clé publique est construite en `src-tauri/tauri.conf.json`.
- L'installation de la mise à jour est déclenchée par le processus démon élevé, le hook NSIS sera reconstruit et la tâche planifiée sera démarrée immédiatement ; les règles du pare-feu resteront intactes (fermées en cas d'échec) pendant la mise à niveau et la fenêtre « désinstallé mais non protégé » ne sera pas laissée.

Le responsable publie une nouvelle version : modifiez de manière synchrone les trois numéros de version de `package.json`, `src-tauri/tauri.conf.json` et `src-tauri/Cargo.toml`, configurez le secret des actions GitHub `TAURI_SIGNING_PRIVATE_KEY`, puis appuyez sur la balise minuscule `vX.Y.Z`. CI signera et téléchargera `.exe`, `.sig` et `latest.json`. La clé privée doit être sauvegardée hors ligne et **jamais soumise à l'entrepôt**.

## Documents

- [Historique des mises à jour (CHANGELOG)] (../CHANGELOG.md) — Le texte intégral du README original, enregistrant la description détaillée et les modifications de chaque version de 0.3.0 / 0.4.0 / 0.5.0 / 0.5.1
- [Document multilingue](README.md) — Traduction en 23 langues, dont l'anglais, le chinois traditionnel et le japonais
- Construire à partir des sources
- limites connues

### Construire à partir des sources

Nécessite Windows, Node.js LTS, Rust (chaîne d'outils MSVC), Microsoft C++ Build Tools et WebView2 Runtime.

```powershell
npm install
npx tauri icon .\app-icon.png   # 首次构建前生成 src-tauri/icons，源码包未包含图标
npm run desktop:build           # 产物位于 src-tauri\target\release\bundle\nsis\
```

Générez la clé de signature localement et construisez avec la signature :

```powershell
npx tauri signer generate -w ~/.tauri/proxyguard.key --ci
$env:TAURI_SIGNING_PRIVATE_KEY = (Get-Content ~/.tauri/proxyguard.key -Raw)
npm run desktop:build
```

### Limites connues

- **Pas un commutateur de niveau de noyau sans fuite. ** Il existe un intervalle de détection de 5 secondes et l'écriture des règles prend des centaines de millisecondes. Le trafic peut passer pendant cette période ; la connexion TCP établie ne prend généralement effet qu'après son rétablissement.
- **Bloquer par chemin de programme. ** Seul le corps de l'exe enregistré peut être écrasé. Si Claude Code exécute la CLI (méthode d'installation npm) avec `node.exe`, elle ne peut pas être bloquée avec précision ; si le sous-processus de la version bureau de Claude a des chemins différents, il ne sera pas écrasé.
- **Ce qui est détecté est la sortie du système local**, et non la sortie réelle de chaque processus. Si le programme cible contourne le routage du système (par exemple, s'il est livré avec son propre proxy), les résultats de la détection ne peuvent pas représenter sa véritable sortie.
- **Le camouflage du fuseau horaire ne peut camoufler que le fuseau horaire, mais pas l'adresse IP. ** Le programme cible utilise toujours la véritable adresse IP de sortie. Ce projet n'agit pas comme un intermédiaire HTTPS, ne modifie pas les règles de jugement de région du service cible et ne garantit pas la réussite d'une inspection de région.
- **`TZ` n'est pas reconnu par tous les programmes. ** Node.js, Python, Go et la plupart des programmes multiplateformes le liront ; les programmes natifs qui appellent directement l'API Windows ou certains programmes Chromium/Electron l'ignoreront. Ne prend effet qu'au démarrage via ProxyGuard.
- ** Nécessite des droits d'administrateur pour fonctionner. ** Lorsqu'il est démarré en tant qu'utilisateur normal, l'écriture sur le pare-feu échouera et l'interface affichera une erreur et ne sera pas signalée par erreur comme bloquée.
- **Services tiers. ** Les requêtes d'adresse IP publique et de pays/fuseau horaire sont envoyées respectivement à `api.ipify.org` et `ipwho.is` ; veuillez confirmer la politique de l'organisation avant de l'utiliser sur des appareils gérés.
- Cet outil ne modifie pas WDAC, Defender ou les politiques de sécurité du système.

## Aperçu de l'interface

| Sous détection | Libération | Déconnecter |
| --- | --- | --- |
| <img src="https://github.com/user-attachments/assets/0e37858d-1d69-4dd6-b1eb-e6093a2bf8a4" alt="检测中" width="420" /> | <img src="https://github.com/user-attachments/assets/f5079db3-a953-4584-9434-a560ad793ae3" alt="放行" width="420" /> | <img src="https://github.com/user-attachments/assets/df563efb-c394-4736-b8c6-131ecfc11f0c" alt="断开" width="420" /> |

## FAQ

<details>
<summary>0.5.0 peut-il être automatiquement mis à niveau vers la version 0.5.1 ?</summary>

Le numéro 0.5.0 n’a pas de programme de mise à jour intégré. Veuillez installer la version 0.5.1 manuellement une fois et il vérifiera automatiquement les mises à jour par la suite. Les versions à partir de 0.5.1 prennent en charge les mises à jour automatiques.

</details>

<details>
<summary>Est-il toujours protégé après la fermeture de la fenêtre ?</summary>

Dans. La fermeture de la fenêtre la masque simplement dans la barre d'état et le démon continue de détecter et de maintenir les règles de pare-feu. La garde sera arrêtée uniquement par "Quitter" dans le menu de la barre d'état, mais les règles écrites seront conservées jusqu'au prochain démarrage pour rejuger.

</details>

<details>
<summary>Le masquage de fuseau horaire modifiera-t-il la détermination de mon adresse IP ou de ma zone de service ?</summary>

Ne le fera pas. Il définit uniquement la variable d'environnement `TZ` pour le processus enfant cible afin de rendre le fuseau horaire local cohérent avec l'adresse IP de sortie. L'adresse IP d'exportation réelle reste inchangée et les règles régionales côté serveur ne sont pas modifiées. Veuillez confirmer vous-même les conditions d'utilisation du service cible.

</details>

<details>
<summary>Pourquoi Claude Code (node.exe) n'est-il pas bloqué ?</summary>

ProxyGuard bloque par chemin de fichier exécutable. Le code Claude installé par npm s'exécute sous le nom `node.exe` et ne peut pas être identifié avec précision ; afin de ne pas endommager accidentellement d'autres programmes Node, ce projet ne bloquera pas globalement `node.exe`. Si vous avez besoin d'une protection, veuillez utiliser la version de bureau avec un chemin d'exe indépendant ou ajoutez vous-même l'exe correspondant.

</details>

<details>
<summary>La mise à jour est-elle sûre ? Dois-je le télécharger manuellement ?</summary>

Après avoir découvert la nouvelle version, cliquez sur « Mettre à jour maintenant » pour télécharger, vérifier, installer et redémarrer automatiquement. Les packages de mise à jour sont signés avec minisign et la clé publique est intégrée à l'application ; des signatures incompatibles refuseront l’installation. `.sig` et `latest.json` sont automatiquement utilisés par le programme de mise à jour et ne nécessitent pas de téléchargement manuel.

</details>

<details>
<summary>Dois-je continuer à exécuter avec des droits d'administrateur ?</summary>

Autorisez-le simplement une fois lors de l’installation. L'écriture du pare-feu et le démarrage automatique sont complétés par les tâches planifiées les plus privilégiées, et l'UAC ne sera plus déclenché pendant le fonctionnement quotidien. Le programme cible est lancé avec les droits d'utilisateur de base via `runas /trustlevel:0x20000` et n'hérite pas des droits d'administrateur.

</details>

<details>
<summary>La configuration sera-t-elle perdue ?</summary>

Non. `guard.json` est enregistré dans AppData et ne sera pas supprimé lors de la mise à niveau, de la désinstallation et de la réinstallation. Les configurations à partir de 0.4.0 peuvent être lues directement par 0.5.x sans migration.

</details>

## Contribuer

N'hésitez pas à signaler des problèmes ou à faire des suggestions via [Problèmes] (https://github.com/bliessKX/proxyguard/issues), ou à améliorer le code et la documentation via [Pull Requests] (https://github.com/bliessKX/proxyguard/pulls).

Veuillez confirmer avant de soumettre :

- `npm run build` réussi ;
- Pour les modifications impliquant des règles de pare-feu, des tâches planifiées ou des hooks d'installation, veuillez effectuer le test d'installation/désinstallation/mise à niveau sous Windows ;
- Ne validez pas la clé privée de signature avec la configuration locale de l'EDI.

Veuillez commencer à partir de [docs/README.en.md](README.en.md) ou de ce fichier lors de la traduction du document, en gardant la structure des chapitres cohérente.

## Avertissement

Ce projet est uniquement utilisé pour la gestion de la configuration du système juridique, le diagnostic des pannes du réseau et le développement d'outils personnels. Veuillez l'utiliser de manière conforme et confirmer vous-même le programme cible et les conditions de service. L'auteur ne garantit pas que cet outil soit adapté à un scénario spécifique et n'est pas non plus responsable des pertes causées par l'utilisation de cet outil.

Ce projet ne fournit pas de licences, de clés ou de droits d'activation pour des logiciels tiers, et n'encourage pas non plus à contourner les restrictions régionales ou les mécanismes d'autorisation du fournisseur de services. Pour connaître les limites d’une utilisation responsable, lisez Limites connues.

## Licence

Ce projet est sous licence [Licence MIT] (../LICENSE).
