function formatWord(text){
    let tengah = Math.floor(text.length/2);
    return{
        upper: text.toUpperCase(),
        lower: text.toLowerCase(),
        middle: text.charAt(tengah) 
    }
}

console.log(formatWord("Kode"));
console.log(formatWord("Belajar"));
