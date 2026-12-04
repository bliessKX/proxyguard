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

# ProxyGuard

**Poręcze sieciowe na poziomie programu, gdy wyjścia są nieprawidłowe. **

ProxyGuard to demon pulpitu systemu Windows. W sposób ciągły wykrywa kraj eksportu lokalnej sieci publicznej. Gdy wykryje, że eksport nie mieści się w dozwolonym zakresie (zwykle z powodu rozłączenia VPN lub niepowodzenia wykrywania), natychmiast zapisuje reguły blokowania ruchu wychodzącego Zapory systemu Windows dla określonego programu docelowego i wyświetla monit; po przywróceniu eksportu reguły są automatycznie anulowane, a program ponownie łączy się z Internetem.

`codex.exe` i `claude.exe` są domyślnie chronione. Począwszy od wersji 0.5.0 można dodać dowolny `.exe` i zapewnione jest „uruchamianie spójności strefy czasowej”; począwszy od wersji 0.5.1 obsługiwane są automatyczne aktualizacje z weryfikacją podpisu.

> [!WAŻNE]
> To jest **na poziomie programu** zabezpieczenie przed awarią, a nie przełącznik na poziomie jądra o zerowym wycieku. Interwał wykrywania wynosi 5 sekund, pisanie reguł jest czasochłonne, a nawiązane połączenia nie mogą zostać natychmiast przerwane. Przed użyciem należy zapoznać się ze znanymi granicami.

---

## Funkcje

- **Monitorowanie wyjścia i automatyczne blokowanie** — Wykrywa adres IP eksportu sieci publicznej co 5 sekund i sprawdza kraj tylko w przypadku zmiany adresu IP. Jeśli eksport nie będzie pochodził z dozwolonego kraju lub nie będzie mógł zostać potwierdzony dwa razy z rzędu, zostanie potraktowany jako nieudany, a program docelowy zostanie zablokowany.
- **Reguły zapory ogniowej na poziomie programu** - Zapisz reguły blokowania ruchu wychodzącego dla `codex.exe`, `claude.exe` i programów opcjonalnych zgodnie ze ścieżką pliku wykonywalnego; automatycznie je usuwaj po przywróceniu eksportu, aby uniknąć „jednego rozmiaru dla wszystkich” rozłączenia sieci.
- **Wybrany program docelowy** - Dodaj dowolny `.exe` poprzez selektor plików, listę uruchomionych procesów lub wprowadzanie ręczne. Każdy program może niezależnie przełączać „Blokuj po rozłączeniu” i „Uruchamianie kamuflażu strefy czasowej”.
- **Time Zone Consistent Start** — Po stabilnym wyjściu wyjścia, podczas uruchamiania programu docelowego przez ProxyGuard, dla jego procesu potomnego ustawiana jest tylko zmienna środowiskowa `TZ`, tak aby lokalna strefa czasowa była zgodna z lokalizacją wyjściowego adresu IP. Nie modyfikuje strefy czasowej systemu, nie dodaje bibliotek DLL ani nie przepisuje ruchu sieciowego.
- **Stały niski poziom zakłóceń** — Jednorazowa autoryzacja UAC podczas instalacji, działająca w tle przez zaplanowane zadanie o najwyższym poziomie uprawnień; zamknięcie okna po prostu ukrywa je w zasobniku.
- **Automatyczna aktualizacja podpisu** — Rozpocznij ciche sprawdzanie wydań GitHub. Po znalezieniu nowej wersji pobierz, zweryfikuj, zainstaluj i uruchom ponownie jednym kliknięciem; podczas aktualizacji zachowaj stan awaryjny.

## Szybki start

### 1. Instalacja

