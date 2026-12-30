const prompt=require("prompt-sync")();

let saldo = 100000;
let pilihan;
let lanjut;

do {
  // 1. Tampilkan menu
  console.log("=== ATM MENU ===");
  console.log("1. Cek Saldo");
  console.log("2. Tarik Tunai");
  console.log("3. Setor Tunai");
  console.log("4. Keluar");

  // 2. Minta user memilih menu
  pilihan = prompt("Pilih menu:");

  // 3. Jalankan aksi sesuai pilihan menu
  if (pilihan === "1") {
    console.log("Saldo Anda: Rp " + saldo);
  } else if (pilihan === "2") {
    let tarik = prompt("Masukkan jumlah:");
    saldo = saldo - tarik;
    console.log("Penarikan berhasil. Saldo: Rp " + saldo);
  } else if (pilihan === "3") {
    let setor = prompt("Masukkan jumlah:");
    saldo = saldo + setor;
    console.log("Setor berhasil. Saldo: Rp " + saldo);
  } else if (pilihan === "4") {
    break; // Langsung keluar dari loop jika pilih 4
  } else {
    console.log("Pilihan tidak valid!");
  }

  // 4. Tanya apakah ingin lanjut transaksi
  lanjut = prompt("Apakah ingin melakukan transaksi lain? (y/n):");

} while (lanjut === "y");

console.log("Terima kasih telah menggunakan ATM!");
