# ProxyGuard — Egress kharab hone par program-level network guard

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard Windows ke liye ek background daemon hai. Har 5 second mein ye public IP ke egress country ko check karta hai. Agar country allowed list mein na ho (aksar VPN disconnect ki wajah se) ya confirm na ho paaye, to ye target programs ke liye Windows Firewall mein outbound block rules likh deta hai aur notification dikhata hai. Egress wapas aane par rules apne aap hat jaate hain. 0.5.1 se signed automatic updates support karta hai.

## 快速入门 / Quick start

1. Releases se `ProxyGuard_0.5.1_x64-setup.exe` download karein aur UAC par "Yes" dabayein.
2. Panel mein allowed egress country chunein (default: US).
3. Codex / Claude ek baar chalayein, ya Targets mein koi bhi `.exe` add karein.

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
