"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DroneShipping = exports.ExpressShipping = exports.StandardShipping = void 0;
class StandardShipping {
    calculate(order) {
        return 10;
    }
}
exports.StandardShipping = StandardShipping;
class ExpressShipping {
    calculate(order) {
        return 25;
    }
}
exports.ExpressShipping = ExpressShipping;
class DroneShipping {
    calculate(order) {
        return 40 + (order.totalAmount * 0.05);
    }
}
exports.DroneShipping = DroneShipping;
