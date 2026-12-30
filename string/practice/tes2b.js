function cekBesarKecil(text) {
    let hasil = []
    for (i = 0; i < text.length; i++){
        huruf = text.charAt(i)
        hasil.push({
            karakter: huruf,
            isKapital: huruf === huruf.toUpperCase()
        });
    }
    return hasil;
}
console.log(cekBesarKecil("JaVa"));
