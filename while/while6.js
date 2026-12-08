const prompt = require('prompt-sync')();

let password;
let percobaan = 0;
let maxPercobaan = 3;
let berhasil = false;

while (percobaan < maxPercobaan && !berhasil) {
  password = prompt("Masukkan password: ");
  percobaan++;

  if (password === "admin123") {
    berhasil = true;
  } else {
    let sisa = maxPercobaan - percobaan;
    if (sisa > 0) {
      console.log("Password salah. Sisa percobaan: " + sisa);
    }
  }
}

if (berhasil) {
  console.log("Login berhasil!");
} else {
  console.log("Akses ditolak. Terlalu banyak percobaan gagal.");
}
