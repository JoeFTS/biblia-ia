"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BibleBook, getBookById, bibleBooks } from "@/lib/bible/books";
import { BibleChapter, BibleVerse, fetchChapter } from "@/lib/bible/api";
import { BookSelector } from "./BookSelector";
import { ChapterSelector } from "./ChapterSelector";
import { VerseDisplay } from "./VerseDisplay";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";

interface BibleReaderProps {
  initialBook?: string;
  initialChapter?: number;
  onAskAI?: (verse: BibleVerse, context: string) => void;
}

export function BibleReader({
  initialBook = "juan",
  initialChapter = 1,
  onAskAI,
}: BibleReaderProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Get book and chapter from URL params or use defaults
  const bookParam = searchParams.get("libro") || initialBook;
  const chapterParam = parseInt(searchParams.get("capitulo") || String(initialChapter));

  const [selectedBook, setSelectedBook] = useState<BibleBook | null>(
    getBookById(bookParam) || getBookById(initialBook) || null
  );
  const [selectedChapter, setSelectedChapter] = useState(chapterParam || initialChapter);
  const [chapterData, setChapterData] = useState<BibleChapter | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVerses, setSelectedVerses] = useState<number[]>([]);

  // Update URL when book/chapter changes
  const updateURL = useCallback((bookId: string, chapter: number) => {
    const params = new URLSearchParams();
    params.set("libro", bookId);
    params.set("capitulo", String(chapter));
    router.push(`/biblia?${params.toString()}`, { scroll: false });
  }, [router]);

  // Fetch chapter data
  const loadChapter = useCallback(async (bookId: string, chapter: number) => {
    setLoading(true);
    setSelectedVerses([]);

    const data = await fetchChapter(bookId, chapter);

    if (data) {
      setChapterData(data);
    } else {
      toast.error("Error al cargar el capítulo");
    }

    setLoading(false);
  }, []);

  // Load initial chapter
  useEffect(() => {
    if (selectedBook) {
      loadChapter(selectedBook.id, selectedChapter);
    }
  }, [selectedBook, selectedChapter, loadChapter]);

  // Handle book selection
  const handleSelectBook = (book: BibleBook) => {
    setSelectedBook(book);
    setSelectedChapter(1);
    updateURL(book.id, 1);
  };

  // Handle chapter selection
  const handleSelectChapter = (chapter: number) => {
    setSelectedChapter(chapter);
    if (selectedBook) {
      updateURL(selectedBook.id, chapter);
    }
  };

  // Navigate to previous chapter
  const goToPreviousChapter = () => {
    if (!selectedBook) return;

    if (selectedChapter > 1) {
      handleSelectChapter(selectedChapter - 1);
    } else {
      // Go to previous book's last chapter
      const currentIndex = bibleBooks.findIndex((b) => b.id === selectedBook.id);
      if (currentIndex > 0) {
        const prevBook = bibleBooks[currentIndex - 1];
        setSelectedBook(prevBook);
        setSelectedChapter(prevBook.chapters);
        updateURL(prevBook.id, prevBook.chapters);
      }
    }
  };

  // Navigate to next chapter
  const goToNextChapter = () => {
    if (!selectedBook) return;

    if (selectedChapter < selectedBook.chapters) {
      handleSelectChapter(selectedChapter + 1);
    } else {
      // Go to next book's first chapter
      const currentIndex = bibleBooks.findIndex((b) => b.id === selectedBook.id);
      if (currentIndex < bibleBooks.length - 1) {
        const nextBook = bibleBooks[currentIndex + 1];
        setSelectedBook(nextBook);
        setSelectedChapter(1);
        updateURL(nextBook.id, 1);
      }
    }
  };

  // Handle verse selection
  const handleSelectVerse = (verseNumber: number) => {
    setSelectedVerses((prev) =>
      prev.includes(verseNumber)
        ? prev.filter((v) => v !== verseNumber)
        : [...prev, verseNumber]
    );
  };

  // Handle save favorite
  const handleSaveVerse = async (verse: BibleVerse) => {
    // TODO: Save to Supabase
    toast.success("Versículo guardado en favoritos");
  };

  // Handle ask AI
  const handleAskAI = (verse: BibleVerse) => {
    if (onAskAI && chapterData) {
      onAskAI(verse, chapterData.reference);
    } else {
      // Navigate to chat with verse context
      const verseRef = `${selectedBook?.name} ${selectedChapter}:${verse.verse}`;
      router.push(`/chat?versiculo=${encodeURIComponent(verseRef)}&texto=${encodeURIComponent(verse.text)}`);
    }
  };

  // Check navigation availability
  const canGoPrevious = selectedBook
    ? selectedChapter > 1 || bibleBooks.findIndex((b) => b.id === selectedBook.id) > 0
    : false;

  const canGoNext = selectedBook
    ? selectedChapter < selectedBook.chapters ||
      bibleBooks.findIndex((b) => b.id === selectedBook.id) < bibleBooks.length - 1
    : false;

  return (
    <div className="flex flex-col h-full">
      {/* Header with selectors */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b">
        <div className="flex items-center gap-2">
          <BookSelector
            selectedBook={selectedBook}
            onSelectBook={handleSelectBook}
          />
          {selectedBook && (
            <ChapterSelector
              bookName={selectedBook.name}
              totalChapters={selectedBook.chapters}
              selectedChapter={selectedChapter}
              onSelectChapter={handleSelectChapter}
            />
          )}
        </div>

        {/* Navigation arrows */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={goToPreviousChapter}
            disabled={!canGoPrevious}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={goToNextChapter}
            disabled={!canGoNext}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Chapter title */}
      {chapterData && !loading && (
        <div className="py-4 text-center">
          <h2 className="text-2xl font-bold text-slate-900">
            {selectedBook?.name} {selectedChapter}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Reina Valera 1960
          </p>
        </div>
      )}

      {/* Verses */}
      <ScrollArea className="flex-1 pr-4">
        {loading ? (
          <div className="space-y-4 py-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ))}
          </div>
        ) : chapterData ? (
          <VerseDisplay
            verses={chapterData.verses}
            reference={chapterData.reference}
            selectedVerses={selectedVerses}
            onSelectVerse={handleSelectVerse}
            onSave={handleSaveVerse}
            onAskAI={handleAskAI}
          />
        ) : (
          <div className="text-center py-12 text-slate-500">
            Selecciona un libro y capítulo para comenzar a leer
          </div>
        )}
      </ScrollArea>

      {/* Bottom navigation for mobile */}
      <div className="flex items-center justify-between pt-4 border-t sm:hidden">
        <Button
          variant="ghost"
          onClick={goToPreviousChapter}
          disabled={!canGoPrevious}
          className="gap-1"
        >
          <ChevronLeft className="h-4 w-4" />
          Anterior
        </Button>
        <span className="text-sm text-slate-500">
          {selectedBook?.name} {selectedChapter}
        </span>
        <Button
          variant="ghost"
          onClick={goToNextChapter}
          disabled={!canGoNext}
          className="gap-1"
        >
          Siguiente
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
