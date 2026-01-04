"use client";

import { useState } from "react";
import { bibleBooks, oldTestament, newTestament, BibleBook } from "@/lib/bible/books";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { BookOpen, Search } from "lucide-react";

interface BookSelectorProps {
  selectedBook: BibleBook | null;
  onSelectBook: (book: BibleBook) => void;
}

export function BookSelector({ selectedBook, onSelectBook }: BookSelectorProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredBooks = search
    ? bibleBooks.filter(
        (book) =>
          book.name.toLowerCase().includes(search.toLowerCase()) ||
          book.abbrev.toLowerCase().includes(search.toLowerCase())
      )
    : null;

  const handleSelect = (book: BibleBook) => {
    onSelectBook(book);
    setOpen(false);
    setSearch("");
  };

  const BookGrid = ({ books }: { books: BibleBook[] }) => (
    <div className="grid grid-cols-2 gap-2">
      {books.map((book) => (
        <Button
          key={book.id}
          variant={selectedBook?.id === book.id ? "default" : "ghost"}
          className={`justify-start h-auto py-2 px-3 ${
            selectedBook?.id === book.id
              ? "bg-amber-600 hover:bg-amber-700"
              : "hover:bg-amber-50"
          }`}
          onClick={() => handleSelect(book)}
        >
          <span className="truncate text-sm">{book.name}</span>
        </Button>
      ))}
    </div>
  );

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" className="gap-2">
          <BookOpen className="h-4 w-4" />
          {selectedBook ? selectedBook.name : "Seleccionar Libro"}
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[340px] sm:w-[400px]">
        <SheetHeader>
          <SheetTitle>Seleccionar Libro</SheetTitle>
        </SheetHeader>
        <div className="mt-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Buscar libro..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          {filteredBooks ? (
            <ScrollArea className="h-[calc(100vh-180px)]">
              <div className="pr-4">
                <BookGrid books={filteredBooks} />
                {filteredBooks.length === 0 && (
                  <p className="text-center text-slate-500 py-8">
                    No se encontraron libros
                  </p>
                )}
              </div>
            </ScrollArea>
          ) : (
            <Tabs defaultValue="old" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="old">Antiguo</TabsTrigger>
                <TabsTrigger value="new">Nuevo</TabsTrigger>
              </TabsList>
              <TabsContent value="old">
                <ScrollArea className="h-[calc(100vh-240px)]">
                  <div className="pr-4">
                    <BookGrid books={oldTestament} />
                  </div>
                </ScrollArea>
              </TabsContent>
              <TabsContent value="new">
                <ScrollArea className="h-[calc(100vh-240px)]">
                  <div className="pr-4">
                    <BookGrid books={newTestament} />
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
