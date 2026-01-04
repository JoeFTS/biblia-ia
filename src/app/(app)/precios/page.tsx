"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Loader2, Sparkles, Crown } from "lucide-react";
import { PLANS } from "@/lib/stripe/config";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type BillingInterval = "month" | "year";

export default function PreciosPage() {
  const [interval, setInterval] = useState<BillingInterval>("month");
  const [loading, setLoading] = useState<string | null>(null);

  const handleSubscribe = async (priceId: string | null | undefined, planName: string) => {
    if (!priceId) {
      toast.info("Este es el plan gratuito - ¡ya lo tienes!");
      return;
    }

    setLoading(planName);

    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Error al crear sesión de pago");
      }

      // Redirect to Stripe Checkout
      window.location.href = data.url;
    } catch (error) {
      console.error("Subscription error:", error);
      toast.error("Error al procesar la suscripción. Por favor intenta de nuevo.");
    } finally {
      setLoading(null);
    }
  };

  const plans = [
    {
      key: "GRATIS",
      plan: PLANS.GRATIS,
      icon: null,
      popular: false,
    },
    {
      key: interval === "month" ? "BASICO_MONTHLY" : "BASICO_YEARLY",
      plan: interval === "month" ? PLANS.BASICO_MONTHLY : PLANS.BASICO_YEARLY,
      icon: Sparkles,
      popular: true,
    },
    {
      key: interval === "month" ? "PREMIUM_MONTHLY" : "PREMIUM_YEARLY",
      plan: interval === "month" ? PLANS.PREMIUM_MONTHLY : PLANS.PREMIUM_YEARLY,
      icon: Crown,
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="mx-auto max-w-5xl px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Elige tu plan
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Desbloquea todo el potencial de Biblia IA. Cancela cuando quieras.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => setInterval("month")}
              className={cn(
                "px-4 py-2 rounded-lg font-medium transition-colors",
                interval === "month"
                  ? "bg-amber-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              Mensual
            </button>
            <button
              onClick={() => setInterval("year")}
              className={cn(
                "px-4 py-2 rounded-lg font-medium transition-colors",
                interval === "year"
                  ? "bg-amber-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              Anual
              <Badge variant="secondary" className="ml-2 bg-green-100 text-green-700">
                Ahorra 30%
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map(({ key, plan, icon: Icon, popular }) => (
            <Card
              key={key}
              className={cn(
                "relative flex flex-col",
                popular && "border-amber-500 border-2 shadow-lg"
              )}
            >
              {popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-600">
                  Más Popular
                </Badge>
              )}

              <CardHeader className="text-center pb-2">
                {Icon && (
                  <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-amber-600" />
                  </div>
                )}
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>
                  <span className="text-4xl font-bold text-slate-900">
                    ${plan.price}
                  </span>
                  {plan.interval && (
                    <span className="text-slate-600">
                      /{plan.interval === "month" ? "mes" : "año"}
                    </span>
                  )}
                  {!plan.interval && (
                    <span className="text-slate-600"> para siempre</span>
                  )}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  className={cn(
                    "w-full",
                    popular
                      ? "bg-amber-600 hover:bg-amber-700"
                      : "bg-slate-900 hover:bg-slate-800"
                  )}
                  onClick={() => handleSubscribe(plan.priceId, plan.name)}
                  disabled={loading !== null}
                >
                  {loading === plan.name ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : plan.price === 0 ? (
                    "Plan Actual"
                  ) : (
                    "Suscribirse"
                  )}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* FAQ or Trust Signals */}
        <div className="mt-16 text-center text-slate-600">
          <p className="mb-2">🔒 Pagos seguros con Stripe</p>
          <p>Cancela cuando quieras. Sin compromisos.</p>
        </div>
      </div>
    </div>
  );
}
