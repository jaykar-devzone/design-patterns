/**
 * Requirement:
 * Having Single , double and deluxe room
 * Each having diff price
 * Each room having same sets of operations like
 */

// https://refactoring.guru/design-patterns/visitor
// https://drive.google.com/file/d/1kmZkLn7KQ-qlebvRg8pW4p9Xxu9_Xq0V/view

interface IRoomElement {
  accept(visitor: IRoomVisitor): void;
}

class SingleRoom implements IRoomElement {
  private roomNumber: string;
  private price: number;

  constructor(roomNumber: string, price: number) {
    this.roomNumber = roomNumber;
    this.price = price;
  }
  accept(visitor: IRoomVisitor): void {
    visitor.visitSingleRoom(this);
  }

  getRoomNumber(): string {
    return this.roomNumber;
  }
}

class DoubleRoom implements IRoomElement {
  private roomNumber: string;
  private price: number;
  constructor(roomNumber: string, price: number) {
    this.roomNumber = roomNumber;
    this.price = price;
  }
  accept(visitor: IRoomVisitor): void {
    visitor.visitDoubleRoom(this);
  }

  getRoomNumber(): string {
    return this.roomNumber;
  }
}

class DeluxeRoom implements IRoomElement {
  private roomNumber: string;
  private price: number;
  constructor(roomNumber: string, price: number) {
    this.roomNumber = roomNumber;
    this.price = price;
  }
  accept(visitor: IRoomVisitor): void {
    visitor.visitDeluxeRoom(this);
  }

  getRoomNumber(): string {
    return this.roomNumber;
  }
}

interface IRoomVisitor {
  visitSingleRoom(room: SingleRoom): void;
  visitDoubleRoom(room: DoubleRoom): void;
  visitDeluxeRoom(room: DeluxeRoom): void;
}

class HouseKeepingVisitor implements IRoomVisitor {
  visitSingleRoom(room: SingleRoom): void {
    console.log(`Cleaning Single Room No ${room.getRoomNumber()}`);
  }
  visitDoubleRoom(room: DoubleRoom): void {
    console.log(`Cleaning Double Room No ${room.getRoomNumber()}`);
  }
  visitDeluxeRoom(room: DeluxeRoom): void {
    console.log(`Cleaning Deluxe Room No ${room.getRoomNumber()}`);
  }
}

class RoomServiceVisitor implements IRoomVisitor {
  visitSingleRoom(room: SingleRoom): void {
    console.log(`Room Service in Single Room No ${room.getRoomNumber()}`);
  }
  visitDoubleRoom(room: DoubleRoom): void {
    console.log(`Room Service in Double Room No ${room.getRoomNumber()}`);
  }
  visitDeluxeRoom(room: DeluxeRoom): void {
    console.log(`Room Service in Deluxe Room No ${room.getRoomNumber()}`);
  }
}

class PricingVisitor implements IRoomVisitor {
  visitSingleRoom(room: SingleRoom): void {
    console.log(`Pricing for Single Room No ${room.getRoomNumber()}`);
  }
  visitDoubleRoom(room: DoubleRoom): void {
    console.log(`Pricing for Double Room No ${room.getRoomNumber()}`);
  }
  visitDeluxeRoom(room: DeluxeRoom): void {
    console.log(`Pricing for Deluxe Room No ${room.getRoomNumber()}`);
  }
}

const pricingvisitor = new PricingVisitor();
const housekeepingvisitor = new HouseKeepingVisitor();
const roomservicevisitor = new RoomServiceVisitor();

console.log("##### Visitor Pattern: Problem Demo #####");

new SingleRoom("101", 1000).accept(pricingvisitor);
new DoubleRoom("201", 2000).accept(pricingvisitor);
new DeluxeRoom("301", 3000).accept(pricingvisitor);

new SingleRoom("101", 1000).accept(roomservicevisitor);
new DoubleRoom("201", 2000).accept(roomservicevisitor);
new DeluxeRoom("301", 3000).accept(roomservicevisitor);

new SingleRoom("101", 1000).accept(housekeepingvisitor);
new DoubleRoom("201", 2000).accept(housekeepingvisitor);
new DeluxeRoom("301", 3000).accept(housekeepingvisitor);
