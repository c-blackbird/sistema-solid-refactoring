"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderService = void 0;
class OrderService {
    constructor(shippingStrategy, paymentStrategy, notificationService) {
        this.shippingStrategy = shippingStrategy;
        this.paymentStrategy = paymentStrategy;
        this.notificationService = notificationService;
    }
    processOrder(order) {
        const shippingCost = this.shippingStrategy.calculate(order);
        const total = order.totalAmount + shippingCost;
        console.log(` Costo de envío: $${shippingCost}`);
        console.log(` Total: $${total}`);
        this.paymentStrategy.process(total);
        this.notificationService.send(order.id, `Pedido procesado por $${total}`);
    }
}
exports.OrderService = OrderService;
