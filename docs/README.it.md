# ProxyGuard — Protezione di rete per programma quando l'uscita non è affidabile

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard è un servizio in background per Windows. Ogni 5 secondi verifica il Paese dell'IP pubblico in uscita. Se il Paese non è nell'elenco consentito (di solito per una disconnessione VPN) o non può essere confermato, ProxyGuard scrive regole di blocco in uscita nel firewall di Windows per i programmi di destinazione e mostra una notifica. Quando l'uscita torna normale, le regole vengono rimosse automaticamente. Dalla versione 0.5.1 supporta aggiornamenti automatici firmati.

## 快速入门 / Quick start

1. Scarica `ProxyGuard_0.5.1_x64-setup.exe` da [Releases](https://github.com/bliessKX/proxyguard/releases/latest) e accetta il prompt UAC.
2. Seleziona il Paese di uscita consentito nel pannello (predefinito: US).
3. Avvia una volta Codex / Claude oppure aggiungi un qualsiasi `.exe` in "Destinazioni".

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
