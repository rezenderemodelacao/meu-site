"use client"

import { ArrowRight, Phone, MessageCircle, Star, CheckCircle, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CONTACTS } from "@/lib/constants"

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const trustBullets = [
    "Orçamento claro e detalhado",
    "Planeamento e cumprimento de prazos",
    "Acompanhamento do início ao fim",
  ]

  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-16 lg:pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/modern-renovated-living-room-interior-design.jpg"
          alt="Interior remodelado"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 via-foreground/85 to-foreground/50 lg:to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-xl lg:max-w-2xl">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/15 backdrop-blur-sm border border-background/20 mb-8">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-sm font-medium text-background">Clientes Satisfeitos em Lisboa</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-background leading-[1.1] tracking-tight text-balance mb-6">
            Remodelações em Lisboa, sem surpresas: <span className="text-accent">qualidade</span>,{" "}
            <span className="text-accent">prazos</span> e <span className="text-accent">transparência</span>
          </h1>

          <p className="text-lg sm:text-xl text-background/85 leading-relaxed mb-8 max-w-lg">
            Especialistas em remodelação de apartamentos, casas de banho e cozinhas. Do pequeno arranjo ao chave na mão
            — planeamento, execução e acompanhamento personalizado.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-x-6 gap-y-3 mb-10">
            {trustBullets.map((benefit) => (
              <div key={benefit} className="flex items-center gap-2.5 text-sm text-background/90">
                <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                <span className="font-medium">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button
              size="lg"
              onClick={() => scrollToSection("contactos")}
              className="bg-accent hover:bg-accent/90 text-accent-foreground text-base px-8 h-14 font-semibold shadow-soft-lg"
            >
              Pedir orçamento gratuito
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("portfolio")}
              className="border-2 border-background/40 text-background hover:bg-background/10 hover:border-background/60 text-base bg-transparent h-14 font-medium"
            >
              <Eye className="mr-2 h-5 w-5" />
              Ver antes e depois
            </Button>
          </div>

          {/* Quick Contact */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 pt-8 border-t border-background/20">
            <a
              href={`tel:${CONTACTS.mobile}`}
              className="flex items-center gap-3 text-background hover:text-accent transition-colors group"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-background/15 backdrop-blur-sm group-hover:bg-accent/20 transition-colors">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-background/60 uppercase tracking-wide">Telemóvel</p>
                <p className="font-semibold text-lg">{CONTACTS.mobile}</p>
              </div>
            </a>
            <a
              href={CONTACTS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-background hover:text-accent transition-colors group"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-background/15 backdrop-blur-sm group-hover:bg-accent/20 transition-colors">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-background/60 uppercase tracking-wide">WhatsApp</p>
                <p className="font-semibold text-lg">Fale connosco</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
