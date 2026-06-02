import { Switchable } from './interfaces';

// Dispositivo 1: Bombilla tradicional
export class TraditionalBulb implements Switchable {
    turnOn(): void {
        console.log(" Bombilla tradicional encendida... consumiendo mucha energía");
    }
    
    turnOff(): void {
        console.log(" Bombilla tradicional apagada");
    }
}

// Dispositivo 2: Luz inteligente
export class SmartLight implements Switchable {
    turnOn(): void {
        console.log(" Luz inteligente encendida - Modo: Colores cálidos");
    }
    
    turnOff(): void {
        console.log(" Luz inteligente apagada");
    }
}

// Dispositivo 3: Ventilador
export class Fan implements Switchable {
    turnOn(): void {
        console.log(" Ventilador encendido - Velocidad: Media");
    }
    
    turnOff(): void {
        console.log(" Ventilador apagado");
    }
}