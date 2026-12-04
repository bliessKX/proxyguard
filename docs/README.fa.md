# ProxyGuard — محافظ شبکه سطحبرنامه هنگام اختلال خروجی

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard یک سرویس پسزمینه برای ویندوز است. هر 5 ثانیه کشور آدرس IP عمومی خروجی را بررسی میکند. اگر کشور در فهرست مجاز نباشد (معمولاً به دلیل قطع VPN) یا نتوان آن را تأیید کرد، ProxyGuard قواعد مسدودسازی خروجی را در فایروال ویندوز برای برنامههای هدف مینویسد و هشدار نمایش میدهد. پس از بازگشت اتصال، قواعد بهطور خودکار حذف میشوند. از نسخه 0.5.1 بهروزرسانی خودکار امضاشده پشتیبانی میشود.

## 快速入门 / Quick start

1. فایل `ProxyGuard_0.5.1_x64-setup.exe` را از [Releases](https://github.com/bliessKX/proxyguard/releases/latest) دانلود کرده و درخواست UAC را تأیید کنید.
2. کشور خروجی مجاز را در پانل انتخاب کنید (پیشفرض: US).
3. یکبار Codex / Claude را اجرا کنید یا هر فایل `.exe` را در بخش اهداف اضافه نمایید.

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
