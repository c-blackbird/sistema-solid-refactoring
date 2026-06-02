import { PDFDocument, WordDocument } from './documents';
import { Readable } from './interfaces';

// Función que solo necesita lectura (LSP cumplido)
function procesarDocumento(doc: Readable): void {
    console.log("\n Procesando documento:");
    doc.open();
    console.log(" Documento procesado sin errores");
}

// Demostración
console.log("\n=== PROBLEMA 2: DOCUMENTOS (ISP + LSP) ===\n");

// Probar con PDF
const pdf = new PDFDocument();
console.log("1. PDF (solo lectura):");
procesarDocumento(pdf);

// Probar con Word
const word = new WordDocument();
console.log("\n2. Word (completo):");
procesarDocumento(word);
word.edit();  // Word puede editar
word.save();  // Word puede guardar

console.log("\n Principios ISP y LSP aplicados");
console.log("   - PDF ya no tiene métodos edit() ni save() que lancen errores");