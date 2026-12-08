const prompt = require(`prompt-sync`)();

let angka = prompt('Masukan angka Valid (1-10) : ');
while (angka < 1 || angka > 10) {
    console.log(`Input tidak valid, masukan angka (1-10):`)
    angka = prompt(`Masukan angka valid (1-10) : `)
}   

console.log("Angka valid yang dimasukkan: " + angka);
