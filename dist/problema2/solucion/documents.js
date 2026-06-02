"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WordDocument = exports.PDFDocument = void 0;
// PDF solo implementa lo que necesita (Readable)
class PDFDocument {
    open() {
        console.log(" Abriendo PDF protegido... Solo lectura");
    }
}
exports.PDFDocument = PDFDocument;
// Word implementa todas las capacidades
class WordDocument {
    open() {
        console.log(" Abriendo documento Word...");
    }
    edit() {
        console.log(" Editando texto en Word...");
    }
    save() {
        console.log(" Guardando cambios en Word...");
    }
}
exports.WordDocument = WordDocument;
