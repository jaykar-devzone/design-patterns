export {};

// Approach without bridge: breathing logic hardcoded inside
// LivingThings

abstract class LivingThings {
  public abstract breathe(): void;
}

class Dog implements LivingThings {
  public breathe(): void {
    console.log(
      "Dog: Breathes through its nose; Lives on land; Respiratory system: 2 lungs",
    );
    console.log(
      "Breathing Process: Inhales Oxygen from the air and Exhales Carbon Dioxide.",
    );
  }
}

class Tree implements LivingThings {
  public breathe(): void {
    console.log(
      "Tree: Breathes through its leaves; Lives on land; Respiratory system: 1 lungs",
    );
    console.log(
      "Breathing Process: Inhales Oxygen from the air and Exhales Carbon Dioxide.",
    );
  }
}

class Fish implements LivingThings {
  public breathe(): void {
    console.log(
      "Fish: Breathes through its gills; Lives in water; Respiratory system: 2 gills",
    );
    console.log(
      "Breathing Process: Inhales Oxygen from the water and Exhales Carbon Dioxide.",
    );
  }
}

class Whale implements LivingThings {
  public breathe(): void {
    console.log(
      ": Breathes through its nose; Lives on land; Respiratory system: 2 lungs",
    );
    console.log(
      "Breathing Process: Inhales Oxygen from the air and Exhales Carbon Dioxide.",
    );
  }
}

/** If any implementor share the same behaviour code is duplicated, Tight Coupling */
