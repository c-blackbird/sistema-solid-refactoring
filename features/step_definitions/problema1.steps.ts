import { Given, When, Then } from '@cucumber/cucumber';
import assert from 'assert';
import { Order } from '../../src/problema1/solucion/interfaces';
import { StandardShipping, ExpressShipping, DroneShipping } from '../../src/problema1/solucion/ShippingStrategies';

let order: Order;
let shippingCost: number;

Given('un pedido con monto {float}', function (amount: number) {
    order = new Order('TEST-001', amount);
});

When('selecciono envío {string}', function (method: string) {
    if (method === 'standard') {
        const shipping = new StandardShipping();
        shippingCost = shipping.calculate(order);
    } else if (method === 'express') {
        const shipping = new ExpressShipping();
        shippingCost = shipping.calculate(order);
    } else if (method === 'drone') {
        const shipping = new DroneShipping();
        shippingCost = shipping.calculate(order);
    }
});

Then('el costo de envío debe ser {float}', function (expectedCost: number) {
    assert.strictEqual(shippingCost, expectedCost);
});