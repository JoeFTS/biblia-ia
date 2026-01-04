import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-12-15.clover",
  typescript: true,
});

export const PLANS = {
  GRATIS: {
    name: "Gratis",
    priceId: null,
    features: [
      "5 preguntas de IA por día",
      "Lector de Biblia completo",
      "1 devocional diario",
      "Guardar versículos favoritos",
    ],
    price: 0,
    interval: null,
  },
  BASICO_MONTHLY: {
    name: "Básico",
    priceId: process.env.STRIPE_BASICO_MONTHLY_PRICE_ID,
    features: [
      "Chat IA ilimitado",
      "Todos los devocionales",
      "Versículo del día",
      "Sin límites diarios",
    ],
    price: 2.99,
    interval: "month" as const,
  },
  BASICO_YEARLY: {
    name: "Básico Anual",
    priceId: process.env.STRIPE_BASICO_YEARLY_PRICE_ID,
    features: [
      "Todo lo del plan Básico",
      "Ahorra 30% anualmente",
    ],
    price: 24.99,
    interval: "year" as const,
  },
  PREMIUM_MONTHLY: {
    name: "Premium",
    priceId: process.env.STRIPE_PREMIUM_MONTHLY_PRICE_ID,
    features: [
      "Todo lo del plan Básico",
      "Biblia en Audio (ElevenLabs)",
      "Historias para dormir",
      "Sin anuncios",
      "Soporte prioritario",
    ],
    price: 4.99,
    interval: "month" as const,
  },
  PREMIUM_YEARLY: {
    name: "Premium Anual",
    priceId: process.env.STRIPE_PREMIUM_YEARLY_PRICE_ID,
    features: [
      "Todo lo del plan Premium",
      "Ahorra 33% anualmente",
    ],
    price: 39.99,
    interval: "year" as const,
  },
} as const;
