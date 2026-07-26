// Interpreter design pattern
// Ex : a + b
// !LINK: https://drive.google.com/file/d/1vS8C1d1FXX35aCjYpr2AXIeLk5cS7gdk/view

// 1. terminalExpression --> a, b
// 2. NotTerminalExpression --> + , -
/**
 * Real applications: 1. Rule Engine
 */
class Context {
  map: Record<string, number> = {};

  getValue(name: string) {
    return this.map[name];
  }

  setVariable(name: string, val: number) {
    this.map[name] = val;
  }
}

interface AbstractExpression {
  interpret(contex: Context): number;
}

// It will hold some value
class TerminalExpression implements AbstractExpression {
  private variable: string;

  constructor(variable: string) {
    this.variable = variable;
  }

  interpret(contex: Context): number {
    return contex.getValue(this.variable);
  }
}

class NotTerminalExpression implements AbstractExpression {
  private left: TerminalExpression;
  private right: TerminalExpression;

  constructor(left: TerminalExpression, right: TerminalExpression) {
    this.left = left;
    this.right = right;
  }

  interpret(contex: Context): number {
    return this.left.interpret(contex) + this.right.interpret(contex);
  }
}

function main() {
  //   a + b

  const context = new Context();
  context.setVariable("a", 10);
  context.setVariable("b", 20);

  const expression = new NotTerminalExpression(
    new TerminalExpression("a"),
    new TerminalExpression("b"),
  );

  console.log(expression.interpret(context));
}

main();
