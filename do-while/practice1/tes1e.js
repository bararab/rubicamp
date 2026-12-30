const prompt=require(`prompt-sync`)();

let angka;
let lanjut;

// Tulis kode do-while loop di sini
do {
    angka = Number(prompt("Masukkan angka: "));
    console.log(`Pangkat tiga dari ${angka} adalah: ${angka**3}`)
    lanjut = prompt(`Apakah ingin melanjutkan? (y/n): `)
} while (lanjut == "y");
    
console.log("Terima kasih telah menggunakan program!");
