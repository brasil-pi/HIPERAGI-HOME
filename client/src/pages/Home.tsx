import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  ArrowRight,
  CheckCircle2,
  XCircle,
  Brain,
  Shield,
  Lock,
  MessageCircle,
  Menu,
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

/**
 * Design Philosophy: Premium Professional Tech
 * - Tipografia sofisticada com Playfair Display para headlines
 * - Paleta azul profissional + verde de crescimento + dourado de premium
 * - Espaçamento generoso, profundidade com sombras sutis
 * - Foco em implementação e resultados concretos
 * - Seção de mentor destacando autoridade em fintech/IA
 * - Status de mentoria fechada para criar escassez real
 * - Integração WhatsApp para contato direto
 */

const WHATSAPP_NUMBER = "5567981148519";
const WHATSAPP_MESSAGE =
  "Olá! Gostaria de entrar na lista de espera da mentoria HiperAGI. Qual é o próximo passo?";

const sendWhatsAppMessage = () => {
  const encodedMessage = encodeURIComponent(WHATSAPP_MESSAGE);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, "_blank");
};

const handleWaitlistSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const formData = new FormData(e.currentTarget);
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;

  const message = encodeURIComponent(
    `Olá! Gostaria de entrar na lista de espera da mentoria HiperAGI.\n\nMeus dados:\nNome: ${name}\nEmail: ${email}\nWhatsApp: ${phone}`
  );

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
};

// Animação padrão fadeInUp para todas as seções
function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Componente de navegação mobile com Sheet lateral
function MobileNav({ onWaitlist }: { onWaitlist: () => void }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="w-5 h-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[280px]">
        <SheetHeader>
          <SheetTitle>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold">HiperAGI</span>
            </div>
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4 mt-6">
          <a
            href="#problema"
            className="text-foreground hover:text-primary transition font-medium py-3 border-b border-border"
          >
            O Problema
          </a>
          <a
            href="#diferencial"
            className="text-foreground hover:text-primary transition font-medium py-3 border-b border-border"
          >
            Por Que Somos Diferentes
          </a>
          <a
            href="#incluido"
            className="text-foreground hover:text-primary transition font-medium py-3 border-b border-border"
          >
            O Que Está Incluído
          </a>
          <a
            href="#mentor"
            className="text-foreground hover:text-primary transition font-medium py-3 border-b border-border"
          >
            Sobre o Mentor
          </a>
          <a
            href="#faq"
            className="text-foreground hover:text-primary transition font-medium py-3 border-b border-border"
          >
            FAQ
          </a>
          <div className="pt-6">
            <Button
              className="w-full bg-primary hover:bg-primary/90 text-white gap-2"
              onClick={onWaitlist}
            >
              <MessageCircle className="w-4 h-4" />
              Entrar na Lista de Espera
            </Button>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}


const faqItems = [
  {
    q: "Preciso ter conhecimento técnico de IA para participar?",
    a: "Não. Zero código necessário. A mentoria foi desenhada para profissionais que vendem conhecimento — coaches, consultores, especialistas — e não para engenheiros. Se você sabe usar WhatsApp e planilhas, consegue usar o sistema que vamos construir juntos.",
  },
  {
    q: "O que exatamente é um 'segundo cérebro'?",
    a: "É um sistema personalizado que organiza tudo o que você sabe, produz e entrega — conteúdos, processos com clientes, materiais, acompanhamento. Pense nele como um assistente inteligente que conhece profundamente o seu negócio e trabalha por você 24/7. Na prática, usamos ferramentas como Notion, ChatGPT e Make/Zapier integradas de forma inteligente.",
  },
  {
    q: "Em quantas sessões termina a implementação?",
    a: "Entre 4 e 8 sessões ao vivo, dependendo da complexidade do seu negócio. A mentoria só termina quando tudo estiver funcionando e você estiver 100% satisfeito. Não largamos você no meio do caminho.",
  },
  {
    q: "Como funciona a garantia?",
    a: "Simples: se ao final da mentoria o sistema não estiver implementado e funcionando, você não paga. Ou se quiser desistir em até [X dias], devolvemos o investimento integral sem questionamentos. O risco é zero do seu lado.",
  },
  {
    q: "Posso parcelar o investimento?",
    a: "Sim. O investimento é R$3.000 à vista ou em 3x R$1.000 sem juros no cartão. [Confirmar condições exatas com Romário antes de publicar]",
  },
  {
    q: "Quais ferramentas utilizamos na mentoria?",
    a: "Trabalhamos com as ferramentas que já existem ou que fazem mais sentido para o seu negócio: ChatGPT, Manus, Notion, Make ou Zapier, Google Workspace e WhatsApp. Você não precisará aprender a programar nem usar ferramentas complexas.",
  },
  {
    q: "Tenho suporte depois que as sessões terminarem?",
    a: "Sim. Você terá suporte via WhatsApp entre as sessões e acesso vitalício à comunidade HiperAGI, onde você pode tirar dúvidas e se conectar com outros profissionais que estão na mesma jornada.",
  },
  {
    q: "Como entro na lista de espera?",
    a: "É simples: clique em 'Entrar na Lista de Espera', preencha seus dados e você será redirecionado para o nosso WhatsApp. Quando as próximas vagas abrirem, você será um dos primeiros a saber e terá prioridade no processo seletivo.",
  },
];

