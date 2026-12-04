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

**Çıkışlar anormal olduğunda program düzeyinde ağ korkulukları. **

ProxyGuard bir Windows masaüstü arka plan programıdır. Yerel genel ağ ihracat ülkesini sürekli olarak tespit eder. Dışa aktarmanın izin verilen aralıkta olmadığını tespit ettiğinde (genellikle VPN bağlantısının kesilmesi veya algılama hatası nedeniyle), belirtilen hedef program için derhal Windows Güvenlik Duvarı giden engelleme kurallarını yazar ve bir istem açar; dışa aktarma geri yüklendikten sonra kurallar otomatik olarak iptal edilir ve program internete yeniden bağlanır.

`codex.exe` ve `claude.exe` varsayılan olarak korunur. 0.5.0'dan itibaren herhangi bir `.exe` eklenebilir ve "zaman dilimi tutarlılığı başlatma" sağlanır; 0.5.1'den itibaren imza doğrulamalı otomatik güncellemeler desteklenmektedir.

> [!ÖNEMLİ]
> Bu, sıfır sızıntılı çekirdek düzeyinde bir anahtar değil, **program düzeyinde** arıza durumunda kapatılan bir korkuluktur. Algılama aralığı 5 saniyedir, kuralın yazılması zaman alır ve kurulan bağlantılar hemen kesintiye uğramayabilir. Lütfen kullanmadan önce bilinen sınırları okuyun.

---

## Özellikler

- **İzleme ve otomatik engellemeden çık** — Genel ağ dışa aktarma IP'sini her 5 saniyede bir tespit edin ve ülkeyi yalnızca IP değiştiğinde sorgulayın. İhracat izin verilen bir ülkeden değilse veya art arda iki kez onaylanamıyorsa, bu bir başarısızlık olarak değerlendirilecek ve hedef program engellenecektir.
- **Program düzeyinde güvenlik duvarı kuralları** - Yürütülebilir dosya yoluna göre `codex.exe`, `claude.exe` ve isteğe bağlı programlar için giden engelleme kurallarını yazın; "Herkese uyan tek çözüm" ağ bağlantısının kesilmesini önlemek için, dışa aktarma geri yüklendikten sonra bunları otomatik olarak silin.
- **Kendinden seçilen hedef program** - Dosya seçici, çalışan işlem listesi veya manuel giriş aracılığıyla herhangi bir `.exe` ekleyin. Her program bağımsız olarak "Bağlantı kesildiğinde engelle" ve "Saat dilimi kamuflajını başlatma" arasında geçiş yapabilir.
- **Zaman Dilimi Tutarlı Başlangıç** — Çıkış kararlı hale geldikten sonra, hedef programı ProxyGuard aracılığıyla başlatırken, alt işlemi için yalnızca `TZ` ortam değişkeni ayarlanır, böylece yerel saat dilimi çıkış IP'sinin konumuyla tutarlı olur. Sistem saat dilimini değiştirmez, DLL eklemez veya ağ trafiğini yeniden yazmaz.
- **Düşük Parazit Kalıcı** — Kurulum sırasında tek seferlik UAC yetkilendirmesi, en yüksek ayrıcalıklı zamanlanmış görev tarafından arka planda çalışır; pencereyi kapatmak sadece tepside gizler.
- **İmza otomatik güncellemesi** — GitHub Sürümlerini sessizce kontrol etmeye başlayın. Yeni bir sürüm bulunduğunda tek tıklamayla indirin, doğrulayın, yükleyin ve yeniden başlatın; yükseltme sırasında arızayı kapalı tutun.

## Hızlı Başlangıç

### 1. Kurulum

`ProxyGuard_0.5.1_x64-setup.exe`'i [Releases](https://github.com/bliessKX/proxyguard/releases/latest) adresinden indirin ve çalıştırın, UAC açılır penceresinde "Evet"e tıklayın. Bu, güvenlik duvarı kurallarını yazmak ve otomatik olarak başlatılan zamanlanmış görevleri kaydetmek için gereken tek yönetici yetkisidir.

Kurulum tamamlandıktan sonra daemon işlemi otomatik olarak çalışır ve tepsi simgesi kalıcı olur.

