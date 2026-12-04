# ProxyGuard — Garde réseau par programme en cas de sortie anormale

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard est un démon d'arrière-plan Windows. Toutes les 5 secondes, il vérifie le pays de sortie de l'adresse IP publique. Si ce pays n'est pas autorisé (généralement à cause d'une coupure VPN) ou ne peut être confirmé, il écrit des règles de blocage sortant dans le pare-feu Windows pour les programmes cibles et affiche une notification. Lorsque la sortie redevient normale, les règles sont supprimées automatiquement. Depuis 0.5.1, les mises à jour automatiques signées sont prises en charge.

## 快速入门 / Quick start

1. Téléchargez `ProxyGuard_0.5.1_x64-setup.exe` depuis [Releases](https://github.com/bliessKX/proxyguard/releases/latest) et acceptez l'invite UAC.
2. Choisissez le pays de sortie autorisé dans le panneau (par défaut : US).
3. Lancez une fois Codex / Claude, ou ajoutez un `.exe` dans « Cibles ».

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
