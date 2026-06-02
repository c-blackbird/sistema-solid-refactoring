import { PaymentStrategy } from './interfaces';

export class PayPalPayment implements PaymentStrategy {
    process(amount: number): void {
        console.log(` Procesando pago de $${amount} vía PayPal...`);
    }
}

export class CreditCardPayment implements PaymentStrategy {
    process(amount: number): void {
        console.log(` Cargando $${amount} a la tarjeta de crédito...`);
    }
}