> 0.5.0: 0.5.0 sürümünü yüklemiş olan kullanıcılar **yerleşik güncelleyiciye sahip değildir**, lütfen 0.5.1'i bir kez manuel olarak yükleyin, ardından otomatik olarak güncellenecektir. Eski sürümün kaldırılması yapılandırmayı kaybetmez (`guard.json`, AppData'da bulunur).

### 2. İzin verilen ihracat ülkelerini ayarlayın

Panelde "İzin verilen ihracat ülkeleri" seçeneğini seçin (varsayılan `US`). Çıkış IP'si bu listede yoksa bu bir istisna olarak kabul edilir.

### 3. Hedef programı kaydedin

Codex veya Claude'u başlattığınızda program yolları otomatik olarak kaydedilecek ve ardından engelleme kuralları, çalışmasalar bile etkili olacaktır.

Diğer programları korumanız gerektiğinde "Hedef Program" panelinde:

- Exe'yi seçmek için **Gözat...**'a tıklayın;
- Veya **Çalışan işlemlerden seç**'i tıklayın, filtreleyin ve tıklayın;
- Veya tam yolu doğrudan girin ve Enter tuşuna basın.

Her isteğe bağlı program bağımsız olarak ayarlanabilir:

| anahtarı | fonksiyon |
| --- | --- |
| Ağ bağlantısı kesildiğinde engelle | Dışa aktarma izin verilen bir ülkeden olmadığında (veya onaylanamadığında) güvenlik duvarı giden engelleme kuralını yazın; kurtarma işleminden sonra otomatik olarak silinecektir. Anahtarın kapatılması veya programın kaldırılması, programın kurallarını anında iptal eder. |
| Zaman Dilimi Maskeli Balo Lansmanı | Programın ProxyGuard aracılığıyla çıkış saat dilimiyle başlatılmasına izin verir. |

Yerleşik `codex.exe` / `claude.exe` her zaman engellenir ve kaldırılamaz. Yol, mevcut bir mutlak yol olan `.exe` olmalıdır ve `" % & | < > ^ !` gibi komut satırına zarar verecek karakterler içeremez.

### 4. (İsteğe bağlı) Programı çıkış saat dilimiyle başlatın

Dışa aktarma kararlılığı belirlemesi geçildikten sonra panelde "Saat dilimi kamuflajı hazır" mesajı görüntülenir. Şu anda hedef programı başlatmak için "xxx ile başlat" düğmesi kullanılabilir. Ayrıntılar için çalışma prensibine bakın.

## Çalışma prensibi

**İhracat tespiti. ** Genel IP'yi almak için her 5 saniyede bir `api.ipify.org` isteyin; IP değiştiğinde yalnızca ülkeyi ve IANA saat dilimini sorgulamak için `ipwho.is`'i isteyin. Dışa aktarılan ülke izin verilenler listesinde olmadığında veya sorgu art arda iki kez başarısız olduğunda, hedef program için Windows Güvenlik Duvarı giden engelleme kuralları hemen yazılır; kurtarma işleminden sonra kurallar otomatik olarak temizlenir. GeoIP bir veritabanı özelliğidir, fiziksel konumla aynı şey değildir.

**İhracat istikrarı. ** Saat dilimi tutarlılığı yalnızca izin verilen aynı ülkenin dışa aktarma IP'si art arda üç kez tespit edildikten sonra etkinleştirilir. Çıkış izin verilen aralığın dışında olduğunda, algılama başarısız olduğunda veya IP değiştiğinde sayım sıfırlanır.

**Saat dilimi tutarlılığı etkinleştirildi. ** Hedef programı ProxyGuard aracılığıyla başlatırken, alt süreç için yalnızca `TZ` ortam değişkenini ayarlayın ve değer, çıkış IP'sinin bulunduğu saat dilimidir (`timezone.id` / `ipwho.is`; eksikse, ABD → `America/New_York` gibi ülkenin ana saat dilimine geri dönecektir). Arka plan programı en yüksek ayrıcalıklarla çalışır, dolayısıyla hedef program `runas /trustlevel:0x20000` (temel kullanıcı hakları) ile başlatılır ve yönetici haklarını devralmaz; başarısızlık durumunda sessizce ayrıcalıklı başlatma durumuna geri dönmeyecektir. IP değişikliğinden sonra başlatılan programlar pasif olarak değiştirilmeyecek ve listede "Çıkış değişti ve yeniden başlatılması gerekiyor" olarak işaretlenecektir.

