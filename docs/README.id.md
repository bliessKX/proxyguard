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

**Pagar pembatas jaringan tingkat program ketika pintu keluar tidak normal. **

ProxyGuard adalah daemon desktop Windows. Ini terus mendeteksi negara pengekspor jaringan publik lokal. Setelah ditemukan bahwa ekspor tidak berada dalam kisaran yang diizinkan (biasanya karena pemutusan koneksi VPN atau kegagalan deteksi), ia segera menulis aturan pemblokiran keluar Windows Firewall untuk program target yang ditentukan dan memunculkan prompt; setelah ekspor dipulihkan, aturan secara otomatis dicabut dan program dihubungkan kembali ke Internet.

`codex.exe` dan `claude.exe` dilindungi secara default. Mulai dari 0.5.0, `.exe` apa pun dapat ditambahkan dan "startup konsistensi zona waktu" disediakan; mulai dari 0.5.2, pembaruan otomatis dengan verifikasi tanda tangan didukung.

> [!PENTING]
> Ini adalah pagar pembatas **tingkat program** yang gagal ditutup, bukan saklar tingkat kernel tanpa kebocoran. Interval deteksi adalah 5 detik, penulisan aturan memerlukan waktu, dan koneksi yang terjalin mungkin tidak langsung terputus. Harap baca batasan yang diketahui sebelum digunakan.

---

## Fitur

- **Keluar dari pemantauan dan pemblokiran otomatis** — Mendeteksi IP ekspor jaringan publik setiap 5 detik, dan menanyakan negara hanya ketika IP berubah. Jika ekspor bukan dari negara yang diizinkan, atau tidak dapat dikonfirmasi dua kali berturut-turut, maka akan dianggap gagal dan program sasaran akan diblokir.
- **Aturan firewall tingkat program** - Tulis aturan pemblokiran keluar untuk `codex.exe`, `claude.exe`, dan program opsional sesuai dengan jalur file yang dapat dieksekusi; menghapusnya secara otomatis setelah ekspor dipulihkan untuk menghindari pemutusan jaringan "satu ukuran untuk semua".
- **Program target yang dipilih sendiri** - Tambahkan `.exe` apa pun melalui pemilih file, daftar proses yang berjalan, atau input manual. Setiap program dapat secara mandiri mengganti "Blokir saat terputus" dan "Startup kamuflase zona waktu".
- **Awal Konsisten Zona Waktu** — Setelah jalan keluar stabil, saat memulai program target melalui ProxyGuard, hanya variabel lingkungan `TZ` yang ditetapkan untuk proses turunannya, sehingga zona waktu lokal konsisten dengan lokasi IP jalan keluar. Tidak mengubah zona waktu sistem, memasukkan DLL, atau menulis ulang lalu lintas jaringan.
- **Interferensi Rendah Permanen** — Otorisasi UAC satu kali selama instalasi, berjalan di latar belakang dengan tugas terjadwal dengan hak istimewa tertinggi; menutup jendela hanya menyembunyikannya di baki.
- **Pembaruan otomatis tanda tangan** — Mulai memeriksa Rilis GitHub secara diam-diam. Setelah versi baru ditemukan, unduh, verifikasi, instal, dan mulai ulang dengan satu klik; tetap tutup gagal selama peningkatan.

## Mulai Cepat

### 1. Instalasi

