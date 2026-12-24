"use strict";
// GENERICS
Object.defineProperty(exports, "__esModule", { value: true });
function addAtBeginning(item, collection) {
    return [item, ...collection];
}
const numberArray = addAtBeginning(98, [99, 91, 94, 95]);
console.log(typeof numberArray[0]); // number
const stringArray = addAtBeginning("Joey", [
    "Monica",
    "Ross",
    "Rachel",
]);
console.log(typeof stringArray[0]); // string
const todoArray = addAtBeginning({ id: 99, label: "shopping" }, [
    { id: 100, label: "planting" },
    { id: 101, label: "insurance" },
]);
console.log(typeof todoArray[0]); // object
class Stack {
    items = [];
    addItem(item) {
        this.items.push(item);
    }
    getItems() {
        return this.items.slice(0);
    }
    removeItem(index) {
        // remove item based on index
        this.items.splice(index, 1);
    }
}
const todoStack = new Stack();
todoStack.addItem({ id: 101, label: "renew car insurance" });
todoStack.addItem({ id: 102, label: "pot the plants" });
console.log(todoStack.getItems());
todoStack.removeItem(1);
console.log(todoStack.getItems());
let serverOne = {
    resourceName: "Server 1",
    resourceLocation: 14.44,
};
// DECORATORS
function log(method, context) {
    return function (...args) {
        console.log(`${String(context.name)} with argument : ${args}`);
        return method.apply(this, args);
    };
}
class Test {
    @log
    sum(a, b) {
        return a + b;
    }
}
const t = new Test();
console.log(t.sum(2, 4));
//# sourceMappingURL=index.js.map