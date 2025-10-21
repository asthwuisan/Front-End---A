//Destructing & Module
// //1. Destructing
// const numbers = [1, 2, 3, 4, 5];

// let num1 = numbers[0];
// let num2 = numbers[1];
// let num3 = numbers[2];
// let num4 = numbers[3];
// let num5 = numbers[4];

//Desctructuring ES6
// const [num1, num2, num3, num4, num5] = numbers;
// console.log(num1, num2, num3, num4, num5);

//Destructuring Array sebagian item saja
// const [, , num3, ,] = numbers;
// console.log(num3);

//Desctructuring menggunakan rest parameter
// const [num1, num2, ...rest] = numbers;
// console.log(num1, num2, rest);

//Mini Exercise
//Cari di Exercise 4 di bagian mana kita dapat melakukan

// const { fullName, age, status } = student;
// console.log(fullNamee, age, status)

//desctructuring object dengan rest parameter
// const { fullName, ...rest } = student;
// console.log(fullName, rest);

//Module
import { student as mahasiswa, angka } from "./data.js";
const student = require("./data.js");
console.log(student);
console.log(numbers);
