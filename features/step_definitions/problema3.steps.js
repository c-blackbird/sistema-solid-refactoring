"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cucumber_1 = require("@cucumber/cucumber");
const assert_1 = __importDefault(require("assert"));
const devices_1 = require("../../src/problema3/solucion/devices");
const Switch_1 = require("../../src/problema3/solucion/Switch");
let bulb;
let smartLight;
let fan;
let switchDevice;
let bulbTurnedOn = false;
let smartLightTurnedOn = false;
let fanTurnedOn = false;
(0, cucumber_1.When)('conecto una bombilla tradicional', function () {
    bulb = new devices_1.TraditionalBulb();
    const originalTurnOn = bulb.turnOn;
    bulb.turnOn = () => {
        bulbTurnedOn = true;
        originalTurnOn.call(bulb);
    };
    switchDevice = new Switch_1.Switch(bulb);
});
(0, cucumber_1.When)('conecto una luz inteligente', function () {
    smartLight = new devices_1.SmartLight();
    const originalTurnOn = smartLight.turnOn;
    smartLight.turnOn = () => {
        smartLightTurnedOn = true;
        originalTurnOn.call(smartLight);
    };
    switchDevice = new Switch_1.Switch(smartLight);
});
(0, cucumber_1.When)('conecto un ventilador', function () {
    fan = new devices_1.Fan();
    const originalTurnOn = fan.turnOn;
    fan.turnOn = () => {
        fanTurnedOn = true;
        originalTurnOn.call(fan);
    };
    switchDevice = new Switch_1.Switch(fan);
});
(0, cucumber_1.When)('acciono el interruptor', function () {
    switchDevice.operate();
});
(0, cucumber_1.Then)('la bombilla debe encenderse', function () {
    assert_1.default.strictEqual(bulbTurnedOn, true);
});
(0, cucumber_1.Then)('la luz inteligente debe encenderse', function () {
    assert_1.default.strictEqual(smartLightTurnedOn, true);
});
(0, cucumber_1.Then)('el ventilador debe encenderse', function () {
    assert_1.default.strictEqual(fanTurnedOn, true);
});
