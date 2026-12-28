let x = 201;
console.log(typeof x); // number

x = "Hello World";
console.log(typeof x); // string

let a = "20";

let b = 10;

let result = a + b; // concat 2010
console.log("Result : ", result);

result = a - b;
console.log("Result : ", result); // 10

function Person(name, age) {
  this.name = name;
  this.age = age;
}

Person.prototype.getDetails = function () {
  return this.name + " " + this.age;
};

let john = new Person("John", 23);
console.log(john.getDetails());
