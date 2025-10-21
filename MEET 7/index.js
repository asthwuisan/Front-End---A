//JavaScript COnditional & Loop
//1. JavaScript Conditional
// let suhu = 39;
// if (suhu >= 38) {
//   console.log("Suhu diluar panas");
// } else {
//   console.log("Suhu diluar normal");
// }
// console.log("Selesai");

//if - else if - else
// Jika umur 0 - 5 tampilkan balita
// Jika umur 6 - 11  tampilkan anak-anak
// Jika umur 12 - 17 tampilkan remaja
// Jika umur 18 - 23 tampilkan anak muda
// Jika umur 24 - 40 tampilkan dewasa
// Jika umur 41 keatas tampilkan orang tua

// let umur = 2;
// if (umur === > 0 && umur <=5){
//     console.log("Umur termasuk kategori balita");
// } else if(umur >= 6 && umur <= 11){
//     console.log("Umur termasuk kategori anak-anak");
// } else if(umur >= 12 && umur <= 17){
//     console.log("Umur termasuk kategori remaja");
// } else if(umur >= 18 && umur <= 23){
//     console.log("Umur termasuk kategori anak muda");
// } else if(umur >= 24 && umur <= 40){
//     console.log("Umur termasuk kategori dewasa");
// } else if(umur >= 41){
//     console.log("Umur termasuk kategori orang tua");
// } else{
//     console.log("Tidak ada dalam range umur");
// }

// Switch - Case
// let hari = 7;
// switch (
//   hari //sama saja dengan (umur === 1)
// ) {
//   case 1:
//     console.log("hari minggu");
//     break;
//   case 2:
//     console.log("hari senin");
//     break;
//   case 3:
//     console.log("hari selasa");
//     break;
//   case 4:
//     console.log("hari rabu");
//     break;
//   case 5:
//     console.log("hari kamis");
//     break;
//   case 6:
//     console.log("hari jumat");
//     break;
//   case 7:
//     console.log("hari sabtu");
//     break;
// }

//2. JavaScript Loop
//1. For Loop
// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }

//2. While Loop
// let i = 1;
// while (i <= 10) {
//   console.log(i);
//   i++;
// }

// //3. do-while loop
// let i = 1;
// do {
//   console.log(i);
//   i++;
// } while (i <= 10);

//Array Built-in method
let numbers = [1, 2, 3, 4, 5];
console.log(numbers); //tampilkan sekaligus
//menampilkan isi array satu per satu //numbers.length tidak perlu tulis manual index nya
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}

//1. forEach()
numbers.forEach(function (value) {
  console.log(value);
});

//2. map()
let output = numbers.map(function (value) {
  return value;
});
numbers.map(function (value) {
  console.log(value);
});

//3. Filter
let filter = numbers.filter(function (value) {
  return value > 4;
  console.log(filter);
});

//4. Find
let find = numbers.find(function (value) {
  return value > 4;
  console.log(find);
});
