// Bible API using the free Bible API for Reina Valera 1960
// API: https://bible-api.com/ (supports RVR1960)

export interface BibleVerse {
  book_id: string;
  book_name: string;
  chapter: number;
  verse: number;
  text: string;
}

export interface BibleChapter {
  reference: string;
  verses: BibleVerse[];
  text: string;
  translation_id: string;
  translation_name: string;
  translation_note: string;
}

// Mapping from our Spanish book IDs to API book names
const bookIdToApiName: Record<string, string> = {
  genesis: "Génesis",
  exodo: "Éxodo",
  levitico: "Levítico",
  numeros: "Números",
  deuteronomio: "Deuteronomio",
  josue: "Josué",
  jueces: "Jueces",
  rut: "Rut",
  "1samuel": "1 Samuel",
  "2samuel": "2 Samuel",
  "1reyes": "1 Reyes",
  "2reyes": "2 Reyes",
  "1cronicas": "1 Crónicas",
  "2cronicas": "2 Crónicas",
  esdras: "Esdras",
  nehemias: "Nehemías",
  ester: "Ester",
  job: "Job",
  salmos: "Salmos",
  proverbios: "Proverbios",
  eclesiastes: "Eclesiastés",
  cantares: "Cantares",
  isaias: "Isaías",
  jeremias: "Jeremías",
  lamentaciones: "Lamentaciones",
  ezequiel: "Ezequiel",
  daniel: "Daniel",
  oseas: "Oseas",
  joel: "Joel",
  amos: "Amós",
  abdias: "Abdías",
  jonas: "Jonás",
  miqueas: "Miqueas",
  nahum: "Nahúm",
  habacuc: "Habacuc",
  sofonias: "Sofonías",
  hageo: "Hageo",
  zacarias: "Zacarías",
  malaquias: "Malaquías",
  mateo: "Mateo",
  marcos: "Marcos",
  lucas: "Lucas",
  juan: "Juan",
  hechos: "Hechos",
  romanos: "Romanos",
  "1corintios": "1 Corintios",
  "2corintios": "2 Corintios",
  galatas: "Gálatas",
  efesios: "Efesios",
  filipenses: "Filipenses",
  colosenses: "Colosenses",
  "1tesalonicenses": "1 Tesalonicenses",
  "2tesalonicenses": "2 Tesalonicenses",
  "1timoteo": "1 Timoteo",
  "2timoteo": "2 Timoteo",
  tito: "Tito",
  filemon: "Filemón",
  hebreos: "Hebreos",
  santiago: "Santiago",
  "1pedro": "1 Pedro",
  "2pedro": "2 Pedro",
  "1juan": "1 Juan",
  "2juan": "2 Juan",
  "3juan": "3 Juan",
  judas: "Judas",
  apocalipsis: "Apocalipsis",
};

export async function fetchChapter(
  bookId: string,
  chapter: number
): Promise<BibleChapter | null> {
  try {
    const bookName = bookIdToApiName[bookId];
    if (!bookName) {
      console.error(`Unknown book ID: ${bookId}`);
      return null;
    }

    // Using bible-api.com with Reina Valera 1960 translation
    const reference = encodeURIComponent(`${bookName} ${chapter}`);
    const response = await fetch(
      `https://bible-api.com/${reference}?translation=reina-valera-1960`
    );

    if (!response.ok) {
      console.error(`Failed to fetch chapter: ${response.status}`);
      return null;
    }

    const data = await response.json();

    // Transform the response to our format
    const verses: BibleVerse[] = data.verses.map((v: { book_id: string; book_name: string; chapter: number; verse: number; text: string }) => ({
      book_id: bookId,
      book_name: bookName,
      chapter: v.chapter,
      verse: v.verse,
      text: v.text.trim(),
    }));

    return {
      reference: data.reference,
      verses,
      text: data.text,
      translation_id: data.translation_id,
      translation_name: data.translation_name,
      translation_note: data.translation_note || "",
    };
  } catch (error) {
    console.error("Error fetching chapter:", error);
    return null;
  }
}

export async function fetchVerse(
  bookId: string,
  chapter: number,
  verse: number
): Promise<BibleVerse | null> {
  try {
    const bookName = bookIdToApiName[bookId];
    if (!bookName) {
      console.error(`Unknown book ID: ${bookId}`);
      return null;
    }

    const reference = encodeURIComponent(`${bookName} ${chapter}:${verse}`);
    const response = await fetch(
      `https://bible-api.com/${reference}?translation=reina-valera-1960`
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    return {
      book_id: bookId,
      book_name: bookName,
      chapter: chapter,
      verse: verse,
      text: data.text.trim(),
    };
  } catch (error) {
    console.error("Error fetching verse:", error);
    return null;
  }
}

export async function fetchVerseRange(
  bookId: string,
  chapter: number,
  verseStart: number,
  verseEnd: number
): Promise<BibleVerse[] | null> {
  try {
    const bookName = bookIdToApiName[bookId];
    if (!bookName) {
      console.error(`Unknown book ID: ${bookId}`);
      return null;
    }

    const reference = encodeURIComponent(
      `${bookName} ${chapter}:${verseStart}-${verseEnd}`
    );
    const response = await fetch(
      `https://bible-api.com/${reference}?translation=reina-valera-1960`
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    return data.verses.map((v: { chapter: number; verse: number; text: string }) => ({
      book_id: bookId,
      book_name: bookName,
      chapter: v.chapter,
      verse: v.verse,
      text: v.text.trim(),
    }));
  } catch (error) {
    console.error("Error fetching verse range:", error);
    return null;
  }
}

export function getApiBookName(bookId: string): string {
  return bookIdToApiName[bookId] || bookId;
}
