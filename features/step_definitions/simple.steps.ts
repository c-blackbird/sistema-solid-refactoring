import { Given, Then } from '@cucumber/cucumber';
import assert from 'assert';

Given('digo {string}', function (texto: string) {
    this.texto = texto;
});

Then('debe funcionar', function () {
    assert.strictEqual(this.texto, 'hola');
});
