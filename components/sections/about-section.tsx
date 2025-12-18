import { Users, Calendar, Sparkles } from "lucide-react"

export function AboutSection() {
  const highlights = [
    {
      icon: Users,
      title: "Equipa Experiente",
      description: "Profissionais qualificados com anos de experiência em remodelações",
    },
    {
      icon: Calendar,
      title: "Prazos Cumpridos",
      description: "Compromisso com os prazos acordados, sem surpresas",
    },
    {
      icon: Sparkles,
      title: "Qualidade Premium",
      description: "Materiais de primeira e acabamentos de excelência",
    },
  ]

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-lg overflow-hidden">
              <img
                src="/professional-renovation-team-working-on-interior.jpg"
                alt="Equipa Rezende Remodelação"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-card p-4 rounded-lg shadow-lg border border-border hidden sm:block">
              <p className="text-3xl font-bold text-primary">10+</p>
              <p className="text-sm text-muted-foreground">Anos de Experiência</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-sm font-semibold tracking-widest uppercase text-accent">Sobre Nós</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mt-2 mb-6 text-balance">
              A Rezende Remodelação transforma espaços em Lisboa
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Somos uma empresa especializada em remodelações de interiores, atuando em Lisboa e arredores. Com uma
              equipa de profissionais dedicados, oferecemos um serviço completo desde o planeamento inicial até à
              entrega final da obra.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              O nosso compromisso é entregar resultados que superem as expectativas, sempre com transparência nos
              orçamentos, cumprimento rigoroso dos prazos e atenção aos detalhes que fazem a diferença.
            </p>

            {/* Highlights */}
            <div className="space-y-4">
              {highlights.map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 shrink-0">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
