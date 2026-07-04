class AirConditioner {
  private isOn: boolean = false;
  private temperature: number = 0;

  public turnOn(): void {
    this.isOn = true;
    console.log("Air conditioner is on");
  }

  public turnOff(): void {
    this.isOn = false;
    console.log("Air conditioner is off");
  }

  public setTemperature(temperature: number): void {
    this.temperature = temperature;
    console.log(`Air conditioner temperature set to ${temperature}`);
  }
}

class Bulb {
  private isOn: boolean = false;

  public turnOn(): void {
    this.isOn = true;
    console.log("Bulb is on");
  }

  public turnOff(): void {
    this.isOn = false;
    console.log("Bulb is off");
  }
}

class Client {
  public static main(): void {
    console.log("Command Pattern: Problem Demo");

    // Device: Air Conditioner Commands
    // ! Client needs to know every operation and if any changes occur, client has to change
    const airConditioner = new AirConditioner();
    airConditioner.turnOn();
    airConditioner.setTemperature(25);
    airConditioner.turnOff();

    // Device: Bulb Commands
    const bulb = new Bulb();
    bulb.turnOn();
    bulb.turnOff();
  }
}

// Execute the main method
Client.main();
