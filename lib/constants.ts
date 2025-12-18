export const NAV_ITEMS = [
  { id: "inicio", label: "Início" },
  { id: "servicos", label: "Serviços" },
  { id: "portfolio", label: "Antes e Depois" },
  { id: "processo", label: "Processo" },
  { id: "testemunhos", label: "Testemunhos" },
  { id: "blog", label: "Blog" },
  { id: "contactos", label: "Contactos" },
] as const

export const CONTACTS = {
  mobile: "+351 927 028 480",
  mobileClean: "351927028480",
  landline: "+351 21 000 0000",
  email: "contato@rezenderemodelacao.pt",
  whatsappUrl:
    "https://wa.me/351927028480?text=Ol%C3%A1%2C%20gostaria%20de%20pedir%20um%20or%C3%A7amento%20para%20remodela%C3%A7%C3%A3o.",
  address: "R. Arminda Gomes de Carvalho 10A R/C Direito, 1885-007 Moscavide",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3112.5!2d-9.1!3d38.77!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMoscavide!5e0!3m2!1spt-PT!2spt!4v1700000000000",
}

export const SERVICES = [
  {
    id: "apartamentos",
    title: "Remodelação de Apartamentos",
    description: "Transformamos o seu apartamento com remodelações completas, desde a conceção ao acabamento final.",
    bullets: [
      "Planeamento e acompanhamento do início ao fim",
      "Gestão de todas as especialidades",
      "Acabamentos de alta qualidade",
    ],
    icon: "building",
  },
  {
    id: "casas-banho",
    title: "Casas de Banho",
    description: "Modernize a sua casa de banho com soluções funcionais e design contemporâneo.",
    bullets: [
      "Substituição de loiças sanitárias",
      "Aplicação de revestimentos cerâmicos",
      "Canalização e impermeabilização",
    ],
    icon: "bath",
  },
  {
    id: "cozinhas",
    title: "Cozinhas",
    description: "Cozinhas renovadas com funcionalidade e estética, adaptadas ao seu estilo de vida.",
    bullets: ["Montagem de móveis e bancadas", "Instalação de eletrodomésticos", "Revestimentos e iluminação"],
    icon: "utensils",
  },
  {
    id: "pintura",
    title: "Pintura de Interiores",
    description: "Renovação completa das paredes com tintas de qualidade e acabamento impecável.",
    bullets: [
      "Preparação e tratamento de superfícies",
      "Tintas ecológicas e duradouras",
      "Efeitos decorativos especiais",
    ],
    icon: "paintbrush",
  },
  {
    id: "pavimentos",
    title: "Pavimentos e Revestimentos",
    description: "Colocação profissional de pavimentos flutuantes, cerâmicos e vinílicos.",
    bullets: ["Pavimentos flutuantes e vinílicos", "Azulejos e mosaicos", "Rodapés e acabamentos"],
    icon: "layers",
  },
  {
    id: "tectos",
    title: "Tectos Falsos",
    description: "Instalação de tectos falsos com iluminação embutida e isolamento acústico.",
    bullets: ["Gesso cartonado e pladur", "Iluminação LED integrada", "Isolamento térmico e acústico"],
    icon: "lamp",
  },
]

