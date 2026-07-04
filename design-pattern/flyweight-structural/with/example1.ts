export {};

interface IRobot {
  display(x: number, y: number): void;
}

enum ROBOT_TYPE {
  HUMANOID = "HUMANOID",
  ROBOTIC_DOG = "ROBOTIC_DOG",
}

class Sprites {}

class Humanoid implements IRobot {
  private type: string;
  private body: Sprites;

  constructor(type: string, body: Sprites) {
    this.type = type;
    this.body = body;
  }

  public get getType(): string {
    return this.type;
  }
  public get getBody(): Sprites {
    return this.body;
  }

  public display(x: number, y: number): void {
    // display
  }
}

class RoboticDog implements IRobot {
  private type: string;
  private body: Sprites;

  constructor(type: string, body: Sprites) {
    this.type = type;
    this.body = body;
  }

  public get getType(): string {
    return this.type;
  }
  public get getBody(): Sprites {
    return this.body;
  }

  public display(x: number, y: number): void {
    // display
  }
}

class Roboticfactory {
  private cachedObj: Record<string, IRobot> = {};

  public createRobot(type: string) {
    // Check in cache, if founf then return
    if (this.cachedObj[type]) {
      return this.cachedObj[type];
      // Create object as per type
    } else if (type === ROBOT_TYPE.HUMANOID) {
      this.cachedObj[type] = new Humanoid(type, new Sprites());
    } else if (type === ROBOT_TYPE.ROBOTIC_DOG) {
      this.cachedObj[type] = new RoboticDog(type, new Sprites());
    }
    return this.cachedObj[type];
  }
}

class main {
  public static main() {
    const factory = new Roboticfactory();

    // Create 5L Humanoid robots
    for (let i = 0; i < 500000; i++) {
      let robot = factory.createRobot("HUMANOID");
      //   Passging values at the run time, so it doesnt override a position
      robot.display(0, i);
    }

    // Create 5L Robotic Dog robots
    for (let i = 0; i < 500000; i++) {
      let robot = factory.createRobot("ROBOTIC_DOG");
      robot.display(0, i);
    }

    // A total of 10L robots created will result in 2 Sprite objects created
    // which will consume very less memory.
    console.log("10L robots created successfully.");
  }
}

main.main();
