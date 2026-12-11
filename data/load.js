// Cada nivel llega como texto: una palabra por línea, "palabra|traducción|frase|traducción de la frase|nota".
// Se parte en 3 listas de 100, en el orden del fichero (de más a menos usada).
window.LISTS = [];
window.LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const NAMES = ["Las 100 más usadas", "Las 100 siguientes", "Otras 100 más"];
window.addLevel = (lang, level, txt) => {
  const words = txt.split("\n").map(l => l.trim()).filter(Boolean).map(l => l.split("|").map(s => s.trim()));
  for (let k = 0; k * 100 < words.length; k++) {
    const part = words.slice(k * 100, k * 100 + 100);
    window.LISTS.push({ id: `${lang}-${level}-${k + 1}`, lang, level, k: k + 1, name: NAMES[k] || "Más palabras",
      range: `${k * 100 + 1}–${k * 100 + part.length}`, words: part });
  }
};
