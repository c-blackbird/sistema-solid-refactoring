// Interfaces segregadas - ISP cumplido
export interface Readable {
    open(): void;
}

export interface Editable {
    edit(): void;
}

export interface Savable {
    save(): void;
}