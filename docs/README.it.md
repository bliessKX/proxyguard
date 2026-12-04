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

**Guardrail di rete a livello di programma quando le uscite sono anomale. **

ProxyGuard è un demone desktop di Windows. Rileva continuamente il paese di esportazione della rete pubblica locale. Una volta rilevato che l'esportazione non rientra nell'intervallo consentito (in genere a causa della disconnessione della VPN o di un errore di rilevamento), scrive immediatamente le regole di blocco in uscita di Windows Firewall per il programma di destinazione specificato e visualizza un messaggio; una volta ripristinata l'esportazione, le regole vengono automaticamente revocate e il programma viene ricollegato a Internet.

`codex.exe` e `claude.exe` sono protetti per impostazione predefinita. A partire dalla 0.5.0 è possibile aggiungere qualsiasi `.exe` e viene fornito "avvio della coerenza del fuso orario"; a partire dalla versione 0.5.1 sono supportati gli aggiornamenti automatici con verifica della firma.

> [!IMPORTANTE]
> Questo è un guardrail **a livello di programma** con chiusura in caso di guasto, non un interruttore a livello di kernel a perdite zero. L'intervallo di rilevamento è di 5 secondi, la scrittura delle regole richiede tempo e le connessioni stabilite potrebbero non essere interrotte immediatamente. Si prega di leggere i limiti noti prima dell'uso.

---

## Caratteristiche

- **Monitoraggio dell'uscita e blocco automatico**: rileva l'IP di esportazione della rete pubblica ogni 5 secondi e interroga il Paese solo quando l'IP cambia. Se l'esportazione non proviene da un paese consentito o non può essere confermata due volte di seguito, verrà considerata un fallimento e il programma di destinazione verrà bloccato.
- **Regole firewall a livello di programma** - Scrivere regole di blocco in uscita per `codex.exe`, `claude.exe` e programmi opzionali in base al percorso del file eseguibile; eliminarli automaticamente dopo il ripristino dell'esportazione per evitare disconnessioni di rete "uguali per tutti".
- **Programma di destinazione autoselezionato** - Aggiungi qualsiasi `.exe` tramite il selettore di file, eseguendo l'elenco dei processi o inserendo manualmente. Ogni programma può commutare in modo indipendente "Blocca quando disconnesso" e "Avvio mimetizzazione fuso orario".
- **Avvio coerente con fuso orario** — Dopo che l'uscita è stabile, quando si avvia il programma di destinazione tramite ProxyGuard, viene impostata solo la variabile di ambiente `TZ` per il processo figlio, in modo che il fuso orario locale sia coerente con la posizione dell'IP di uscita. Non modifica il fuso orario del sistema, non inserisce DLL né riscrive il traffico di rete.
- **Low Interference Permanent**: autorizzazione UAC una tantum durante l'installazione, eseguita in background dall'attività pianificata con il privilegio più elevato; chiudendo la finestra lo si nasconde semplicemente nel vassoio.
- **Aggiornamento automatico firma**: inizia a controllare silenziosamente le versioni di GitHub. Una volta trovata una nuova versione, scarica, verifica, installa e riavvia con un clic; mantenere il fail-close durante l'aggiornamento.

## Avvio rapido

### 1. Installazione