**Yaşam döngüsü. ** Pencereyi kapatmak onu tepside gizler ve arka plan programı çalışmaya devam eder. Tepsiden "çıkış" korumayı durduracaktır, ancak yazılı engelleme kuralları bir dahaki sefere yeniden belirleme başlatılana kadar korunacaktır. Kaldırma sırasında, yükleyici önce bu program tarafından oluşturulan tüm güvenlik duvarı kurallarını, ardından zamanlanmış görevleri siler.

## Otomatik güncelleme

0.5.1'den başlayarak, uygulama başladığında sessizce güncellemeleri kontrol eder ve ayrıca panelin üst kısmındaki "Güncellemeleri Kontrol Et" seçeneğini manuel olarak da tıklayabilirsiniz. Yeni sürümü keşfettikten sonra indirme, imza doğrulama, kurulum ve yeniden başlatma işlemlerini otomatik olarak tamamlamak için "Şimdi Güncelle"ye tıklayın.

- Güncelleme kaynağı: `https://github.com/bliessKX/proxyguard/releases/latest/download/latest.json`
- Tauri güncelleyicisinin mini imza imza doğrulamasını kullanın, genel anahtar `src-tauri/tauri.conf.json`'te yerleşiktir.
- Güncelleme kurulumu yükseltilmiş arka plan süreci tarafından tetiklenir, NSIS kancası yeniden oluşturulacak ve zamanlanan görev hemen başlatılacaktır; yükseltme sırasında güvenlik duvarı kuralları bozulmadan kalacak (arıza-kapalı) ve "kaldırıldı ancak korumasız" penceresi kalmayacak.

Bakımcı yeni bir sürüm yayımlar: `package.json`, `src-tauri/tauri.conf.json` ve `src-tauri/Cargo.toml` şeklindeki üç sürüm numarasını eşzamanlı olarak değiştirin, GitHub Actions Secret `TAURI_SIGNING_PRIVATE_KEY`'i yapılandırın ve ardından küçük harf etiketini `vX.Y.Z` iletin. CI, `.exe`, `.sig` ve `latest.json`'i imzalayacak ve yükleyecektir. Özel anahtar çevrimdışı olarak yedeklenmeli ve **hiçbir zaman depoya gönderilmemelidir**.

## Belgeler

- [Güncelleme Geçmişi (CHANGELOG)](../CHANGELOG.md) — Orijinal README'nin tam metni; 0.3.0 / 0.4.0 / 0.5.0 / 0.5.1'in her bir sürümünün ayrıntılı açıklamasını ve değişikliklerini kaydeder
- [Çok dilli belge](README.md) — İngilizce, Geleneksel Çince ve Japonca dahil 23 dilde çeviri
- Kaynaktan oluşturun
- bilinen sınırlar

### Kaynaktan derle

Windows, Node.js LTS, Rust (MSVC araç zinciri), Microsoft C++ Derleme Araçları ve WebView2 Çalışma Zamanı gerektirir.

```powershell
npm install
npx tauri icon .\app-icon.png   # 首次构建前生成 src-tauri/icons，源码包未包含图标
npm run desktop:build           # 产物位于 src-tauri\target\release\bundle\nsis\
```

İmza anahtarını yerel olarak oluşturun ve imzayla oluşturun:

```powershell
npx tauri signer generate -w ~/.tauri/proxyguard.key --ci
$env:TAURI_SIGNING_PRIVATE_KEY = (Get-Content ~/.tauri/proxyguard.key -Raw)
npm run desktop:build
```

### Bilinen sınırlar

