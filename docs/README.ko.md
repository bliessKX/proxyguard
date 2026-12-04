# ProxyGuard — 출구가 비정상일 때 작동하는 프로세스 수준 네트워크 가드

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard는 Windows 백그라운드 데몬입니다. 5초마다 공용 출구 국가를 확인하며, 허용 목록에 없거나(VPN 연결 끊김 등) 확인할 수 없으면 대상 프로그램에 Windows 방화벽 아웃바운드 차단 규칙을 쓰고 알립니다. 출구가 복구되면 규칙이 자동으로 해제됩니다. 0.5.1부터 서명 자동 업데이트를 지원합니다.

## 快速入门 / Quick start

1. [Releases](https://github.com/bliessKX/proxyguard/releases/latest)에서 `ProxyGuard_0.5.1_x64-setup.exe`를 다운로드해 실행하고 UAC에서 "예"를 선택합니다.
2. 패널에서 허용 출구 국가를 선택합니다(기본값 US).
3. Codex / Claude를 한 번 실행하거나 "대상 프로그램"에 원하는 `.exe`를 추가합니다.

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
