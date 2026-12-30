const prompt=require(`prompt-sync`)();

let rupiah;
let lanjut;

// Tulis kode do-while loop di sini
do {
    rupiah = Number(prompt("Masukkan nominal Rupiah: "))
    console.log(`Hasil konversi: ${rupiah/15000} USD`)
    lanjut=prompt("Apakah ingin mengonversi lagi? (y/n): ")
} while (lanjut == "y");

console.log("Terima kasih telah menggunakan program!");
