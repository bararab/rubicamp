const prompt = require(`prompt-sync`)();

let angkaRahasia = 7;
let tebakan = prompt(`Masukan tebakan mu :`)
let percobaan = 1;      

while (tebakan != angkaRahasia) {
    if (angkaRahasia > tebakan) {
        console.log(`Terlalu besar! Coba lagi.`)
    } else if (angkaRahasia < tebakan) {
        console.log(`Terlalu kecil! Coba lagi.`)
    }
    tebakan = prompt(`Masukan tebakan mu :`)
    percobaan++
}


console.log("Selamat! Anda berhasil menebak dalam " + percobaan + " percobaan");