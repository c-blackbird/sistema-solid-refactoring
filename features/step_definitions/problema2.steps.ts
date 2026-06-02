import { Given, When, Then } from '@cucumber/cucumber';
import assert from 'assert';
import { PDFDocument, WordDocument } from '../../src/problema2/solucion/documents';

let pdf: PDFDocument;
let word: WordDocument;
let errorOccurred: boolean = false;

Given('un documento PDF', function () {
    pdf = new PDFDocument();
});

When('abro un documento PDF', function () {
    try {
        pdf.open();
        errorOccurred = false;
    } catch (error) {
        errorOccurred = true;
    }
});

When('abro un documento Word', function () {
    try {
        word = new WordDocument();
        word.open();
        errorOccurred = false;
    } catch (error) {
        errorOccurred = true;
    }
});

Then('debe abrirse sin errores', function () {
    assert.strictEqual(errorOccurred, false);
});

Then('no debe tener método de edición', function () {
    assert.strictEqual((pdf as any).edit, undefined);
});

Then('debe poder editarse', function () {
    try {
        word.edit();
        errorOccurred = false;
    } catch (error) {
        errorOccurred = true;
    }
    assert.strictEqual(errorOccurred, false);
});

Then('debe poder guardarse', function () {
    try {
        word.save();
        errorOccurred = false;
    } catch (error) {
        errorOccurred = true;
    }
    assert.strictEqual(errorOccurred, false);
});

Then('no debe tener método edit', function () {
    assert.strictEqual((pdf as any).edit, undefined);
});

Then('no debe tener método save', function () {
    assert.strictEqual((pdf as any).save, undefined);
});