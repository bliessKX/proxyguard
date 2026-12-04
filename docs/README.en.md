# ProxyGuard — Network guard for when your egress fails

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard is a Windows background daemon. It checks your public egress country every 5 seconds. When the egress is not on your allowed list (usually a dropped VPN) or cannot be confirmed, it writes Windows Firewall outbound block rules for the target programs and shows a notification. The rules are removed automatically once the egress recovers. From 0.5.1 it supports signed automatic updates.

## 快速入门 / Quick start

1. Download `ProxyGuard_0.5.1_x64-setup.exe` from [Releases](https://github.com/bliessKX/proxyguard/releases/latest) and approve the UAC prompt.
2. Choose the allowed egress country in the panel (default: US).
3. Launch Codex / Claude once, or add any `.exe` under **Targets**.

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
