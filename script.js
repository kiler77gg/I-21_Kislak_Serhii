"use strict";

// Завдання 1. Підключення JavaScript

console.log("JavaScript успішно підключено!");

// Завдання 2. Створення змінних різних типів

const name = "Олена";
const age = 20;
const averageGrade = 4.75;
const isStudent = true;

let emptyValue;
const nullValue = null;
const bigNumber = 12345678901234567890n;
const uniqueId = Symbol("id");

console.log("Ім'я:", name, "| typeof:", typeof name);
console.log("Вік:", age, "| typeof:", typeof age);
console.log("Середній бал:", averageGrade, "| typeof:", typeof averageGrade);
console.log("Статус студента:", isStudent, "| typeof:", typeof isStudent);
console.log("Без значення:", emptyValue, "| typeof:", typeof emptyValue);
console.log("Null:", nullValue, "| typeof:", typeof nullValue);
console.log("BigInt:", bigNumber, "| typeof:", typeof bigNumber);
console.log("Symbol:", uniqueId, "| typeof:", typeof uniqueId);

// Завдання 3. Перетворення типів даних

const result1 = Number("125");
console.log('"125" (' + typeof "125" + ') -> ' + result1 + ' (' + typeof result1 + ')');

const result2 = Number("15.75");
console.log('"15.75" (' + typeof "15.75" + ') -> ' + result2 + ' (' + typeof result2 + ')');

const result3 = String(250);
console.log("250 (" + typeof 250 + ") -> " + result3 + " (" + typeof result3 + ")");

const result4 = String(true);
console.log("true (" + typeof true + ") -> " + result4 + " (" + typeof result4 + ")");

const result5 = Boolean("false");
console.log('"false" (' + typeof "false" + ') -> ' + result5 + " (" + typeof result5 + ")");

const result6 = Boolean(0);
console.log("0 (" + typeof 0 + ") -> " + result6 + " (" + typeof result6 + ")");

const result7 = Boolean(1);
console.log("1 (" + typeof 1 + ") -> " + result7 + " (" + typeof result7 + ")");

const result8 = Number(null);
console.log("null (" + typeof null + ") -> " + result8 + " (" + typeof result8 + ")");

const result9 = Number("45px");
console.log('"45px" (' + typeof "45px" + ') -> ' + result9 + " (" + typeof result9 + ")");

const result10 = Number("12.5kg");
console.log('"12.5kg" (' + typeof "12.5kg" + ') -> ' + result10 + " (" + typeof result10 + ")");

// Завдання 4. Арифметичні операції

const first = "25";
const second = "5";

const firstNumber = Number(first);
const secondNumber = Number(second);

console.log("Сума:", firstNumber + secondNumber);
console.log("Різниця:", firstNumber - secondNumber);
console.log("Добуток:", firstNumber * secondNumber);

console.log('"25" + "5" без перетворення:', "25" + "5");

// Завдання 5. Дослідження перетворення типів

// Очікувані результати:
// Number("hello") -> NaN
// Number("") -> 0
// Boolean("0") -> true
// Boolean("") -> false
// String(null) -> "null"
// "10" + 5 -> "105"
// "10" - 5 -> 5
// typeof null -> "object"

console.log('Number("hello") =', Number("hello"));
console.log('Number("") =', Number(""));
console.log('Boolean("0") =', Boolean("0"));
console.log('Boolean("") =', Boolean(""));
console.log('String(null) =', String(null));
console.log('"10" + 5 =', "10" + 5);
console.log('"10" - 5 =', "10" - 5);
console.log("typeof null =", typeof null);
