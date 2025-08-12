"use strict";

function ensureNumber(value, name = "value") {
  const num = Number(value);
  if (!Number.isFinite(num)) {
    throw new TypeError(`${name} must be a finite number`);
  }
  return num;
}

function add(a, b) {
  return ensureNumber(a, "a") + ensureNumber(b, "b");
}

function subtract(a, b) {
  return ensureNumber(a, "a") - ensureNumber(b, "b");
}

function multiply(a, b) {
  return ensureNumber(a, "a") * ensureNumber(b, "b");
}

function divide(a, b) {
  const numerator = ensureNumber(a, "a");
  const denominator = ensureNumber(b, "b");
  if (denominator === 0) throw new Error("Cannot divide by zero");
  return numerator / denominator;
}

function power(a, b) {
  return Math.pow(ensureNumber(a, "a"), ensureNumber(b, "b"));
}

function modulo(a, b) {
  const dividend = ensureNumber(a, "a");
  const divisor = ensureNumber(b, "b");
  if (divisor === 0) throw new Error("Cannot modulo by zero");
  return dividend % divisor;
}

function sum(...values) {
  return values.reduce((total, v, i) => total + ensureNumber(v, `values[${i}]`), 0);
}

function average(...values) {
  if (values.length === 0) return 0;
  return sum(...values) / values.length;
}

// Examples:
console.log(add(2, 3));        // 5
console.log(subtract(7, 4));   // 3
console.log(multiply(3, 6));   // 18
console.log(divide(10, 2));    // 5
console.log(power(2, 5));      // 32
console.log(modulo(10, 3));    // 1
console.log(sum(1, 2, 3, 4));  // 10
console.log(average(2, 4, 6)); // 4