"use strict";
// GENERICS
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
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
        return method.apply(this, [(args[0] = 100), (args[1] = 101)]);
    };
}
function uppercase(_, context) {
    return function (initialValue) {
        return initialValue.toUpperCase();
    };
}
let Test = (() => {
    let _instanceExtraInitializers = [];
    let _userRole_decorators;
    let _userRole_initializers = [];
    let _userRole_extraInitializers = [];
    let _sum_decorators;
    return class Test {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _userRole_decorators = [uppercase];
            _sum_decorators = [log];
            __esDecorate(this, null, _sum_decorators, { kind: "method", name: "sum", static: false, private: false, access: { has: obj => "sum" in obj, get: obj => obj.sum }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(null, null, _userRole_decorators, { kind: "field", name: "userRole", static: false, private: false, access: { has: obj => "userRole" in obj, get: obj => obj.userRole, set: (obj, value) => { obj.userRole = value; } }, metadata: _metadata }, _userRole_initializers, _userRole_extraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        userRole = (__runInitializers(this, _instanceExtraInitializers), __runInitializers(this, _userRole_initializers, "admin"));
        sum(a, b) {
            return a + b;
        }
        constructor() {
            __runInitializers(this, _userRole_extraInitializers);
        }
    };
})();
const t = new Test();
console.log(t.sum(2, 4));
console.log("Role : ", t.userRole);
//# sourceMappingURL=index.js.map