function analyzeCharacters(text) {
  let result = [];

  for (let i = 0; i < text.length; i++) {
    result.push({
      char: text.charAt(i),
      position: i
    });
  }

  return result;
}

// Driver code
console.log(analyzeCharacters("Hi"));
console.log(analyzeCharacters("Code"));
