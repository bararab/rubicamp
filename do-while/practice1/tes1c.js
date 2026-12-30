const prompt = require(`prompt-sync`)();

let harga;
let lanjut;

// Tulis kode do-while loop di sini
do {
    harga = Number(prompt("Masukkan harga barang: "));
    console.log(`Potongan diskon (10%) adalah: ${harga * 10/100}`);
    lanjut = (prompt("Apakah ingin menghitung barang lain? (y/n):"))

} while (lanjut == "y");

console.log("Terima kasih telah menggunakan program!");
