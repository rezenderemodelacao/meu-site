"use client"

import { useState } from "react"
import { ArrowRight, MapPin, Clock, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BeforeAfterSlider } from "@/components/ui/before-after-slider"
import { PORTFOLIO_ITEMS } from "@/lib/constants"
import { cn } from "@/lib/utils"

type FilterType = "todos" | "apartamento" | "casa-banho" | "cozinha"

const FILTERS: { id: FilterType; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "apartamento", label: "Apartamentos" },
  { id: "casa-banho", label: "Casas de Banho" },
  { id: "cozinha", label: "Cozinhas" },
]

const PROJECT_META: Record<number, { duration: string; type: string }> = {
  1: { duration: "6 semanas", type: "Remodelação integral" },
  2: { duration: "12 dias úteis", type: "Casa de banho" },
  3: { duration: "3 semanas", type: "Cozinha completa" },
  4: { duration: "8 semanas", type: "Remodelação integral" },
}

export function PortfolioSection() {
  const [filter, setFilter] = useState<FilterType>("todos")

  const filteredItems = filter === "todos" ? PORTFOLIO_ITEMS : PORTFOLIO_ITEMS.filter((item) => item.type === filter)

  const scrollToContact = () => {
    const element = document.getElementById("contactos")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="text-sm font-semibold tracking-widest uppercase text-accent">Portfólio</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-3 mb-4 text-balance">
            Antes e Depois
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Veja a transformação dos nossos projetos e inspire-se para a sua próxima remodelação.
          </p>
        </div>

        <p className="text-center text-sm text-muted-foreground mb-8">
          Arraste para comparar e veja o resultado completo.
        </p>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "px-5 py-2.5 text-sm font-medium rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                filter === f.id
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "bg-muted text-muted-foreground hover:bg-muted/80",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid with BeforeAfterSlider */}
        <div className="grid sm:grid-cols-2 gap-8 lg:gap-10">
          {filteredItems.map((item) => {
            const meta = PROJECT_META[item.id] || { duration: "—", type: "Remodelação" }
            return (
              <div key={item.id} className="group">
                <BeforeAfterSlider beforeImage={item.beforeImage} afterImage={item.afterImage} className="mb-4" />
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4" />
                      {item.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Home className="h-4 w-4" />
                      {meta.type}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      {meta.duration}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">Quer um resultado semelhante para o seu espaço?</p>
          <Button
            size="lg"
            onClick={scrollToContact}
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-soft"
          >
            Pedir orçamento gratuito
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
