function parseEmail(text){
    let hasilSplit = text.split("@")
    return{
        userName: hasilSplit[0],
        lastName : hasilSplit[1]
    }
}

console.log(parseEmail("andi@gmail.com"));
console.log(parseEmail("cs@tokokita.id"));
