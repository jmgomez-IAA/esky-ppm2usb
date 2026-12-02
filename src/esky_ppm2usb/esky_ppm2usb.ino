// ============================================================================
// esky_ppm2usb - adaptador PPM (puerto de entrenador) -> mando USB (HID)
//
// Emisora probada: HoneyBee King II 6ch RTF 41 MHz, Mode 1 (E-sky).
// Proyecto de 2014-2015. Version unificada y comentada, solo para archivo.
//
// Derivado de "USBtx" de Rickey Ward (RC Transmitter to USB Gamepad Using
// Arduino, Instructables), pensado para una Spektrum DX6.
// Adaptado a la emisora E-sky: rangos de canal y orden de canales.
//
// Librerias necesarias (ver README.md):
//   - HIDJoy   (V-USB modificado por Rickey Ward; NO incluida en este repo)
//   - RcTrainer (Mike McCauley, GPL v2; incluida en lib/RcTrainer)
//   - WInterrupts.c parcheado en el nucleo de Arduino (ver README.md)
//
// Licencia: GPL-2.0 (ver LICENSE y NOTICE.md).
// ============================================================================

// Descomenta para activar el modo de calibracion con boton (pin 10) y LED (pin 9).
// Procedia de la version "USBtxEx". No se uso con la E-sky: los rangos de abajo
// se midieron a mano (ver docs/Rangos-originales.txt).
// #define ENABLE_CALIBRATION

// 1) HIDJoy primero, 2) RcTrainer despues. El orden importa.
#include <HIDJoy.h>
#include <RcTrainer.h>

HIDJoy joy;
RcTrainer tx(1);   // interrupcion 1 = pin D3 en un Arduino Uno / ATmega328

// ---- Canales PPM de la emisora (indice RcTrainer) ---------------------------
//   0 = palanca derecha, eje Y     (RY)
//   1 = palanca derecha, eje X     (RX)
//   2 = palanca izquierda, eje Y   (LY)
//   3 = palanca izquierda, eje X   (LX)
//   4 = trim derecho (no se usa)
const uint8_t CH_RY = 0, CH_RX = 1, CH_LY = 2, CH_LX = 3;

// ---- Rangos medidos en microsegundos (docs/Rangos-originales.txt) -----------
// Valor "bajo" -> 0, valor "alto" -> 255. El eje de la emisora puede estar
// invertido, por eso se guardan como pares (lo, hi) tal cual se midieron.
int lxLo = 1060, lxHi = 1900;
int lyLo =  980, lyHi = 1870;
int rxLo = 1060, rxHi = 1900;
int ryLo = 1000, ryHi = 2000;

#ifdef ENABLE_CALIBRATION
const uint8_t PIN_BTN = 10, PIN_LED = 9;
uint8_t mode = 0;                       // 0 normal, 1 captura "bajo", 2 captura "alto"
unsigned long lastBtn = 0, lastBlink = 0;
bool ledOn = false;
int lxA, lyA, rxA, ryA;                 // captura en curso
#endif

void setup() {
#ifdef ENABLE_CALIBRATION
  pinMode(PIN_BTN, INPUT);
  pinMode(PIN_LED, OUTPUT);
#endif
  joy.begin();                          // arranca USB (V-USB)
}

#ifdef ENABLE_CALIBRATION
static bool buttonPressed(unsigned long now) {
  if (digitalRead(PIN_BTN) == LOW && now - lastBtn > 500) {
    lastBtn = now;
    return true;
  }
  return false;
}
static void blinkLed(unsigned long now, unsigned long period) {
  if (now - lastBlink > period) {
    lastBlink = now;
    ledOn = !ledOn;
    digitalWrite(PIN_LED, ledOn ? HIGH : LOW);
  }
}
#endif

void loop() {
  joy.poll();                           // hay que llamarlo muy a menudo

#ifdef ENABLE_CALIBRATION
  unsigned long now = millis();
  if (mode == 1 || mode == 2) {
    // Se leen los valores en bruto con las palancas en la esquina pedida.
    lxA = tx.getChannelRaw(CH_LX);
    lyA = tx.getChannelRaw(CH_LY);
    rxA = tx.getChannelRaw(CH_RX);
    ryA = tx.getChannelRaw(CH_RY);
    blinkLed(now, mode == 1 ? 500 : 250);
    if (buttonPressed(now)) {
      if (mode == 1) { lxLo = lxA; lyLo = lyA; rxLo = rxA; ryLo = ryA; mode = 2; }
      else           { lxHi = lxA; lyHi = lyA; rxHi = rxA; ryHi = ryA; mode = 0;
                       digitalWrite(PIN_LED, LOW); }
    }
    return;
  }
  if (buttonPressed(now)) mode = 1;
#endif

  uint8_t lx = tx.getChannel(CH_LX, lxLo, lxHi, 0, 255);
  uint8_t ly = tx.getChannel(CH_LY, lyLo, lyHi, 0, 255);
  uint8_t rx = tx.getChannel(CH_RX, rxLo, rxHi, 0, 255);
  uint8_t ry = tx.getChannel(CH_RY, ryLo, ryHi, 0, 255);

  joy.writeGame(lx, ly, rx, ry);        // ejes X, Y, Z, Rx del gamepad HID
}
