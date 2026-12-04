# ProxyGuard — Програмний захист мережі при порушенні виходу

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard — фоновый демон для Windows. Кожні 5 секунд він перевіряє країну публічного вихідного IP. Якщо країна не у списку дозволених (зазвичай через відключення VPN) або її не вдалося визначити, демон створює правила блокування вихідних з'єднань Windows Firewall для цільових програм і показує сповіщення. Після відновлення правила видаляються автоматично. З версії 0.5.1 підтримуються автоматичні оновлення з перевіркою підпису.

## 快速入门 / Quick start

1. Завантажте `ProxyGuard_0.5.1_x64-setup.exe` зі сторінки [Releases](https://github.com/bliessKX/proxyguard/releases/latest) і підтвердьте запит UAC.
2. Виберіть дозволену країну виходу у панелі (типово US).
3. Запустіть Codex / Claude один раз або додайте будь-який `.exe` у розділ «Цільові програми».

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
