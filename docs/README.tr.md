# ProxyGuard — Çıkışınız bozulduğunda devreye giren program düzeyinde ağ koruması

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard, Windows arka plan daemon'udur. Genel çıkış ülkesini 5 saniyede bir kontrol eder; çıkış izin listesinde değilse (genellikle VPN kopması) veya doğrulanamıyorsa hedef programlar için Windows Güvenlik Duvarı giden engelleme kuralları yazar ve bildirim gösterir. Çıkış geri geldiğinde kurallar otomatik kaldırılır. 0.5.1'den itibaren imzalı otomatik güncelleme desteklenir.

## 快速入门 / Quick start

1. [Releases](https://github.com/bliessKX/proxyguard/releases/latest) sayfasından `ProxyGuard_0.5.1_x64-setup.exe` dosyasını indirip çalıştırın ve UAC isteminde "Evet" deyin.
2. Panelde izin verilen çıkış ülkesini seçin (varsayılan: US).
3. Codex / Claude'u bir kez başlatın veya "Hedefler" altına istediğiniz `.exe` dosyasını ekleyin.

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
