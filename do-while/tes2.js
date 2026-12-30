const prompt=require(`prompt-sync`)();

let saldo = 100000;
let pilihan;
let lanjut;
// Tulis kode do-while loop di sini
do{
    console.log(`=== ATM MENU ===
1. Cek Saldo
2. Tarik Tunai
3. Setor Tunai
4. Keluar`)
pilihan = prompt(`Pilih Menu :`)
if(pilihan == "1"){
    console.log(`Saldo Anda: Rp${saldo}`)
}else if( pilihan == "2"){
    let jumlah = Number(prompt("Masukkan jumlah:"))
    saldo = saldo - jumlah
    console.log(`Penarikan berhasil. Saldo: Rp ${saldo}`)
}else if( pilihan == "3"){
    let jumlah = Number(prompt("Masukkan jumlah:"))
    saldo = saldo + jumlah
    console.log(`Setor berhasil. Saldo: Rp ${saldo}`)
}else if ( pilihan == "4"){
    break;
}
lanjut = prompt(`Apakah ingin melakukan transaksi lain? (y/n):`)
}
while(lanjut === "y")
console.log("Terima kasih telah menggunakan ATM!");