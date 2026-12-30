const prompt=require(`prompt-sync`)();

let totalTagihan;
let jumlahOrang;
let lanjut;

// Tulis kode do-while loop di sini

do {
        totalTagihan = Number(prompt("Masukkan total tagihan: "))
        jumlahOrang = Number(prompt('Masukkan jumlah orang: '))
        console.log(`Masing - Masing Membayar : ${totalTagihan / jumlahOrang}`)
        lanjut = prompt("Apakah ingin menghitung tagihan lain? (y/n): ")
} while (lanjut == "y");

console.log("Terima kasih telah menggunakan program!");
