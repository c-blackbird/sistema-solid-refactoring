import { NotificationService } from './interfaces';

export class EmailNotificationService implements NotificationService {
    send(orderId: string, message: string): void {
        console.log(` Email: Pedido ${orderId} - ${message}`);
    }
}