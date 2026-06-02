Feature: Sistema de Envíos - SRP y OCP
  Como desarrollador
  Quiero verificar que el sistema de envíos cumple con SRP y OCP
  Para asegurar que el código es mantenible y extensible

  Background:
    Dado un pedido con monto $100

  Escenario: Envío standard
    Cuando selecciono envío "standard"
    Entonces el costo de envío debe ser $10

  Escenario: Envío express
    Cuando selecciono envío "express"
    Entonces el costo de envío debe ser $25

  Escenario: Envío con drones (nuevo método - OCP)
    Cuando selecciono envío "drone"
    Entonces el costo de envío debe ser $45