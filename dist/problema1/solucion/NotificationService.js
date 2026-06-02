"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailNotificationService = void 0;
class EmailNotificationService {
    send(orderId, message) {
        console.log(` Email: Pedido ${orderId} - ${message}`);
    }
}
exports.EmailNotificationService = EmailNotificationService;
