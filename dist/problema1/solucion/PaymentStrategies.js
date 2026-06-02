"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreditCardPayment = exports.PayPalPayment = void 0;
class PayPalPayment {
    process(amount) {
        console.log(` Procesando pago de $${amount} vía PayPal...`);
    }
}
exports.PayPalPayment = PayPalPayment;
class CreditCardPayment {
    process(amount) {
        console.log(` Cargando $${amount} a la tarjeta de crédito...`);
    }
}
exports.CreditCardPayment = CreditCardPayment;
