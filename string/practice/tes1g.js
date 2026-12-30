function summarizeText(text){
    return{
        original: text,
        preview: text.slice(0,5),
        originalLength: text.length 
    }
}

console.log(summarizeText("Pemrograman Web"));
console.log(summarizeText("Coding"));
