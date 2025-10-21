import helloWorld from "../one/helloWorld";

const messages = async () => {
  const msg = await helloWorld();
  console.log(msg);
};

messages();

//Pertanyaan
//Mengapa kita perlu menambahkan await di dalam messages?
//Jawaban : Karena helloWorld() mengembalikan Promise. Tanpa await, hasilnya adalah Promise object, bukan string.

//Apa yang terjadi jika await dihapus?
//Jawabam : Teks "Hello World" tidak pernah ditampilkan, melainkan hanya bentuk Promise-nya saja. => Promise { <pending> }

//Mengapa kita perlu menggunakan export dan import di sini?
//Kita perlu menggunakan export dan import karena function helloWorld dibuat di file terpisah (helloWorld.js), sedangkan kita ingin memakainya di file lain (messages.js). Dengan export, kita bisa membagikan function tersebut agar bisa diakses dari luar file asalnya, dan dengan import kita bisa mengambil serta menggunakan function itu di file yang membutuhkan.
