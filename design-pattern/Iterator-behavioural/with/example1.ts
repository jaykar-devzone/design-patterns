/**
 * Represents the Element (Entity) stored in the collection.
 * In this case, it is a single book object in our library.
 */
class Library {
  private name: string;
  private author: string;
  private year: number;

  constructor(name: string, author: string, year: number) {
    this.name = name;
    this.author = author;
    this.year = year;
  }
}

/**
 * -------------------------------------------------------------
 * ITERATOR (Interface)
 * -------------------------------------------------------------
 * Defines the interface for accessing and traversing elements of a collection.
 * Corresponds to the <<Interface>> 'Iterator' in the class diagram.
 */
interface LibraryIterator {
  /**
   * Checks if there are more elements in the sequence.
   * @returns true if the iteration has more elements.
   */
  hasNext(): boolean;

  /**
   * Returns the next element in the iteration sequence.
   * @returns The next Library element.
   */
  next(): Library;
}

/**
 * -------------------------------------------------------------
 * CONCRETE ITERATOR
 * -------------------------------------------------------------
 * Implements the LibraryIterator interface.
 * Keeps track of the current position (index) of the traversal and
 * accesses the underlying collection to retrieve items.
 * Corresponds to 'ConcreteIterator' in the class diagram.
 */
class LibraryIteratorImpl implements LibraryIterator {
  // Corresponds to "+ collection: ConcreteAggregate" in the class diagram
  private collection: Library[];
  private index: number = 0; // Tracks the current traversal index

  constructor(library: Library[]) {
    this.collection = library;
  }

  /**
   * Checks if there is another element available in the collection.
   */
  hasNext(): boolean {
    return this.collection.length > this.index;
  }

  /**
   * Returns the current element and advances the index by 1.
   */
  next(): Library {
    return this.collection[this.index++];
  }
}
// ... many Library concrete Iterator

/**
 * -------------------------------------------------------------
 * AGGREGATE (Interface)
 * -------------------------------------------------------------
 * Defines an interface for creating an Iterator object.
 * Corresponds to the <<Interface>> 'Aggregate' in the class diagram.
 */
interface createIterator {
  /**
   * Factory method to create and return a compatible iterator.
   */
  createIterator(): LibraryIterator;
}

/**
 * -------------------------------------------------------------
 * CONCRETE AGGREGATE
 * -------------------------------------------------------------
 * Implements the Aggregate interface (`createIterator`).
 * Holds the collection of elements and creates a concrete iterator
 * initialized with this collection.
 * Corresponds to 'ConcreteAggregate' in the class diagram.
 */
class LibraryCollection implements createIterator {
  private libraries: Library[];

  constructor(library: Library[]) {
    this.libraries = library;
  }

  /**
   * Instantiates and returns the Concrete Iterator (LibraryIteratorImpl)
   * passed with the current list of libraries.
   */
  createIterator(): LibraryIterator {
    return new LibraryIteratorImpl(this.libraries);
  }
}

/**
 * -------------------------------------------------------------
 * CLIENT
 * -------------------------------------------------------------
 * Interacts with the collection using only the Iterator and Aggregate
 * interfaces. It does not need to know how the library data is stored
 * (e.g., whether it's an Array, a Linked List, or a Set).
 * Corresponds to 'Client' in the class diagram.
 */
function Client() {
  let arr: Library[];

  arr = [
    new Library("Book1", "Jaydip", 2022),
    new Library("Book2", "Jay", 2023),
    new Library("Book3", "Dip", 2024),
    new Library("Book4", "Dipayan", 2025),
    new Library("Book5", "Dipayan", 2025),
    new Library("Book6", "Dipayan", 2025),
  ];

  // Client obtains the Iterator through the Aggregate interface
  let iterator = new LibraryCollection(arr).createIterator();

  // Client traverses the aggregate collection solely via the Iterator interface
  while (iterator.hasNext()) {
    let book = iterator.next();
    console.log(book);
  }
}

Client();
