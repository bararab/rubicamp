function getInitials(text){
    let hasilSplit = text.split(" ")
    // ['dian','sastro']
    return{
        name: text, 
        initials: (hasilSplit[0].charAt(0)+ hasilSplit[1].charAt(0)).toUpperCase() 
    }
}


console.log(getInitials("dian sastro"));
console.log(getInitials("reza rahadian"));
