"use client"

import { Building2, Bath, UtensilsCrossed, PaintBucket, Layers, Lamp, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SERVICES } from "@/lib/constants"

const iconMap = {
  building: Building2,
  bath: Bath,
  utensils: UtensilsCrossed,
  paintbrush: PaintBucket,
  layers: Layers,
  lamp: Lamp,
}

export function ServicesSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contactos")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="servicos" className="py-20 lg:py-28 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 lg:mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase text-accent">Nossos Serviços</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-3 mb-4 text-balance">
            Serviços de remodelação — do pequeno arranjo ao chave na mão
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Oferecemos uma gama completa de serviços para transformar o seu espaço com qualidade e profissionalismo.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] || Building2
            return (
              <Card
                key={service.id}
                className="group bg-card hover:shadow-soft-lg transition-all duration-300 border-border rounded-xl"
              >
                <CardContent className="p-7">
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-5 group-hover:bg-primary/15 transition-colors">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-5 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2.5 mb-5">
                    {service.bullets.map((bullet, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={scrollToContact}
                    className="text-primary hover:text-primary hover:bg-primary/10 p-0 h-auto font-medium"
                  >
                    Pedir orçamento
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">Precisa de ajuda a escolher o serviço certo?</p>
          <Button
            size="lg"
            onClick={scrollToContact}
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-soft"
          >
            Fale connosco — orçamento gratuito
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
