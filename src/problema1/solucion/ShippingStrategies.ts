import { ShippingStrategy, Order } from './interfaces';

export class StandardShipping implements ShippingStrategy {
    calculate(order: Order): number {
        return 10;
    }
}

export class ExpressShipping implements ShippingStrategy {
    calculate(order: Order): number {
        return 25;
    }
}

export class DroneShipping implements ShippingStrategy {
    calculate(order: Order): number {
        return 40 + (order.totalAmount * 0.05);
    }
}