export default function Home() {
  const [showWaitlistForm, setShowWaitlistForm] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Status Bar — Mentoria Fechada */}
      <div className="bg-accent/10 border-b border-accent/20 py-3">
        <div className="container flex items-center justify-center gap-2 text-sm">
          <Lock className="w-4 h-4 text-accent" />
          <span className="text-accent font-semibold">
            Mentoria temporariamente fechada
          </span>
          <span className="text-muted-foreground">
            — Próximas vagas em breve
          </span>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="font-display text-xl font-bold text-foreground">
              HiperAGI
            </span>
          </div>
          <nav className="hidden md:flex gap-8">
            <a
              href="#problema"
              className="text-sm text-muted-foreground hover:text-foreground transition"
            >
              O Problema
            </a>
            <a
              href="#diferencial"
              className="text-sm text-muted-foreground hover:text-foreground transition"
            >
              Por Que Somos Diferentes
            </a>
            <a
              href="#incluido"
              className="text-sm text-muted-foreground hover:text-foreground transition"
            >
              O Que Está Incluído
            </a>
            <a
              href="#mentor"
              className="text-sm text-muted-foreground hover:text-foreground transition"
            >
              Sobre o Mentor
            </a>
            <a
              href="#faq"
              className="text-sm text-muted-foreground hover:text-foreground transition"
            >
              FAQ
            </a>
          </nav>
          <MobileNav onWaitlist={() => setShowWaitlistForm(true)} />
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white pt-20 pb-32">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <FadeIn className="space-y-4">
              <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground leading-tight">
                Você usa IA, mas não tem um{" "}
                <span className="text-primary">SISTEMA</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Transforme ChatGPT e ferramentas soltas em um segundo cérebro
                automatizado que trabalha para você, 24/7.
              </p>
              {/* Tag de qualificação do público */}
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-semibold px-4 py-2 rounded-full border border-primary/20">
                Para coaches, consultores e especialistas
              </div>
            </FadeIn>

            <FadeIn delay={0.15} className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white gap-2 px-8"
                onClick={() => setShowWaitlistForm(true)}
              >
                Entrar na Lista de Espera
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2"
                onClick={sendWhatsAppMessage}
              >
                <MessageCircle className="w-4 h-4" />
                Falar no WhatsApp
              </Button>
            </FadeIn>

            <FadeIn delay={0.25} className="flex gap-8 text-sm">
              <div>
                <div className="font-semibold text-foreground">100%</div>
                <div className="text-muted-foreground">Implementação Prática</div>
              </div>
              <div>
                <div className="font-semibold text-foreground">4 a 8</div>
                <div className="text-muted-foreground">Sessões até Pronto</div>
              </div>
              <div>
                <div className="font-semibold text-foreground">R$3.000</div>
                <div className="text-muted-foreground">Investimento Único</div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-3xl" />
            <picture>
              <source srcSet="/images/hero-premium-capa.webp" type="image/webp" />
              <img
                src="/images/hero-premium-capa.png"
                alt="Sistema de IA para profissionais"
                width={1200}
                height={670}
                className="relative w-full rounded-2xl shadow-2xl"
              />
            </picture>
          </FadeIn>
        </div>

        {/* Waitlist Form Modal */}
        {showWaitlistForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-md p-8">
              <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                Entre na Lista de Espera
              </h3>
              <form onSubmit={handleWaitlistSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Nome completo
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="seu@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    WhatsApp
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="+55 67 98114-8519"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <Button
                    type="submit"
                    className="flex-1 bg-primary hover:bg-primary/90 text-white gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Enviar via WhatsApp
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowWaitlistForm(false)}
                    className="flex-1"
                  >
                    Cancelar
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}
      </section>

      {/* Strip de Ferramentas — Prova Social Visual */}
      <section className="py-10 bg-white border-y border-border">
        <div className="container">
          <FadeIn>
            <p className="text-center text-sm text-muted-foreground mb-6 font-medium uppercase tracking-wider">
              Integrado com as ferramentas que você já usa
            </p>
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
              {[
                "ChatGPT",
                "Manus",
                "Notion",
                "Make",
                "WhatsApp",
                "Google Workspace",
              ].map((tool) => (
                <div
                  key={tool}
                  className="px-5 py-2.5 bg-muted/50 rounded-full text-sm font-semibold text-muted-foreground border border-border hover:border-primary/30 hover:text-foreground transition"
                >
                  {tool}
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Problema Section */}
      <section id="problema" className="py-20 bg-white">
        <div className="container">
          <FadeIn className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Você reconhece algum desses?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Esses são os sintomas que profissionais alto-ticket sentem todos os
              dias
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Uso ChatGPT mas sei que tem muito mais potencial",
              "Tenho informação demais, não consigo organizar",
              "Perco horas com tarefas que poderiam ser automatizadas",
              "Meus alunos/clientes não fazem as tarefas, eu acabo fazendo",
              "Quero aplicar IA no meu negócio mas não sei por onde começar",
              "Tenho 5 ferramentas diferentes e nenhuma conversa com a outra",
            ].map((item, idx) => (
              <FadeIn key={idx} delay={idx * 0.05}>
                <Card className="p-6 border border-border hover:shadow-lg transition">
                  <div className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                    </div>
                    <p className="text-foreground">{item}</p>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Diferencial Section */}
      <section
        id="diferencial"
        className="py-20 bg-gradient-to-b from-white to-blue-50"
      >
        <div className="container">
          <FadeIn className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Não é um curso. Não é consultoria. É implementação.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Você sai com tudo funcionando, não com um PDF de recomendações
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: XCircle,
                title: "Cursos Genéricos",
                items: ["Prompts do ChatGPT", "Teoria sem prática", "Você fica com dúvidas"],
                isOurs: false,
              },
              {
                icon: XCircle,
                title: "Consultoria Cara",
                items: ["Só diagnóstico", "Sem implementação", "Você fica sozinho"],
                isOurs: false,
              },
              {
                icon: CheckCircle2,
                title: "Nossa Mentoria",
                items: ["Fazemos JUNTO", "Sistema funcionando", "Você sai pronto"],
                isOurs: true,
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <FadeIn key={idx} delay={idx * 0.1}>
                  <Card
                    className={`p-8 border-2 transition h-full ${
                      item.isOurs
                        ? "border-primary bg-primary/5 shadow-lg"
                        : "border-border bg-white"
                    }`}
                  >
                    <Icon
                      className={`w-8 h-8 mb-4 ${
                        item.isOurs ? "text-primary" : "text-red-400"
                      }`}
                    />
                    <h3 className="font-semibold text-lg text-foreground mb-4">
                      {item.title}
                    </h3>
                    <ul className="space-y-2">
                      {item.items.map((line, i) => (
                        <li key={i} className="text-sm text-muted-foreground">
                          {item.isOurs ? "✓" : "•"} {line}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Para Quem É Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <FadeIn className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Essa mentoria é para você?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Somos seletivos porque queremos garantir o resultado de quem entra
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* É pra você */}
            <FadeIn>
              <Card className="p-8 border-2 border-secondary/30 bg-secondary/5 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0" />
                  <h3 className="font-semibold text-lg text-foreground">
                    É para você se...
                  </h3>
                </div>
                <ul className="space-y-4">
                  {[
                    "Você é coach, consultor ou mentor e vende conhecimento",
                    "Você é criador de conteúdo ou especialista com audiência",
                    "Você quer escalar sem contratar mais pessoas",
                    "Você já tem um negócio estruturado e quer usar IA de verdade",
                    "Você quer um sistema funcionando, não mais teoria",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-foreground">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </FadeIn>

            {/* Não é pra você */}
            <FadeIn delay={0.1}>
              <Card className="p-8 border-2 border-red-200 bg-red-50/50 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <XCircle className="w-6 h-6 text-red-400 flex-shrink-0" />
                  <h3 className="font-semibold text-lg text-foreground">
                    Não é para você se...
                  </h3>
                </div>
                <ul className="space-y-4">
                  {[
                    "Você está começando do zero e ainda não tem negócio",
                    "Você quer aprender IA só por curiosidade, sem aplicar",
                    "Você busca apenas teoria e certificados",
                    "Você não está disposto a implementar junto com o mentor",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-foreground">
                      <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Incluído Section */}
      <section
        id="incluido"
        className="py-20 bg-gradient-to-b from-white to-blue-50"
      >
        <div className="container">
          <FadeIn className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              O que você recebe
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tudo que você precisa para ter um segundo cérebro funcionando
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              "Mapeamento completo do seu negócio e processos",
              "Segundo cérebro CUSTOMIZADO para sua realidade",
              "Automações com IA implementadas e rodando",
              "Integração com suas ferramentas atuais",
              "Análise de perfil (Big Five + Core Concepts)",
              "Suporte via WhatsApp entre sessões",
              "Acesso vitalício à comunidade HiperAGI",
              "Materiais e templates customizados",
            ].map((item, idx) => (
              <FadeIn key={idx} delay={idx * 0.04}>
                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
                  <p className="text-foreground">{item}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Mentor Section */}
      <section id="mentor" className="py-20 bg-white">
        <div className="container">
          <FadeIn className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Sobre o Mentor
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Quem está por trás dessa mentoria
            </p>
          </FadeIn>

          <Card className="max-w-4xl mx-auto p-12 border-2 border-primary/20 bg-gradient-to-br from-white to-primary/5">
            <div className="grid md:grid-cols-3 gap-12 items-start">
              {/* Foto */}
              <div className="flex justify-center">
                <img
                  src="/images/romario-mentor.png"
                  alt="Romário Santos — Mentor HiperAGI"
                  width={256}
                  height={320}
                  loading="lazy"
                  className="w-64 h-auto rounded-xl shadow-xl object-cover"
                />
              </div>

              {/* Experiência */}
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h3 className="font-display text-3xl font-bold text-foreground mb-2">
                    Romário Santos Carnero
                  </h3>
                  <p className="text-lg text-primary font-semibold">
                    Especialista em IA Aplicada + Fintech
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <div className="text-3xl font-bold text-primary">
                      R$2 Bilhões
                    </div>
                    <p className="text-muted-foreground">
                      Transacionados em sistemas complexos
                    </p>
                  </div>

                  <div className="border-l-4 border-secondary pl-4">
                    <div className="font-semibold text-foreground">
                      Criador de Instituição de Pagamento
                    </div>
                    <p className="text-muted-foreground">
                      Vinculada ao Banco Central
                    </p>
                  </div>

                  <div className="border-l-4 border-accent pl-4">
                    <div className="font-semibold text-foreground">
                      Ex-Co-fundador e Diretor de Tecnologia
                    </div>
                    <p className="text-muted-foreground">
                      Owempay (Fintech de pagamentos)
                    </p>
                  </div>
                </div>

                {/* Bio Story — Por que IA */}
                <div className="space-y-4 pt-2">
                  <p className="text-foreground leading-relaxed">
                    Com mais de uma década na intersecção de tecnologia, IA e
                    sistemas financeiros de alta complexidade, Romário viveu na
                    pele o desafio de fazer mais com menos. Gerenciar R$2 bilhões
                    em transações com time enxuto só foi possível porque ele
                    apostou cedo em sistemas e automação — antes da IA virar moda.
                  </p>
                  <p className="text-foreground leading-relaxed">
                    Hoje, ele usa esse mesmo método para transformar o negócio de
                    coaches e consultores. Não é teoria de livro: é a mesma lógica
                    que sustentou uma fintech regulada pelo Banco Central, adaptada
                    para quem vende conhecimento.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <div className="px-4 py-2 bg-primary/10 rounded-lg text-sm font-semibold text-primary">
                    IA Aplicada
                  </div>
                  <div className="px-4 py-2 bg-secondary/10 rounded-lg text-sm font-semibold text-secondary">
                    Fintech
                  </div>
                  <div className="px-4 py-2 bg-accent/10 rounded-lg text-sm font-semibold text-accent">
                    Automação
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Prova Social — Cases Reais */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="container">
          <FadeIn className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Implementações Reais
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              O método foi testado primeiro em mim. Depois nos clientes.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

            {/* Case 1 — Romário */}
            <FadeIn>
              <Card className="p-8 border-2 border-primary/20 bg-gradient-to-br from-white to-primary/5 h-full flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src="/images/romario-mentor.png"
                    alt="Romário Santos"
                    width={64}
                    height={64}
                    loading="lazy"
                    className="w-16 h-16 rounded-full object-cover object-top border-2 border-primary/20"
                  />
                  <div>
                    <div className="font-bold text-foreground">Romário Santos</div>
                    <div className="text-sm text-primary font-semibold">Criador do método HiperAGI</div>
                  </div>
                </div>

                <div className="bg-primary/5 rounded-lg px-4 py-3 mb-6 border-l-4 border-primary">
                  <p className="text-sm font-semibold text-primary">
                    "Fui o primeiro a ser implementado. Só ensinei depois que funcionou em mim."
                  </p>
                </div>

                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                  Antes de aplicar em clientes, usei a IA para me entender melhor
                  como profissional e tomador de decisões — e o resultado mudou
                  completamente como opero.
                </p>

                <ul className="space-y-3 flex-1">
                  {[
                    "Mapeou pontos falhos de personalidade com IA (Big Five aplicado ao negócio)",
                    "Identificou padrões de comportamento e axiomas de decisão recorrentes",
                    "Criou seu próprio clone mental — projetos internos mapeados e organizados",
                    "Construiu o sistema que virou a base do método HiperAGI",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-foreground">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </FadeIn>

            {/* Case 2 — Mentora Pilar */}
            <FadeIn delay={0.1}>
              <Card className="p-8 border-2 border-secondary/30 bg-gradient-to-br from-white to-secondary/5 h-full flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  {/* Romário: adicionar /images/pilar.jpg quando tiver a foto dela */}
                  <img
                    src="/images/pilar.jpg"
                    alt="Mentora Pilar"
                    width={64}
                    height={64}
                    loading="lazy"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = "none";
                      const fallback = target.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = "flex";
                    }}
                    className="w-16 h-16 rounded-full object-cover border-2 border-secondary/20"
                  />
                  <div
                    className="w-16 h-16 rounded-full bg-secondary/20 items-center justify-center flex-shrink-0 border-2 border-secondary/20"
                    style={{ display: "none" }}
                  >
                    <span className="text-secondary font-bold text-xl">P</span>
                  </div>
                  <div>
                    <div className="font-bold text-foreground">Mentora Pilar</div>
                    <div className="text-sm text-secondary font-semibold">Coach | 33k seguidores no Instagram</div>
                  </div>
                </div>

                <div className="bg-secondary/10 rounded-lg px-4 py-3 mb-6 border-l-4 border-secondary">
                  <p className="text-sm font-semibold text-secondary">
                    "Agora consigo focar no que realmente importa: ensinar. O sistema cuida do resto."
                  </p>
                </div>

                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                  Pilar vendia mentorias mas ficava sobrecarregada fazendo o trabalho
                  dos alunos. Depois da implementação, montou uma operação completa
                  com IA do zero.
                </p>

                <ul className="space-y-3 flex-1">
                  {[
                    "Estruturou o time comercial inteiro com processos automatizados por IA",
                    "Planejou o ano completo de produtos, lançamentos e conteúdo",
                    "Aprendeu a usar agentes autônomos para comandar sua equipe",
                    "Passa a planejar e entregar mentorias com seu segundo cérebro",
                    "15h economizadas por semana | 5x mais conteúdo produzido",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-foreground">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </FadeIn>

          </div>
        </div>
      </section>

      {/* Processo Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <FadeIn className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Como funciona
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Um processo simples que leva você de "não sei por onde começar"
              para "tudo funcionando"
            </p>
          </FadeIn>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {[
                {
                  number: "1",
                  title: "Call Demonstrativa",
                  description:
                    "Sem compromisso, mostramos o que é possível para seu negócio",
                },
                {
                  number: "2",
                  title: "Demonstração ao Vivo",
                  description:
                    "Com exemplo REAL do seu negócio, mostramos a transformação possível",
                },
                {
                  number: "3",
                  title: "Identificação de Gaps",
                  description:
                    "Mapeamos onde IA pode multiplicar seu resultado",
                },
                {
                  number: "4",
                  title: "Proposta Customizada",
                  description:
                    "Estrutura específica para você, não genérica",
                },
                {
                  number: "5",
                  title: "Implementação",
                  description:
                    "4 a 8 sessões ao vivo até tudo estar funcionando e você estar 100% satisfeito",
                },
              ].map((step, idx) => (
                <FadeIn key={idx} delay={idx * 0.08}>
                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 font-bold text-lg">
                      {step.number}
                    </div>
                    <div className="flex-1 pt-1">
                      <h3 className="font-semibold text-lg text-foreground mb-2">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="container">
          <FadeIn className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Investimento
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tudo incluído, sem surpresas, com garantia total
            </p>
          </FadeIn>

          <FadeIn>
            <Card className="max-w-2xl mx-auto p-12 border-2 border-primary/30 bg-gradient-to-br from-white to-primary/5 shadow-xl">
              <div className="text-center mb-8">
                <div className="text-5xl font-bold text-primary mb-2">
                  R$3.000
                </div>
                <div className="text-lg text-muted-foreground">
                  Investimento Único
                </div>
                <div className="mt-3 text-sm text-muted-foreground bg-muted/50 inline-block px-4 py-1.5 rounded-full">
                  ou 3x R$1.000 sem juros{" "}
                  <span className="text-xs">[confirmar com Romário]</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {[
                  "4 a 8 sessões ao vivo até tudo funcionar",
                  "Mapeamento completo do seu negócio e processos",
                  "Segundo cérebro CUSTOMIZADO para sua realidade",
                  "Automações com IA implementadas e rodando",
                  "Suporte WhatsApp entre sessões",
                  "Acesso vitalício à comunidade HiperAGI",
                  "Materiais e templates customizados",
                  "Garantia: satisfação 100% ou devolução integral",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-foreground">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>

              <Button
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-white gap-2 text-base py-6"
                onClick={() => setShowWaitlistForm(true)}
              >
                Entrar na Lista de Espera
                <ArrowRight className="w-5 h-5" />
              </Button>

              <p className="text-center text-xs text-muted-foreground mt-4">
                Mentoria temporariamente fechada — vagas limitadas na reabertura
              </p>
            </Card>
          </FadeIn>
        </div>
      </section>

      {/* Garantia Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <FadeIn>
            <Card className="max-w-3xl mx-auto p-12 border-2 border-secondary/30 bg-gradient-to-br from-white to-secondary/5">
              <div className="flex gap-4 items-start mb-6">
                <Shield className="w-8 h-8 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                    Risco Zero
                  </h3>
                  <div className="space-y-3 text-foreground">
                    <p>✓ Satisfação 100% ou devolução integral</p>
                    <p>✓ Se não implementarmos, não paga</p>
                    <p>✓ Resposta em até 24h via WhatsApp</p>
                  </div>
                </div>
              </div>
            </Card>
          </FadeIn>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="py-20 bg-gradient-to-b from-white to-blue-50"
      >
        <div className="container">
          <FadeIn className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tudo que você precisa saber antes de entrar na lista de espera
            </p>
          </FadeIn>

          <FadeIn>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                {faqItems.map((item, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`}>
                    <AccordionTrigger className="text-base font-medium text-foreground text-left">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA Final Section */}
      <section className="py-24 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
        <div className="container text-center">
          <FadeIn>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Pronto para ter um sistema de IA que trabalha por você?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Entre na lista de espera agora e seja o primeiro a saber quando as
              vagas abrirem.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white gap-2 px-8"
                onClick={() => setShowWaitlistForm(true)}
              >
                Entrar na Lista de Espera
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-8 gap-2"
                onClick={sendWhatsAppMessage}
              >
                <MessageCircle className="w-4 h-4" />
                Falar no WhatsApp
              </Button>
            </div>

            <p className="text-sm text-muted-foreground mt-8">
              Sem spam, sem pressão. Quando as vagas abrirem, você será
              contatado primeiro.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5" />
                </div>
                <span className="font-display font-bold">HiperAGI</span>
              </div>
              <p className="text-sm text-white/70">
                Transformando profissionais em especialistas de IA aplicada.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Produto</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Mentoria
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Comunidade
                  </a>
                </li>
                <li className="text-white/40">Curso (em breve)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Sobre</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li>
                  <a href="#mentor" className="hover:text-white transition">
                    Quem Somos
                  </a>
                </li>
                <li className="text-white/40">Blog (em breve)</li>
                <li>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                  >
                    Contato
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li className="text-white/40">Privacidade (em breve)</li>
                <li className="text-white/40">Termos (em breve)</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-sm text-white/50">
            <p>© 2026 HiperAGI. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
