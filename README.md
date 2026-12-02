# esky-ppm2usb

Adaptador de 2014–2015 que convierte la señal PPM del puerto de entrenador de una emisora **HoneyBee King II 6ch RTF 41 MHz (modo 1, E-sky)** en un mando USB (HID) de cuatro ejes, para usar las palancas reales en un simulador de vuelo. Funcionó. Proyecto de archivo.

**Web:** se publica con GitHub Pages desde la raíz de `main` (Settings → Pages).

## Qué hay aquí

| Ruta | Contenido |
|---|---|
| `index.html`, `assets/` | Web del proyecto (HTML, CSS y JS sin dependencias) |
| `src/esky_ppm2usb/` | Sketch de Arduino unificado |
| `lib/RcTrainer/` | Librería RcTrainer de Mike McCauley (GPL v2) |
| `docs/` | Rangos y notas originales, y las tareas pendientes (`docs/issues/`) |
| `assets/img/osc/` | 12 capturas del osciloscopio, 23 de junio de 2015 |

## Cómo funciona

La emisora emite por el puerto de entrenador una señal PPM: una trama de unos 25 ms con 6 canales. RcTrainer mide los tiempos entre pulsos con una interrupción (la 1, pin D3 en un Arduino Uno), el sketch escala cada canal de microsegundos a 0–255 y HIDJoy (V-USB) lo envía por USB como gamepad de cuatro ejes de 8 bits.

Rangos medidos (µs): RY 1000–2000, RX 1060–1900, LY 980–1870, LX 1060–1900.

## Construirlo

> **Aviso:** no se ha recompilado desde 2015 y el repositorio no incluye todas las dependencias, así que el sketch no compila tal cual.

1. Copia `lib/RcTrainer` a tu carpeta de librerías de Arduino.
2. Instala **HIDJoy** (V-USB modificado por Rickey Ward). No se incluye: no declara licencia y los archivos conservados están incompletos. Descárgala del proyecto original: <https://instructables.com/RC-Transmitter-to-USB-Gamepad-Using-Arduino>.
3. Sustituye `hardware/avr/cores/arduino/WInterrupts.c` del IDE por el que acompaña a HIDJoy. V-USB usa `INT0_VECTOR` y, sin el parche, `attachInterrupt()` de RcTrainer lo redefine y no compila.
4. En el sketch, `#include <HIDJoy.h>` debe ir **antes** de `#include <RcTrainer.h>`.
5. Ajusta los rangos a tu emisora, o activa `#define ENABLE_CALIBRATION` (botón en el pin 10, LED en el pin 9).

## Pendiente

El esquema y la PCB (`ppm2usb`, DxDesigner 7.9.4) no están exportados ni hay fotos del montaje, y el proyecto solo está ajustado a una emisora. Ambas cosas están descritas en `docs/issues/`. Para crearlas como issues de GitHub, desde la raíz del repo ya subido:

```bash
./tools/create_issues.sh   # requiere gh autenticado
```

## Créditos

- Adaptación a la emisora E-sky, medidas, esquema y placa: **Juan Manuel Gómez López**.
- Idea y código base (USBtx, HIDJoy): **Rickey Ward**, *RC Transmitter to USB Gamepad Using Arduino*.
- RcTrainer: **Mike McCauley**. V-USB: **Objective Development**.

## Licencia

GPL-2.0, ver [LICENSE](LICENSE) y [NOTICE.md](NOTICE.md). Las capturas del osciloscopio son del autor.
