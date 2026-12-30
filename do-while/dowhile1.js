const prompt=require(`prompt-sync`)();

let angka;
let lanjut;

do {
  // 1. Minta input angka dan ubah menjadi tipe Number
  angka = Number(prompt("Masukkan angka:"));

  // 2. Hitung dan tampilkan kuadratnya
  console.log("Kuadrat dari " + angka + " adalah: " + (angka * angka));

  // 3. Tanya user apakah ingin melanjutkan
  lanjut = prompt("Apakah ingin melanjutkan? (y/n):");

} while (lanjut === "y"); // Ulangi selama jawaban adalah "y"

console.log("Terima kasih telah menggunakan program!");
