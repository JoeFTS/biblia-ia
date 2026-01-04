import { Suspense } from "react";
import { BibleReader } from "@/components/bible/BibleReader";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata = {
  title: "Leer Biblia | Biblia IA",
  description: "Lee la Biblia Reina Valera 1960 en español con asistente de inteligencia artificial",
};

function BibleReaderSkeleton() {
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Skeleton className="h-10 w-40" />
        <Skeleton className="h-10 w-24" />
      </div>
      <div className="space-y-4 py-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BiblePage() {
  return (
    <Card className="p-6 h-[calc(100vh-140px)]">
      <Suspense fallback={<BibleReaderSkeleton />}>
        <BibleReader initialBook="juan" initialChapter={3} />
      </Suspense>
    </Card>
  );
}
