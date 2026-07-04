/* Facade vs Proxy Pattern
 Facade and Proxy are both structural patterns, but they solve different problems.

 Intent
 Facade Pattern: Provides a simplified interface to a complex subsystem to facilitate clients' interaction. The main
    purpose is to reduce complexity for clients. It is associated with references to many objects involved in the specific
    task.

 Proxy Pattern: Acts as a surrogate/placeholder/substitute for another object to control access to it. It is used to add
    more control (security, logging, caching, lazy loading) and is associated with only ONE object directly. 
*/

/* Facade vs Adapter Pattern
Facade and Adapter often look alike because both give a different interface to clients, but differ in the following:
Intent

Facade Pattern: Provides a simplified interface to a complex subsystem to facilitate clients' interaction and hide the
complexity.
Adapter Pattern: Provides a way to use an existing incompatible interface that the client expects. Improves
compatibility, making two interfaces work together.
*/

export {};

// Complex system different internal services
class Inventoryservice {
  checkInventory() {
    console.log("Checking inventory...");
    return true;
  }

  updateStock() {
    console.log("Updating stock...");
  }
}
class PaymentService {
  processPayment() {
    console.log("Processing payment...");
    return true;
  }
}

class ShippingService {
  shipProduct() {
    console.log("Shipping product...");
  }
}

class NotificationService {
  sendNotification() {
    console.log("Sending notification...");
  }
}

// This facade hides the internal system complexity and just called the needed methods
class OrderFacade {
  private inventoryService: Inventoryservice;
  private paymentService: PaymentService;
  private shippingService: ShippingService;
  private notificationService: NotificationService;

  constructor() {
    this.inventoryService = new Inventoryservice();
    this.paymentService = new PaymentService();
    this.shippingService = new ShippingService();
    this.notificationService = new NotificationService();
  }

  placeOrder() {
    console.log("Placing order...");
    if (!this.inventoryService.checkInventory()) {
      console.log("Inventory not found!");
      return;
    }

    if (!this.paymentService.processPayment()) {
      console.log("Payment failed!");
      return;
    }

    this.shippingService.shipProduct();
    this.notificationService.sendNotification();
    console.log("Order received successfully...");
  }
}

const orderFacade = new OrderFacade();
orderFacade.placeOrder();
