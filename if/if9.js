let jenisKendaraan = "mobil";
let durasi = 3; // jam
let tarif


if (jenisKendaraan == "motor") {
    tarif = 2000
} else if (jenisKendaraan == "mobil") {
    tarif = 5000
} else if (jenisKendaraan == "truk") {
    tarif = 10000
} else {
    jenisKendaraan == "kendaraan tidak diizinkan"
}

console.log("Jenis kendaraan:" + jenisKendaraan)
console.log("Durasi parkir:" + durasi + " jam")
console.log(`Tarif per jam: Rp${tarif}`)
console.log(`Total bayar:${tarif * durasi}`)