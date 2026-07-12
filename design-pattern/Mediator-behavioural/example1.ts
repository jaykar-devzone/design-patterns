/**
 * Mediator Design Pattern:
 *
 * It is a behavioral design pattern that reduces chaotic dependencies between objects.
 * Instead of communicating directly with each other, objects (Colleagues) communicate
 * through a central Mediator object. This promotes loose coupling by preventing objects
 * from referring to each other explicitly, allowing their interaction to vary independently.
 *
 * Key Components:
 * 1. Mediator Interface (IMediator): Defines the communication contract between Colleague objects.
 * 2. Concrete Mediator (AuctionHouse): Implements the Mediator interface and coordinates communication.
 * 3. Colleague Interface/Base (IColleague): Defines the communication interface for objects.
 * 4. Concrete Colleague (Bidder): Implements the Colleague interface and communicates via the Mediator.
 */

// Online Action System

interface IColleague {
  placeBid(amount: number): void;
  receiveBidNotification(amount: number): void;
  getName(): string;
}

class Bidder implements IColleague {
  protected name: string;
  protected mediator: IMediator;

  constructor(name: string, mediator: IMediator) {
    this.name = name;
    this.mediator = mediator;
  }

  getName(): string {
    return this.name;
  }

  receiveBidNotification(amount: number): void {
    console.log(
      `${this.name} received bid notification: ${amount}. I will bid higher if needed.`,
    );
  }

  placeBid(amount: number): void {
    console.log(`${this.name} is placing bid: $${amount}`);
    this.mediator.placeBid(amount, this);
  }
}

interface IMediator {
  registerColleague(colleague: IColleague): void;
  placeBid(amount: number, colleague: IColleague): void;
  closeAuction(): void;
}

class AuctionHouse implements IMediator {
  bidder: IColleague[] = [];
  private currentHeighestAmount: number = 0;
  private currentHighestBidder: IColleague | null = null;
  private item: string;
  private itemPrice: number;

  constructor(item: string, price: number) {
    this.item = item;
    this.itemPrice = price;
    this.currentHeighestAmount = price;
    console.log(
      "Auction house created for item",
      item,
      " Having price ",
      price,
    );
  }

  registerColleague(colleague: IColleague): void {
    this.bidder.push(colleague);
    console.log(` New bidder joined the auction: ${colleague.getName()}`);
  }

  placeBid(amount: number, colleague: IColleague): void {
    console.log(` New bid: $${amount} from ${colleague.getName()}`);

    if (this.currentHeighestAmount < amount) {
      this.currentHeighestAmount = amount;
      this.currentHighestBidder = colleague;
      this.bidder.forEach((c) => {
        if (c !== colleague) {
          c.receiveBidNotification(amount);
        }
      });
    } else {
      console.log(
        `${colleague.getName()} bid rejected. Current highest bid is ${this.currentHeighestAmount}`,
      );
    }
  }

  closeAuction(): void {
    console.log("Auction closed");
  }
}

function main() {
  const auctionHouse = new AuctionHouse("Car", 100);
  const bidder1 = new Bidder("Bidder 1", auctionHouse);
  const bidder2 = new Bidder("Bidder 2", auctionHouse);
  const bidder3 = new Bidder("Bidder 3", auctionHouse);

  auctionHouse.registerColleague(bidder1);
  auctionHouse.registerColleague(bidder2);
  auctionHouse.registerColleague(bidder3);

  bidder1.placeBid(100);
  bidder2.placeBid(150);
  bidder3.placeBid(200);

  auctionHouse.closeAuction();
}

main();
