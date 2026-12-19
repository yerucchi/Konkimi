// Ortak kod: alfabe, sıralama, veri yükleme
const KONCA = ["A","Ä","B","C","Ç","D","E","Ə","F","G","Ğ","H","I","İ","Î","J","K","L","M","N","O","Ö","P","Q","R","S","Ş","T","U","Ü","Ū","V","W","Y","Z","ẞ"];
const TURKCE = ["A","B","C","Ç","D","E","F","G","Ğ","H","I","İ","J","K","L","M","N","O","Ö","P","R","S","Ş","T","U","Ü","V","Y","Z"];
const TURLER = ["isim","fiil","sıfat","zarf","zamir","edat","bağlaç","ünlem","sayı","deyim","ek","diğer"];
const up = s => (s || "").normalize("NFC").replace(/ß/g, "ẞ").toLocaleUpperCase("tr");
const _ko = new Map(KONCA.map((c, i) => [c, i]));
const duz = s => up(s).replace(/^[-'’]+/, "");
const _key = s => [...duz(s)].map(c => _ko.has(c) ? _ko.get(c) : 100 + c.codePointAt(0));
function cmpKonca(a, b) {
  const x = _key(a), y = _key(b), n = Math.min(x.length, y.length);
  for (let i = 0; i < n; i++) if (x[i] !== y[i]) return x[i] - y[i];
  return x.length - y.length;
}
const cmpTurkce = (a, b) => a.localeCompare(b, "tr");
const ilkHarf = s => [...duz(s)][0] || "";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = (s, r = document) => r.querySelector(s);
async function veriYukle() {
  const r = await fetch("data/kelimeler.json?" + Date.now());
  if (!r.ok) throw new Error("Veri dosyası okunamadı");
  return r.json();
}
