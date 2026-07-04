export {};

// Step 1: Implementor (Breathing process)
interface BreathingProcess {
  breathe(): void;
}

// Step 2: Concrete Implementor (various breathing processes)
class GillBreathing implements BreathingProcess {
  public breathe(): void {
    console.log("Breathing through gills.");
  }
}

class LungBreathing implements BreathingProcess {
  public breathe(): void {
    console.log("Breathing through lungs.");
  }
}

class Photosynthesis implements BreathingProcess {
  public breathe(): void {
    console.log(
      "Breathing through process of photosynthesis. Releases Oxygen through leaves.",
    );
  }
}

// Step 3: Abstraction for LivingThings
abstract class LivingThings {
  // Reference to Implementor
  protected breathingProcess: BreathingProcess;

  // Bridge connects Animal with Breathing
  constructor(breathingProcess: BreathingProcess) {
    this.breathingProcess = breathingProcess;
  }

  // Operation implemented by Implementor
  public abstract breathe(): void;
}

// Step 4: Refined Abstractions (Concrete LivingThings)
class Dog extends LivingThings {
  constructor(breathingProcess: BreathingProcess) {
    super(breathingProcess);
  }

  public breathe(): void {
    process.stdout.write("Dog: ");
    this.breathingProcess.breathe(); // Operation implemented by Implementor - defines the "HOW"
  }
}

class Fish extends LivingThings {
  constructor(breathingProcess: BreathingProcess) {
    super(breathingProcess);
  }

  public breathe(): void {
    process.stdout.write("Fish: ");
    this.breathingProcess.breathe(); // Operation implemented by Implementor - defines the "HOW"
  }
}

class Tree extends LivingThings {
  constructor(breathingProcess: BreathingProcess) {
    super(breathingProcess);
  }

  public breathe(): void {
    process.stdout.write("Tree: ");
    this.breathingProcess.breathe(); // Operation implemented by Implementor - defines the "HOW"
  }
}

// Client code to demonstrate the Bridge Pattern
const dog: LivingThings = new Dog(new LungBreathing());
const fish: LivingThings = new Fish(new GillBreathing());
const tree: LivingThings = new Tree(new Photosynthesis());

dog.breathe();
fish.breathe();
tree.breathe();
