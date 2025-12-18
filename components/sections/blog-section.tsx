import { ArrowRight, Calendar } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// Placeholder blog posts - these would come from WordPress headless API
const BLOG_POSTS = [
  {
    id: 1,
    title: "Como planear uma remodelação de casa de banho",
    excerpt:
      "Dicas essenciais para garantir que a remodelação da sua casa de banho corre sem problemas e dentro do orçamento.",
    image: "/bathroom-renovation-planning.jpg",
    date: "2024-12-10",
    category: "Dicas",
  },
  {
    id: 2,
    title: "Tendências de cozinhas para 2025",
    excerpt: "Descubra as últimas tendências em design de cozinhas que vão marcar o próximo ano.",
    image: "/modern-kitchen-trends.png",
    date: "2024-12-05",
    category: "Tendências",
  },
  {
    id: 3,
    title: "Materiais sustentáveis em remodelações",
    excerpt: "Conheça opções de materiais ecológicos que pode usar na sua próxima remodelação.",
    image: "/sustainable-building-materials.jpg",
    date: "2024-11-28",
    category: "Sustentabilidade",
  },
]

export function BlogSection() {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-PT", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  return (
    <section id="blog" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14">
          <div>
            <span className="text-sm font-semibold tracking-widest uppercase text-accent">Blog</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-3 text-balance">
              Guias e dicas para remodelar com confiança
            </h2>
          </div>
          <Button variant="outline" className="self-start sm:self-auto bg-transparent">
            Ver todos os artigos
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* Blog Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <Card
              key={post.id}
              className="group overflow-hidden border-border hover:shadow-soft-lg transition-all duration-300 rounded-xl"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 text-xs font-medium bg-accent/10 text-accent rounded-full">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(post.date)}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-5">{post.excerpt}</p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-primary hover:text-primary hover:bg-primary/10 p-0 h-auto font-medium"
                >
                  Ler artigo
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
