function checkPasswordInfo(password){
   return { 
        length: password.length ,
        isValidLength: password.length >= 8, 
        firstChar: password.at(0), 
        lastChar: password.at(-1) 
    }
}

console.log(checkPasswordInfo("rahasia123"));
console.log(checkPasswordInfo("abc"));
