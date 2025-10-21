//Cara deklarasi array
//Cara 1. Array Literal
let students = ["John", "Bob", "Jane", "Jack"];
let john = ["John", 30, true, [30, 40]]; //bisa beda tipe data

//Cara 2. Kata kunci
let employees = new Array("John", "Bob", "Jane", "Jack");

console.log(students); //menampilkan semua array sekaligus

students[1] = "Edgar";
console.log(students[1]); //akses element dalam array melalui index
console.log(students.length);
console.log(students[students.length - 1]);

//array method
let array = [1, 2, 3, "Hello", false, true];
//1. toString()
console.log(array.toString());
//2. Join()
console.log(array.join("-"));
console.log(array.join(" "));
console.log(array.join("#"));
//3. pop() - hapus element terakhir
array.pop();
console.log(array);
//4. push - tambah element terakhir
array.push("Selamat pagi");
console.log(array);
//5. shift()-hapus element pertama
array.shift();
console.log(array);
//6. unshift()
array.unshift("Selamat Pagi");
console.log(array);
//7. splice()
array.splice(3, 0, 4, 5);
console.log(array);
//8. slice
let numbers = array.slice(1, 5);
console.log(numbers);
//9. concat
let num1 = [1, 2, 3];
let num2 = [4, 5, 6];
let num3 = [7, 8, 9];
let combineNum = num1.concat(num2, num3);
console.log(combineNum);
//Object
//Cara deklarasi object
let johnObj = {
  fullName: "John Doe",
  age: 30,
  isActive: true,
  grade: [90, 80, 100],
  address: {
    street: "Jl",
  },
};
console.log(johnObj);
//cara akses emenen dlm objek
//cara 1. dot notation
console.log(johnObj.fullName);
johnObj.sayHello();
console.log(johnObj.address.street);
console.log(johnObj.grade[1]);
//Cara 2. Bracket notation
console.log(johnObj["fullName"]);
console.log(johnObj["grade"][1]);
console.log(johnObj["address"]["street"]); //nested object
johnObj["sayHello"](); //function
john.job = "Programmer"; // jika tidak ada maka tambah properti baru
console.log(johnObj);

delete johnObj.job.isActive;
console.log(johnObj);
