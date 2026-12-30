const prompt=require(`prompt-sync`)();

let jam;
let lanjut;

// Tulis kode do-while loop di sini
do {
    
    jam= Number(prompt("Masukan Jumlah Jam : "));
    console.log(`${jam} jam sama dengan :${jam*60} menit`);

    lanjut = prompt("Apakah ingin melanjutkan? (y/n): ");
    
} while (lanjut == "y");

console.log("Terima kasih telah menggunakan program!");
