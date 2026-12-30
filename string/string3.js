function convertCase(text, mode) {
  if (mode === "upper") {
    return text.toUpperCase();
  } else if (mode === "lower") {
    return text.toLowerCase();
  } else if (mode === "title") {
    let words = text.toLowerCase().split(" ");
    for (let i = 0; i < words.length; i++) {
      words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
    return words.join(" ");
  } else {
    return text;
  }
}

// Driver code
console.log(convertCase("hello world", "upper"));
console.log(convertCase("HELLO WORLD", "lower"));
console.log(convertCase("hello world", "title"));
