"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cucumber_1 = require("@cucumber/cucumber");
const assert_1 = __importDefault(require("assert"));
const interfaces_1 = require("../../src/problema1/solucion/interfaces");
const ShippingStrategies_1 = require("../../src/problema1/solucion/ShippingStrategies");
let order;
let shippingCost;
(0, cucumber_1.Given)('un pedido con monto {float}', function (amount) {
    order = new interfaces_1.Order('TEST-001', amount);
});
(0, cucumber_1.When)('selecciono envío {string}', function (method) {
    if (method === 'standard') {
        const shipping = new ShippingStrategies_1.StandardShipping();
        shippingCost = shipping.calculate(order);
    }
    else if (method === 'express') {
        const shipping = new ShippingStrategies_1.ExpressShipping();
        shippingCost = shipping.calculate(order);
    }
    else if (method === 'drone') {
        const shipping = new ShippingStrategies_1.DroneShipping();
        shippingCost = shipping.calculate(order);
    }
});
(0, cucumber_1.Then)('el costo de envío debe ser {float}', function (expectedCost) {
    assert_1.default.strictEqual(shippingCost, expectedCost);
});
