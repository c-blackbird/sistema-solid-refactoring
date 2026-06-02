import { Given, When, Then } from '@cucumber/cucumber';
import assert from 'assert';
import { TraditionalBulb, SmartLight, Fan } from '../../src/problema3/solucion/devices';
import { Switch } from '../../src/problema3/solucion/Switch';

let bulb: TraditionalBulb;
let smartLight: SmartLight;
let fan: Fan;
let switchDevice: Switch;
let bulbTurnedOn: boolean = false;
let smartLightTurnedOn: boolean = false;
let fanTurnedOn: boolean = false;

When('conecto una bombilla tradicional', function () {
    bulb = new TraditionalBulb();
    const originalTurnOn = bulb.turnOn;
    bulb.turnOn = () => {
        bulbTurnedOn = true;
        originalTurnOn.call(bulb);
    };
    switchDevice = new Switch(bulb);
});

When('conecto una luz inteligente', function () {
    smartLight = new SmartLight();
    const originalTurnOn = smartLight.turnOn;
    smartLight.turnOn = () => {
        smartLightTurnedOn = true;
        originalTurnOn.call(smartLight);
    };
    switchDevice = new Switch(smartLight);
});

When('conecto un ventilador', function () {
    fan = new Fan();
    const originalTurnOn = fan.turnOn;
    fan.turnOn = () => {
        fanTurnedOn = true;
        originalTurnOn.call(fan);
    };
    switchDevice = new Switch(fan);
});

When('acciono el interruptor', function () {
    switchDevice.operate();
});

Then('la bombilla debe encenderse', function () {
    assert.strictEqual(bulbTurnedOn, true);
});

Then('la luz inteligente debe encenderse', function () {
    assert.strictEqual(smartLightTurnedOn, true);
});

Then('el ventilador debe encenderse', function () {
    assert.strictEqual(fanTurnedOn, true);
});