/** Convert an amount in rupees to words, Indian numbering (Crore / Lakh / Thousand). */
export function rupeesInWords(amount) {
  const n = Math.round(amount);
  const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
    "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
    "Seventeen", "Eighteen", "Nineteen"];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

  const two = (x) =>
    x < 20 ? ones[x] : tens[Math.floor(x / 10)] + (x % 10 ? " " + ones[x % 10] : "");
  const three = (x) =>
    (x >= 100 ? ones[Math.floor(x / 100)] + " Hundred" : "") +
    (x % 100 ? " " + two(x % 100) : "");

  const parts = [];
  const crore = Math.floor(n / 10000000);
  const lakh = Math.floor(n / 100000) % 100;
  const thousand = Math.floor(n / 1000) % 100;
  const rest = n % 1000;

  if (crore) parts.push(two(crore) + " Crore");
  if (lakh) parts.push(two(lakh) + " Lakh");
  if (thousand) parts.push(two(thousand) + " Thousand");
  if (rest) parts.push(three(rest));

  return (parts.join(" ") || "Zero") + " Rupees Only";
}

/** Escape a value for CSV output. */
export function csvEscape(value) {
  if (value === null || value === undefined) return "";
  const s = String(value);
  return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

export function toCsv(fields, docs) {
  const rows = [fields.join(",")];
  for (const d of docs) {
    rows.push(fields.map((f) => csvEscape(d[f])).join(","));
  }
  return rows.join("\n");
}
