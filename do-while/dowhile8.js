const prompt = require(`prompt-sync`)();

let namaDepan = "user";
let username;
let puas;
let percobaan = 0;
// Tulis kode do-while loop di sini untuk generate username
do {
    const empatAngka = Math.floor(1000+Math.random()* 9000);
    username = namaDepan + empatAngka
    percobaan++
    console.log(`Percobaan ${percobaan}: Username yang dihasilkan: ${username}`)
    puas =  prompt('Apakah Anda puas dengan username ini? (y/n): ')
} while (puas == "n");
console.log("Username final: " + username + " (dibuat dalam " + percobaan + " percobaan)");