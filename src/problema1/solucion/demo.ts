import { Order } from './interfaces';
import { StandardShipping, ExpressShipping, DroneShipping } from './ShippingStrategies';
import { PayPalPayment, CreditCardPayment } from './PaymentStrategies';
import { EmailNotificationService } from './NotificationService';
import { OrderService } from './OrderService';

const order = new Order("ORD-123", 100);

console.log("\n=== SISTEMA DE ENVÍOS (SOLUCIÓN SOLID) ===\n");

// Caso 1: Standard + PayPal
const service1 = new OrderService(
    new StandardShipping(),
    new PayPalPayment(),
    new EmailNotificationService()
);
console.log("1. Envío Standard + PayPal:");
service1.processOrder(order);

// Caso 2: Express + Tarjeta
const service2 = new OrderService(
    new ExpressShipping(),
    new CreditCardPayment(),
    new EmailNotificationService()
);
console.log("\n2. Envío Express + Tarjeta:");
service2.processOrder(order);

// Caso 3: Drone (nuevo método sin modificar código)
const service3 = new OrderService(
    new DroneShipping(),
    new PayPalPayment(),
    new EmailNotificationService()
);
console.log("\n3. Envío con Drones (Nuevo método - OCP):");
service3.processOrder(order);