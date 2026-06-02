import { Order, ShippingStrategy, PaymentStrategy, NotificationService } from './interfaces';

export class OrderService {
    constructor(
        private shippingStrategy: ShippingStrategy,
        private paymentStrategy: PaymentStrategy,
        private notificationService: NotificationService
    ) {}

    processOrder(order: Order): void {
        const shippingCost = this.shippingStrategy.calculate(order);
        const total = order.totalAmount + shippingCost;
        
        console.log(` Costo de envío: $${shippingCost}`);
        console.log(` Total: $${total}`);
        this.paymentStrategy.process(total);
        this.notificationService.send(order.id, `Pedido procesado por $${total}`);
    }
}