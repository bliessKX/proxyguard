# ProxyGuard — Protecție de rețea per program când ieșirea eșuează

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard este un serviciu de fundal pentru Windows. La fiecare 5 secunde verifică țara IP-ului public de ieșire. Dacă țara nu este pe lista permisă (de obicei din cauza deconectării VPN) sau nu poate fi confirmată, ProxyGuard scrie reguli de blocare ieșire în Windows Firewall pentru programele țintă și afișează o notificare. Când ieșirea se restabilește, regulile sunt eliminate automat. Din versiunea 0.5.1 acceptă actualizări automate semnate.

## 快速入门 / Quick start

1. Descarcă `ProxyGuard_0.5.1_x64-setup.exe` de pe Releases și confirmă cererea UAC.
2. Alege țara de ieșire permisă în panou (implicit: US).
3. Pornește o dată Codex / Claude sau adaugă orice `.exe` în secțiunea Ținte.

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
