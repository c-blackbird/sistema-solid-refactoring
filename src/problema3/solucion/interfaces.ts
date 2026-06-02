// Abstracción para DIP (Dependency Inversion Principle)
export interface Switchable {
    turnOn(): void;
    turnOff(): void;
}