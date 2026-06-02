import { Switchable } from './interfaces';

// Módulo de alto nivel depende de la abstracción Switchable (DIP cumplido)
export class Switch {
    constructor(private device: Switchable) {}
    
    operate(): void {
        console.log("\n Interruptor accionado:");
        this.device.turnOn();
    }
    
    turnOff(): void {
        console.log(" Apagando:");
        this.device.turnOff();
    }
    
    // Podemos cambiar el dispositivo sin modificar la clase Switch
    setDevice(device: Switchable): void {
        this.device = device;
    }
}