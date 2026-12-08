let totalBelanja = 350000;
let diskon
if (totalBelanja >= 500000) {
    diskon = 20
} else if (totalBelanja >= 200000) {
    diskon = 10
} else if (totalBelanja >= 100000) {
    diskon = 5
}

console.log(diskon)
console.log(`Total belanja: Rp ${totalBelanja}`)
console.log(`Diskon: ${diskon}%`)
console.log(`Total bayar: Rp  ${totalBelanja - (totalBelanja * diskon / 100)}`)