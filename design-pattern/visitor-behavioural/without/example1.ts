// Bloated Element class with multiple operations

/**
 * Cons:
 * ! Violate the Open closed and Single Responsibility Principle
 * ! Need to test whole class when we modify it Difficult Testing
 * ! Tight coupling and Poor reuseability
 */
class SuiteHotelRoom {
  private roomNumber: string;
  private numberOfRooms: string;

  constructor(roomNumber: string, numberOfRooms: string) {
    this.roomNumber = roomNumber;
    this.numberOfRooms = numberOfRooms;
  }

  public clean(): void {
    console.log(
      `Housekeeping: Cleaning suite ${this.roomNumber} with ${this.numberOfRooms} rooms (90 minutes)`,
    );
  }

  public deliverRoomService(orderDetails: string): void {
    console.log(
      `Room Service: VIP delivery of ${orderDetails} to suite ${this.roomNumber} with full dining setup`,
    );
  }

  public calculatePrice(): number {
    console.log(`Pricing: Suite ${this.roomNumber} - Rs. 2000/night`);
    return 500.0;
  }

  // many more operations can come over time
}

// Usage
function main() {
  console.log("##### Visitor Pattern: Problem Demo #####");
  const suite = new SuiteHotelRoom("301", "2");
  suite.clean();
  suite.deliverRoomService("Breakfast");
  suite.calculatePrice();
}

main();
