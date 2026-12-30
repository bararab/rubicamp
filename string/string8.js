function cleanAndFormat(text, width) {
  // 1. Bersihkan spasi di awal & akhir, lalu rapikan spasi ganda di tengah
  const cleaned = text.trim().replace(/\s+/g, " ");

  // 2. Hitung sisa ruang yang dibutuhkan untuk mencapai lebar (width)
  const totalPadding = width - cleaned.length;

  let padded = cleaned;

  // 3. Tambahkan padding kiri dan kanan jika panjang teks lebih kecil dari width
  if (totalPadding > 0) {
    const leftPadding = Math.floor(totalPadding / 2);
    padded = cleaned.padStart(cleaned.length + leftPadding, " ").padEnd(width, " ");
  }

  // 4. Return objek sesuai format
  return {
    cleaned: cleaned,
    padded: padded,
    length: padded.length
  };
}

// Driver code
console.log(cleanAndFormat("  Hello   World  ", 15));
console.log(cleanAndFormat("JavaScript", 12));
console.log(cleanAndFormat("  Code  ", 8));
