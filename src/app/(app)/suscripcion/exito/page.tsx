"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Loader2, BookOpen, MessageSquare, Headphones } from "lucide-react";
import Link from "next/link";

function SuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    // Simple verification that we have a session ID
    if (sessionId) {
      // Could verify with Stripe here, but webhook handles the actual subscription
      setTimeout(() => setLoading(false), 1500);
    } else {
      // No session ID, redirect to pricing
      router.push("/precios");
    }
  }, [sessionId, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-amber-600 mx-auto mb-4" />
          <p className="text-slate-600">Procesando tu suscripción...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="mx-auto max-w-2xl px-4">
        <Card className="text-center">
          <CardHeader className="pb-4">
            <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <CardTitle className="text-3xl">¡Bienvenido a Premium!</CardTitle>
            <CardDescription className="text-lg">
              Tu suscripción está activa. Gracias por confiar en Biblia IA.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-8">
            {/* Features unlocked */}
            <div className="grid gap-4 text-left">
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                  <MessageSquare className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Chat IA Ilimitado</h3>
                  <p className="text-sm text-slate-600">
                    Haz todas las preguntas que quieras sobre la Biblia
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                  <BookOpen className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Devocionales Completos</h3>
                  <p className="text-sm text-slate-600">
                    Acceso a todos los devocionales diarios
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                  <Headphones className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Biblia en Audio</h3>
                  <p className="text-sm text-slate-600">
                    Escucha cualquier versículo con voz natural
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-amber-600 hover:bg-amber-700">
                <Link href="/biblia">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Leer la Biblia
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/chat">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Hacer una Pregunta
                </Link>
              </Button>
            </div>

            <p className="text-sm text-slate-500">
              Recibirás un correo de confirmación en breve.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="h-12 w-12 animate-spin text-amber-600 mx-auto mb-4" />
        <p className="text-slate-600">Cargando...</p>
      </div>
    </div>
  );
}

export default function SubscriptionSuccessPage() {
  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <SuccessContent />
    </Suspense>
  );
}
