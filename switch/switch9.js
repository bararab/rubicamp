let tombol = "SPACE";
switch (tombol) {
    case "W":
        console.log(`Tombol${tombol}:Karakter Maju!`)
        break;
    case "S":
        console.log(`Tombol${tombol}:Karakter Mundur!`)
        break;
    case "A":
        console.log(`Tombol${tombol}:Karakter Belok Kiri!`)
        break;
    case "D":
        console.log(`Tombol${tombol}:Karakter Belok Kanan!`)
        break;
    case "SPACE":
        console.log(`Tombol${tombol}:Karakter Melompat!`)
        break;
    case "ESC":
        console.log(`Tombol${tombol}:Karakter Berhenti!`)
        break;

    default:
        console.log(`tombol tidak valid`)
        break;
}