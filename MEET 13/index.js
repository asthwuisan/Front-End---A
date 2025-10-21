//Asynchronus javaScript

//Synchronus -> single thread -> blocking (terjadi dalam satu waktu)
// console.log("Proses 1");
// console.log("Proses 2");
// console.log("Proses 3"); //Jika proses ini memakan waktu yang lama, maka akan terblock
// console.log("Proses 4");

//Asynchronus -> multi thread -> non-blocking
// console.log("Proses 1");
// console.log("Proses 2");
// setTimeout(() => {
//   console.log("Proses 3");
// }, 3000);
// console.log("Proses 4");
//1. Parallel
// setTimeout(() => {
//   console.log("Proses 1");
// }, 5000);
// setTimeout(() => {
//   console.log("Proses 2");
// }, 2000);
// setTimeout(() => {
//   console.log("Proses 3");
// }, 4000);
// setTimeout(() => {
//   console.log("Proses 4");
// }, 1000);

//2. Concurrent
// setTimeout(() => {
//   console.log("Proses 1");
//   setTimeout(() => {
//     console.log("Proses 2");
//     setTimeout(() => {
//       console.log("Proses 3");
//       setTimeout(() => {
//         console.log("Proses 4");
//       }, 5000);
//     }, 5000);
//   }, 5000);
// }, 5000);

// //Promise
// const newPromise = new Promise((resolve, reject) => {
//   if (condition) {
//     resolve("Berhasil");
//   } else {
//     reject("Gagal");
//   }
// });

//Cara menggunakan promise
//1. then - catch
// newPromise.then((result) => {
//   console.log(result);
// });

// newPromise
//   .then((result) => `${result} !!!`)
//   .then((result2) => console.log(result2))
//   .catch((error) => console.log(error));

// //2. Async/await
// //Harus buat di dalam fungsi
// const getPromise = async () => {
//   const result = newPromise;
//   console.log(result);
// };

// getPromise;

//Simulasi
// fetch("https://jsonplaceholder.typicode.com/users")
//   .then((response) => response.json())
//   .then((json) => console.log(json));

//Mini Exercise
//Ganti fetch then-catch menjadi async/await
// Versi async/await tanpa try-catch
// const getUsers = async () => {
//   const response = await fetch("https://jsonplaceholder.typicode.com/users");
//   const json = await response.json();
//   console.log(json);
// };

// getUsers();

const getUsers = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const json = await response.json();
  json.forEach(({ name }) => console.log(name));
};

getUsers();
