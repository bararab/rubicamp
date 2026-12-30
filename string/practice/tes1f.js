function getFileInfo(text){
    let hasilSplit = text.split(".")
    return{
       name: hasilSplit[0], 
       extension: hasilSplit[1] 
    }
}

console.log(getFileInfo("laporan.pdf"));
console.log(getFileInfo("foto_liburan.jpg"));
