# ProxyGuard — Proteção de rede por programa quando a saída falha

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard é um serviço em segundo plano para Windows. A cada 5 segundos, verifica o país do IP público de saída. Se o país não estiver na lista permitida (geralmente por queda da VPN) ou não puder ser confirmado, o ProxyGuard cria regras de bloqueio de saída no Firewall do Windows para os programas alvo e exibe um aviso. Quando a saída volta ao normal, as regras são removidas automaticamente. Desde a versão 0.5.1, há atualização automática com verificação de assinatura.

## 快速入门 / Quick start

1. Baixe `ProxyGuard_0.5.1_x64-setup.exe` em [Releases](https://github.com/bliessKX/proxyguard/releases/latest) e confirme o UAC.
2. Escolha o país de saída permitido no painel (padrão: US).
3. Execute o Codex / Claude uma vez ou adicione qualquer `.exe` em "Alvos".

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
