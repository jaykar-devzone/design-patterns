// TODO: 1. Receiver
// TODO: 2. Command options
// TODO: 3. Invoker
// TODO: 4. Client

export {};

// Receiver
class AirConditioner {
  private isOn: boolean = false;
  private temperature: number = 0;

  public turnOn(): void {
    this.isOn = true;
    console.log("LOG: AC is turn On", this.isOn);
  }

  public turnOff(): void {
    this.isOn = false;
    console.log("LOG: AC is turn Off", this.isOn);
  }

  public setTemparature(value: number): void {
    this.temperature = value;
    console.log("Log: Temperature is set", this.temperature);
  }
}

// Command

interface ICommand {
  execute(): void;
  undo(): void;
}

class AirConditionerTurnOn implements ICommand {
  private receiver: AirConditioner;

  constructor(receiver: AirConditioner) {
    this.receiver = receiver;
  }

  execute(): void {
    this.receiver.turnOn();
  }

  undo(): void {
    this.receiver.turnOff();
  }
}
class AirConditionerTurnOff implements ICommand {
  private receiver: AirConditioner;

  constructor(receiver: AirConditioner) {
    this.receiver = receiver;
  }
  execute(): void {
    this.receiver.turnOff();
  }
  undo(): void {
    this.receiver.turnOn();
  }
}

class AirConditionerSetTemp implements ICommand {
  private receiver: AirConditioner;
  private value: number;

  constructor(receiver: AirConditioner, value: number) {
    this.receiver = receiver;
    this.value = value;
  }
  execute(): void {
    this.receiver.setTemparature(this.value);
  }

  undo(): void {}
}

// Invoker
class RemoteController {
  private command!: ICommand;
  stack: ICommand[] = [];

  public setCommand(command: ICommand): void {
    this.command = command;
    this.stack.push(command);
  }

  public pressButton() {
    this.command.execute();
  }

  public undo() {
    const command = this.stack.pop();
    command?.undo();
  }
}

// Client Code
class Main {
  public static main(): void {
    let airConditioner = new AirConditioner();
    let remoteController = new RemoteController();
    remoteController.setCommand(new AirConditionerTurnOn(airConditioner));
    remoteController.pressButton();

    remoteController.setCommand(new AirConditionerTurnOff(airConditioner));
    remoteController.pressButton();

    remoteController.undo();
    remoteController.undo();
  }
}

Main.main();
