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

**Barreras de seguridad de red a nivel de programa cuando las salidas son anormales. **

ProxyGuard es un demonio de escritorio de Windows. Detecta continuamente el país de exportación de la red pública local. Una vez que descubre que la exportación no está dentro del rango permitido (generalmente debido a una desconexión de VPN o una falla de detección), inmediatamente escribe reglas de bloqueo de salida del Firewall de Windows para el programa de destino especificado y muestra un mensaje emergente; Una vez restaurada la exportación, las reglas se revocan automáticamente y el programa se vuelve a conectar a Internet.

`codex.exe` y `claude.exe` están protegidos de forma predeterminada. A partir de 0.5.0, se puede agregar cualquier `.exe` y se proporciona "inicio de coherencia de zona horaria"; A partir de 0.5.2, se admiten actualizaciones automáticas con verificación de firma.

> [!IMPORTANTE]
> Esta es una barrera de seguridad cerrada contra fallas **a nivel de programa**, no un interruptor a nivel de kernel sin fugas. El intervalo de detección es de 5 segundos, la escritura de reglas lleva tiempo y es posible que las conexiones establecidas no se interrumpan inmediatamente. Lea los límites conocidos antes de usarlo.

---

## Características

- **Monitoreo de salida y bloqueo automático**: detecta la IP de exportación de la red pública cada 5 segundos y consulta el país solo cuando la IP cambia. Si la exportación no proviene de un país permitido o no se puede confirmar dos veces seguidas, se considerará un fracaso y se bloqueará el programa objetivo.
- **Reglas de firewall a nivel de programa** - Escriba reglas de bloqueo salientes para `codex.exe`, `claude.exe` y programas opcionales según la ruta del archivo ejecutable; elimínelos automáticamente después de restaurar la exportación para evitar una desconexión de red "única para todos".
- **Programa de destino autoseleccionado** - Agregue cualquier `.exe` a través del selector de archivos, la lista de procesos en ejecución o la entrada manual. Cada programa puede cambiar de forma independiente "Bloquear cuando se desconecta" y "Inicio de camuflaje de zona horaria".
- **Inicio coherente con la zona horaria**: una vez que la salida es estable, al iniciar el programa de destino a través de ProxyGuard, solo se configura la variable de entorno `TZ` para su proceso secundario, de modo que la zona horaria local sea consistente con la ubicación de la IP de salida. No modifica la zona horaria del sistema, no inyecta archivos DLL ni reescribe el tráfico de red.
- **Permanente de baja interferencia**: autorización única de UAC durante la instalación, que se ejecuta en segundo plano mediante la tarea programada con mayores privilegios; cerrar la ventana simplemente la oculta en la bandeja.
- **Actualización automática de firma**: comience a verificar silenciosamente las versiones de GitHub. Una vez que encuentre una nueva versión, descargue, verifique, instale y reinicie con un solo clic; manténgalo cerrado ante fallos durante la actualización.

## Inicio rápido

### 1. Instalación

