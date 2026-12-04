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

# ProxyGuard — حماية شبكة على مستوى البرنامج عند خلل المخرج

ProxyGuard خدمة خلفية لنظام Windows تتحقق من بلد عنوان IP العام للخارج كل 5 ثوانٍ. إذا لم يكن البلد في القائمة المسموحة (غالباً بسبب انقطاع VPN) أو تعذر التأكد منه، تكتب قواعد حظر صادر في جدار حماية Windows للبرامج المستهدفة وتعرض تنبيهاً. عند عودة الاتصال تُحذف القواعد تلقائياً. تحمي افتراضياً codex.exe و claude.exe، ومنذ 0.5.0 يمكن إضافة أي .exe، ومنذ 0.5.1 تدعم التحديث التلقائي الموقّع.

> [!IMPORTANT]
> هذا حاجز fail-closed على مستوى البرنامج، وليس مفتاحاً على مستوى النواة بلا تسريب. الفحص كل 5 ثوانٍ وكتابة القواعد تستغرق وقتاً، وقد لا تُقطع الاتصالات القائمة فوراً.

---

## الميزات

- مراقبة المخرج والحظر التلقائي — فحص IP كل 5 ثوانٍ، والاستعلام عن البلد عند تغيّر IP فقط. الحظر عند الخروج عن القائمة أو فشل تحقق مرتين.
- قواعد جدار حماية لكل برنامج — قواعد منع صادر لـ codex.exe و claude.exe وأي exe مضاف، تُحذف تلقائياً بعد الاستعادة.
- برامج مخصصة — الإضافة عبر منتقي الملفات أو قائمة العمليات أو إدخال المسار، مع مفتاحين مستقلين لكل برنامج.
- الإقلال بتوقيت المخرج — تعيين متغير TZ ل العملية الابنة فقط بعد استقرار المخرج، دون تعديل توقيت النظام أو السجل أو حقن DLL.
- عمل خلفي بأقل إزعاج — تفويض UAC مرة واحدة عند التثبيت، تشغيل بمهمة ممتازة، وإخفاء النافذة إلى علبة النظام.
- تحديث تلقائي موقّع — فحص صامت لإصدارات GitHub، ثم تنزيل وتحقق توقيع وتثبيت وإعادة تشغيل.

## البداية السريعة

### 1. التثبيت

نزّل ProxyGuard_0.5.1_x64-setup.exe من Releases ووافق على UAC. هذا هو التفويض الوحيد لكتابة القواعد وتسجيل مهمة بدء التشغيل. بعد التثبيت تعمل الخدمة في الخلف مع أيقونة في العلبة.

### 2. البلد المسموح

اختر بلد المخرج المسموح في اللوحة (الافتراضي US). أي IP خارج القائمة يُعد استثناءً.

### 3. تسجيل البرامج المستهدفة

شغّل Codex أو Claude مرة واحدة تُحفظ المسارات. أضف برامج أخرى عبر "استعراض" أو قائمة العمليات أو إدخال المسار.

### 4. الإقلال بتوقيت المخرج

بعد استقرار المخرج يصبح زر "الإقلال بالتوقيت" متاحاً. التفاصيل في قسم طريقة العمل.

| المفتاح | الوظيفة |
| --- | --- |
| الحظر عند الانقطاع | يكتب قاعدة منع صادر إذا كان المخرج خارج القائمة أو تعذر تأكيده، ويحذفها بعد الاستعادة. |
| الإقلال بتوقيت المخرج | يسمح بإقلال البرنامج عبر ProxyGuard بتوقيت المخرج. |

## طريقة العمل

تحديد المخرج — كل 5 ثوانٍ طلب إلى api.ipify.org للحصول على IP، والاستعلام عن البلد والمنطقة الزمنية من ipwho.is عند تغيّر IP فقط. خارج القائمة أو فشلان متتاليان يعنيان حظراً فورياً، وبعد الاستعادة تُحذف القواعد.

استقرار المخرج — يُسمح بالإقلال بتوقيت المخرج بعد ثلاثة اكتشافات متتالية لنفس IP في بلد مسموح. تُعاد التهيئة عند تغيّر IP أو فشل الكشف.

المنطقة الزمنية — يُعيّن متغير TZ فقط للعملية الابنة (timezone.id من ipwho.is أو المنطقة الرئيسية للبلد). الإقلال عبر runas /trustlevel:0x20000 دون وراثة صلاحيات المسؤول، ولا تتأثر العمليات القائمة بتغيّر IP.

دورة الحياة — إغلاق النافذة إخفاء إلى العلبة فقط؛ "خروج" يوقف الحماية لكن القواعد تبقى حتى الإقلال التالي. عند الإزالة يحذف المثبّت القواعد ثم المهمة.

## التحديث التلقائي

منذ 0.5.1 يتحقق التطبيق صامتاً من التحديثات عند الإقلال، وهناك زر للتحقق في اللوحة. بعد العثور على إصدار جديد انقر "تحديث الآن" لتتم_process التنزيل والتحقق من التوقيع والتثبيت وإعادة التشغيل.

مصدر التحديث: github.com/bliessKX/proxyguard/releases/latest/download/latest.json. يبدأ التثبيت من الخدمة ذات الصلاحية، ويعيد خطاف NSISإنشاء المهمة. تبقى قواعد جدار الحماية أثناء التحديث (fail-closed).

- [CHANGELOG](../CHANGELOG.md) · [English](README.en.md) · [简体中文](../README.md)

## الأسئلة الشائعة

<details>
<summary>هل يمكن الترقية من 0.5.0؟</summary>

لا. 0.5.0 لا يحتوي على تحديث تلقائي؛ ثبّت 0.5.1 يدوياً مرة واحدة.

</details>

<details>
<summary>هل تستمر الحماية بعد إغلاق النافذة؟</summary>

نعم. النافذة تُخفى فقط إلى العلبة، و"خروج" هو الذي يوقف الخدمة.

</details>

<details>
<summary>هل يغيّر تمويه التوقيت عنوان IP؟</summary>

لا. يعيّن TZ فقط للعملية الابنة؛ IP الحقيقي وقواعد الخدمة لا تتغير.

</details>

<details>
<summary>لماذا لا يُحظر Claude Code (node.exe)؟</summary>

الحظر بحسب مسار exe؛ CLI عبر node.exe لا يمكن تحديده، ولا يُحظر node.exe عموماً.

</details>

<details>
<summary>أين تُحفظ الإعدادات؟</summary>

في guard.json داخل AppData؛ التحديث وإعادة التثبيت لا يحذفانها.

</details>

## المساهمة

أبلغ عن المشاكل عبر Issues وحسّن الكود والوثائق عبر Pull Requests. قبل الإرسال: شغّل npm run build، واختبر التثبيت والإزالة والترقية فعلياً على Windows، ولا تلتزم بالمفتاح الخاص.

## إخلاء المسؤولية

هذا المشروع لإدارة الإعدادات وتشخيص الشبكة بشكل قانوني. استخدمه وفق القواعد وشروط الخدمات المستهدفة. المؤلف لا يضمن الملاءمة لأي سيناريو، ولا يوفر تراخيص أو مفاتيح لبرامج طرف ثالث.

## الترخيص

هذا المشروع مرخّص بموجب[ترخيص MIT](../LICENSE).
