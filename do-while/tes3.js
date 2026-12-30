const prompt = require("prompt-sync")();

let password;
let valid = false;

do {
  password = prompt("Buat password Anda: ");

  // Cek 1: Apakah panjang password minimal 6 karakter?
  let panjangCukup = password.length >= 6;

  // Cek 2: Apakah mengandung angka (0-9)? (cara pemula tanpa regex)
  let adaAngka = false;
  for (let i = 0; i < password.length; i++) {
    if (password[i] >= "0" && password[i] <= "9") {
      adaAngka = true;
      break; // Berhenti mengecek jika sudah ketemu 1 angka
    }
  }

  // Validasi gabungan kedua syarat
  if (panjangCukup && adaAngka) {
    valid = true;
    console.log("Password valid!");
  } else {
    console.log("Password tidak valid! Harus minimal 6 karakter dan mengandung angka.");
  }

} while (!valid); // Ulangi terus selama valid bernilai false

console.log("Password berhasil dibuat: " + password);
