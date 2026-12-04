# ProxyGuard — Pelindung jaringan tingkat program saat egress bermasalah

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard adalah layanan latar belakang untuk Windows. Setiap 5 detik, aplikasi ini memeriksa negara dari IP publik keluar. Jika negara tidak ada dalam daftar yang diizinkan (biasanya karena VPN terputus) atau tidak dapat dipastikan, ProxyGuard menulis aturan pemblokiran keluar di Windows Firewall untuk program target dan menampilkan notifikasi. Saat koneksi pulih, aturan dihapus otomatis. Sejak 0.5.1 mendukung pembaruan otomatis bertanda tangan.

## 快速入门 / Quick start

1. Unduh `ProxyGuard_0.5.1_x64-setup.exe` dari [Releases](https://github.com/bliessKX/proxyguard/releases/latest) dan setujui permintaan UAC.
2. Pilih negara keluar yang diizinkan di panel (default: US).
3. Jalankan Codex / Claude sekali, atau tambahkan `.exe` apa pun di bagian Target.

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