export const TESTIMONIALS = [
  {
    id: 1,
    name: "João Santos",
    location: "Lisboa",
    text: "Excelente trabalho na remodelação da nossa casa de banho. Equipa profissional, pontual e o resultado ficou impecável. Recomendo vivamente!",
    rating: 5,
  },
  {
    id: 2,
    name: "Maria Ferreira",
    location: "Loures",
    text: "Remodelaram todo o nosso apartamento T3. O prazo foi cumprido e a qualidade dos acabamentos superou as expectativas. Muito satisfeita!",
    rating: 5,
  },
  {
    id: 3,
    name: "António Silva",
    location: "Odivelas",
    text: "A cozinha ficou fantástica! Desde o primeiro contacto até à entrega, tudo correu na perfeição. Empresa séria e de confiança.",
    rating: 5,
  },
  {
    id: 4,
    name: "Ana Rodrigues",
    location: "Moscavide",
    text: "Trabalho impecável na pintura e colocação de pavimento. Deixaram tudo limpo no final. Voltarei a contactar para futuras obras.",
    rating: 5,
  },
]

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Pedido de Orçamento",
    description: "Contacte-nos e descreva o seu projeto. Respondemos em 24 horas.",
  },
  {
    step: 2,
    title: "Visita Técnica",
    description: "Visitamos o local para avaliar e apresentar uma proposta detalhada.",
  },
  {
    step: 3,
    title: "Execução da Obra",
    description: "Realizamos os trabalhos com acompanhamento constante e qualidade.",
  },
  {
    step: 4,
    title: "Entrega e Limpeza",
    description: "Entregamos a obra concluída, limpa e pronta a usar.",
  },
]

export const FAQ_ITEMS = [
  {
    question: "Qual é o prazo médio de uma remodelação?",
    answer:
      "O prazo varia conforme a dimensão e complexidade do projeto. Uma casa de banho pode demorar 2 a 3 semanas, enquanto uma remodelação completa de apartamento pode levar 4 a 8 semanas. Apresentamos sempre um cronograma detalhado na proposta.",
  },
  {
    question: "Como funciona a forma de pagamento?",
    answer:
      "Trabalhamos normalmente com um adiantamento inicial de 30%, pagamentos faseados durante a obra conforme o progresso dos trabalhos, e o restante na conclusão. Emitimos sempre fatura.",
  },
  {
    question: "São necessárias licenças para remodelar?",
    answer:
      "Depende do tipo de obra. Alterações estruturais ou de fachada requerem licença camarária. Remodelações interiores sem alteração de estrutura geralmente não necessitam. Aconselhamos sempre sobre esta questão.",
  },
  {
    question: "Trabalham aos fins de semana?",
    answer:
      "Normalmente trabalhamos de segunda a sexta, das 8h às 18h. Em casos especiais e com acordo prévio, podemos trabalhar aos sábados. Respeitamos sempre as regras de ruído do condomínio.",
  },
  {
    question: "Fazem limpeza após a obra?",
    answer:
      "Sim, a limpeza final está incluída em todos os nossos serviços. Entregamos o espaço pronto a usar, sem entulho nem resíduos de construção.",
  },
  {
    question: "Oferecem garantia dos trabalhos?",
    answer:
      "Sim, todos os nossos trabalhos têm garantia. Os prazos variam conforme o tipo de serviço, sendo apresentados na proposta. Materiais aplicados têm garantia do fabricante.",
  },
]

export const PORTFOLIO_ITEMS = [
  {
    id: 1,
    title: "Apartamento T2 - Expo",
    location: "Parque das Nações, Lisboa",
    type: "apartamento",
    beforeImage: "/old-apartment-interior.png",
    afterImage: "/modern-renovated-apartment-living-room.jpg",
  },
  {
    id: 2,
    title: "Casa de Banho Moderna",
    location: "Alvalade, Lisboa",
    type: "casa-banho",
    beforeImage: "/old-bathroom-before-renovation.png",
    afterImage: "/modern-white-bathroom-renovation.jpg",
  },
  {
    id: 3,
    title: "Cozinha Open Space",
    location: "Benfica, Lisboa",
    type: "cozinha",
    beforeImage: "/old-kitchen-before-renovation.jpg",
    afterImage: "/modern-white-kitchen-renovation.jpg",
  },
  {
    id: 4,
    title: "Remodelação Integral T3",
    location: "Odivelas",
    type: "apartamento",
    beforeImage: "/old-apartment-living-room-before.jpg",
    afterImage: "/renovated-modern-living-room.jpg",
  },
]
