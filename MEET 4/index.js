//JavaScript Function

//Cara 1. Function Declaration
// function greetings(){
//     console.log("Hello World")
// }
// greetings() //call function

// //Cara 2. Function Expression
// let greetings2 = function(){
//     console.log("Hello World 2")
// }

// greetings2()

// //cara 1
// //Function with return value (output) and argument (input)
// //                  parameter
// function greetings(fullName){
//     return "Hello" + fullName
// }


// // karna ada return
// //                      argument = nilai yang dimasukan saat mengisi fungsi
// let output = greetings("John Doe")
// console.log(output)

// //cara 2
// const greetings2 = function (fullName){
//     return "Hello" + fullName
// }

//perbedaan cara 1 = boleh putar , panggil dulu baru function declaration di bawah, kalo cara 2 nda bisa

//Global, local, block Scope variable
// let x = 10 //global variabel
// console.log(x) //10
// function func1(){
//     let y = 20 //local variabel
//     console.log(x) //10
//     console.log(y)//20
//     if (true){ //kalo buat program pake expresi relational
//         let z = 30 //block variabel
//         console.log(x) //10
//         console.log(y) //20
//         console.log(z)//30
//     }
//     //console.log(z) //error
// }
//console.log(y)//error

//Mini Exercise
//Buatlah fungsi yang menghitung BMI dimana input adalah berat dan tinggi, dan output nya adalah BMI
function hitungBMI(berat, tinggi){
    return berat/(tinggi*tinggi)
}
let bmi = hitungBMI(55,1.5)
let kategori = bmi > 25 ? "Kelebihan berat badan" : "Berat badan anda normal"
console.log(kategori)

//pelajari dirumah tentang IIFE dan callback function


