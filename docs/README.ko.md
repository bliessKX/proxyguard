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

# 프록시가드

**종료가 비정상일 때 프로그램 수준 네트워크 가드레일. **

ProxyGuard는 Windows 데스크톱 데몬입니다. 지역공중망 수출국가를 지속적으로 탐지합니다. 내보내기가 허용된 범위 내에 있지 않다는 것을 발견하면(일반적으로 VPN 연결 끊김 또는 감지 실패로 인해) 지정된 대상 프로그램에 대한 Windows 방화벽 아웃바운드 차단 규칙을 즉시 작성하고 프롬프트를 표시합니다. 내보내기가 복원되면 규칙이 자동으로 취소되고 프로그램이 인터넷에 다시 연결됩니다.

`codex.exe` 및 `claude.exe`는 기본적으로 보호됩니다. 0.5.0부터 모든 `.exe`를 추가할 수 있으며 "시간대 일관성 시작"이 제공됩니다. 0.5.2부터 서명 확인을 통한 자동 업데이트가 지원됩니다.

> [!중요]
> 이는 누수 없는 커널 수준 스위치가 아닌 **프로그램 수준** 페일클로즈 가드레일입니다. 탐지 간격은 5초이고 규칙 작성에 시간이 걸리며 설정된 연결이 즉시 중단되지 않을 수 있습니다. 사용하기 전에 알려진 경계를 읽어 보십시오.

---

## 기능

- **모니터링 및 자동 차단 종료** — 공용망 내보내기 IP를 5초마다 감지하고, IP가 변경될 때만 국가를 쿼리합니다. 수출이 허가된 국가가 아니거나, 연속해서 2회 확인이 불가능한 경우에는 실패로 간주되어 대상 프로그램이 차단됩니다.
- **프로그램 수준 방화벽 규칙** - 실행 파일 경로에 따라 `codex.exe`, `claude.exe` 및 선택적 프로그램에 대한 아웃바운드 차단 규칙을 작성합니다. "일률적인" 네트워크 연결 끊김을 방지하기 위해 내보내기가 복원된 후 자동으로 삭제됩니다.
- **자체 선택 대상 프로그램** - 파일 선택기, 실행 프로세스 목록 또는 수동 입력을 통해 `.exe`를 추가합니다. 각 프로그램은 "연결 끊김 시 차단"과 "시간대 위장 시작"을 독립적으로 전환할 수 있습니다.
- **시간대 일관성 시작** — 송신이 안정된 후 ProxyGuard를 통해 대상 프로그램을 시작할 때 하위 프로세스에 대해 `TZ` 환경 변수만 설정되므로 현지 시간대가 송신 IP 위치와 일치합니다. 시스템 시간대를 수정하거나 DLL을 삽입하거나 네트워크 트래픽을 다시 작성하지 않습니다.
- **낮은 간섭 영구** — 설치 중 일회성 UAC 인증, 가장 높은 권한의 예약된 작업에 의해 백그라운드에서 실행됩니다. 창을 닫으면 트레이에 숨겨집니다.
- **서명 자동 업데이트** — GitHub 릴리스를 자동으로 확인하기 시작합니다. 새 버전이 발견되면 한 번의 클릭으로 다운로드, 확인, 설치 및 다시 시작하십시오. 업그레이드 중에 페일클로즈를 유지하세요.

## 빠른 시작

### 1. 설치

