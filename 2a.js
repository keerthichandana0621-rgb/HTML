"use strict";
// Simple Types
let myName = "Alice"; // string type
let myAge = 30; // number type
let isStudent = true; // boolean type
// Output simple types
console.log("Name:", myName);
console.log("Age:", myAge);
console.log("Is Student:", isStudent);
// Special Types
let notKnown = "Hello"; // any type (can be anything)
notKnown = 100; // can change to number
console.log("Any type value:", notKnown);
let unknownValue = "I might be anything";
// console.log(unknownValue.toUpperCase()); // ❌ Error without type check
if (typeof unknownValue === "string") {
    console.log("Unknown as string:", unknownValue.toUpperCase());
}
// null and undefined
let nothingHere = null;
let notAssigned = undefined;
console.log("Null value:", nothingHere);
console.log("Undefined value:", notAssigned);
// void type - for functions that return nothing
function greet() {
    console.log("Hello from a void function!");
}
greet();
// never type - for functions that never return
function throwError(message) {
    throw new Error(message);
}