Pobierz `ProxyGuard_0.5.1_x64-setup.exe` z [Releases](https://github.com/bliessKX/proxyguard/releases/latest) i uruchom go, kliknij „Tak” w wyskakującym oknie UAC. Jest to jedyne uprawnienie administratora wymagane do pisania reguł zapory sieciowej i rejestrowania zaplanowanych zadań automatycznego uruchamiania.

Po zakończeniu instalacji proces demona uruchamia się automatycznie, a ikona w zasobniku pozostaje stała.

> Użytkownicy, którzy zainstalowali wersję 0.5.0: 0.5.0 **nie ma wbudowanego aktualizatora**, należy raz zainstalować wersję 0.5.1 ręcznie, a aktualizacja zostanie automatycznie zaktualizowana. Odinstalowanie starej wersji nie spowoduje utraty konfiguracji (`guard.json` znajduje się w AppData).

### 2. Ustaw dozwolone kraje eksportu

W panelu wybierz „Dozwolone kraje eksportu” (domyślnie `US`). Jeśli wyjściowy adres IP nie znajduje się na tej liście, jest uważany za wyjątek.

### 3. Zarejestruj program docelowy

Po uruchomieniu Codexu lub Claude'a ścieżki programów zostaną automatycznie zarejestrowane, a następnie reguły blokowania zaczną obowiązywać, nawet jeśli nie są uruchomione.

Gdy chcesz chronić inne programy, w panelu „Program docelowy”:

- Kliknij **Przeglądaj...**, aby wybrać plik exe;
- Lub kliknij **Wybierz z uruchomionych procesów**, przefiltruj i kliknij;
- Lub wprowadź bezpośrednio pełną ścieżkę i naciśnij Enter.

Każdy opcjonalny program można ustawić niezależnie:

| przełącznik | funkcja |
| --- | --- |
| Blokuj, gdy sieć jest odłączona | Napisz regułę blokowania ruchu wychodzącego zapory sieciowej, gdy eksport nie pochodzi z dozwolonego kraju (lub nie można go potwierdzić); zostanie automatycznie usunięty po odzyskaniu. Wyłączenie przełącznika lub usunięcie programu natychmiast anuluje jego zasady. |
| Uruchomienie Maskarady Strefy Czasowej | Umożliwia uruchomienie programu z wyjściową strefą czasową poprzez ProxyGuard. |

Wbudowane `codex.exe` / `claude.exe` są zawsze zablokowane i nie można ich usunąć. Ścieżka musi być istniejącą ścieżką bezwzględną `.exe` i nie może zawierać znaków takich jak `" % & | < > ^ !`, które mogłyby uszkodzić wiersz poleceń.

### 4. (Opcjonalnie) Uruchom program z wyjściową strefą czasową

Po pozytywnym wyniku sprawdzenia stabilności eksportu na panelu wyświetli się komunikat „Gotowy kamuflaż strefy czasowej”. W tym momencie można użyć przycisku „Start z xxx”, aby uruchomić program docelowy. Aby poznać szczegóły, zobacz zasadę działania.

## Zasada działania

**Determinacja eksportu. ** Żądaj `api.ipify.org` co 5 sekund, aby uzyskać publiczny adres IP; poproś tylko `ipwho.is` o zapytanie o kraj i strefę czasową IANA, gdy zmieni się adres IP. Jeśli kraju eksportu nie ma na liście dozwolonych lub zapytanie nie powiedzie się dwa razy z rzędu, dla programu docelowego natychmiast zapisywane są reguły blokowania ruchu wychodzącego Zapory systemu Windows. reguły są automatycznie usuwane po odzyskaniu. GeoIP to przypisanie do bazy danych, a nie lokalizacja fizyczna.

**Stabilność eksportu. ** Spójność stref czasowych jest włączana dopiero po wykryciu eksportowego adresu IP tego samego dozwolonego kraju trzy razy z rzędu. Licznik jest resetowany, gdy wyjście wykracza poza dozwolony zakres, wykrywanie nie powiedzie się lub zmieni się adres IP.

**Włączona spójność stref czasowych. ** Uruchamiając program docelowy poprzez ProxyGuard, ustaw tylko zmienną środowiskową `TZ` dla podprocesu, a wartością jest strefa czasowa, w której znajduje się wyjściowy adres IP (`timezone.id` z `ipwho.is`; w przypadku braku, nastąpi powrót do głównej strefy czasowej kraju, np. US → `America/New_York`). Demon działa z najwyższymi uprawnieniami, więc program docelowy jest uruchamiany z `runas /trustlevel:0x20000` (podstawowe uprawnienia użytkownika) i nie dziedziczy praw administratora; nie powróci po cichu do uprzywilejowanego uruchamiania w przypadku awarii. Programy, które zostały uruchomione po zmianie adresu IP, nie zostaną pasywnie zmienione, a na liście zostanie zaznaczone „Wyjście uległo zmianie i należy je uruchomić ponownie”.

**Cykl życia. ** Zamknięcie okna po prostu ukrywa je w zasobniku, a demon kontynuuje działanie. „Wyjście” z tacy spowoduje zatrzymanie ochrony, ale zapisane zasady blokowania zostaną zachowane do czasu ponownego rozpoczęcia ponownego ustalania. Podczas odinstalowywania instalator najpierw usuwa wszystkie reguły zapory sieciowej utworzone przez ten program, a następnie usuwa zaplanowane zadania.

## Automatyczna aktualizacja

Począwszy od wersji 0.5.1, aplikacja dyskretnie sprawdza dostępność aktualizacji po uruchomieniu. Możesz także ręcznie kliknąć „Sprawdź aktualizacje” u góry panelu. Po odkryciu nowej wersji kliknij „Aktualizuj teraz”, aby automatycznie zakończyć pobieranie, weryfikację podpisu, instalację i ponowne uruchomienie.

- Źródło aktualizacji: `https://github.com/bliessKX/proxyguard/releases/latest/download/latest.json`
- Użyj weryfikacji podpisu minisign aktualizatora Tauri, klucz publiczny jest wbudowany w `src-tauri/tauri.conf.json`.
- Instalacja aktualizacji jest uruchamiana przez proces demona z podwyższonym poziomem uprawnień, hak NSIS zostanie odbudowany i zaplanowane zadanie zostanie natychmiast uruchomione; reguły zapory sieciowej pozostaną nienaruszone (zamknięte w przypadku awarii) podczas aktualizacji, a okno „odinstalowany, ale niechroniony” nie zostanie pozostawione.

Opiekun wydaje nową wersję: synchronicznie zmodyfikuj trzy numery wersji `package.json`, `src-tauri/tauri.conf.json` i `src-tauri/Cargo.toml`, skonfiguruj klucz tajny akcji GitHub `TAURI_SIGNING_PRIVATE_KEY`, a następnie wciśnij znacznik z małą literą `vX.Y.Z`. CI podpisze i prześle `.exe`, `.sig` i `latest.json`. Kopia zapasowa klucza prywatnego musi zostać utworzona w trybie offline i **nigdy nie przekazywana do magazynu**.

## Dokumentacja

- [Historia aktualizacji (CHANGELOG)](../CHANGELOG.md) — Pełny tekst oryginalnego pliku README, zawierający szczegółowy opis i zmiany każdej wersji 0.3.0 / 0.4.0 / 0.5.0 / 0.5.1
- [Dokument wielojęzyczny](README.md) — Tłumaczenie na 23 języki, w tym angielski, chiński tradycyjny i japoński
- Kompiluj ze źródła
- znane granice

### Kompiluj ze źródła

Wymaga systemu Windows, Node.js LTS, Rust (łańcuch narzędzi MSVC), narzędzi Microsoft C++ Build Tools i środowiska wykonawczego WebView2.

XXKOD0XX

Wygeneruj klucz podpisu lokalnie i zbuduj z podpisem:

XXKOD1XX

### Znane granice

- **Nie jest to przełącznik poziomu jądra o zerowym wycieku. ** Okres wykrywania wynosi 5 sekund, a pisanie reguł zajmuje setki milisekund. W tym okresie może odbywać się ruch uliczny; ustanowione połączenie TCP zwykle nie zaczyna działać, dopóki nie zostanie ponownie nawiązane.
- **Blokuj według ścieżki programu. ** Nadpisać można tylko zarejestrowaną treść exe. Jeśli Claude Code uruchamia CLI (metoda instalacji npm) z `node.exe`, nie można go dokładnie zablokować; jeśli podproces wersji komputerowej Claude ma inne ścieżki, nie zostanie nadpisany.
- **Wykrywane jest wyjście z systemu lokalnego**, a nie faktyczne wyjście każdego procesu. Jeśli program docelowy omija routing systemowy (na przykład ma własny serwer proxy), wyniki wykrycia nie mogą odzwierciedlać jego prawdziwego wyjścia.
- **Kamuflaż strefy czasowej może zamaskować tylko strefę czasową, ale nie adres IP. ** Program docelowy nadal używa prawdziwego wyjściowego adresu IP. Ten projekt nie pełni roli pośrednika HTTPS, nie zmienia zasad oceny regionu usługi docelowej i nie gwarantuje przejścia jakiejkolwiek kontroli regionu.
- **`TZ` nie jest rozpoznawany przez wszystkie programy. ** Przeczytaje to Node.js, Python, Go i większość programów wieloplatformowych; programy natywne, które bezpośrednio wywołują API systemu Windows lub niektóre programy Chromium/Electron, zignorują to. Działa tylko po uruchomieniu przez ProxyGuard.
- ** Do uruchomienia wymagane są uprawnienia administratora. ** Po uruchomieniu jako zwykły użytkownik zapis do zapory nie powiedzie się, a interfejs wyświetli błąd i nie zostanie błędnie zgłoszony jako zablokowany.
- **Usługi stron trzecich. ** Zapytania o publiczny adres IP i kraj/strefę czasową są wysyłane odpowiednio do `api.ipify.org` i `ipwho.is`; przed użyciem na zarządzanych urządzeniach prosimy o potwierdzenie zasad organizacji.
- To narzędzie nie modyfikuje WDAC, Defender ani żadnych zasad bezpieczeństwa systemu.

## Podgląd interfejsu

| W trakcie wykrywania | Zwolnij | Rozłącz |
| --- | --- | --- |
| <img src="https://github.com/user-attachments/assets/0e37858d-1d69-4dd6-b1eb-e6093a2bf8a4" alt="检测中" width="420" /> | <img src="https://github.com/user-attachments/assets/f5079db3-a953-4584-9434-a560ad793ae3" alt="放行" width="420" /> | <img src="https://github.com/user-attachments/assets/df563efb-c394-4736-b8c6-131ecfc11f0c" alt="断开" width="420" /> |

## Często zadawane pytania

<details>
<summary>Czy 0.5.0 można automatycznie zaktualizować do wersji 0.5.1?</summary>

Nr 0.5.0 nie ma wbudowanego aktualizatora. Zainstaluj raz ręcznie wersję 0.5.1, a później automatycznie sprawdzi ona dostępność aktualizacji. Wersje począwszy od 0.5.1 obsługują automatyczne aktualizacje.

</details>

<details>
<summary>Czy po zamknięciu okna jest nadal chroniony?</summary>

w. Zamknięcie okna po prostu ukrywa je w zasobniku, a demon nadal wykrywa i obsługuje reguły zapory. Strażnik zostanie zatrzymany jedynie poprzez opcję „Wyjście” w menu zasobnika, lecz zapisane zasady zostaną zachowane do momentu ponownego uruchomienia przy następnym uruchomieniu.

</details>

<details>
<summary>Czy maskowanie strefy czasowej zmieni mój adres IP lub określenie obszaru usług?</summary>

Przyzwyczajenie. Ustawia jedynie zmienną środowiskową `TZ` dla docelowego procesu potomnego, aby lokalna strefa czasowa była zgodna z wyjściowym adresem IP. Rzeczywisty adres IP eksportu pozostaje niezmieniony, a wszelkie zasady regionalne po stronie serwera nie ulegają zmianie. Prosimy o samodzielne potwierdzenie warunków korzystania z usługi docelowej.

</details>

<details>
<summary>Dlaczego kod Claude (node.exe) nie jest zablokowany?</summary>

ProxyGuard blokuje według ścieżki pliku wykonywalnego. Kod Claude zainstalowany przez npm działa jako `node.exe` i nie można go dokładnie zidentyfikować; aby przypadkowo nie uszkodzić innych programów Node, ten projekt nie będzie globalnie blokował `node.exe`. Jeśli potrzebujesz ochrony, użyj wersji na komputer stacjonarny z niezależną ścieżką exe lub samodzielnie dodaj odpowiedni plik exe.

</details>

<details>
<summary>Czy aktualizacja jest bezpieczna? Czy muszę go pobrać ręcznie?</summary>

Po odkryciu nowej wersji kliknij „Aktualizuj teraz”, aby pobrać, zweryfikować, zainstalować i automatycznie uruchomić ponownie. Pakiety aktualizacji są podpisane minisignem, a klucz publiczny jest wbudowany w aplikację; niezgodne podpisy odmówią instalacji. `.sig` i `latest.json` są automatycznie używane przez aktualizator i nie wymagają ręcznego pobierania.

</details>

<details>
<summary>Czy muszę nadal uruchamiać z uprawnieniami administratora?</summary>

Wystarczy raz autoryzować go podczas instalacji. Zapisywanie zapory ogniowej i automatyczne uruchamianie są uzupełniane przez zaplanowane zadania o najwyższych uprawnieniach, a funkcja UAC nie będzie już uruchamiana podczas codziennej pracy. Program docelowy jest uruchamiany z podstawowymi uprawnieniami użytkownika poprzez `runas /trustlevel:0x20000` i nie dziedziczy praw administratora.

</details>

<details>
<summary>Czy konfiguracja zostanie utracona?</summary>

Nie. `guard.json` jest zapisany w AppData i nie zostanie usunięty podczas aktualizacji, odinstalowania i ponownej instalacji. Konfiguracje począwszy od wersji 0.4.0 można odczytać bezpośrednio w wersji 0.5.x bez migracji.

</details>

## Wesprzyj

Możesz zgłaszać problemy lub sugestie za pośrednictwem [Problemy] (https://github.com/bliessKX/proxyguard/issues) lub ulepszać kod i dokumentację za pomocą [Żądań ściągnięcia] (https://github.com/bliessKX/proxyguard/pulls).

Przed przesłaniem potwierdź:

- `npm run build` zaliczony;
- W przypadku zmian dotyczących reguł zapory sieciowej, zaplanowanych zadań lub punktów instalacyjnych, należy przeprowadzić rzeczywisty test instalacji/dezinstalacji/aktualizacji w systemie Windows;
- Nie zatwierdzaj klucza prywatnego podpisującego w lokalnej konfiguracji IDE.

Tłumaczenie dokumentu należy rozpocząć od [docs/README.en.md](README.en.md) lub tego pliku, zachowując spójną strukturę rozdziałów.

## Zastrzeżenie

Ten projekt służy wyłącznie do zarządzania konfiguracją systemu prawnego, diagnozowania usterek sieci i opracowywania narzędzi osobistych. Prosimy o korzystanie z niego w sposób zgodny z przepisami i samodzielne potwierdzenie docelowego programu i warunków świadczenia usług. Autor nie gwarantuje, że narzędzie to sprawdzi się w jakimkolwiek konkretnym scenariuszu, ani nie ponosi odpowiedzialności za jakiekolwiek straty spowodowane użyciem tego narzędzia.

Projekt ten nie zapewnia licencji, kluczy ani praw aktywacyjnych do oprogramowania stron trzecich, ani nie zachęca do obchodzenia regionalnych ograniczeń lub mechanizmów autoryzacji dostawcy usług. Aby zapoznać się z granicami odpowiedzialnego użytkowania, przeczytaj Znane granice.

## Licencja

Ten projekt jest objęty licencją [Licencja MIT](../LICENSE).