- **Sıfır sızıntılı çekirdek seviye anahtarı değildir. ** Tespit için 5 saniyelik bir aralık vardır ve kural yazımı yüzlerce milisaniye sürer. Bu dönemde trafik geçebilir; kurulan TCP bağlantısı genellikle yeniden kurulana kadar etkili olmaz.
- **Program yoluna göre engelle. ** Yalnızca kayıtlı exe gövdesinin üzerine yazılabilir. Claude Code, CLI'yi (npm kurulum yöntemi) `node.exe` ile çalıştırıyorsa doğru şekilde engellenemez; Claude masaüstü sürümünün alt sürecinin farklı yolları varsa üzerine yazılmaz.
- **Algılanan şey, her işlemin fiili çıkışı değil, yerel sistem çıkışıdır**. Hedef program sistem yönlendirmesini atlarsa (örneğin, kendi proxy'siyle gelirse), algılama sonuçları onun gerçek çıkışını temsil edemez.
- **Saat dilimi kamuflajı yalnızca saat dilimini kamufle edebilir, ancak IP'yi kamufle edemez. ** Hedef program hala gerçek çıkış IP'sini kullanıyor. Bu proje bir HTTPS aracısı olarak hareket etmez, hedef hizmetin bölge değerlendirme kurallarını değiştirmez ve herhangi bir bölge denetimini geçmeyi garanti etmez.
- **`TZ` tüm programlar tarafından tanınmaz. ** Node.js, Python, Go ve platformlar arası programların çoğu bunu okuyacaktır; Doğrudan Windows API'yi çağıran yerel programlar veya bazı Chromium/Electron programları bunu görmezden gelecektir. Yalnızca ProxyGuard aracılığıyla başlatıldığında etkili olur.
- **Çalıştırılması için yönetici hakları gerekir. ** Normal bir kullanıcı olarak başlatıldığında, güvenlik duvarına yazma başarısız olacak ve arayüz bir hata görüntüleyecek ve yanlışlıkla engellenmiş olarak bildirilmeyecektir.
- **Üçüncü Taraf Hizmetleri. ** Genel IP ve ülke/saat dilimi sorguları sırasıyla `api.ipify.org` ve `ipwho.is`'e gönderilir; yönetilen cihazlarda kullanmadan önce lütfen kuruluş politikasını onaylayın.
- Bu araç WDAC, Defender veya herhangi bir sistem güvenlik politikasını değiştirmez.

## Arayüz önizlemesi

| Algılanıyor | Sürüm | Bağlantıyı Kes |
| --- | --- | --- |
| <img src="https://github.com/user-attachments/assets/0e37858d-1d69-4dd6-b1eb-e6093a2bf8a4" alt="检测中" width="420" /> | <img src="https://github.com/user-attachments/assets/f5079db3-a953-4584-9434-a560ad793ae3" alt="放行" width="420" /> | <img src="https://github.com/user-attachments/assets/df563efb-c394-4736-b8c6-131ecfc11f0c" alt="断开" width="420" /> |

## SSS

<details>
<summary>0.5.0 otomatik olarak 0.5.1'e yükseltilebilir mi?</summary>

No. 0.5.0'da yerleşik bir güncelleyici yoktur. Lütfen 0.5.1'i manuel olarak bir kez yükleyin; daha sonra güncellemeleri otomatik olarak kontrol edecektir. 0.5.1'den başlayan sürümler otomatik güncellemeleri destekler.

</details>

<details>
<summary>Pencereyi kapattıktan sonra hala korunuyor mu?</summary>

İçinde. Pencereyi kapatmak onu tepsiye gizler ve arka plan programı güvenlik duvarı kurallarını algılamaya ve korumaya devam eder. Koruma yalnızca tepsi menüsündeki "Çıkış" ile durdurulacak, ancak yazılı kurallar yeniden değerlendirme yapmak üzere bir sonraki başlatmaya kadar saklanacaktır.

</details>

<details>
<summary>saat dilimi maskelemesi IP veya hizmet alanı belirlememi değiştirir mi?</summary>

Alışkanlık. Yerel saat dilimini çıkış IP'si ile tutarlı hale getirmek için yalnızca hedef alt süreç için `TZ` ortam değişkenini ayarlar. Gerçek dışa aktarma IP'si değişmeden kalır ve sunucu tarafı bölgesel kuralları değişmez. Lütfen hedef hizmetin kullanım koşullarını kendiniz onaylayın.

</details>

<details>
<summary>Claude Kodu (node.exe) neden engellenmiyor?</summary>

ProxyGuard yürütülebilir dosya yoluna göre engeller. Npm tarafından yüklenen Claude Kodu `node.exe` olarak çalışır ve doğru şekilde tanımlanamaz; Diğer Node programlarına kazara zarar vermemek için bu proje `node.exe`'i genel olarak engellemeyecektir. Korumaya ihtiyacınız varsa, lütfen bağımsız bir exe yolu olan masaüstü sürümünü kullanın veya ilgili exe'yi kendiniz ekleyin.

</details>

<details>
<summary>güncellemesi güvenli mi? Manuel olarak mı indirmem gerekiyor?</summary>

Yeni sürümü keşfettikten sonra otomatik olarak indirmek, doğrulamak, kurmak ve yeniden başlatmak için "Şimdi Güncelle"ye tıklayın. Güncelleme paketleri minisign ile imzalanır ve genel anahtar uygulamanın içine yerleştirilmiştir; uyumsuz imzalar kurulumu reddeder. `.sig` ve `latest.json`, güncelleyici tarafından otomatik olarak kullanılır ve manuel indirme gerektirmez.

</details>

<details>
<summary>'i yönetici haklarıyla çalıştırmaya devam etmem gerekir mi?</summary>

Kurulum sırasında bir kez yetki vermeniz yeterli. Güvenlik duvarı yazma ve otomatik başlatma, en yüksek ayrıcalıklı zamanlanmış görevler tarafından tamamlanır ve UAC artık günlük işlem sırasında tetiklenmeyecektir. Hedef program, `runas /trustlevel:0x20000` aracılığıyla temel kullanıcı haklarıyla başlatılır ve yönetici haklarını devralmaz.

</details>

<details>
<summary>yapılandırması kaybolacak mı?</summary>

Hayır. `guard.json`, AppData'ya kaydedilir ve yükseltme, kaldırma ve yeniden yükleme işlemleriyle silinmez. 0.4.0'dan başlayan konfigürasyonlar, geçiş yapılmadan doğrudan 0.5.x tarafından okunabilir.

</details>

## Katkıda bulunun

[Sorunlar](https://github.com/bliessKX/proxyguard/issues) aracılığıyla sorunları bildirmekten veya önerilerde bulunmaktan veya [Çekme İstekleri](https://github.com/bliessKX/proxyguard/pulls) aracılığıyla kodu ve belgeleri geliştirmekten çekinmeyin.

Lütfen göndermeden önce onaylayın:

- `npm run build` başarılı oldu;
- Güvenlik duvarı kurallarını, zamanlanmış görevleri veya yükleme kancalarını içeren değişiklikler için lütfen Windows'ta gerçek yükleme/kaldırma/yükseltme testini tamamlayın;
- İmzalama özel anahtarını IDE yerel yapılandırmasıyla taahhüt etmeyin.

Bölüm yapısını tutarlı tutarak belgeyi çevirirken lütfen [docs/README.en.md](README.en.md) veya bu dosyadan başlayın.

## Sorumluluk reddi beyanı

Bu proje yalnızca yasal sistem konfigürasyon yönetimi, ağ arıza teşhisi ve kişisel araç geliştirme amacıyla kullanılmaktadır. Lütfen uyumlu bir şekilde kullanın ve hedef program ve hizmet şartlarını kendiniz onaylayın. Yazar, bu aracın herhangi bir özel senaryoya uygun olduğunu garanti etmez ve bu aracın kullanımından kaynaklanan kayıplardan da sorumlu değildir.

Bu proje, herhangi bir üçüncü taraf yazılımı için lisans, anahtar veya etkinleştirme hakkı sağlamaz ve hizmet sağlayıcının bölgesel kısıtlamalarının veya yetkilendirme mekanizmalarının aşılmasını teşvik etmez. Sorumlu kullanıma ilişkin sınırlar için Bilinen Sınırlar bölümünü okuyun.

## Lisans

Bu proje [MIT Lisansı](../LICENSE) kapsamında lisanslanmıştır.
