# ProxyGuard — حماية شبكة على مستوى البرنامج عند خلل المخرج

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard هي خدمة خلفية لنظام Windows. تتحقق كل 5 ثوانٍ من بلد عنوان IP العام للخارج. إذا لم يكن البلد في القائمة المسموحة (غالباً بسبب انقطاع VPN) أو تعذر التأكد منه، تكتب ProxyGuard قواعد حظر صادر في جدار حماية Windows للبرامج المستهدفة وتعرض تنبيهاً. وعند عودة الاتصال تُحذف القواعد تلقائياً. منذ الإصدار 0.5.1 تدعم التحديث التلقائي الموقّع.

## 快速入门 / Quick start

1. نزّل `ProxyGuard_0.5.1_x64-setup.exe` من [Releases](https://github.com/bliessKX/proxyguard/releases/latest) ووافق على طلب UAC.
2. اختر بلد الإخراج المسموح به في اللوحة (الافتراضي: US).
3. شغّل Codex أو Claude مرة واحدة، أو أضف أي ملف `.exe` من قسم الأهداف.

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
