const ambilDataUser = () => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((users) => {
      users.forEach(({ username, email }) =>
        console.log(`Username: ${username}, Email: ${email}`)
      );
    })
    .catch((err) => console.error("Gagal mengambil data:", err));
};

export default ambilDataUser;
