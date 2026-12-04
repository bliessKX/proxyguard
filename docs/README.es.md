# ProxyGuard — Protector de red por programa cuando falla la salida

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard es un servicio en segundo plano para Windows. Cada 5 segundos comprueba el país de salida de la IP pública. Si el país no está en la lista permitida (normalmente por una desconexión de la VPN) o no se puede confirmar, escribe reglas de bloqueo de salida en el Firewall de Windows para los programas de destino y muestra un aviso. Al recuperarse la salida, las reglas se eliminan automáticamente. Desde 0.5.1 admite actualizaciones automáticas firmadas.

## 快速入门 / Quick start

1. Descargue `ProxyGuard_0.5.1_x64-setup.exe` desde [Releases](https://github.com/bliessKX/proxyguard/releases/latest) y acepte el aviso de UAC.
2. Seleccione el país de salida permitido en el panel (por defecto: US).
3. Inicie Codex / Claude una vez o añada cualquier `.exe` en «Destinos».

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
