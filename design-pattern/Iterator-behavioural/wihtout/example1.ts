class Stack {
  stack: number[];
  constructor() {
    this.stack = [];
  }

  push(val: number) {
    this.stack.push(val);
  }

  pop() {
    return this.stack.pop();
  }

  peek() {
    return this.stack[this.stack.length - 1];
  }

  //! Problem
  // How to iterate through the stack?
  //
}

//! Client Has to know how to work with datatypes or collections
function Client() {
  let stack = new Stack();
  stack.push(10);
  stack.push(20);
  stack.push(30);
  stack.push(40);
  stack.push(40);
}

Client();
