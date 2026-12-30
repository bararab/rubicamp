const prompt=require("prompt-sync")();

let r;
let lanjut;

// Tulis kode do-while loop di sini
do {
    r = Number(prompt(`Masukkan jari-jari lingkaran: `));
    console.log(`Luas lingkaran adalah: ${3.14*r*r}`)
    lanjut = prompt(`Apakah ingin menghitung lagi? (y/n): `)
} while (lanjut == "y");

console.log("Terima kasih telah menggunakan program!");
