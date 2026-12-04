# ProxyGuard — 出口異常時的程式級網路護欄

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard 是 Windows 背景守護程式，每 5 秒檢查本機公網出口國家。出口不在允許清單（通常是 VPN 中斷）或無法確認時，立即為目標程式寫入 Windows 防火牆出站封鎖規則並提示；出口恢復後自動解除。0.5.1 起支援簽章自動更新。

## 快速入门 / Quick start

1. 從 [Releases](https://github.com/bliessKX/proxyguard/releases/latest) 下載 `ProxyGuard_0.5.1_x64-setup.exe` 並執行，在 UAC 提示中按「是」。
2. 在面板中選擇允許的出口國家（預設 US）。
3. 啟動一次 Codex 或 Claude，或在「目標程式」中加入任意 `.exe`。

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
