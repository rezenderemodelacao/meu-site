import { PROCESS_STEPS } from "@/lib/constants"

export function ProcessSection() {
  return (
    <section id="processo" className="py-20 lg:py-28 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 lg:mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase text-accent">Como Trabalhamos</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mt-3 mb-4 text-balance">
            O nosso processo em 4 passos — simples, claro e acompanhado
          </h2>
          <p className="text-primary-foreground/80 text-lg leading-relaxed">
            Simplificamos o processo de remodelação para que possa focar-se no resultado final.
          </p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {PROCESS_STEPS.map((step, index) => (
            <div key={step.step} className="relative">
              {/* Connector Line (desktop) */}
              {index < PROCESS_STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-0.5 bg-primary-foreground/20" />
              )}

              <div className="relative flex flex-col items-center text-center">
                {/* Step Number */}
                <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-accent text-accent-foreground text-2xl font-bold mb-5 relative z-10 shadow-soft">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-primary-foreground/80 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
