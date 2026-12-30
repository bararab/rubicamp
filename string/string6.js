function processWords(text){
    let split = text.split (" ");
    let hasil = []
    return {
        words: split,
         count: split.length ,
  reversed: split.reverse().join(" ")
}
}
// Tulis function processWords di sini

console.log(processWords("Hello beautiful world"));
console.log(processWords("JavaScript is awesome"));