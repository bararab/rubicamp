const prompt = require('prompt-sync')();

let antrian = ["Budi", "Sari", "Andi"];
let nasabahDilayani = 0;
let adaNasabahBaru;
// Tulis kode do-while loop di sini untuk simulasi antrian bank
do {
    nasabahDilayani++
    console.log(`Melayani nasabah: ${antrian[0]}`)
    antrian.shift()
    if(antrian.length == 0){
        console.log("Antrian Kosong")
        adaNasabahBaru = prompt("Ada nasabah baru yang datang? (y/n): ");
        if(adaNasabahBaru == "y"){
            let nasabahBaru = ('Nasabah Baru: ')
            antrian.push(nasabahBaru)
        }
    } else{
        console.log(`Sisa Antrian: ${antrian.length} orang`)
    }
} while (antrian.length >0);
console.log("Bank tutup. Total nasabah dilayani: " + nasabahDilayani);