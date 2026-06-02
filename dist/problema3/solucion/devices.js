"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Fan = exports.SmartLight = exports.TraditionalBulb = void 0;
// Dispositivo 1: Bombilla tradicional
class TraditionalBulb {
    turnOn() {
        console.log(" Bombilla tradicional encendida... consumiendo mucha energía");
    }
    turnOff() {
        console.log(" Bombilla tradicional apagada");
    }
}
exports.TraditionalBulb = TraditionalBulb;
// Dispositivo 2: Luz inteligente
class SmartLight {
    turnOn() {
        console.log(" Luz inteligente encendida - Modo: Colores cálidos");
    }
    turnOff() {
        console.log(" Luz inteligente apagada");
    }
}
exports.SmartLight = SmartLight;
// Dispositivo 3: Ventilador
class Fan {
    turnOn() {
        console.log(" Ventilador encendido - Velocidad: Media");
    }
    turnOff() {
        console.log(" Ventilador apagado");
    }
}
exports.Fan = Fan;
