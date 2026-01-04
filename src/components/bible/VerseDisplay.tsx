"use client";

import { useState, useRef } from "react";
import { BibleVerse } from "@/lib/bible/api";
import { Button } from "@/components/ui/button";
import { Heart, Share2, MessageSquare, Volume2, Loader2, Square } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface VerseDisplayProps {
  verses: BibleVerse[];
  reference: string;
  onAskAI?: (verse: BibleVerse) => void;
  onSave?: (verse: BibleVerse) => void;
  selectedVerses?: number[];
  onSelectVerse?: (verseNumber: number) => void;
}

export function VerseDisplay({
  verses,
  reference,
  onAskAI,
  onSave,
  selectedVerses = [],
  onSelectVerse,
}: VerseDisplayProps) {
  const [hoveredVerse, setHoveredVerse] = useState<number | null>(null);
  const [playingVerse, setPlayingVerse] = useState<number | null>(null);
  const [loadingAudio, setLoadingAudio] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleShare = async (verse: BibleVerse) => {
    const text = `"${verse.text}" - ${reference}:${verse.verse} (Reina Valera 1960)`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${reference}:${verse.verse}`,
          text,
        });
      } catch {
        // User cancelled or share failed
      }
    } else {
      await navigator.clipboard.writeText(text);
      toast.success("Versículo copiado al portapapeles");
    }
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setPlayingVerse(null);
  };

  const handlePlayAudio = async (verse: BibleVerse) => {
    // If already playing this verse, stop it
    if (playingVerse === verse.verse) {
      stopAudio();
      return;
    }

    // Stop any currently playing audio
    stopAudio();

    setLoadingAudio(verse.verse);

    try {
      const response = await fetch("/api/audio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: verse.text }),
      });

      if (!response.ok) {
        const error = await response.json();
        if (error.error?.includes("not configured")) {
          toast.info("Audio próximamente disponible");
        } else {
          toast.error("Error al generar audio");
        }
        setLoadingAudio(null);
        return;
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);

      audio.onended = () => {
        setPlayingVerse(null);
        URL.revokeObjectURL(audioUrl);
      };

      audio.onerror = () => {
        toast.error("Error al reproducir audio");
        setPlayingVerse(null);
        URL.revokeObjectURL(audioUrl);
      };

      audioRef.current = audio;
      setPlayingVerse(verse.verse);
      setLoadingAudio(null);
      await audio.play();
    } catch (error) {
      console.error("Audio error:", error);
      toast.error("Error al reproducir audio");
      setLoadingAudio(null);
    }
  };

  return (
    <div className="space-y-1">
      {verses.map((verse) => {
        const isSelected = selectedVerses.includes(verse.verse);
        const isHovered = hoveredVerse === verse.verse;

        return (
          <div
            key={verse.verse}
            className={cn(
              "group relative rounded-lg p-3 transition-colors cursor-pointer",
              isSelected
                ? "bg-amber-100 border border-amber-300"
                : isHovered
                ? "bg-slate-50"
                : "hover:bg-slate-50"
            )}
            onMouseEnter={() => setHoveredVerse(verse.verse)}
            onMouseLeave={() => setHoveredVerse(null)}
            onClick={() => onSelectVerse?.(verse.verse)}
          >
            <p className="text-lg leading-relaxed text-slate-800">
              <span className="text-amber-600 font-bold text-sm mr-2 align-super">
                {verse.verse}
              </span>
              {verse.text}
            </p>

            {/* Action buttons - show on hover */}
            <div
              className={cn(
                "absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 transition-opacity",
                isHovered || isSelected ? "opacity-100" : "opacity-0"
              )}
            >
              <Button
                size="sm"
                variant="ghost"
                className={cn(
                  "h-8 w-8 p-0",
                  playingVerse === verse.verse && "text-amber-600"
                )}
                onClick={(e) => {
                  e.stopPropagation();
                  handlePlayAudio(verse);
                }}
                disabled={loadingAudio !== null}
              >
                {loadingAudio === verse.verse ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : playingVerse === verse.verse ? (
                  <Square className="h-4 w-4 fill-current" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0"
                onClick={(e) => {
                  e.stopPropagation();
                  onSave?.(verse);
                }}
              >
                <Heart className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0"
                onClick={(e) => {
                  e.stopPropagation();
                  handleShare(verse);
                }}
              >
                <Share2 className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0"
                onClick={(e) => {
                  e.stopPropagation();
                  onAskAI?.(verse);
                }}
              >
                <MessageSquare className="h-4 w-4" />
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
