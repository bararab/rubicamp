const prompt = require('prompt-sync')();

let soal = ["5 + 3 = ?", "10 - 4 = ?", "7 * 2 = ?"];
let jawaban = [8, 6, 14];
let jawabanUser;
let lanjut;
let nomorSoal = 0;
let benar = 0;
// Tulis kode do-while loop di sini untuk kuis
do {
    console.log(`Soal ${nomorSoal + 1}: ${soal[nomorSoal]}`)
    jawabanUser = prompt('Jawaban Anda : ')
    if (jawabanUser == jawaban[nomorSoal]) {
        console.log('Benar!')
        benar++
    } else {
        console.log(`Salah! Jawaban yang benar :${jawaban[nomorSoal]} `)
    }
    nomorSoal++
    if(soal.length == nomorSoal){
        lanjut = "n"
    }else {
    lanjut = prompt(`Lanjut ke soal berikutnya? (y/n): `)
    }
} while (lanjut == "y");
console.log("Kuis selesai! Skor: " + benar + "/" + nomorSoal);