[릴리스](https://github.com/bliessKX/proxyguard/releases/latest)에서 `ProxyGuard_0.5.2_x64-setup.exe`를 다운로드하고 실행한 후 UAC 팝업 창에서 "예"를 클릭하세요. 이는 방화벽 규칙을 작성하고 자동 시작 예약 작업을 등록하는 데 필요한 유일한 관리자 권한입니다.

설치가 완료되면 데몬 프로세스가 자동으로 실행되고 트레이 아이콘은 영구적으로 유지됩니다.

> 0.5.0을 설치한 사용자: 0.5.0 **내장 업데이트가 없습니다**, 0.5.2을 수동으로 한 번 설치하시면 자동으로 업데이트됩니다. 이전 버전을 제거해도 구성이 손실되지 않습니다(`guard.json`는 AppData에 있음).

### 2. 수출 허용 국가 설정

패널에서 "수출 허용 국가"를 선택하십시오(기본값 `US`). 송신 IP가 이 목록에 없으면 예외로 간주됩니다.

### 3. 대상 프로그램 등록

Codex나 Claude를 시작하면 프로그램 경로가 자동으로 등록되며, 실행 중이 아니더라도 차단 규칙이 적용됩니다.

다른 프로그램을 보호해야 하는 경우 "대상 프로그램" 패널에서:

- **찾아보기...**를 클릭하여 exe를 선택합니다.
- 또는 **실행 중인 프로세스에서 선택**을 클릭하고 필터링한 후 클릭합니다.
- 또는 전체 경로를 직접 입력하고 Enter를 누르세요.

각 옵션 프로그램은 독립적으로 설정할 수 있습니다.

| 스위치 | 기능 |
| --- | --- |
| 네트워크 연결이 끊어지면 차단 | 수출이 허용된 국가가 아닌 경우(또는 확인할 수 없는 경우) 방화벽 아웃바운드 차단 규칙을 작성합니다. 복구 후 자동으로 삭제됩니다. 스위치를 끄거나 프로그램을 제거하면 해당 규칙이 즉시 취소됩니다. |
| 시간대 가장 무도회 출시 | ProxyGuard를 통해 종료 시간대로 프로그램을 시작할 수 있습니다. |

내장된 `codex.exe` / `claude.exe`는 항상 차단되어 제거할 수 없습니다. 경로는 기존 절대 경로 `.exe`여야 하며 명령줄을 손상시키는 `" % & | < > ^ !`와 같은 문자를 포함할 수 없습니다.

### 4. (선택) 종료 시간대로 프로그램을 시작합니다.

수출 안정성 결정이 통과되면 패널에 "시간대 위장 준비됨"이 표시됩니다. 이때 "Start with xxx" 버튼을 사용하여 대상 프로그램을 시작할 수 있습니다. 자세한 내용은 작동 원리를 참조하세요.

## 작동 원리

**수출 결정. ** 공용 IP를 얻으려면 5초마다 `api.ipify.org`를 요청하세요. IP가 변경될 때 국가 및 IANA 시간대를 쿼리하려면 `ipwho.is`만 요청하세요. 수출 국가가 허용 목록에 없거나 쿼리가 연속으로 두 번 실패하면 대상 프로그램에 대해 Windows 방화벽 아웃바운드 차단 규칙이 즉시 작성됩니다. 복구 후 규칙은 자동으로 지워집니다. GeoIP는 물리적 위치와 동일하지 않은 데이터베이스 속성입니다.

**수출 안정성. ** 시간대 일관성은 동일한 허용 국가의 수출 IP가 3회 연속 감지된 후에만 활성화됩니다. 송신이 허용 범위를 벗어나거나, 감지에 실패하거나, IP가 변경되면 카운트가 재설정됩니다.

**시간대 일관성이 활성화되었습니다. ** ProxyGuard를 통해 대상 프로그램 시작 시 하위 프로세스에 대한 `TZ` 환경 변수만 설정하며 값은 종료 IP가 위치한 시간대(`ipwho.is`의 `timezone.id`; 누락된 경우 US → `America/New_York` 등 해당 국가의 기본 시간대로 대체됩니다.) 데몬은 가장 높은 권한으로 실행되므로 대상 프로그램은 `runas /trustlevel:0x20000`(기본 사용자 권한)로 시작되며 관리자 권한을 상속하지 않습니다. 실패 시 권한 있는 시작으로 자동으로 돌아가지 않습니다. IP 변경 후 시작된 프로그램은 수동적으로 변경되지 않으며 목록에 "종료가 변경되었으므로 다시 시작해야 합니다"라고 표시됩니다.

**수명주기. ** 창을 닫으면 트레이에 숨겨지고 데몬은 계속 실행됩니다. 트레이를 "종료"하면 가드가 중지되지만, 작성된 차단 규칙은 다음에 재결정이 시작될 때까지 유지됩니다. 제거 시 설치 프로그램은 먼저 이 프로그램에서 생성한 모든 방화벽 규칙을 삭제한 다음 예약된 작업을 삭제합니다.

## 자동 업데이트

0.5.2부터 애플리케이션은 시작 시 자동으로 업데이트를 확인하며, 패널 상단에 있는 "업데이트 확인"을 수동으로 클릭할 수도 있습니다. 새 버전을 찾은 후 "지금 업데이트"를 클릭하면 다운로드, 서명 확인, 설치가 자동으로 완료되고 다시 시작됩니다.

- 업데이트 소스: `https://github.com/bliessKX/proxyguard/releases/latest/download/latest.json`
- Tauri 업데이터의 minisign 서명 확인을 사용하세요. 공개 키는 `src-tauri/tauri.conf.json`에 내장되어 있습니다.
- 업데이트 설치는 승격된 데몬 프로세스에 의해 트리거되고 NSIS 후크가 다시 빌드되며 예약된 작업이 즉시 시작됩니다. 업그레이드하는 동안 방화벽 규칙은 그대로 유지(페일클로즈)되며 "제거되었지만 보호되지 않음" 창은 그대로 유지됩니다.

관리자는 새 버전을 출시합니다. 즉, `package.json`, `src-tauri/tauri.conf.json` 및 `src-tauri/Cargo.toml`의 세 가지 버전 번호를 동기식으로 수정하고 GitHub Actions Secret `TAURI_SIGNING_PRIVATE_KEY`를 구성한 다음 소문자 태그 `vX.Y.Z`를 푸시합니다. CI는 `.exe`, `.sig` 및 `latest.json`에 서명하고 업로드합니다. 개인 키는 오프라인으로 백업해야 하며 **웨어하우스에 제출하면 안 됩니다**.

## 문서

- [업데이트 내역(CHANGELOG)](../CHANGELOG.md) — 0.3.0 / 0.4.0 / 0.5.0 / 0.5.2 각 버전의 자세한 설명과 변경 사항을 기록한 원본 README의 전체 텍스트입니다.
- [다국어 문서](README.md) — 영어, 중국어 번체, 일본어 등 23개 언어로 번역
- 소스에서 빌드
- 알려진 경계

### 소스에서 빌드

Windows, Node.js LTS, Rust(MSVC 도구 체인), Microsoft C++ 빌드 도구 및 WebView2 런타임이 필요합니다.

```powershell
npm install
npx tauri icon .\app-icon.png   # 首次构建前生成 src-tauri/icons，源码包未包含图标
npm run desktop:build           # 产物位于 src-tauri\target\release\bundle\nsis\
```

로컬에서 서명 키를 생성하고 서명을 사용하여 빌드합니다.

```powershell
npx tauri signer generate -w ~/.tauri/proxyguard.key --ci
$env:TAURI_SIGNING_PRIVATE_KEY = (Get-Content ~/.tauri/proxyguard.key -Raw)
npm run desktop:build
```

### 알려진 경계

- **제로 누수 커널 레벨 스위치가 아닙니다. ** 탐지 간격은 5초이며, 규칙 작성에는 수백 밀리초가 소요됩니다. 이 기간 동안 트래픽이 통과할 수 있습니다. 설정된 TCP 연결은 일반적으로 다시 설정될 때까지 적용되지 않습니다.
- **프로그램 경로에 따라 차단됩니다. ** 등록된 exe 본문만 덮어쓸 수 있습니다. Claude Code가 `node.exe`로 CLI(npm 설치 방식)를 실행하면 정확하게 차단할 수 없습니다. Claude 데스크톱 버전의 하위 프로세스가 다른 경로를 가지고 있는 경우 덮어쓰지 않습니다.
- **감지된 것은 각 프로세스의 실제 종료가 아닌 로컬 시스템 종료입니다**. 대상 프로그램이 시스템 라우팅을 우회하는 경우(예: 자체 프록시와 함께 제공) 탐지 결과는 해당 프로그램의 실제 종료를 나타낼 수 없습니다.
- **시간대 위장은 시간대만 위장할 수 있으며 IP는 위장할 수 없습니다. ** 대상 프로그램은 여전히 ​​실제 종료 IP를 사용합니다. 본 프로젝트는 HTTPS 중개자 역할을 하지 않으며 대상 서비스의 지역 판단 규칙을 변경하지 않으며 지역 검사 통과를 보장하지 않습니다.
- **`TZ`는 모든 프로그램에서 인식되지 않습니다. ** Node.js, Python, Go 및 대부분의 크로스 플랫폼 프로그램에서 읽을 수 있습니다. Windows API를 직접 호출하는 기본 프로그램이나 일부 Chromium/Electron 프로그램은 이를 무시합니다. ProxyGuard를 통해 시작된 경우에만 적용됩니다.
- **실행하려면 관리자 권한이 필요합니다. ** 일반 사용자로 시작하면 방화벽에 쓰기가 실패하고 인터페이스에 오류가 표시되며 실수로 차단된 것으로 보고되지 않습니다.
- **제3자 서비스. ** 공용 IP 및 국가/시간대 쿼리는 각각 `api.ipify.org` 및 `ipwho.is`로 전송됩니다. 관리 기기에서 사용하기 전에 조직 정책을 확인하세요.
- 이 도구는 WDAC, Defender 또는 시스템 보안 정책을 수정하지 않습니다.

## 인터페이스 미리보기

| 감지 중 | 출시 | 연결 끊기 |
| --- | --- | --- |
| <img src="https://github.com/user-attachments/assets/0e37858d-1d69-4dd6-b1eb-e6093a2bf8a4" alt="检测中" width="420" /> | <img src="https://github.com/user-attachments/assets/f5079db3-a953-4584-9434-a560ad793ae3" alt="放行" width="420" /> | <img src="https://github.com/user-attachments/assets/df563efb-c394-4736-b8c6-131ecfc11f0c" alt="断开" width="420" /> |

## FAQ

<details>
<summary>0.5.0을 0.5.2로 자동 업그레이드할 수 있나요?</summary>

0.5.0에는 내장 업데이터가 없습니다. 0.5.2을 수동으로 한 번 설치하면 이후 자동으로 업데이트를 확인합니다. 0.5.2부터 시작하는 버전은 자동 업데이트를 지원합니다.

</details>

<details>
<summary>창을 닫은 후에도 여전히 보호되나요?</summary>

에. 창을 닫으면 단순히 트레이에 숨겨지고 데몬은 계속해서 방화벽 규칙을 감지하고 유지 관리합니다. 가드는 트레이 메뉴의 "종료"로만 정지되지만, 작성된 규칙은 다음 시작 시까지 유지되어 재심사됩니다.

</details>

<details>
<summary>시간대 위장으로 인해 내 IP 또는 서비스 지역 결정이 변경됩니까?</summary>

습관. 종료 IP와 일치하는 현지 시간대를 만들기 위해 대상 하위 프로세스에 대한 `TZ` 환경 변수만 설정합니다. 실제 내보내기 IP는 변경되지 않고 유지되며 서버 측 지역 규칙도 변경되지 않습니다. 대상 서비스의 이용 약관을 직접 확인하시기 바랍니다.

</details>

<details>
<summary>Claude Code(node.exe)가 차단되지 않는 이유는 무엇입니까?</summary>

ProxyGuard는 실행 파일 경로로 차단합니다. npm으로 설치된 클로드 코드는 `node.exe`로 실행되며 정확하게 식별할 수 없습니다. 실수로 다른 Node 프로그램을 손상시키지 않기 위해 이 프로젝트는 `node.exe`를 전역적으로 차단하지 않습니다. 보호가 필요한 경우 독립적인 exe 경로가 있는 데스크톱 버전을 사용하거나 해당 exe를 직접 추가하세요.

</details>

<details>
<summary>업데이트는 안전합니까? 수동으로 다운로드해야 합니까?</summary>

새 버전을 검색한 후 "지금 업데이트"를 클릭하면 자동으로 다운로드, 확인, 설치 및 다시 시작됩니다. 업데이트 패키지는 minisign으로 서명되며 공개 키는 앱에 내장되어 있습니다. 서명이 일치하지 않으면 설치가 거부됩니다. `.sig` 및 `latest.json`는 업데이트 프로그램에서 자동으로 사용되므로 수동으로 다운로드할 필요가 없습니다.

</details>

<details>
<summary>관리자 권한으로 를 계속 실행해야 합니까?</summary>

설치 중에 한 번만 승인하면 됩니다. 방화벽 쓰기 및 자동 시작은 가장 높은 권한의 예약된 작업에 의해 완료되며 UAC는 더 이상 일일 작업 중에 트리거되지 않습니다. 대상 프로그램은 `runas /trustlevel:0x20000`를 통해 기본 사용자 권한으로 실행되며 관리자 권한을 상속하지 않습니다.

</details>

<details>
<summary>구성이 손실됩니까?</summary>

아니요. `guard.json`는 AppData에 저장되며 업그레이드, 제거 및 재설치로 삭제되지 않습니다. 0.4.0부터 시작하는 구성은 마이그레이션 없이 0.5.x에서 직접 읽을 수 있습니다.

</details>

## 기여

[문제](https://github.com/bliessKX/proxyguard/issues)를 통해 자유롭게 문제를 보고하거나 제안을 하거나, [풀 요청](https://github.com/bliessKX/proxyguard/pulls)을 통해 코드 및 문서를 개선하세요.

제출하기 전에 확인하십시오:

- `npm run build`가 통과되었습니다.
- 방화벽 규칙, 예약된 작업 또는 설치 후크와 관련된 변경의 경우 Windows에서 실제 설치/제거/업그레이드 테스트를 완료하십시오.
- IDE 로컬 구성으로 서명 개인 키를 커밋하지 마세요.

문서를 번역할 때에는 장 구조를 일관되게 유지하면서 [docs/README.en.md](README.en.md) 또는 이 파일부터 시작하시기 바랍니다.

## 면책조항

이 프로젝트는 법률 시스템 구성 관리, 네트워크 장애 진단 및 개인 도구 개발에만 사용됩니다. 규정에 맞게 이용하시고, 대상 프로그램과 서비스 약관을 직접 확인하시기 바랍니다. 저자는 이 도구가 특정 시나리오에 적합하다는 것을 보증하지 않으며 이 도구의 사용으로 인해 발생하는 손실에 대해 책임을 지지 않습니다.

이 프로젝트는 타사 소프트웨어에 대한 라이센스, 키 또는 활성화 권한을 제공하지 않으며 서비스 제공업체의 지역 제한 또는 승인 메커니즘을 우회하도록 권장하지도 않습니다. 책임 있는 사용에 대한 경계는 알려진 경계를 읽어보세요.

## 라이센스

이 프로젝트는 [MIT 라이선스](../LICENSE)에 따라 라이선스가 부여됩니다.