Unduh `ProxyGuard_0.5.2_x64-setup.exe` dari [Rilis](https://github.com/bliessKX/proxyguard/releases/latest) dan jalankan, klik "Ya" di jendela pop-up UAC. Ini adalah satu-satunya otorisasi administrator yang diperlukan untuk menulis aturan firewall dan mendaftarkan tugas terjadwal yang dimulai secara otomatis.

Setelah instalasi selesai, proses daemon berjalan secara otomatis dan icon tray bersifat permanen.

> Pengguna yang telah menginstal 0.5.0: 0.5.0 **tidak memiliki pembaru bawaan**, silakan instal 0.5.2 secara manual satu kali, dan kemudian akan diperbarui secara otomatis. Menghapus instalasi versi lama tidak akan kehilangan konfigurasi (`guard.json` terletak di AppData).

### 2. Tetapkan negara ekspor yang diizinkan

Pilih "Negara ekspor yang diizinkan" di panel (default `US`). Jika IP jalan keluar tidak ada dalam daftar ini, maka dianggap sebagai pengecualian.

### 3. Daftarkan program sasaran

Setelah Anda memulai Codex atau Claude, jalur program akan terdaftar secara otomatis, dan aturan pemblokiran akan berlaku meskipun tidak berjalan.

Saat Anda perlu melindungi program lain, di panel "Program Target":

- Klik **Jelajahi...** untuk memilih exe;
- Atau klik **Pilih dari proses yang berjalan**, filter dan klik;
- Atau langsung masukkan path lengkap dan tekan Enter.

Setiap program opsional dapat diatur secara independen:

| beralih | fungsi |
| --- | --- |
| Blokir saat jaringan terputus | Tuliskan aturan pemblokiran keluar firewall ketika ekspor bukan dari negara yang diizinkan (atau tidak dapat dikonfirmasi); itu akan dihapus secara otomatis setelah pemulihan. Mematikan saklar atau menghapus program akan segera membatalkan aturannya. |
| Peluncuran Penyamaran Zona Waktu | Mengizinkan program diluncurkan dengan zona waktu keluar melalui ProxyGuard. |

`codex.exe` / `claude.exe` bawaan selalu diblokir dan tidak dapat dihapus. Jalur harus merupakan jalur absolut `.exe` yang ada, dan tidak boleh berisi karakter seperti `" % & | < > ^ !` yang akan merusak baris perintah.

### 4. (Opsional) Mulai program dengan zona waktu keluar

Setelah penentuan stabilitas ekspor dilewati, panel menampilkan "Kamuflase zona waktu siap". Saat ini, tombol "Mulai dengan xxx" dapat digunakan untuk memulai program target. Lihat prinsip kerja untuk detailnya.

## Prinsip kerja

**Penentuan ekspor. ** Minta `api.ipify.org` setiap 5 detik untuk mendapatkan IP publik; hanya meminta `ipwho.is` untuk menanyakan negara dan zona waktu IANA ketika IP berubah. Ketika negara ekspor tidak ada dalam daftar yang diizinkan, atau kueri gagal dua kali berturut-turut, aturan pemblokiran keluar Windows Firewall segera ditulis untuk program target; aturan secara otomatis dihapus setelah pemulihan. GeoIP adalah atribusi database, tidak sama dengan lokasi fisik.

**Stabilitas ekspor. ** Konsistensi zona waktu diaktifkan hanya setelah IP ekspor dari negara yang diizinkan terdeteksi tiga kali berturut-turut. Hitungan diatur ulang ketika jalan keluar berada di luar rentang yang diizinkan, deteksi gagal, atau IP berubah.

**Konsistensi zona waktu diaktifkan. ** Saat memulai program target melalui ProxyGuard, hanya tetapkan variabel lingkungan `TZ` untuk sub-proses, dan nilainya adalah zona waktu tempat IP keluar berada (`timezone.id` dari `ipwho.is`; jika tidak ada, maka akan kembali ke zona waktu utama negara tersebut, seperti AS → `America/New_York`). Daemon berjalan dengan hak istimewa tertinggi, sehingga program target dimulai dengan `runas /trustlevel:0x20000` (hak pengguna dasar) dan tidak akan mewarisi hak administrator; itu tidak akan secara diam-diam kembali ke startup yang memiliki hak istimewa jika gagal. Program yang dimulai setelah perubahan IP tidak akan diubah secara pasif, dan daftarnya akan ditandai "Keluar telah berubah dan perlu dimulai ulang".

**Siklus hidup. ** Menutup jendela hanya menyembunyikannya di baki dan daemon terus berjalan. "Keluar" dari baki akan berhenti menjaga, tetapi aturan pemblokiran tertulis akan dipertahankan sampai penentuan ulang dimulai di waktu berikutnya. Saat mencopot pemasangan, penginstal terlebih dahulu menghapus semua aturan firewall yang dibuat oleh program ini dan kemudian menghapus tugas terjadwal.

## Pembaruan otomatis

Mulai dari 0.5.2, aplikasi secara diam-diam memeriksa pembaruan saat dimulai, dan Anda juga dapat mengklik "Periksa Pembaruan" secara manual di bagian atas panel. Setelah menemukan versi baru, klik "Perbarui Sekarang" untuk menyelesaikan pengunduhan secara otomatis, verifikasi tanda tangan, penginstalan, dan memulai ulang.

- Sumber pembaruan: `https://github.com/bliessKX/proxyguard/releases/latest/download/latest.json`
- Gunakan verifikasi tanda tangan minisign Tauri updater, kunci publik dibuat di `src-tauri/tauri.conf.json`.
- Penginstalan pembaruan dipicu oleh proses daemon yang ditinggikan, kait NSIS akan dibangun kembali dan tugas terjadwal akan segera dimulai; aturan firewall akan tetap utuh (ditutup gagal) selama pemutakhiran, dan jendela "dicopot tetapi tidak dilindungi" tidak akan tersisa.

Pengelola merilis versi baru: secara serempak memodifikasi tiga nomor versi `package.json`, `src-tauri/tauri.conf.json`, dan `src-tauri/Cargo.toml`, mengonfigurasi GitHub Actions Secret `TAURI_SIGNING_PRIVATE_KEY`, lalu memasukkan tag huruf kecil `vX.Y.Z`. CI akan menandatangani dan mengunggah `.exe`, `.sig` dan `latest.json`. Kunci pribadi harus dicadangkan secara offline dan **tidak pernah dikirimkan ke gudang**.

## Dokumentasi

- [Riwayat Pembaruan (CHANGELOG)](../CHANGELOG.md) — Teks lengkap README asli, mencatat penjelasan rinci dan perubahan setiap versi 0.3.0 / 0.4.0 / 0.5.0 / 0.5.2
- [Dokumen multi-bahasa](README.md) — Terjemahan dalam 23 bahasa termasuk Inggris, Mandarin Tradisional, dan Jepang
- Bangun dari sumber
- batas yang diketahui

### Bangun dari sumber

Memerlukan Windows, Node.js LTS, Rust (rantai alat MSVC), Microsoft C++ Build Tools, dan WebView2 Runtime.

```powershell
npm install
npx tauri icon .\app-icon.png   # 首次构建前生成 src-tauri/icons，源码包未包含图标
npm run desktop:build           # 产物位于 src-tauri\target\release\bundle\nsis\
```

Hasilkan kunci penandatanganan secara lokal dan buat dengan tanda tangan:

```powershell
npx tauri signer generate -w ~/.tauri/proxyguard.key --ci
$env:TAURI_SIGNING_PRIVATE_KEY = (Get-Content ~/.tauri/proxyguard.key -Raw)
npm run desktop:build
```

### Batasan yang diketahui

- **Bukan saklar tingkat kernel tanpa kebocoran. ** Ada interval 5 detik untuk deteksi, dan penulisan aturan memerlukan waktu ratusan milidetik. Lalu lintas mungkin lewat selama periode ini; koneksi TCP yang dibuat biasanya tidak berlaku sampai koneksi tersebut dibuat kembali.
- **Blokir berdasarkan jalur program. ** Hanya badan exe terdaftar yang dapat ditimpa. Jika Claude Code menjalankan CLI (metode instalasi npm) dengan `node.exe`, maka tidak dapat diblokir secara akurat; jika sub-proses Claude versi desktop memiliki jalur yang berbeda, maka tidak akan ditimpa.
- **Yang terdeteksi adalah pintu keluar sistem lokal**, bukan pintu keluar sebenarnya dari setiap proses. Jika program target melewati perutean sistem (misalnya, dilengkapi dengan proxy sendiri), hasil deteksi tidak dapat mewakili jalan keluar sebenarnya.
- **Kamuflase zona waktu hanya dapat menyamarkan zona waktu, tetapi tidak dapat menyamarkan IP. **Program target masih menggunakan IP keluar sebenarnya. Proyek ini tidak bertindak sebagai perantara HTTPS, juga tidak mengubah aturan penilaian wilayah layanan target, dan tidak menjamin lolosnya inspeksi wilayah apa pun.
- **`TZ` tidak dikenali oleh semua program. ** Node.js, Python, Go dan sebagian besar program lintas platform akan membacanya; program asli yang langsung memanggil Windows API atau beberapa program Chromium/Electron akan mengabaikannya. Hanya berlaku ketika dimulai melalui ProxyGuard.
- **Membutuhkan hak administrator untuk menjalankan. ** Ketika dimulai sebagai pengguna biasa, penulisan ke firewall akan gagal, dan antarmuka akan menampilkan kesalahan dan tidak akan salah dilaporkan sebagai diblokir.
- **Layanan Pihak Ketiga. ** Permintaan IP publik dan negara/zona waktu masing-masing dikirim ke `api.ipify.org` dan `ipwho.is`; harap konfirmasi kebijakan organisasi sebelum digunakan pada perangkat yang dikelola.
- Alat ini tidak mengubah WDAC, Defender, atau kebijakan keamanan sistem apa pun.

## Pratinjau antarmuka

| Dalam deteksi | Rilis | Putuskan sambungan |
| --- | --- | --- |
| <img src="https://github.com/user-attachments/assets/0e37858d-1d69-4dd6-b1eb-e6093a2bf8a4" alt="检测中" width="420" /> | <img src="https://github.com/user-attachments/assets/f5079db3-a953-4584-9434-a560ad793ae3" alt="放行" width="420" /> | <img src="https://github.com/user-attachments/assets/df563efb-c394-4736-b8c6-131ecfc11f0c" alt="断开" width="420" /> |

## Pertanyaan Umum

<details>
<summary>Bisakah 0.5.0 ditingkatkan secara otomatis ke 0.5.2?</summary>

No. 0.5.0 tidak memiliki pembaru bawaan. Silakan instal 0.5.2 secara manual satu kali dan secara otomatis akan memeriksa pembaruan setelahnya. Versi mulai dari 0.5.2 mendukung pembaruan otomatis.

</details>

<details>
<summary>Apakah masih terlindungi setelah menutup jendela?</summary>

Di. Menutup jendela hanya menyembunyikannya di baki, dan daemon terus mendeteksi dan memelihara aturan firewall. Penjaga akan dihentikan hanya dengan "Keluar" di menu baki, tetapi aturan tertulis akan dipertahankan hingga pengaktifan berikutnya untuk menilai ulang.

</details>

<details>
<summary>Akankah penyamaran zona waktu mengubah penentuan IP atau area layanan saya?</summary>

Tidak akan. Ini hanya menetapkan variabel lingkungan `TZ` untuk proses anak target agar zona waktu lokal konsisten dengan IP keluar. IP ekspor sebenarnya tetap tidak berubah, dan aturan regional sisi server apa pun tidak berubah. Harap konfirmasi sendiri ketentuan penggunaan layanan target.

</details>

<details>
<summary>Mengapa Kode Claude (node.exe) tidak diblokir?</summary>

ProxyGuard memblokir berdasarkan jalur file yang dapat dieksekusi. Kode Claude yang diinstal oleh npm berjalan sebagai `node.exe` dan tidak dapat diidentifikasi secara akurat; agar tidak merusak program Node lainnya secara tidak sengaja, proyek ini tidak akan memblokir `node.exe` secara global. Jika Anda memerlukan perlindungan, silakan gunakan versi desktop dengan jalur exe independen atau tambahkan sendiri exe yang sesuai.

</details>

<details>
<summary>Apakah pembaruan aman? Apakah saya perlu mengunduhnya secara manual?</summary>

Setelah menemukan versi baru, klik "Perbarui Sekarang" untuk mengunduh, memverifikasi, menginstal, dan memulai ulang secara otomatis. Paket pembaruan ditandatangani dengan minisign, dan kunci publik dimasukkan ke dalam aplikasi; tanda tangan yang tidak cocok akan menolak instalasi. `.sig` dan `latest.json` secara otomatis digunakan oleh pembaru dan tidak memerlukan pengunduhan manual.

</details>

<details>
<summary>Apakah saya harus tetap menjalankan dengan hak administrator?</summary>

Cukup otorisasi sekali selama instalasi. Penulisan firewall dan pengaktifan otomatis diselesaikan dengan tugas terjadwal dengan hak istimewa tertinggi, dan UAC tidak akan lagi dipicu selama pengoperasian sehari-hari. Program target diluncurkan dengan hak pengguna dasar melalui `runas /trustlevel:0x20000` dan tidak mewarisi hak administrator.

</details>

<details>
<summary>Apakah konfigurasi akan hilang?</summary>

Tidak. `guard.json` disimpan di AppData dan tidak akan dihapus dengan memutakhirkan, mencopot pemasangan, dan memasang ulang. Konfigurasi mulai dari 0.4.0 dapat dibaca langsung oleh 0.5.x tanpa migrasi.

</details>

## Berkontribusi

Jangan ragu untuk melaporkan masalah atau memberikan saran melalui [Masalah](https://github.com/bliessKX/proxyguard/issues), atau menyempurnakan kode dan dokumentasi melalui [Permintaan Tarik](https://github.com/bliessKX/proxyguard/pulls).

Harap konfirmasi sebelum mengirimkan:

- `npm run build` lulus;
- Untuk perubahan yang melibatkan aturan firewall, tugas terjadwal, atau hook instalasi, harap selesaikan tes instalasi/uninstall/upgrade yang sebenarnya pada Windows;
- Jangan melakukan penandatanganan kunci pribadi dengan konfigurasi lokal IDE.

Silakan mulai dari [docs/README.en.md](README.en.md) atau file ini saat menerjemahkan dokumen, jaga agar struktur bab tetap konsisten.

## Penafian

Proyek ini hanya digunakan untuk manajemen konfigurasi sistem hukum, diagnosis kesalahan jaringan, dan pengembangan alat pribadi. Silakan gunakan dengan cara yang sesuai dan konfirmasikan sendiri program target dan persyaratan layanan. Penulis tidak menjamin bahwa alat ini cocok untuk skenario tertentu, juga tidak bertanggung jawab atas kerugian apa pun yang disebabkan oleh penggunaan alat ini.

Proyek ini tidak memberikan lisensi, kunci, atau hak aktivasi untuk perangkat lunak pihak ketiga mana pun, juga tidak mendorong untuk melewati batasan regional atau mekanisme otorisasi penyedia layanan. Untuk mengetahui batasan penggunaan yang bertanggung jawab, baca Batasan yang Diketahui.

## Lisensi

Proyek ini dilisensikan di bawah [Lisensi MIT](../LICENSE).
