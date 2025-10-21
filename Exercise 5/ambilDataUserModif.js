const ambilDataUser = async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await res.json();

    users.forEach(({ name }) => {
      console.log(`Nama Lengkap: ${name}`);
    });
  } catch (err) {
    console.error("Terjadi error saat mengambil data:", err);
  }
};

export default ambilDataUser;

//Apa perbedaan pendekatan Promise chaining dengan async/await?
//jawaban : Promise chaining menggunakan .then() dan .catch() untuk menangani hasil dan error secara berurutan, sedangkan async/await membuat kode asynchronous terlihat lebih sederhana dan mirip kode synchronous dengan bantuan await dan try...catch.
