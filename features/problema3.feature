Feature: Interruptor Automatización - DIP
  Como desarrollador
  Quiero verificar que el interruptor cumple con DIP
  Para asegurar que puede controlar cualquier dispositivo

  Escenario: Interruptor controla bombilla tradicional
    Cuando conecto una bombilla tradicional
    Y acciono el interruptor
    Entonces la bombilla debe encenderse

  Escenario: Interruptor controla luz inteligente
    Cuando conecto una luz inteligente
    Y acciono el interruptor
    Entonces la luz inteligente debe encenderse

  Escenario: Interruptor controla ventilador
    Cuando conecto un ventilador
    Y acciono el interruptor
    Entonces el ventilador debe encenderse