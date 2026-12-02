# Generalizar el adaptador para otras emisoras PPM

Hoy el adaptador solo está ajustado para una emisora: la HoneyBee King II (E-sky, 41 MHz, modo 1). Los rangos y el orden de canales están escritos a mano en el sketch. Sería útil que cualquier emisora con salida PPM de entrenador pudiera usarse sin tocar el código.

## Propuesta

- [ ] **Perfiles de emisora.** Sacar rangos y mapa de canales a un `profiles.h` (un perfil por emisora: HoneyBee King II, Spektrum DX6, …) y elegirlo con un `#define`.
- [ ] **Autocalibración.** Registrar mínimo y máximo de cada canal mientras el usuario mueve las palancas, en lugar de depender de rangos medidos con osciloscopio. La calibración con botón de `USBtxEx` es un punto de partida.
- [ ] **Detección automática del número de canales** y de la polaridad de la señal.
- [ ] **Placa con USB nativo** (ATmega32U4, tipo Pro Micro/Leonardo) con la librería HID estándar. Eliminaría V-USB, el parche de `WInterrupts.c` y la dependencia de HIDJoy, que no tiene licencia declarada.
- [ ] **Compilar en el IDE de Arduino actual o PlatformIO**, con una comprobación automática (GitHub Actions) que compile el sketch.
- [ ] **Documentar la conexión eléctrica:** conector del puerto de entrenador, niveles de 3,3 V y 5 V, y protección de la entrada.
- [ ] Probar con más ejes (hay 6 canales PPM y solo se usan 4) y con botones/interruptores de la emisora.

## Contexto

El proyecto es de 2014–2015 y se publica como archivo. Esta tarea es opcional, por si algún día se retoma o alguien quiere aprovecharlo.
