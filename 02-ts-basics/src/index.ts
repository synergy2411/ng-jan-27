// GENERICS

function addAtBeginning<T>(item: T, collection: T[]): T[] {
  return [item, ...collection];
}

const numberArray = addAtBeginning<number>(98, [99, 91, 94, 95]);
console.log(typeof numberArray[0]); // number

const stringArray = addAtBeginning<string>("Joey", [
  "Monica",
  "Ross",
  "Rachel",
]);
console.log(typeof stringArray[0]); // string

type Todo = { id: number; label: string };
const todoArray = addAtBeginning<Todo>({ id: 99, label: "shopping" }, [
  { id: 100, label: "planting" },
  { id: 101, label: "insurance" },
]);

console.log(typeof todoArray[0]); // object

class Stack<T extends { id: number }> {
  private items: T[] = [];

  addItem(item: T) {
    this.items.push(item);
  }

  getItems(): T[] {
    return this.items.slice(0);
  }

  removeItem(index: number) {
    // remove item based on index
    this.items.splice(index, 1);
  }
}

const todoStack = new Stack<Todo>();
todoStack.addItem({ id: 101, label: "renew car insurance" });
todoStack.addItem({ id: 102, label: "pot the plants" });
console.log(todoStack.getItems());
todoStack.removeItem(1);
console.log(todoStack.getItems());

// const stringStack = new Stack<string>();       // ERROR

interface Resource<T, K> {
  resourceName: T;
  resourceLocation: K;
}

let serverOne: Resource<string, number> = {
  resourceName: "Server 1",
  resourceLocation: 14.44,
};

// DECORATORS

function log(method: any, context: ClassMethodDecoratorContext) {
  return function (this: any, ...args: any[]) {
    console.log(`${String(context.name)} with argument : ${args}`);
    return method.apply(this, [(args[0] = 100), (args[1] = 101)]);
  };
}

function uppercase(_: undefined, context: ClassFieldDecoratorContext) {
  return function (initialValue: string) {
    return initialValue.toUpperCase();
  };
}

class Test {
  @uppercase
  userRole = "admin";

  @log
  sum(a: number, b: number) {
    return a + b;
  }
}

const t = new Test();
console.log(t.sum(2, 4));
console.log("Role : ", t.userRole);
