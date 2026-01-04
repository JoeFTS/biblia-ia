export interface BibleBook {
  id: string;
  name: string;
  abbrev: string;
  chapters: number;
  testament: "old" | "new";
}

export const bibleBooks: BibleBook[] = [
  // Antiguo Testamento
  { id: "genesis", name: "Génesis", abbrev: "Gén", chapters: 50, testament: "old" },
  { id: "exodo", name: "Éxodo", abbrev: "Éxo", chapters: 40, testament: "old" },
  { id: "levitico", name: "Levítico", abbrev: "Lev", chapters: 27, testament: "old" },
  { id: "numeros", name: "Números", abbrev: "Núm", chapters: 36, testament: "old" },
  { id: "deuteronomio", name: "Deuteronomio", abbrev: "Deu", chapters: 34, testament: "old" },
  { id: "josue", name: "Josué", abbrev: "Jos", chapters: 24, testament: "old" },
  { id: "jueces", name: "Jueces", abbrev: "Jue", chapters: 21, testament: "old" },
  { id: "rut", name: "Rut", abbrev: "Rut", chapters: 4, testament: "old" },
  { id: "1samuel", name: "1 Samuel", abbrev: "1Sa", chapters: 31, testament: "old" },
  { id: "2samuel", name: "2 Samuel", abbrev: "2Sa", chapters: 24, testament: "old" },
  { id: "1reyes", name: "1 Reyes", abbrev: "1Re", chapters: 22, testament: "old" },
  { id: "2reyes", name: "2 Reyes", abbrev: "2Re", chapters: 25, testament: "old" },
  { id: "1cronicas", name: "1 Crónicas", abbrev: "1Cr", chapters: 29, testament: "old" },
  { id: "2cronicas", name: "2 Crónicas", abbrev: "2Cr", chapters: 36, testament: "old" },
  { id: "esdras", name: "Esdras", abbrev: "Esd", chapters: 10, testament: "old" },
  { id: "nehemias", name: "Nehemías", abbrev: "Neh", chapters: 13, testament: "old" },
  { id: "ester", name: "Ester", abbrev: "Est", chapters: 10, testament: "old" },
  { id: "job", name: "Job", abbrev: "Job", chapters: 42, testament: "old" },
  { id: "salmos", name: "Salmos", abbrev: "Sal", chapters: 150, testament: "old" },
  { id: "proverbios", name: "Proverbios", abbrev: "Pro", chapters: 31, testament: "old" },
  { id: "eclesiastes", name: "Eclesiastés", abbrev: "Ecl", chapters: 12, testament: "old" },
  { id: "cantares", name: "Cantares", abbrev: "Cnt", chapters: 8, testament: "old" },
  { id: "isaias", name: "Isaías", abbrev: "Isa", chapters: 66, testament: "old" },
  { id: "jeremias", name: "Jeremías", abbrev: "Jer", chapters: 52, testament: "old" },
  { id: "lamentaciones", name: "Lamentaciones", abbrev: "Lam", chapters: 5, testament: "old" },
  { id: "ezequiel", name: "Ezequiel", abbrev: "Eze", chapters: 48, testament: "old" },
  { id: "daniel", name: "Daniel", abbrev: "Dan", chapters: 12, testament: "old" },
  { id: "oseas", name: "Oseas", abbrev: "Ose", chapters: 14, testament: "old" },
  { id: "joel", name: "Joel", abbrev: "Joe", chapters: 3, testament: "old" },
  { id: "amos", name: "Amós", abbrev: "Amó", chapters: 9, testament: "old" },
  { id: "abdias", name: "Abdías", abbrev: "Abd", chapters: 1, testament: "old" },
  { id: "jonas", name: "Jonás", abbrev: "Jon", chapters: 4, testament: "old" },
  { id: "miqueas", name: "Miqueas", abbrev: "Miq", chapters: 7, testament: "old" },
  { id: "nahum", name: "Nahúm", abbrev: "Nah", chapters: 3, testament: "old" },
  { id: "habacuc", name: "Habacuc", abbrev: "Hab", chapters: 3, testament: "old" },
  { id: "sofonias", name: "Sofonías", abbrev: "Sof", chapters: 3, testament: "old" },
  { id: "hageo", name: "Hageo", abbrev: "Hag", chapters: 2, testament: "old" },
  { id: "zacarias", name: "Zacarías", abbrev: "Zac", chapters: 14, testament: "old" },
  { id: "malaquias", name: "Malaquías", abbrev: "Mal", chapters: 4, testament: "old" },
  // Nuevo Testamento
  { id: "mateo", name: "Mateo", abbrev: "Mat", chapters: 28, testament: "new" },
  { id: "marcos", name: "Marcos", abbrev: "Mar", chapters: 16, testament: "new" },
  { id: "lucas", name: "Lucas", abbrev: "Luc", chapters: 24, testament: "new" },
  { id: "juan", name: "Juan", abbrev: "Jua", chapters: 21, testament: "new" },
  { id: "hechos", name: "Hechos", abbrev: "Hch", chapters: 28, testament: "new" },
  { id: "romanos", name: "Romanos", abbrev: "Rom", chapters: 16, testament: "new" },
  { id: "1corintios", name: "1 Corintios", abbrev: "1Co", chapters: 16, testament: "new" },
  { id: "2corintios", name: "2 Corintios", abbrev: "2Co", chapters: 13, testament: "new" },
  { id: "galatas", name: "Gálatas", abbrev: "Gál", chapters: 6, testament: "new" },
  { id: "efesios", name: "Efesios", abbrev: "Efe", chapters: 6, testament: "new" },
  { id: "filipenses", name: "Filipenses", abbrev: "Fil", chapters: 4, testament: "new" },
  { id: "colosenses", name: "Colosenses", abbrev: "Col", chapters: 4, testament: "new" },
  { id: "1tesalonicenses", name: "1 Tesalonicenses", abbrev: "1Te", chapters: 5, testament: "new" },
  { id: "2tesalonicenses", name: "2 Tesalonicenses", abbrev: "2Te", chapters: 3, testament: "new" },
  { id: "1timoteo", name: "1 Timoteo", abbrev: "1Ti", chapters: 6, testament: "new" },
  { id: "2timoteo", name: "2 Timoteo", abbrev: "2Ti", chapters: 4, testament: "new" },
  { id: "tito", name: "Tito", abbrev: "Tit", chapters: 3, testament: "new" },
  { id: "filemon", name: "Filemón", abbrev: "Flm", chapters: 1, testament: "new" },
  { id: "hebreos", name: "Hebreos", abbrev: "Heb", chapters: 13, testament: "new" },
  { id: "santiago", name: "Santiago", abbrev: "Stg", chapters: 5, testament: "new" },
  { id: "1pedro", name: "1 Pedro", abbrev: "1Pe", chapters: 5, testament: "new" },
  { id: "2pedro", name: "2 Pedro", abbrev: "2Pe", chapters: 3, testament: "new" },
  { id: "1juan", name: "1 Juan", abbrev: "1Jn", chapters: 5, testament: "new" },
  { id: "2juan", name: "2 Juan", abbrev: "2Jn", chapters: 1, testament: "new" },
  { id: "3juan", name: "3 Juan", abbrev: "3Jn", chapters: 1, testament: "new" },
  { id: "judas", name: "Judas", abbrev: "Jud", chapters: 1, testament: "new" },
  { id: "apocalipsis", name: "Apocalipsis", abbrev: "Apo", chapters: 22, testament: "new" },
];

export const oldTestament = bibleBooks.filter((book) => book.testament === "old");
export const newTestament = bibleBooks.filter((book) => book.testament === "new");

export function getBookById(id: string): BibleBook | undefined {
  return bibleBooks.find((book) => book.id === id);
}

export function getBookByName(name: string): BibleBook | undefined {
  const normalizedName = name.toLowerCase().trim();
  return bibleBooks.find(
    (book) =>
      book.name.toLowerCase() === normalizedName ||
      book.abbrev.toLowerCase() === normalizedName ||
      book.id === normalizedName
  );
}
