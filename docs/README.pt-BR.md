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

**Proteções de rede em nível de programa quando as saídas são anormais. **

ProxyGuard é um daemon de desktop do Windows. Ele detecta continuamente o país de exportação da rede pública local. Ao descobrir que a exportação não está dentro do intervalo permitido (geralmente devido à desconexão da VPN ou falha de detecção), ele imediatamente grava regras de bloqueio de saída do Firewall do Windows para o programa de destino especificado e exibe um prompt; após a restauração da exportação, as regras são automaticamente revogadas e o programa é reconectado à Internet.

`codex.exe` e `claude.exe` são protegidos por padrão. A partir da versão 0.5.0, qualquer `.exe` pode ser adicionado e "inicialização de consistência de fuso horário" é fornecida; a partir de 0.5.2, atualizações automáticas com verificação de assinatura são suportadas.

> [!IMPORTANTE]
> Este é um guardrail de **nível de programa** fechado contra falhas, e não um switch de nível de kernel com vazamento zero. O intervalo de detecção é de 5 segundos, a escrita de regras leva tempo e as conexões estabelecidas não podem ser interrompidas imediatamente. Leia os limites conhecidos antes de usar.

---

## Recursos

- **Monitoramento de saída e bloqueio automático** — Detecte o IP de exportação da rede pública a cada 5 segundos e consulte o país somente quando o IP mudar. Se a exportação não for de um país permitido ou não puder ser confirmada duas vezes consecutivas, será tratada como uma falha e o programa alvo será bloqueado.
- **Regras de firewall em nível de programa** - Escreva regras de bloqueio de saída para `codex.exe`, `claude.exe` e programas opcionais de acordo com o caminho do arquivo executável; exclua-os automaticamente após a restauração da exportação para evitar a desconexão da rede "tamanho único".
- **Programa de destino auto-selecionado** - Adicione qualquer `.exe` através do seletor de arquivos, executando a lista de processos ou entrada manual. Cada programa pode alternar independentemente "Bloquear quando desconectado" e "Inicialização de camuflagem de fuso horário".
- **Início consistente com fuso horário** — Depois que a saída estiver estável, ao iniciar o programa de destino por meio do ProxyGuard, apenas a variável de ambiente `TZ` será definida para seu processo filho, para que o fuso horário local seja consistente com a localização do IP de saída. Não modifica o fuso horário do sistema, injeta DLLs ou reescreve o tráfego de rede.
- **Permanente de baixa interferência** — Autorização UAC única durante a instalação, executada em segundo plano pela tarefa agendada com maior privilégio; fechar a janela apenas a oculta na bandeja.
- **Atualização automática de assinatura** — Comece a verificar silenciosamente as versões do GitHub. Assim que uma nova versão for encontrada, baixe, verifique, instale e reinicie com um clique; mantenha fechado contra falhas durante a atualização.

## Início rápido

### 1. Instalação

