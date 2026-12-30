function getSentenceStats(text){
    let hasilSplit= text.split(" ")
    return{
        charCount: text.length,
         wordCount: hasilSplit.length 
    }
}

console.log(getSentenceStats("Belajar JavaScript itu seru"));
console.log(getSentenceStats("Halo"));
