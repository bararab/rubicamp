function daftarHuruf(text){
    return text.split("").map((x,index) => ({
        huruf: x,
        urutan: index+1
    }));
}

console.log(daftarHuruf("Aku"));
console.log(daftarHuruf("Bisa"));
