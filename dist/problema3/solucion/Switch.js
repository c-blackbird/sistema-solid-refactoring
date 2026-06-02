"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Switch = void 0;
// Módulo de alto nivel depende de la abstracción Switchable (DIP cumplido)
class Switch {
    constructor(device) {
        this.device = device;
    }
    operate() {
        console.log("\n Interruptor accionado:");
        this.device.turnOn();
    }
    turnOff() {
        console.log(" Apagando:");
        this.device.turnOff();
    }
    // Podemos cambiar el dispositivo sin modificar la clase Switch
    setDevice(device) {
        this.device = device;
    }
}
exports.Switch = Switch;