Scarica `ProxyGuard_0.5.1_x64-setup.exe` da [Releases](https://github.com/bliessKX/proxyguard/releases/latest) ed eseguilo, fai clic su "Sì" nella finestra pop-up UAC. Questa è l'unica autorizzazione di amministratore richiesta per scrivere regole firewall e registrare attività pianificate con avvio automatico.

Una volta completata l'installazione, il processo del demone viene eseguito automaticamente e l'icona nella barra delle applicazioni è permanente.

> Utenti che hanno installato la versione 0.5.0: 0.5.0 **non dispone di un programma di aggiornamento integrato**, installare manualmente la versione 0.5.1 una volta, quindi si aggiornerà automaticamente. Disinstallando la vecchia versione non si perderà la configurazione (`guard.json` si trova in AppData).

### 2. Imposta i paesi di esportazione consentiti

Seleziona "Paesi di esportazione consentiti" nel pannello (predefinito `US`). Se l'IP in uscita non è presente in questo elenco, è considerato un'eccezione.

### 3. Registrare il programma di destinazione

Una volta avviato Codex o Claude, i percorsi del programma verranno registrati automaticamente, e quindi le regole di blocco avranno effetto anche se non sono in esecuzione.

Quando è necessario proteggere altri programmi, nel pannello "Programma di destinazione":

- Fare clic su **Sfoglia...** per selezionare l'exe;
- Oppure fai clic su **Seleziona dai processi in esecuzione**, filtra e fai clic;
- Oppure inserisci direttamente il percorso completo e premi Invio.

Ogni programma opzionale può essere impostato in modo indipendente:

| interruttore | funzione |
| --- | --- |
| Blocca quando la rete è disconnessa | Scrivere la regola di blocco in uscita del firewall quando l'esportazione non proviene da un paese consentito (o non può essere confermata); verrà automaticamente eliminato dopo il ripristino. Spegnere l'interruttore o rimuovere il programma ne revoca immediatamente le regole. |
| Lancio della mascherata del fuso orario | Consente l'avvio del programma con il fuso orario di uscita tramite ProxyGuard. |

Gli `codex.exe` / `claude.exe` integrati sono sempre bloccati e non possono essere rimossi. Il percorso deve essere un percorso assoluto esistente `.exe` e non può contenere caratteri come `" % & | < > ^ !` che danneggerebbero la riga di comando.

### 4. (Facoltativo) Avviare il programma con il fuso orario di uscita

Una volta superata la determinazione della stabilità dell'esportazione, il pannello visualizza "Mimetizzazione fuso orario pronta". A questo punto è possibile utilizzare il pulsante "Avvia con xxx" per avviare il programma di destinazione. Per i dettagli vedere il principio di funzionamento.

## Principio di funzionamento

**Determinazione dell'esportazione. ** Richiedere `api.ipify.org` ogni 5 secondi per ottenere l'IP pubblico; richiedi solo `ipwho.is` per interrogare il paese e il fuso orario IANA quando l'IP cambia. Quando il paese di esportazione non è nell'elenco consentito o la query non riesce due volte di seguito, le regole di blocco in uscita di Windows Firewall vengono immediatamente scritte per il programma di destinazione; le regole vengono automaticamente cancellate dopo il ripristino. GeoIP è un'attribuzione del database, non la stessa cosa di una posizione fisica.

**Stabilità dell'esportazione. ** La coerenza del fuso orario viene abilitata solo dopo che l'IP di esportazione dello stesso paese consentito viene rilevato tre volte di seguito. Il conteggio viene reimpostato quando l'uscita è al di fuori dell'intervallo consentito, il rilevamento non riesce o l'IP cambia.

**Coerenza del fuso orario abilitata. ** Quando si avvia il programma di destinazione tramite ProxyGuard, impostare solo la variabile di ambiente `TZ` per il sottoprocesso e il valore è il fuso orario in cui si trova l'IP di uscita (`timezone.id` di `ipwho.is`; se mancante, tornerà al fuso orario principale del paese, come USA → `America/New_York`). Il demone viene eseguito con i privilegi più elevati, quindi il programma di destinazione viene avviato con `runas /trustlevel:0x20000` (diritti utente di base) e non erediterà i diritti di amministratore; in caso di errore non tornerà silenziosamente all'avvio privilegiato. I programmi che sono stati avviati dopo le modifiche IP non verranno modificati passivamente e l'elenco verrà contrassegnato con "L'uscita è stata modificata e deve essere riavviata".

**Ciclo di vita. ** Chiudendo la finestra la si nasconde semplicemente nel vassoio e il demone continua a funzionare. "Uscendo" dal vassoio si interromperà la protezione, ma le regole di blocco scritte verranno mantenute fino alla successiva rideterminazione. Durante la disinstallazione, il programma di installazione elimina prima tutte le regole del firewall create da questo programma e quindi elimina le attività pianificate.

## Aggiornamento automatico

A partire dalla versione 0.5.1, l'applicazione controlla silenziosamente gli aggiornamenti all'avvio ed è anche possibile fare clic manualmente su "Verifica aggiornamenti" nella parte superiore del pannello. Dopo aver scoperto la nuova versione, fai clic su "Aggiorna ora" per completare automaticamente il download, la verifica della firma, l'installazione e il riavvio.

- Fonte aggiornamento: `https://github.com/bliessKX/proxyguard/releases/latest/download/latest.json`
- Utilizza la verifica della firma minisign dell'aggiornamento Tauri, la chiave pubblica è incorporata in `src-tauri/tauri.conf.json`.
- L'installazione dell'aggiornamento viene avviata dal processo del demone elevato, l'hook NSIS verrà ricostruito e l'attività pianificata verrà avviata immediatamente; le regole del firewall rimarranno intatte (chiusura in caso di errore) durante l'aggiornamento e la finestra "disinstallato ma non protetto" non verrà lasciata.

Il manutentore rilascia una nuova versione: modifica in modo sincrono i tre numeri di versione `package.json`, `src-tauri/tauri.conf.json` e `src-tauri/Cargo.toml`, configura il segreto delle azioni GitHub `TAURI_SIGNING_PRIVATE_KEY` e quindi inserisci il tag minuscolo `vX.Y.Z`. CI firmerà e caricherà `.exe`, `.sig` e `latest.json`. È necessario eseguire il backup della chiave privata offline e **mai inviare al magazzino**.

## Documentazione

- [Cronologia aggiornamenti (CHANGELOG)](../CHANGELOG.md) — Il testo completo del README originale, che registra la descrizione dettagliata e le modifiche di ciascuna versione di 0.3.0 / 0.4.0 / 0.5.0 / 0.5.1
- [Documento multilingue](README.md): traduzione in 23 lingue tra cui inglese, cinese tradizionale e giapponese
- Costruisci dalla fonte
- confini conosciuti

### Compila dal sorgente

Richiede Windows, Node.js LTS, Rust (toolchain MSVC), strumenti di creazione Microsoft C++ e WebView2 Runtime.

XXCODICE0XX

Genera la chiave di firma localmente e crea con la firma:

XXCODICE1XX

### Confini noti

- **Non è un interruttore di livello del kernel a perdita zero. ** È previsto un intervallo di 5 secondi per il rilevamento e la scrittura delle regole richiede centinaia di millisecondi. Durante questo periodo potrebbe transitare traffico; la connessione TCP stabilita solitamente non ha effetto finché non viene ristabilita.
- **Blocca per percorso del programma. ** È possibile sovrascrivere solo il corpo dell'exe registrato. Se Claude Code esegue la CLI (metodo di installazione npm) con `node.exe`, non può essere bloccato in modo accurato; se il sottoprocesso della versione desktop di Claude ha percorsi diversi, non verrà sovrascritto.
- **Ciò che viene rilevato è l'uscita del sistema locale**, non l'uscita effettiva di ciascun processo. Se il programma di destinazione ignora il routing del sistema (ad esempio, è dotato di un proprio proxy), i risultati del rilevamento non possono rappresentare la sua vera uscita.
- **Il camuffamento del fuso orario può camuffare solo il fuso orario, ma non l'IP. ** Il programma di destinazione utilizza ancora l'IP di uscita reale. Questo progetto non funge da intermediario HTTPS, né modifica le regole di giudizio della regione del servizio di destinazione e non garantisce il superamento di alcuna ispezione della regione.
- **`TZ` non è riconosciuto da tutti i programmi. ** Node.js, Python, Go e la maggior parte dei programmi multipiattaforma lo leggeranno; i programmi nativi che chiamano direttamente l'API di Windows o alcuni programmi Chromium/Electron lo ignoreranno. Ha effetto solo se avviato tramite ProxyGuard.
- **Richiede diritti di amministratore per l'esecuzione. ** Se avviato come utente normale, la scrittura sul firewall fallirà e l'interfaccia visualizzerà un errore e non verrà erroneamente segnalata come bloccata.
- **Servizi di terze parti. **Le query sull'IP pubblico e sul paese/fuso orario vengono inviate rispettivamente a `api.ipify.org` e `ipwho.is`; conferma la politica organizzativa prima dell'uso sui dispositivi gestiti.
- Questo strumento non modifica WDAC, Defender o qualsiasi politica di sicurezza del sistema.

## Anteprima dell'interfaccia

| Sotto rilevamento | Rilascio | Disconnetti |
| --- | --- | --- |
| <img src="https://github.com/user-attachments/assets/0e37858d-1d69-4dd6-b1eb-e6093a2bf8a4" alt="检测中" width="420" /> | <img src="https://github.com/user-attachments/assets/f5079db3-a953-4584-9434-a560ad793ae3" alt="放行" width="420" /> | <img src="https://github.com/user-attachments/assets/df563efb-c394-4736-b8c6-131ecfc11f0c" alt="断开" width="420" /> |

## Domande frequenti

<details>
<summary>È possibile aggiornare automaticamente 0.5.0 alla versione 0.5.1?</summary>

No. 0.5.0 non dispone di un aggiornamento integrato. Installare manualmente la versione 0.5.1 una volta e successivamente controllerà automaticamente la presenza di aggiornamenti. Le versioni a partire dalla 0.5.1 supportano gli aggiornamenti automatici.

</details>

<details>
<summary>È ancora protetto dopo aver chiuso la finestra?</summary>

Dentro. Chiudendo la finestra la si nasconde semplicemente nel vassoio e il demone continua a rilevare e mantenere le regole del firewall. La guardia verrà fermata solo premendo "Esci" nel menu della barra delle applicazioni, ma le regole scritte verranno mantenute fino al successivo avvio per ri-giudicare.

</details>

<details>
<summary>Il mascheramento del fuso orario modificherà la determinazione del mio IP o dell'area coperta dal servizio?</summary>

Non. Imposta solo la variabile di ambiente `TZ` per il processo figlio di destinazione per rendere coerente il fuso orario locale con l'IP di uscita. L'IP di esportazione reale rimane invariato e le eventuali regole regionali lato server non vengono modificate. Si prega di confermare personalmente le condizioni di utilizzo del servizio di destinazione.

</details>

<details>
<summary>Perché Claude Code (node.exe) non è bloccato?</summary>

ProxyGuard si blocca in base al percorso del file eseguibile. Il codice Claude installato da npm viene eseguito come `node.exe` e non può essere identificato con precisione; per non danneggiare accidentalmente altri programmi Node, questo progetto non bloccherà globalmente `node.exe`. Se hai bisogno di protezione, utilizza la versione desktop con un percorso exe indipendente o aggiungi tu stesso l'exe corrispondente.

</details>

<details>
<summary>L'aggiornamento è sicuro? Devo scaricarlo manualmente?</summary>

Dopo aver scoperto la nuova versione, fai clic su "Aggiorna ora" per scaricare, verificare, installare e riavviare automaticamente. I pacchetti di aggiornamento sono firmati con minisign e la chiave pubblica è integrata nell'app; le firme non corrispondenti negheranno l'installazione. `.sig` e `latest.json` vengono utilizzati automaticamente dal programma di aggiornamento e non richiedono il download manuale.

</details>

<details>
<summary>Devo continuare a eseguire con diritti di amministratore?</summary>

Basta autorizzarlo una volta durante l'installazione. La scrittura del firewall e l'avvio automatico vengono completati dalle attività pianificate con i privilegi più elevati e l'UAC non verrà più attivato durante il funzionamento quotidiano. Il programma di destinazione viene avviato con diritti utente di base tramite `runas /trustlevel:0x20000` e non eredita i diritti di amministratore.

</details>

<details>
<summary>La configurazione andrà persa?</summary>

No. `guard.json` viene salvato in AppData e non verrà eliminato durante l'aggiornamento, la disinstallazione e la reinstallazione. Le configurazioni a partire dalla 0.4.0 possono essere lette direttamente dalla 0.5.x senza migrazione.

</details>

## Contribuisci

Sentiti libero di segnalare problemi o dare suggerimenti tramite [Problemi](https://github.com/bliessKX/proxyguard/issues) oppure migliorare il codice e la documentazione tramite [Richieste pull](https://github.com/bliessKX/proxyguard/pulls).

Si prega di confermare prima di inviare:

- `npm run build` superato;
- Per modifiche che coinvolgono regole del firewall, attività pianificate o hook di installazione, completare il test di installazione/disinstallazione/aggiornamento effettivo su Windows;
- Non impegnare la chiave privata di firma con la configurazione locale IDE.

Si prega di iniziare da [docs/README.en.md](README.en.md) o da questo file durante la traduzione del documento, mantenendo coerente la struttura dei capitoli.

## Dichiarazione di non responsabilità

Questo progetto viene utilizzato solo per la gestione della configurazione del sistema legale, la diagnosi dei guasti di rete e lo sviluppo di strumenti personali. Si prega di utilizzarlo in modo conforme e di confermare personalmente il programma di destinazione e i termini del servizio. L'autore non garantisce che questo strumento sia adatto a qualsiasi scenario specifico, né è responsabile per eventuali perdite causate dall'uso di questo strumento.

Questo progetto non fornisce licenze, chiavi o diritti di attivazione per software di terze parti, né incoraggia l'elusione delle restrizioni regionali o dei meccanismi di autorizzazione del fornitore di servizi. Per i limiti sull'uso responsabile, leggere Confini noti.

## Licenza

Questo progetto è concesso in licenza con la [licenza MIT](../LICENSE).
