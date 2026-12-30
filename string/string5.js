function extractText(text, start, end) {
  // Bounds checking: pastikan indeks valid dan tidak melebihi panjang string
  if (start < 0 || end > text.length || start >= end) {
    return {
      result: "",
      success: false,
      original: text
    };
  }

  return {
    result: text.slice(start, end),
    success: true,
    original: text
  };
}

// Driver code
console.log(extractText("JavaScript", 0, 4));
console.log(extractText("Programming", 3, 7));
console.log(extractText("Hello", 10, 15));
