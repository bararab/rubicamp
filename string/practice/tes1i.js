function cleanTextInfo(text){
    let bersih = text.trim()
    return{
        cleaned: bersih,
        beforeLength: text.length,
        afterLength: bersih.length
    }
}

console.log(cleanTextInfo("   Halo Dunia   "));
console.log(cleanTextInfo("  JS "));