Baixe `ProxyGuard_0.5.2_x64-setup.exe` de [Releases](https://github.com/bliessKX/proxyguard/releases/latest) e execute-o, clique em "Sim" na janela pop-up do UAC. Esta é a única autorização de administrador necessária para escrever regras de firewall e registrar tarefas agendadas de início automático.

Após a conclusão da instalação, o processo daemon é executado automaticamente e o ícone da bandeja é permanente.

> Usuários que instalaram 0.5.0: 0.5.0 **não possui um atualizador integrado**, instale 0.5.2 manualmente uma vez e então ele será atualizado automaticamente. Desinstalar a versão antiga não perderá a configuração (`guard.json` está localizado em AppData).

### 2. Definir países de exportação permitidos

Selecione "Países de exportação permitidos" no painel (padrão `US`). Se o IP de saída não estiver nesta lista, será considerado uma exceção.

### 3. Registre o programa alvo

Depois de iniciar o Codex ou Claude, os caminhos do programa serão registrados automaticamente e as regras de bloqueio entrarão em vigor mesmo que não estejam em execução.

Quando precisar proteger outros programas, no painel "Programa de destino":

- Clique em **Procurar...** para selecionar exe;
- Ou clique em **Selecionar dos processos em execução**, filtre e clique;
- Ou insira o caminho completo diretamente e pressione Enter.

Cada programa opcional pode ser definido de forma independente:

| mudar | função |
| --- | --- |
| Bloquear quando a rede estiver desconectada | Escreva a regra de bloqueio de saída do firewall quando a exportação não for de um país permitido (ou não puder ser confirmada); ele será excluído automaticamente após a recuperação. Desligar o interruptor ou remover o programa revoga imediatamente as suas regras. |
| Lançamento da Máscara de Fuso Horário | Permite que o programa seja iniciado com fuso horário de saída via ProxyGuard. |

Os `codex.exe` / `claude.exe` integrados estão sempre bloqueados e não podem ser removidos. O caminho deve ser um caminho absoluto existente `.exe` e não pode conter caracteres como `" % & | < > ^ !` que danificarão a linha de comando.

### 4. (Opcional) Inicie o programa com o fuso horário de saída

Depois que a determinação da estabilidade de exportação for aprovada, o painel exibirá "Camuflagem de fuso horário pronta". Neste momento, o botão "Iniciar com xxx" pode ser usado para iniciar o programa de destino. Consulte o princípio de funcionamento para obter detalhes.

## Princípio de funcionamento

**Determinação de exportação. ** Solicite `api.ipify.org` a cada 5 segundos para obter o IP público; solicite `ipwho.is` apenas para consultar o país e o fuso horário da IANA quando o IP mudar. Quando o país de exportação não está na lista de permissões ou a consulta falha duas vezes seguidas, as regras de bloqueio de saída do Firewall do Windows são gravadas imediatamente para o programa de destino; as regras são apagadas automaticamente após a recuperação. GeoIP é uma atribuição de banco de dados, não o mesmo que localização física.

**Estabilidade de exportação. ** A consistência de fuso horário é habilitada somente após o IP de exportação do mesmo país permitido ser detectado três vezes seguidas. A contagem é redefinida quando a saída está fora do intervalo permitido, a detecção falha ou o IP muda.

**Consistência de fuso horário habilitada. ** Ao iniciar o programa de destino através do ProxyGuard, defina apenas a variável de ambiente `TZ` para o subprocesso, e o valor é o fuso horário onde o IP de saída está localizado (`timezone.id` de `ipwho.is`; se estiver ausente, retornará ao fuso horário principal do país, como EUA → `America/New_York`). O daemon é executado com os privilégios mais altos, portanto o programa alvo é iniciado com `runas /trustlevel:0x20000` (direitos básicos de usuário) e não herdará direitos de administrador; ele não retornará silenciosamente à inicialização privilegiada em caso de falha. Os programas que foram iniciados após as alterações de IP não serão alterados passivamente e a lista será marcada como "A saída foi alterada e precisa ser reiniciada".

**Ciclo de vida. ** Fechar a janela apenas a oculta na bandeja e o daemon continua rodando. "Sair" da bandeja interromperá a proteção, mas as regras de bloqueio escritas serão mantidas até que a nova determinação seja iniciada na próxima vez. Ao desinstalar, o instalador primeiro exclui todas as regras de firewall criadas por este programa e depois exclui as tarefas agendadas.

## Atualização automática

A partir da versão 0.5.2, o aplicativo verifica silenciosamente se há atualizações quando é iniciado, e você também pode clicar manualmente em "Verificar atualizações" na parte superior do painel. Após descobrir a nova versão, clique em “Atualizar agora” para concluir automaticamente o download, verificação de assinatura, instalação e reinicialização.

- Fonte de atualização: `https://github.com/bliessKX/proxyguard/releases/latest/download/latest.json`
- Use a verificação de assinatura minisign do atualizador Tauri, a chave pública é construída em `src-tauri/tauri.conf.json`.
- A instalação da atualização é acionada pelo processo daemon elevado, o gancho NSIS será reconstruído e a tarefa agendada será iniciada imediatamente; as regras do firewall permanecerão intactas (fechadas com falha) durante a atualização e a janela "desinstalado, mas desprotegido" não será deixada.

O mantenedor lança uma nova versão: modifique de forma síncrona os três números de versão `package.json`, `src-tauri/tauri.conf.json` e `src-tauri/Cargo.toml`, configure o segredo de ações do GitHub `TAURI_SIGNING_PRIVATE_KEY` e, em seguida, envie a tag minúscula `vX.Y.Z`. CI assinará e fará upload de `.exe`, `.sig` e `latest.json`. A chave privada deve ter backup offline e **nunca ser enviada ao warehouse**.

## Documentação

- [Histórico de atualizações (CHANGELOG)](../CHANGELOG.md) — O texto completo do README original, registrando a descrição detalhada e as alterações de cada versão de 0.3.0 / 0.4.0 / 0.5.0 / 0.5.2
- [Documento multilíngue](README.md) — Tradução em 23 idiomas, incluindo inglês, chinês tradicional e japonês
- Construir a partir da fonte
- limites conhecidos

### Construir a partir da fonte

Requer Windows, Node.js LTS, Rust (conjunto de ferramentas MSVC), Microsoft C++ Build Tools e WebView2 Runtime.

```powershell
npm install
npx tauri icon .\app-icon.png   # 首次构建前生成 src-tauri/icons，源码包未包含图标
npm run desktop:build           # 产物位于 src-tauri\target\release\bundle\nsis\
```

Gere a chave de assinatura localmente e construa com assinatura:

```powershell
npx tauri signer generate -w ~/.tauri/proxyguard.key --ci
$env:TAURI_SIGNING_PRIVATE_KEY = (Get-Content ~/.tauri/proxyguard.key -Raw)
npm run desktop:build
```

### Limites conhecidos

- **Não é uma opção de nível de kernel com vazamento zero. ** Há um intervalo de 5 segundos para detecção e a gravação de regras leva centenas de milissegundos. O tráfego pode passar durante este período; a conexão TCP estabelecida geralmente não entra em vigor até ser restabelecida.
- **Bloqueio por caminho do programa. ** Somente o corpo exe registrado pode ser substituído. Se Claude Code executar o CLI (método de instalação npm) com `node.exe`, ele não poderá ser bloqueado com precisão; se o subprocesso da versão desktop do Claude tiver caminhos diferentes, ele não será substituído.
- **O que é detectado é a saída do sistema local**, não a saída real de cada processo. Se o programa alvo ignorar o roteamento do sistema (por exemplo, vier com seu próprio proxy), os resultados da detecção não poderão representar sua verdadeira saída.
- **A camuflagem de fuso horário só pode camuflar o fuso horário, mas não o IP. ** O programa alvo ainda usa o IP de saída real. Este projeto não atua como intermediário HTTPS, nem altera as regras de julgamento da região do serviço de destino e não garante a aprovação em qualquer inspeção regional.
- **`TZ` não é reconhecido por todos os programas. ** Node.js, Python, Go e a maioria dos programas multiplataforma irão lê-lo; programas nativos que chamam diretamente a API do Windows ou alguns programas Chromium/Electron irão ignorá-lo. Só entra em vigor quando iniciado via ProxyGuard.
- **Requer direitos de administrador para ser executado. ** Quando iniciado como um usuário normal, a gravação no firewall falhará e a interface exibirá um erro e não será reportada erroneamente como bloqueada.
- **Serviços de Terceiros. ** Consultas de IP público e país/fuso horário são enviadas para `api.ipify.org` e `ipwho.is` respectivamente; confirme a política organizacional antes de usar em dispositivos gerenciados.
- Esta ferramenta não modifica o WDAC, o Defender ou qualquer política de segurança do sistema.

## Visualização da interface

| Sob detecção | Liberação | Desconectar |
| --- | --- | --- |
| <img src="https://github.com/user-attachments/assets/0e37858d-1d69-4dd6-b1eb-e6093a2bf8a4" alt="检测中" width="420" /> | <img src="https://github.com/user-attachments/assets/f5079db3-a953-4584-9434-a560ad793ae3" alt="放行" width="420" /> | <img src="https://github.com/user-attachments/assets/df563efb-c394-4736-b8c6-131ecfc11f0c" alt="断开" width="420" /> |

## Perguntas frequentes

<details>
<summary>O 0.5.0 pode ser atualizado automaticamente para 0.5.2?</summary>

Não. 0.5.0 não possui um atualizador integrado. Instale o 0.5.2 manualmente uma vez e ele verificará automaticamente se há atualizações a partir de então. Versões a partir de 0.5.2 suportam atualizações automáticas.

</details>

<details>
<summary>Ainda está protegido após fechar a janela?</summary>

Dentro. Fechar a janela simplesmente a oculta na bandeja e o daemon continua detectando e mantendo as regras do firewall. A guarda será interrompida apenas por “Sair” no menu da bandeja, mas as regras escritas serão mantidas até a próxima inicialização para rejulgar.

</details>

<details>
<summary>O mascaramento de fuso horário alterará meu IP ou determinação de área de serviço?</summary>

Não vai. Ele define apenas a variável de ambiente `TZ` para o processo filho de destino para tornar o fuso horário local consistente com o IP de saída. O IP de exportação real permanece inalterado e quaisquer regras regionais do lado do servidor não são alteradas. Por favor, confirme você mesmo os termos de uso do serviço de destino.

</details>

<details>
<summary>Por que o Código Claude (node.exe) não está bloqueado?</summary>

Bloqueios ProxyGuard por caminho de arquivo executável. O Código Claude instalado pelo npm é executado como `node.exe` e não pode ser identificado com precisão; para não danificar acidentalmente outros programas Node, este projeto não bloqueará globalmente `node.exe`. Se precisar de proteção, use a versão desktop com um caminho exe independente ou adicione você mesmo o exe correspondente.

</details>

<details>
<summary>A atualização é segura? Preciso baixá-lo manualmente?</summary>

Após descobrir a nova versão, clique em “Atualizar agora” para baixar, verificar, instalar e reiniciar automaticamente. Os pacotes de atualização são assinados com minisign e a chave pública é incorporada ao aplicativo; assinaturas incompatíveis negarão a instalação. `.sig` e `latest.json` são usados ​​automaticamente pelo atualizador e não requerem download manual.

</details>

<details>
<summary>Preciso continuar executando com direitos de administrador?</summary>

Basta autorizá-lo uma vez durante a instalação. A gravação do firewall e a inicialização automática são concluídas pelas tarefas agendadas com privilégios mais altos e o UAC não será mais acionado durante a operação diária. O programa alvo é iniciado com direitos básicos de usuário via `runas /trustlevel:0x20000` e não herda direitos de administrador.

</details>

<details>
<summary>A configuração será perdida?</summary>

Não. `guard.json` é salvo em AppData e não será excluído pela atualização, desinstalação e reinstalação. Configurações a partir de 0.4.0 podem ser lidas diretamente pelo 0.5.x sem migração.

</details>

## Contribuir

Sinta-se à vontade para relatar problemas ou fazer sugestões por meio de [Issues](https://github.com/bliessKX/proxyguard/issues) ou melhorar o código e a documentação por meio de [Pull Requests](https://github.com/bliessKX/proxyguard/pulls).

Confirme antes de enviar:

- `npm run build` aprovado;
- Para alterações envolvendo regras de firewall, tarefas agendadas ou ganchos de instalação, conclua o teste real de instalação/desinstalação/atualização no Windows;
- Não confirme a chave privada de assinatura com a configuração local do IDE.

Comece a partir de [docs/README.en.md](README.en.md) ou deste arquivo ao traduzir o documento, mantendo a estrutura do capítulo consistente.

## Isenção de responsabilidade

Este projeto é utilizado apenas para gerenciamento de configuração de sistema jurídico, diagnóstico de falhas de rede e desenvolvimento de ferramentas pessoais. Use-o de maneira compatível e confirme você mesmo o programa alvo e os termos de serviço. O autor não garante que esta ferramenta seja adequada para qualquer cenário específico, nem se responsabiliza por quaisquer perdas causadas pela utilização desta ferramenta.

Este projeto não fornece licenças, chaves ou direitos de ativação para qualquer software de terceiros, nem incentiva o desvio das restrições regionais ou mecanismos de autorização do provedor de serviços. Para limites sobre o uso responsável, leia Limites Conhecidos.

## Licença

Este projeto está licenciado sob a [Licença MIT](../LICENSE).
