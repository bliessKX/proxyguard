# ProxyGuard — Programowa ochrona sieci przy awarii wyjścia

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard to usługa w tle dla Windows. Co 5 sekund sprawdza kraj publicznego adresu IP. Jeśli kraj nie znajduje się na liście dozwolonych (zwykle z powodu zerwanego VPN) lub nie można go ustalić, tworzy reguły zapory Windows blokujące ruch wychodzący dla wybranych programów i wyświetla powiadomienie. Po przywróceniu połączenia reguły są automatycznie usuwane. Od wersji 0.5.1 obsługiwane są automatyczne aktualizacje z weryfikacją podpisu.

## 快速入门 / Quick start

1. Pobierz `ProxyGuard_0.5.1_x64-setup.exe` z [Releases](https://github.com/bliessKX/proxyguard/releases/latest) i zatwierdź monit UAC.
2. Wybierz dozwolony kraj wyjścia w panelu (domyślnie US).
3. Uruchom Codex / Claude raz lub dodaj dowolny `.exe` w sekcji „Cele".

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
