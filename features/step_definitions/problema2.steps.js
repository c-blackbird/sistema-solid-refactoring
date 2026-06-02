"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cucumber_1 = require("@cucumber/cucumber");
const assert_1 = __importDefault(require("assert"));
const documents_1 = require("../../src/problema2/solucion/documents");
let pdf;
let word;
let errorOccurred = false;
(0, cucumber_1.Given)('un documento PDF', function () {
    pdf = new documents_1.PDFDocument();
});
(0, cucumber_1.When)('abro un documento PDF', function () {
    try {
        pdf.open();
        errorOccurred = false;
    }
    catch (error) {
        errorOccurred = true;
    }
});
(0, cucumber_1.When)('abro un documento Word', function () {
    try {
        word = new documents_1.WordDocument();
        word.open();
        errorOccurred = false;
    }
    catch (error) {
        errorOccurred = true;
    }
});
(0, cucumber_1.Then)('debe abrirse sin errores', function () {
    assert_1.default.strictEqual(errorOccurred, false);
});
(0, cucumber_1.Then)('no debe tener método de edición', function () {
    assert_1.default.strictEqual(pdf.edit, undefined);
});
(0, cucumber_1.Then)('debe poder editarse', function () {
    try {
        word.edit();
        errorOccurred = false;
    }
    catch (error) {
        errorOccurred = true;
    }
    assert_1.default.strictEqual(errorOccurred, false);
});
(0, cucumber_1.Then)('debe poder guardarse', function () {
    try {
        word.save();
        errorOccurred = false;
    }
    catch (error) {
        errorOccurred = true;
    }
    assert_1.default.strictEqual(errorOccurred, false);
});
(0, cucumber_1.Then)('no debe tener método edit', function () {
    assert_1.default.strictEqual(pdf.edit, undefined);
});
(0, cucumber_1.Then)('no debe tener método save', function () {
    assert_1.default.strictEqual(pdf.save, undefined);
});
