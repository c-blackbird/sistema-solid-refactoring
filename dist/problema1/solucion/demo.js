"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const interfaces_1 = require("./interfaces");
const ShippingStrategies_1 = require("./ShippingStrategies");
const PaymentStrategies_1 = require("./PaymentStrategies");
const NotificationService_1 = require("./NotificationService");
const OrderService_1 = require("./OrderService");
const order = new interfaces_1.Order("ORD-123", 100);
console.log("\n=== SISTEMA DE ENVÍOS (SOLUCIÓN SOLID) ===\n");
// Caso 1: Standard + PayPal
const service1 = new OrderService_1.OrderService(new ShippingStrategies_1.StandardShipping(), new PaymentStrategies_1.PayPalPayment(), new NotificationService_1.EmailNotificationService());
console.log("1. Envío Standard + PayPal:");
service1.processOrder(order);
// Caso 2: Express + Tarjeta
const service2 = new OrderService_1.OrderService(new ShippingStrategies_1.ExpressShipping(), new PaymentStrategies_1.CreditCardPayment(), new NotificationService_1.EmailNotificationService());
console.log("\n2. Envío Express + Tarjeta:");
service2.processOrder(order);
// Caso 3: Drone (nuevo método sin modificar código)
const service3 = new OrderService_1.OrderService(new ShippingStrategies_1.DroneShipping(), new PaymentStrategies_1.PayPalPayment(), new NotificationService_1.EmailNotificationService());
console.log("\n3. Envío con Drones (Nuevo método - OCP):");
service3.processOrder(order);
