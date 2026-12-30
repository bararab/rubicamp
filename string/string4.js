function searchInText(text, searchTerm) {
  let found = text.includes(searchTerm);
  let firstIndex = text.indexOf(searchTerm);
  let count = 0;

  let pos = text.indexOf(searchTerm);
  while (pos !== -1) {
    count++;
    pos = text.indexOf(searchTerm, pos + 1);
  }

  return {
    found: found,
    firstIndex: firstIndex,
    count: count
  };
}

// Driver code
console.log(searchInText("Hello world hello", "hello"));
console.log(searchInText("JavaScript is awesome", "Python"));
console.log(searchInText("test test test", "test"));
