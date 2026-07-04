// Sprites class is a heavy-weight object
export class Sprites {
  // In computer graphics, a sprite is a two-dimensional bitmap image used to
  // represent a character, object, or other element in a video game or other
  // computer-generated image.
}

// Robot class - Used to create Humanoid and Robotic Dog robots
export class Robot {
  private coordinateX: number;
  private coordinateY: number;
  private type: string;
  private body: Sprites; // heavy-weight object - 2D bitmap image

  constructor(
    coordinateX: number,
    coordinateY: number,
    type: string,
    body: Sprites,
  ) {
    this.coordinateX = coordinateX;
    this.coordinateY = coordinateY;
    this.type = type;
    this.body = body;
  }

  // getters and setters
  public getCoordinateX(): number {
    return this.coordinateX;
  }

  public setCoordinateX(coordinateX: number): void {
    this.coordinateX = coordinateX;
  }

  public getCoordinateY(): number {
    return this.coordinateY;
  }

  public setCoordinateY(coordinateY: number): void {
    this.coordinateY = coordinateY;
  }

  public getType(): string {
    return this.type;
  }

  public setType(type: string): void {
    this.type = type;
  }

  public getBody(): Sprites {
    return this.body;
  }

  public setBody(body: Sprites): void {
    this.body = body;
  }
}

// Client Code - Robotic game creating robots
export class Main {
  public static main(): void {
    const x = 0;
    const y = 0;

    // Create 5L Humanoid robots
    for (let i = 0; i < 500000; i++) {
      const humanoidSprite = new Sprites();
      new Robot(x + i, y + i, "HUMANOID", humanoidSprite);
    }

    // Create 5L Robotic Dog robots
    for (let i = 0; i < 500000; i++) {
      const roboticDogSprite = new Sprites();
      new Robot(x + i, y + i, "ROBOTIC_DOGS", roboticDogSprite);
    }

    // A total of 10L robots created will result in 10L Sprite objects created
    // which will consume a lot of memory.
    console.log("10L robots created successfully.");
  }
}

// Execute the simulation
Main.main();
