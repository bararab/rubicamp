let warna = "kuning";

switch (warna) {
    case "merah":
        console.log(`Lampu Merah: Berhenti!`)
        break;
    case "kuning":
        console.log(`Lampu kuning: Hati-hati, bersiap berhenti`)
        break;
    case "hijau":
        console.log(`Lampu hijau: Silahkan Jalan.`)
        break;

    default:
        console.log(`lampu rusak`)
        break;
}