const prompt = require('prompt-sync')();
let tahapInstalasi = ["Download file", "Extract file", "Install program", "Setup konfigurasi"];
let berhasil = false;
let percobaan = 0;
let cobaLagi;
// Tulis kode do-while loop di sini untuk simulasi instalasi
do {
    const indexGagal = Math.floor(Math.random() * 5);
    percobaan++
    console.log(`=== PERCOBAAN INSTALASI ${percobaan} ===`)

    for (let i = 0; i < tahapInstalasi.length; i++) { 
        if(i == indexGagal){
            console.log(`${tahapInstalasi}... GAGAL!`)
            cobaLagi = prompt("Instalasi gagal! Coba lagi? (y/n): ") 
        }else (
            console.log(`${tahapInstalasi[i]}... Berhasil`)
        )
    }
    if (indexGagal == 4){
        berhasil = true
        cobaLagi ="n"
    }
} while (cobaLagi=="y");

if (berhasil) {
    console.log("Instalasi berhasil dalam " + percobaan + " percobaan!");
} else {
    console.log("Instalasi dibatalkan setelah " + percobaan + " percobaan.");
}