import { TraditionalBulb, SmartLight, Fan } from './devices';
import { Switch } from './Switch';

console.log("\n=== PROBLEMA 3: INTERRUPTOR (DIP) ===\n");

// El Switch puede controlar CUALQUIER dispositivo que implemente Switchable
console.log("1. Controlando bombilla tradicional:");
const bulb = new TraditionalBulb();
const bulbSwitch = new Switch(bulb);
bulbSwitch.operate();
bulbSwitch.turnOff();

console.log("\n2. Controlando luz inteligente:");
const smartLight = new SmartLight();
const lightSwitch = new Switch(smartLight);
lightSwitch.operate();

console.log("\n3. Controlando ventilador:");
const fan = new Fan();
const fanSwitch = new Switch(fan);
fanSwitch.operate();

console.log("\n4. Cambiando dispositivo en tiempo real:");
const universalSwitch = new Switch(bulb);
universalSwitch.operate();
universalSwitch.setDevice(fan);
universalSwitch.operate();
universalSwitch.setDevice(smartLight);
universalSwitch.operate();

console.log("\n Principio DIP aplicado correctamente");
console.log("   - Switch depende de la abstracción Switchable");
console.log("   - Se pueden agregar nuevos dispositivos sin modificar Switch");