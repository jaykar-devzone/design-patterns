/**
 * Memento Design pattern
 */

class Originator {
  private height: number;
  private width: number;

  constructor(height: number, width: number) {
    this.height = height;
    this.width = width;
  }

  setHeight(height: number): void {
    this.height = height;
  }

  setWidth(width: number): void {
    this.width = width;
  }

  getState(): string {
    return `[Height: ${this.height}, Width: ${this.width}]`;
  }

  createMemento(): Memento {
    console.log(`[Originator] Saving state to Memento: ${this.getState()}`);
    return new Memento(this.height, this.width);
  }

  restoreMemento(m: Memento | null): void {
    if (m) {
      this.height = m.getHeight();
      this.width = m.getWidth();
      console.log(
        `[Originator] Restored state from Memento: ${this.getState()}`,
      );
    } else {
      console.log(`[Originator] No Memento provided to restore.`);
    }
  }
}

class Memento {
  private height: number;
  private width: number;

  constructor(height: number, width: number) {
    this.height = height;
    this.width = width;
  }

  getHeight(): number {
    return this.height;
  }

  getWidth(): number {
    return this.width;
  }
}

class Caretaker {
  private mementoHistory: Array<Memento> = [];

  saveState(m: Memento): void {
    this.mementoHistory.push(m);
    console.log(
      `[Caretaker] Saved Memento to history. Total snapshots saved: ${this.mementoHistory.length}`,
    );
  }

  undo(): Memento | null {
    const m = this.mementoHistory.pop() ?? null;
    if (m) {
      console.log(
        `[Caretaker] Popped Memento from history. Snapshots remaining: ${this.mementoHistory.length}`,
      );
    } else {
      console.log(`[Caretaker] Undo failed: History is empty.`);
    }
    return m;
  }
}

function main() {
  console.log("=== Memento Design Pattern Demo ===\n");

  const originator = new Originator(10, 20);
  const caretaker = new Caretaker();

  console.log(`Initial Originator State: ${originator.getState()}\n`);

  // Step 1: Save initial state (10, 20)
  console.log("--- Step 1: Saving Initial State ---");
  const snapshot1 = originator.createMemento();
  caretaker.saveState(snapshot1);

  // Step 2: Mutate state (100, 200) and save
  console.log("\n--- Step 2: Modifying State & Saving ---");
  originator.setHeight(100);
  originator.setWidth(200);
  console.log(`Current Originator State: ${originator.getState()}`);
  const snapshot2 = originator.createMemento();
  caretaker.saveState(snapshot2);

  // Step 3: Mutate state (500, 600) without saving
  console.log("\n--- Step 3: Modifying State (Not Saved) ---");
  originator.setHeight(500);
  originator.setWidth(600);
  console.log(`Current Originator State: ${originator.getState()}`);

  // Step 4: Perform 1st Undo
  console.log("\n--- Step 4: Performing 1st Undo ---");
  const previousState1 = caretaker.undo();
  originator.restoreMemento(previousState1);
  console.log(`State after 1st Undo: ${originator.getState()}`);

  // Step 5: Perform 2nd Undo
  console.log("\n--- Step 5: Performing 2nd Undo ---");
  const previousState2 = caretaker.undo();
  originator.restoreMemento(previousState2);
  console.log(`State after 2nd Undo: ${originator.getState()}`);

  // Step 6: Perform 3rd Undo (Edge case: Empty history)
  console.log("\n--- Step 6: Performing 3rd Undo (Empty History) ---");
  const previousState3 = caretaker.undo();
  originator.restoreMemento(previousState3);
  console.log(`State after 3rd Undo: ${originator.getState()}`);
}

main();
