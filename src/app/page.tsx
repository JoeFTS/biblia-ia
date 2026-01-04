"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  BookOpen,
  MessageCircle,
  Volume2,
  Sparkles,
  Heart,
  Moon,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: MessageCircle,
    title: "Chat con IA Bíblica",
    description:
      "Haz cualquier pregunta sobre la Biblia y recibe respuestas claras con referencias bíblicas.",
  },
  {
    icon: BookOpen,
    title: "Biblia Reina Valera 1960",
    description:
      "Lee la Palabra de Dios en la traducción más amada por los hispanohablantes.",
  },
  {
    icon: Volume2,
    title: "Audio Biblia",
    description:
      "Escucha cualquier pasaje con voz natural en español. Perfecto para meditar.",
  },
  {
    icon: Sparkles,
    title: "Devocionales Diarios",
    description:
      "Recibe un devocional personalizado cada mañana para empezar tu día con Dios.",
  },
  {
    icon: Heart,
    title: "Guarda tus Favoritos",
    description:
      "Marca versículos, crea colecciones y regresa a tus pasajes favoritos.",
  },
  {
    icon: Moon,
    title: "Historias para Dormir",
    description:
      "Relatos bíblicos narrados suavemente para ayudarte a descansar en paz.",
  },
];

const pricingPlans = [
  {
    name: "Gratis",
    price: "$0",
    period: "para siempre",
    description: "Perfecto para comenzar tu viaje espiritual",
    features: [
      "5 preguntas de IA por día",
      "Lectura completa de la Biblia",
      "1 devocional diario",
      "Versículo del día",
    ],
    cta: "Comenzar Gratis",
    popular: false,
  },
  {
    name: "Básico",
    price: "$2.99",
    period: "/mes",
    description: "Para quien quiere profundizar su fe",
    features: [
      "Preguntas de IA ilimitadas",
      "Todos los devocionales",
      "Guardar favoritos ilimitados",
      "Sin anuncios",
    ],
    cta: "Empezar Prueba",
    popular: false,
  },
  {
    name: "Premium",
    price: "$4.99",
    period: "/mes",
    description: "La experiencia bíblica completa",
    features: [
      "Todo de Básico",
      "Audio Biblia completa",
      "Historias para dormir",
      "Meditaciones guiadas",
      "Acceso anticipado a nuevas funciones",
    ],
    cta: "Obtener Premium",
    popular: true,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <BookOpen className="h-8 w-8 text-amber-600" />
              <span className="text-xl font-bold text-amber-900">Biblia IA</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#funciones" className="text-amber-800 hover:text-amber-600">
                Funciones
              </a>
              <a href="#precios" className="text-amber-800 hover:text-amber-600">
                Precios
              </a>
              <Link href="/auth/login">
                <Button variant="ghost" className="text-amber-800">
                  Iniciar Sesión
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button className="bg-amber-600 hover:bg-amber-700">
                  Comenzar Gratis
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            Potenciado por Inteligencia Artificial
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-amber-900 mb-6 leading-tight">
            Tu Biblia con
            <span className="text-amber-600"> Inteligencia Artificial</span>
          </h1>
          <p className="text-xl text-amber-800 mb-8 max-w-2xl mx-auto">
            Estudia la Palabra de Dios como nunca antes. Haz preguntas, escucha
            audio, recibe devocionales personalizados y profundiza tu fe con
            ayuda de IA.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button
                size="lg"
                className="bg-amber-600 hover:bg-amber-700 text-lg px-8 py-6"
              >
                Comenzar Gratis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="border-amber-600 text-amber-700 hover:bg-amber-50 text-lg px-8 py-6"
            >
              Ver Demo
            </Button>
          </div>
          <p className="text-sm text-amber-600 mt-4">
            Sin tarjeta de crédito • Cancela cuando quieras
          </p>
        </div>
      </section>

      {/* App Preview */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl border border-amber-100 p-4 md:p-8">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 md:p-8">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Bible Text */}
                <div className="flex-1 bg-white rounded-lg p-6 shadow-sm">
                  <div className="text-sm text-amber-600 font-medium mb-2">
                    Juan 3:16
                  </div>
                  <p className="text-lg text-gray-800 leading-relaxed">
                    Porque de tal manera amó Dios al mundo, que ha dado a su Hijo
                    unigénito, para que todo aquel que en él cree, no se pierda,
                    mas tenga vida eterna.
                  </p>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="ghost" className="text-amber-600">
                      <Volume2 className="h-4 w-4 mr-1" />
                      Escuchar
                    </Button>
                    <Button size="sm" variant="ghost" className="text-amber-600">
                      <Heart className="h-4 w-4 mr-1" />
                      Guardar
                    </Button>
                  </div>
                </div>
                {/* AI Chat Preview */}
                <div className="flex-1 bg-white rounded-lg p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <MessageCircle className="h-5 w-5 text-amber-600" />
                    <span className="font-medium text-gray-800">Chat IA</span>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-amber-50 rounded-lg p-3 text-sm">
                      ¿Qué significa Juan 3:16?
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-700">
                      Juan 3:16 es considerado el versículo más importante de la
                      Biblia. Resume el mensaje central del Evangelio: Dios ama
                      al mundo y ofreció a su Hijo Jesús para salvación...
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="funciones" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">
              Todo lo que necesitas para crecer en fe
            </h2>
            <p className="text-lg text-amber-700 max-w-2xl mx-auto">
              Herramientas modernas para estudiar la Biblia de manera profunda y
              personal.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="border-amber-100 hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="h-12 w-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-amber-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-amber-700">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="precios" className="py-20 px-4 bg-amber-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">
              Planes simples y accesibles
            </h2>
            <p className="text-lg text-amber-700 max-w-2xl mx-auto">
              Comienza gratis y mejora cuando estés listo.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <Card
                key={plan.name}
                className={`relative ${
                  plan.popular
                    ? "border-amber-500 shadow-lg scale-105"
                    : "border-amber-100"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-amber-500 text-white text-sm font-medium px-4 py-1 rounded-full">
                      Más Popular
                    </span>
                  </div>
                )}
                <CardContent className="p-6 pt-8">
                  <h3 className="text-xl font-semibold text-amber-900 mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl font-bold text-amber-900">
                      {plan.price}
                    </span>
                    <span className="text-amber-600">{plan.period}</span>
                  </div>
                  <p className="text-sm text-amber-700 mb-6">{plan.description}</p>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-amber-500 flex-shrink-0" />
                        <span className="text-amber-800">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${
                      plan.popular
                        ? "bg-amber-600 hover:bg-amber-700"
                        : "bg-amber-100 text-amber-800 hover:bg-amber-200"
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-6">
            Comienza tu viaje espiritual hoy
          </h2>
          <p className="text-lg text-amber-700 mb-8">
            Únete a miles de creyentes que estudian la Biblia con Biblia IA.
          </p>
          <Link href="/auth/signup">
            <Button
              size="lg"
              className="bg-amber-600 hover:bg-amber-700 text-lg px-8 py-6"
            >
              Crear Cuenta Gratis
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-900 text-amber-100 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <BookOpen className="h-6 w-6" />
              <span className="text-lg font-bold">Biblia IA</span>
            </div>
            <div className="flex gap-8 text-sm">
              <a href="#" className="hover:text-white">
                Privacidad
              </a>
              <a href="#" className="hover:text-white">
                Términos
              </a>
              <a href="#" className="hover:text-white">
                Contacto
              </a>
            </div>
            <p className="text-sm">© 2026 Biblia IA. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
