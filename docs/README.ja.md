# ProxyGuard — 出口異常時に動作するプロセス級ネットワークガード

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard は Windows の常駐デーモンです。5 秒ごとにグローバル IP の出口国を確認し、許可リスト外（通常は VPN 切断）または確認できない場合、対象プログラムに対して Windows ファイアウォールの送信ブロック規則を書き込み、通知します。出口が回復すると自動で解除します。0.5.1 以降は署名付き自動更新に対応します。

## 快速入门 / Quick start

1. [Releases](https://github.com/bliessKX/proxyguard/releases/latest) から `ProxyGuard_0.5.1_x64-setup.exe` をダウンロードして実行し、UAC で「はい」を選択します。
2. パネルで許可する出口国を選択します（既定は US）。
3. Codex / Claude を一度起動するか、「ターゲット」に任意の `.exe` を追加します。

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
