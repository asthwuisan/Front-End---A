//Rest Parameter & Spread Operator (...)
//1. Rest Parameter

// const funct1 = (param1, param2, param3, param4, param5) => {
//   //   let result = parm1 + param2 + param3;
//   //   console.log(result);

//   let array = [param1, param2, param3, param4, param5];
//   let result = 0;
//   array.forEach((item) => (result += item));
//   console.log(result);
// };

// funct1(1, 2, 3, 4, 5);

//peran rest parameter : kita akan simpan semua argumen dalam 1 parameter saja, tipe array, semua argumen akan disimpan di variabel rest
//a. Rest parameter bertipe array (parameter sisa)
// const funct1 = (param1, param2, ...rest) => {
//   //   let result = parm1 + param2 + param3;
//   //   console.log(result);

//   let result = 0;
//   rest.forEach((item) => (result += item));
//   console.log(result);
// };

// funct1(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

//tidak bisa rest dulu baru param, rest harus di terakhir

const funct1 = (...rest) => {
  //   let result = parm1 + param2 + param3;
  //   console.log(result);

  let result = 0;
  rest.forEach((item) => (result += item));
  console.log(result);
};

funct1(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

//2. Spread Operator
//Berkaitan dengan array dan object (buka pembungkus)
const numbers = [1, 2, 3, 4, 5];
console.log(numbers);
console.log(...numbers);

//Kegunaan Spread Operator pada array
//1. Duplikasi array (ini bukan cara yang tepat)
// let numbers2 = numbers;
// numbers.push(6);
// console.log(numbers2);

//yang benar
let numbers2 = [...numbers];
console.log(numbers2);
//2. menggabungkan array
let num1 = [1, 2, 3];
let num2 = [3, 4, 5];
let num3 = [7, 8, 9];
let combineNum1 = num1.concat(num2, num3);
let combineNum2 = [...num1, ...num2, ...num3];
console.log(combineNum1);
console.log(combineNum2);

//Kegunaan Spread Operator pada object
//1. dublikasi object
const student1 = {
  fullName: "John",
  status: "achieve",
};

const student2 = { ...student1, address: "Manado" };
console.log(student2);

//2. menggabungkan object
const obj1 = { a: 1, b: 2 };
console.log(combineObj);
