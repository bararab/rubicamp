const prompt = require(`prompt-sync`)();

let sisi;
let ulang;

// Tulis kode do-while loop di sini
do {
    sisi = Number(prompt("Masukan Panjang Sisi:"));

    console.log(`Luas dari ${sisi} adalah ${sisi * sisi}`);

    ulang = prompt("Apakah ingin mengulang? (y/n)");
}
while (ulang === "y");

console.log("Program selesai!");
