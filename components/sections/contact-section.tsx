"use client"

import type React from "react"

import { useState } from "react"
import { Phone, Mail, MapPin, Send, CheckCircle, Loader2, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { CONTACTS, SERVICES } from "@/lib/constants"

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <section id="contactos" className="py-20 lg:py-28 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto text-center py-16">
            <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-accent/10 mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-accent" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-foreground mb-4">Pedido enviado com sucesso!</h2>
            <p className="text-muted-foreground text-lg mb-8">
              Obrigado pelo seu contacto. A nossa equipa irá analisar o seu pedido e entrará em contacto consigo em
              breve.
            </p>
            <Button onClick={() => setIsSubmitted(false)} variant="outline" size="lg">
              Enviar novo pedido
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contactos" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-semibold tracking-widest uppercase text-accent">Contactos</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-3 mb-4 text-balance">
            Peça o seu orçamento gratuito e sem compromisso
          </h2>
          <p className="text-muted-foreground text-lg">
            Preencha o formulário ou contacte-nos diretamente. Respondemos em menos de 24 horas.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-3">
            <Card className="border-2 border-primary/20 shadow-soft-lg rounded-2xl">
              <CardContent className="p-8 lg:p-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground font-medium">
                        Nome *
                      </Label>
                      <Input id="name" name="name" placeholder="O seu nome" required className="h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground font-medium">
                        E-mail *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="email@exemplo.pt"
                        required
                        className="h-12"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-foreground font-medium">
                        Telemóvel *
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+351 900 000 000"
                        required
                        className="h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location" className="text-foreground font-medium">
                        Local da Obra
                      </Label>
                      <Input id="location" name="location" placeholder="Concelho / Freguesia" className="h-12" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service" className="text-foreground font-medium">
                      Tipo de Serviço
                    </Label>
                    <Select name="service">
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Selecione o serviço" />
                      </SelectTrigger>
                      <SelectContent>
                        {SERVICES.map((service) => (
                          <SelectItem key={service.id} value={service.id}>
                            {service.title}
                          </SelectItem>
                        ))}
                        <SelectItem value="outro">Outro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-foreground font-medium">
                      Descreva o seu projeto *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Descreva brevemente o que pretende remodelar..."
                      rows={5}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-14 text-base font-semibold shadow-soft"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />A enviar...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        Enviar Pedido de Orçamento
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-5">Contactos Diretos</h3>
              <div className="space-y-4">
                <a
                  href={`tel:${CONTACTS.mobile}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Telemóvel</p>
                    <p className="font-semibold text-foreground">{CONTACTS.mobile}</p>
                  </div>
                </a>

                <a
                  href={CONTACTS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10">
                    <MessageCircle className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">WhatsApp</p>
                    <p className="font-semibold text-foreground">Enviar mensagem</p>
                  </div>
                </a>

                <a
                  href={`mailto:${CONTACTS.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">E-mail</p>
                    <p className="font-semibold text-foreground">{CONTACTS.email}</p>
                  </div>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-5">Morada</h3>
              <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/50 mb-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Rezende Remodelação</p>
                  <p className="text-sm text-muted-foreground">{CONTACTS.address}</p>
                </div>
              </div>

              {/* Map */}
              <div className="aspect-video rounded-xl overflow-hidden border border-border">
                <iframe
                  src={CONTACTS.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização Rezende Remodelação"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
