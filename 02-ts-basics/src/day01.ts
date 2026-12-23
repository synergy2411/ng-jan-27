// let x: string;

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

let varNumber: number;
varNumber = 201;

let varString: string;
varString = "Good Morning!";

let varBoolean: boolean;
varBoolean = true;
varBoolean = false;

let varArray: Array<string>;
varArray = ["Monica", "Joey", "Ross"];

let varDate: Date;
varDate = new Date("Dec 22, 2026");

let varTuple: [string, number];
varTuple = ["John Doe", 32];

let varFunction: Function;
varFunction = () => {};

let varObject: Object;
varObject = {};

let varAny: any;
varAny = 201;
varAny = "Hello";
console.log(varAny.toUpperCase());
varAny = true;

let varNull: string | null;
varNull = null;
varNull = "";

let varUnion: string | number;
varUnion = "Twenty-two";
varUnion = 22;

let varUnknown: unknown;
varUnknown = "This is unknown value";
if (typeof varUnknown === "string") {
  console.log(varUnknown.toUpperCase());
}
varUnknown = 299;
varUnknown = ["", "", ""];

function alwaysThrowError(): never {
  throw new Error("Something went wrong.");
}

let varUndefined: number | undefined;
varUndefined = undefined;
varUndefined = 199;
