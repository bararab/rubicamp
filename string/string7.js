function replaceText(text, texta, textb) {
    let replace = texta === " " ? 0 : text.split(texta).length - 1;
    let hasil = text.replaceAll(texta, textb);
    return {
        result: hasil,
        replacements: replace,
        original: text
    }
}

// Tulis function replaceText di sini

console.log(replaceText("Hello world hello", "hello", "hi"));
console.log(replaceText("test test test", "test", "exam"));
console.log(replaceText("JavaScript", "Python", "Java"));   