Descargue `ProxyGuard_0.5.2_x64-setup.exe` de [Versiones] (https://github.com/bliessKX/proxyguard/releases/latest) y ejecútelo, haga clic en "Sí" en la ventana emergente de UAC. Esta es la única autorización de administrador necesaria para escribir reglas de firewall y registrar tareas programadas de inicio automático.

Una vez completada la instalación, el proceso del demonio se ejecuta automáticamente y el icono de la bandeja es permanente.

> Usuarios que han instalado 0.5.0: 0.5.0 **no tiene un actualizador incorporado**, instalen 0.5.2 manualmente una vez y luego se actualizará automáticamente. Al desinstalar la versión anterior no se perderá la configuración (`guard.json` se encuentra en AppData).

### 2. Establecer países de exportación permitidos

Seleccione "Países de exportación permitidos" en el panel (predeterminado `US`). Si la IP de salida no está en esta lista, se considera una excepción.

### 3. Registrar el programa de destino

Una vez que inicie Codex o Claude, las rutas del programa se registrarán automáticamente y luego las reglas de bloqueo entrarán en vigencia incluso si no se están ejecutando.

Cuando necesite proteger otros programas, en el panel "Programa de destino":

- Haga clic en **Examinar...** para seleccionar exe;
- O haga clic en **Seleccionar entre procesos en ejecución**, filtre y haga clic;
- O ingrese la ruta completa directamente y presione Enter.

Cada programa opcional se puede configurar de forma independiente:

| cambiar | función |
| --- | --- |
| Bloquear cuando la red está desconectada | Escriba la regla de bloqueo de salida del firewall cuando la exportación no sea de un país permitido (o no se pueda confirmar); se eliminará automáticamente después de la recuperación. Apagar el interruptor o eliminar el programa revoca inmediatamente sus reglas. |
| Lanzamiento de la mascarada de zona horaria | Permite iniciar el programa con la zona horaria de salida a través de ProxyGuard. |

Los `codex.exe` / `claude.exe` integrados siempre están bloqueados y no se pueden eliminar. La ruta debe ser una ruta absoluta existente `.exe` y no puede contener caracteres como `" % & | < > ^ !` que dañarán la línea de comando.

### 4. (Opcional) Inicie el programa con la zona horaria de salida

Después de pasar la determinación de estabilidad de exportación, el panel muestra "Camuflaje de zona horaria listo". En este momento, se puede utilizar el botón "Comenzar con xxx" para iniciar el programa de destino. Consulte el principio de funcionamiento para obtener más detalles.

## Principio de funcionamiento

**Determinación de exportación. ** Solicite `api.ipify.org` cada 5 segundos para obtener la IP pública; Solo solicite `ipwho.is` para consultar el país y la zona horaria de la IANA cuando cambie la IP. Cuando el país de exportación no está en la lista permitida, o la consulta falla dos veces seguidas, las reglas de bloqueo saliente del Firewall de Windows se escriben inmediatamente para el programa de destino; las reglas se borran automáticamente después de la recuperación. GeoIP es una atribución de base de datos, no es lo mismo que una ubicación física.

**Estabilidad de las exportaciones. ** La coherencia de la zona horaria se habilita solo después de que se detecta tres veces seguidas la IP de exportación del mismo país permitido. El recuento se restablece cuando la salida está fuera del rango permitido, la detección falla o la IP cambia.

**Consistencia de zona horaria habilitada. ** Al iniciar el programa de destino a través de ProxyGuard, solo configure la variable de entorno `TZ` para el subproceso, y el valor es la zona horaria donde se encuentra la IP de salida (`timezone.id` de `ipwho.is`; si falta, volverá a la zona horaria principal del país, como EE. UU. → `America/New_York`). El demonio se ejecuta con los privilegios más altos, por lo que el programa de destino se inicia con `runas /trustlevel:0x20000` (derechos de usuario básicos) y no heredará los derechos de administrador; no recurrirá silenciosamente al inicio privilegiado en caso de falla. Los programas que se hayan iniciado después de los cambios de IP no se cambiarán pasivamente y la lista se marcará como "La salida ha cambiado y debe reiniciarse".

**Ciclo de vida. ** Cerrar la ventana simplemente la oculta en la bandeja y el demonio continúa ejecutándose. "Salir" de la bandeja dejará de proteger, pero las reglas de bloqueo escritas se conservarán hasta que se inicie la redeterminación la próxima vez. Al desinstalar, el instalador primero elimina todas las reglas de firewall creadas por este programa y luego elimina las tareas programadas.

## Actualización automática

A partir de 0.5.2, la aplicación busca actualizaciones silenciosamente cuando se inicia y también puedes hacer clic manualmente en "Buscar actualizaciones" en la parte superior del panel. Después de descubrir la nueva versión, haga clic en "Actualizar ahora" para completar automáticamente la descarga, la verificación de la firma, la instalación y el reinicio.

- Fuente de actualización: `https://github.com/bliessKX/proxyguard/releases/latest/download/latest.json`
- Utilice la verificación de firma minisign del actualizador Tauri, la clave pública está integrada en `src-tauri/tauri.conf.json`.
- La instalación de la actualización se activa mediante el proceso del demonio elevado, el enlace NSIS se reconstruirá y la tarea programada se iniciará inmediatamente; las reglas del firewall permanecerán intactas (cerradas en caso de error) durante la actualización y no aparecerá la ventana "desinstalado pero desprotegido".

El mantenedor lanza una nueva versión: modifique sincrónicamente los tres números de versión de `package.json`, `src-tauri/tauri.conf.json` y `src-tauri/Cargo.toml`, configure el secreto de acciones de GitHub `TAURI_SIGNING_PRIVATE_KEY` y luego presione la etiqueta en minúsculas `vX.Y.Z`. CI firmará y cargará `.exe`, `.sig` y `latest.json`. Se debe realizar una copia de seguridad de la clave privada fuera de línea y **nunca enviarla al almacén**.

## Documentación

- [Historial de actualizaciones (CHANGELOG)](../CHANGELOG.md): el texto completo del archivo README original, que registra la descripción detallada y los cambios de cada versión de 0.3.0/0.4.0/0.5.0/0.5.2.
- [Documento en varios idiomas](README.md): traducción a 23 idiomas, incluidos inglés, chino tradicional y japonés.
- Construir desde la fuente
- límites conocidos

### Construir desde la fuente

Requiere Windows, Node.js LTS, Rust (cadena de herramientas MSVC), herramientas de compilación de Microsoft C++ y WebView2 Runtime.

XXCÓDIGO0XX

Genere la clave de firma localmente y compílela con firma:

XXCÓDIGO1XX

### Límites conocidos

- **No es un interruptor de nivel de kernel de cero fugas. ** Hay un intervalo de 5 segundos para la detección y la escritura de reglas lleva cientos de milisegundos. El tráfico puede pasar durante este período; la conexión TCP establecida normalmente no entra en vigor hasta que se restablece.
- **Bloque por ruta del programa. ** Sólo se puede sobrescribir el cuerpo del exe registrado. Si Claude Code ejecuta la CLI (método de instalación npm) con `node.exe`, no se puede bloquear con precisión; si el subproceso de la versión de escritorio de Claude tiene rutas diferentes, no se sobrescribirá.
- **Lo que se detecta es la salida del sistema local**, no la salida real de cada proceso. Si el programa de destino omite el enrutamiento del sistema (por ejemplo, viene con su propio proxy), los resultados de la detección no pueden representar su verdadera salida.
- **El camuflaje de zona horaria solo puede camuflar la zona horaria, pero no la IP. ** El programa de destino todavía utiliza la IP de salida real. Este proyecto no actúa como intermediario HTTPS, ni cambia las reglas de evaluación de la región del servicio de destino y no garantiza pasar ninguna inspección de región.
- **`TZ` no es reconocido por todos los programas. ** Node.js, Python, Go y la mayoría de los programas multiplataforma lo leerán; Los programas nativos que llaman directamente a la API de Windows o algunos programas Chromium/Electron lo ignorarán. Sólo tiene efecto cuando se inicia a través de ProxyGuard.
- **Requiere derechos de administrador para ejecutarse. ** Cuando se inicia como usuario normal, la escritura en el firewall fallará y la interfaz mostrará un error y no se informará por error como bloqueado.
- **Servicios de terceros. ** Las consultas de IP pública y país/zona horaria se envían a `api.ipify.org` y `ipwho.is` respectivamente; Confirme la política de la organización antes de usarlo en dispositivos administrados.
- Esta herramienta no modifica WDAC, Defender ni ninguna política de seguridad del sistema.

## Vista previa de la interfaz

| Bajo detección | Lanzamiento | Desconectar |
| --- | --- | --- |
| <img src="https://github.com/user-attachments/assets/0e37858d-1d69-4dd6-b1eb-e6093a2bf8a4" alt="检测中" width="420" /> | <img src="https://github.com/user-attachments/assets/f5079db3-a953-4584-9434-a560ad793ae3" alt="放行" width="420" /> | <img src="https://github.com/user-attachments/assets/df563efb-c394-4736-b8c6-131ecfc11f0c" alt="断开" width="420" /> |

## Preguntas frecuentes

<details>
<summary>¿Se puede actualizar 0.5.0 automáticamente a 0.5.2?</summary>

No. 0.5.0 no tiene un actualizador incorporado. Instale 0.5.2 manualmente una vez y buscará actualizaciones automáticamente a partir de entonces. Las versiones a partir de 0.5.2 admiten actualizaciones automáticas.

</details>

<details>
<summary>¿Sigue protegido después de cerrar la ventana?</summary>

En. Cerrar la ventana simplemente la oculta en la bandeja y el demonio continúa detectando y manteniendo las reglas del firewall. La guardia se detendrá solo con "Salir" en el menú de la bandeja, pero las reglas escritas se conservarán hasta el próximo inicio para volver a juzgar.

</details>

<details>
<summary>¿El enmascaramiento de zona horaria cambiará mi IP o la determinación del área de servicio?</summary>

No. Solo establece la variable de entorno `TZ` para que el proceso secundario de destino haga que la zona horaria local sea consistente con la IP de salida. La IP de exportación real permanece sin cambios y las reglas regionales del lado del servidor no cambian. Confirme usted mismo los términos de uso del servicio de destino.

</details>

<details>
<summary>¿Por qué no está bloqueado Claude Code (node.exe)?</summary>

ProxyGuard bloquea por ruta de archivo ejecutable. El Código Claude instalado por npm se ejecuta como `node.exe` y no se puede identificar con precisión; Para no dañar accidentalmente otros programas de Node, este proyecto no bloqueará globalmente `node.exe`. Si necesita protección, utilice la versión de escritorio con una ruta exe independiente o agregue el exe correspondiente usted mismo.

</details>

<details>
<summary>¿Es segura la actualización ? ¿Necesito descargarlo manualmente?</summary>

Después de descubrir la nueva versión, haga clic en "Actualizar ahora" para descargar, verificar, instalar y reiniciar automáticamente. Los paquetes de actualización están firmados con minisign y la clave pública está integrada en la aplicación; las firmas que no coinciden denegarán la instalación. El actualizador utiliza automáticamente `.sig` y `latest.json` y no requieren descarga manual.

</details>

<details>
<summary>¿Necesito seguir ejecutando con derechos de administrador?</summary>

Simplemente autorícelo una vez durante la instalación. La escritura del firewall y el inicio automático se completan con las tareas programadas con mayores privilegios, y UAC ya no se activará durante la operación diaria. El programa de destino se inicia con derechos de usuario básicos a través de `runas /trustlevel:0x20000` y no hereda derechos de administrador.

</details>

<details>
<summary>¿Se perderá la configuración ?</summary>

No. `guard.json` se guarda en AppData y no se eliminará mediante la actualización, desinstalación y reinstalación. Las configuraciones a partir de 0.4.0 se pueden leer directamente en 0.5.x sin migración.

</details>

## Contribuir

No dude en informar problemas o hacer sugerencias a través de [Problemas](https://github.com/bliessKX/proxyguard/issues), o mejorar el código y la documentación a través de [Solicitudes de extracción](https://github.com/bliessKX/proxyguard/pulls).

Por favor confirme antes de enviar:

- `npm run build` pasó;
- Para cambios que involucren reglas de firewall, tareas programadas o enlaces de instalación, complete la prueba de instalación/desinstalación/actualización real en Windows;
- No confirme la clave privada de firma con la configuración local del IDE.

Comience desde [docs/README.en.md](README.en.md) o este archivo al traducir el documento, manteniendo la estructura del capítulo coherente.

## Descargo de responsabilidad

Este proyecto solo se utiliza para la gestión de la configuración del sistema legal, el diagnóstico de fallas de la red y el desarrollo de herramientas personales. Úselo de manera compatible y confirme usted mismo el programa objetivo y los términos del servicio. El autor no garantiza que esta herramienta sea adecuada para ningún escenario específico, ni es responsable de las pérdidas causadas por el uso de esta herramienta.

Este proyecto no proporciona licencias, claves ni derechos de activación para ningún software de terceros, ni fomenta eludir las restricciones regionales o los mecanismos de autorización del proveedor de servicios. Para conocer los límites del uso responsable, lea Límites conocidos.

## Licencia

Este proyecto tiene la licencia [Licencia MIT] (../LICENSE).
