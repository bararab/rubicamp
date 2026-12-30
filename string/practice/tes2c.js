function rincianKata(text) {
    let split = text.split(" ")
    let hasil = []
    for (i = 0; i < split.length; i++) {
        hasil.push({
            kata: split[i],
            panjang: split[i].length
        })
    }
    return hasil
}


console.log(rincianKata("Saya suka koding"));
