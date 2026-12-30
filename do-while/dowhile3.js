const prompt = require(`prompt-sync`)();

let password;
let valid = false;

// Tulis kode do-while loop di sini untuk validasi password
do {
    password = prompt("Buat Password Anda : ");
    let batasPassword = password.length >= 6;

    let angka = false;
    for (let i = 0; i < password.length; i++) {
        if (password[i] >= "0" && password[i] <= "9") {
            angka = true;
            break;
        }
    } if (batasPassword && angka) {
        valid = true;
        console.log("password valid!");
    }
    else {
        console.log("password tidak valid! harus minimal 6 karakter dan mengandung angka")
    }
}


while (!valid);

console.log("Password berhasil dibuat: " + password);