"use client"

import { useState } from "react"
import { Star, ChevronLeft, ChevronRight, Quote, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TESTIMONIALS } from "@/lib/constants"

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  const scrollToContact = () => {
    const element = document.getElementById("contactos")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="testemunhos" className="py-20 lg:py-28 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-semibold tracking-widest uppercase text-accent">Testemunhos</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-3 mb-4 text-balance">
            O que dizem os nossos clientes — obras reais, feedback real
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-muted-foreground">Avaliação média 5★ no Google</span>
          </div>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-3xl mx-auto">
          <div className="bg-card rounded-2xl p-8 lg:p-12 shadow-soft border border-border">
            <Quote className="h-12 w-12 text-accent/30 mb-6" />

            <p className="text-xl lg:text-2xl text-foreground leading-relaxed mb-8">
              "{TESTIMONIALS[currentIndex].text}"
            </p>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-lg text-foreground">{TESTIMONIALS[currentIndex].name}</p>
                <p className="text-muted-foreground">{TESTIMONIALS[currentIndex].location}</p>
              </div>
              <div className="flex items-center gap-0.5">
                {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="rounded-full bg-transparent h-12 w-12"
              aria-label="Testemunho anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Ver testemunho ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    index === currentIndex ? "bg-primary w-8" : "bg-muted-foreground/30 w-2.5"
                  }`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="rounded-full bg-transparent h-12 w-12"
              aria-label="Próximo testemunho"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">Pronto para começar a sua remodelação?</p>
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
