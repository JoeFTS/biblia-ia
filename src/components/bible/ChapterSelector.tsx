"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ChevronDown } from "lucide-react";

interface ChapterSelectorProps {
  bookName: string;
  totalChapters: number;
  selectedChapter: number;
  onSelectChapter: (chapter: number) => void;
}

export function ChapterSelector({
  bookName,
  totalChapters,
  selectedChapter,
  onSelectChapter,
}: ChapterSelectorProps) {
  const [open, setOpen] = useState(false);

  const chapters = Array.from({ length: totalChapters }, (_, i) => i + 1);

  const handleSelect = (chapter: number) => {
    onSelectChapter(chapter);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-1 min-w-[100px]">
          Cap. {selectedChapter}
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-[360px]">
        <DialogHeader>
          <DialogTitle>{bookName} - Capítulos</DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[400px]">
          <div className="grid grid-cols-5 gap-2 p-2">
            {chapters.map((chapter) => (
              <Button
                key={chapter}
                variant={selectedChapter === chapter ? "default" : "outline"}
                className={`h-12 w-12 p-0 text-lg ${
                  selectedChapter === chapter
                    ? "bg-amber-600 hover:bg-amber-700"
                    : "hover:bg-amber-50"
                }`}
                onClick={() => handleSelect(chapter)}
              >
                {chapter}
              </Button>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
