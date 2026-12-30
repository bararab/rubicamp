const prompt=require(`prompt-sync`)();

let km;
let lanjut;

do {
    km = Number(prompt("Masukkan jarak (km):"));
    console.log(`${km} km sama dengan: ${km * 1000} meter`)
    lanjut = prompt("Apakah ingin melanjutkan? (y/n): ")
} while (lanjut == "y");

console.log("Terima kasih telah menggunakan program!");
