let bulan = 2;
switch (bulan) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
        if (bulan == 1) {
            console.log(`Bulan ke-1 (Januari) memiliki 31 hari`)
        } else if (bulan == 3) {
            console.log(`Bulan ke-3 (Maret) memiliki 31 hari`)
        } else if (bulan == 5) {
            console.log(`Bulan ke-5 (Mei) memiliki 31 hari`)
        } else if (bulan == 7) {
            console.log(`Bulan ke-7 (Juli) memiliki 31 hari`)
        } else if (bulan == 8) {
            console.log(`Bulan ke-8(Agustus) memiliki 31 hari`)
        } else if (bulan == 10) {
            console.log(`Bulan ke-10 (Oktober) memiliki 31 hari`)
        } else if (bulan == 12) {
            console.log(`Bulan ke-12 (Desember) memiliki 31 hari`)
        }
        break;

    case 4:
    case 6:
    case 9:
    case 11:
        if (bulan == 4) {
            console.log(`Bulan ke-4 (April) memiliki 30 hari`)
        }
        else if (bulan == 6) {
            console.log(`Bulan ke-6 (Juni) memiliki 30 hari`)
        }
        else if (bulan == 9) {
            console.log(`Bulan ke-9 (September) memiliki 30 hari`)
        }
        else if (bulan == 11) {
            console.log(`Bulan ke-11 (November)) memiliki 30 hari`)
        }
        break;
    case 2:
        console.log(`Bulan ke-2 (Februari) memiliki 28 hari`)
        break;
            
    
    default:
        console.log("Nomor Bulan tidak Valid")
    }