export interface ShippingStrategy {
    calculate(order: Order): number;
}

export interface PaymentStrategy {
    process(amount: number): void;
}

export interface NotificationService {
    send(orderId: string, message: string): void;
}

export class Order {
    constructor(public id: string, public totalAmount: number) {}
}