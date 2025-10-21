// //Variabel & Operator
// //1. Javascript Variabel
// //kata kunci antara let & const (pertama muncul di versi IS 6)
// //di IS 5 pakai var
// //cara deklarasi variabel di javascript

// let fullName = "John Doe" //camel case (di javascript pakai notasi ini)
// let full_name = "John Doe" //snake case
// let FullName = "John Doe" //pascal case

// //tiga tipe data
// //1. string
// //2. number
// //3. boolean
// //4. null
// //5.undifined

// console.log(fullName)
// //let gender = "Male" //string //let data bisa diganti-ganti, kelamin tidak bisa diganti
// const gender = "Male" //const tidak bisa di ganti-ganti
// let age = 30 //number : Integer 
// let weight = 96.6 //number : Float
// let isMarried = true //Boolean
// let grade = null //tidak ada data
// let address //undifined : belum terdefinisi tipe data nya

// console.log(gender, age, weight, isMarried, grade, address)

//2. JavaScript Operator
//a. Arithmetic Operator (+, -, *, /, %, **)
// let bill1 = 20
// let bill2 = 5
// //tips clg = console log
// console.log(bill1+bill2)
// console.log(bill1-bill2)
// console.log(bill1*bill2)
// console.log(bill1/bill2)
// console.log(bill1 ** bill2)

//mini exercise
//buatlah program yang menghitung luas segitiga
//dimana alas adalah 5 dan tinggi adalah 5
//dan hasilnya
//let alas = 5
//let tinggi = 5
//console.log((alas*tinggi)/2)

// let alas = 5
// let tinggi = 5
// let luas = 0.5 * alas * tinggi
// console.log(luas)

//b. Assignment Operator (=, +=, -=, *=, /==)
//salah
// let bilangan = 5
// let bilangan = bilangan + 10

// let bilangan = 5
// bilangan = bilangan + 10 // 15
// //shorter than above
// bilangan += 5 //20
// console.log(bilangan) 

//String Operator (+)
// let firstName = "John"
// let lastName = "Doe"

// // string contatination (+)
// let fullName = firstName + " " + lastName //with spacing
// console.log(fullName)

//d. Relational Operator (==, ===, <=, >=, <, >)
// let bill1 = 10
// let bill2 = "10"
// let bill3 = 5

// console.log(bill1 == bill2) // why true? sama dengan tapi hanya cek nilai tidak cek tipe data
// console.log(bill1 === bill2) //false : cek nilai dan tipe data
// console.log(bill1 > bill3) //true
// console.log(bill1 < bill3) //false

//e. Logical Operator (&&, , not)
// console.log(true && true)
// console.log(true && false)
// console.log(false && true)
// console.log(false && false)

// console.log (!true)

// //f. Ternary Operator (? :) true/false
// let age = 16
// let  isEligible = age >= 17 ? "Bisa Buat KTP" : "Belum bisa buat KTP"
// console.log(isEligible)

//Mini Exercise
//Buat program yang menghitung  BMI (Body mass Index)
//Rumus = berat badan / (tinggi badan* tinggi badan)
//tinggi meter, berat kg
//tampilkan hasilnya jika BMI > 25 -> Kelebihan berat badan
//BMI < 25 tampilkan Berat badan anda Normal
let beratBadan = 55
let tinggiBadan = 1.55
let bmi = beratBadan/(tinggiBadan**2)
let kategori = bmi > 25 ? "Kelebihan berat badan" : "Berat badan anda normal"
console.log(kategori)



