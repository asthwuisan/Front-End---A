import ambilDataUser from "./ambilDataUser.js";

ambilDataUser();

//Mengapa kita butuh .json() setelah fetch()?
//jawaban : Method .json() digunakan untuk mengubah data mentah menjadi objek JavaScript melalui proses parsing JSON. Dengan begitu, kita bisa mengakses properti data seperti username dan email dengan mudah.

//Jika API gagal merespons, bagaimana cara menambahkan error handling?
//Dengan menggunakan .catch() pada akhir rantai Promise. Method .catch() akan menangkap error yang terjadi, baik karena koneksi jaringan bermasalah maupun API tidak merespons dengan benar.
