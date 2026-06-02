import { Readable, Editable, Savable } from './interfaces';

// PDF solo implementa lo que necesita (Readable)
export class PDFDocument implements Readable {
    open(): void {
        console.log(" Abriendo PDF protegido... Solo lectura");
    }
}

// Word implementa todas las capacidades
export class WordDocument implements Readable, Editable, Savable {
    open(): void {
        console.log(" Abriendo documento Word...");
    }
    
    edit(): void {
        console.log(" Editando texto en Word...");
    }
    
    save(): void {
        console.log(" Guardando cambios en Word...");
    }
}