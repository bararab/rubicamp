function checkSameEnds(text){
    
    return{
        first: text.charAt(0),
        last: text.at(-1),
        isSame: text.at(0).toLowerCase() === text.at(-1).toLowerCase()  
    }
}

console.log(checkSameEnds("Katak"));
console.log(checkSameEnds("Rumah"));
