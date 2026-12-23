"use strict";
// let x: string;
Object.defineProperty(exports, "__esModule", { value: true });
// x = "Hello World!!!!";
// console.log("X : ", x);
// Implicit Types - Type inference
// let y = 101;
// y = "Hello";
// console.log("Y : ", y);
// Explicit Types
// let x: string;
// x = "Hello";
// Structural Type
// type Employee = {
//     id: string;
//     name: string;
// }
// let john: Employee;
// john = {
//     id: "e001",
//     name : "John Doe"
// }
let varNumber;
varNumber = 201;
let varString;
varString = "Good Morning!";
let varBoolean;
varBoolean = true;
varBoolean = false;
let varArray;
varArray = ["Monica", "Joey", "Ross"];
let varDate;
varDate = new Date("Dec 22, 2026");
let varTuple;
varTuple = ["John Doe", 32];
let varFunction;
varFunction = () => { };
let varObject;
varObject = {};
let varAny;
varAny = 201;
varAny = "Hello";
console.log(varAny.toUpperCase());
varAny = true;
let varNull;
varNull = null;
varNull = "";
let varUnion;
varUnion = "Twenty-two";
varUnion = 22;
let varUnknown;
varUnknown = "This is unknown value";
if (typeof varUnknown === "string") {
    console.log(varUnknown.toUpperCase());
}
varUnknown = 299;
varUnknown = ["", "", ""];
function alwaysThrowError() {
    throw new Error("Something went wrong.");
}
let varUndefined;
varUndefined = undefined;
varUndefined = 199;
//# sourceMappingURL=day01.js.map