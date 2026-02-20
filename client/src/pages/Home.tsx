import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Zap, Brain, Users, Shield, Lock, MessageCircle } from "lucide-react";
import { useState } from "react";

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
const WHATSAPP_MESSAGE = "Olá! Gostaria de entrar na lista de espera da mentoria HiperAGI. Qual é o próximo passo?";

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

export default function Home() {
  const [showWaitlistForm, setShowWaitlistForm] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Status Bar - Mentoria Fechada */}
      <div className="bg-accent/10 border-b border-accent/20 py-3">
        <div className="container flex items-center justify-center gap-2 text-sm">
          <Lock className="w-4 h-4 text-accent" />
          <span className="text-accent font-semibold">Mentoria temporariamente fechada</span>
          <span className="text-muted-foreground">Próximas vagas em Fevereiro</span>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="font-display text-xl font-bold text-foreground">HiperAGI</span>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#problema" className="text-sm text-muted-foreground hover:text-foreground transition">
              O Problema
            </a>
            <a href="#diferencial" className="text-sm text-muted-foreground hover:text-foreground transition">
              Por Que Somos Diferentes
            </a>
            <a href="#incluido" className="text-sm text-muted-foreground hover:text-foreground transition">
              O Que Está Incluído
            </a>
            <a href="#mentor" className="text-sm text-muted-foreground hover:text-foreground transition">
              Sobre o Mentor
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white pt-20 pb-32">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground leading-tight">
                Você usa IA, mas não tem um <span className="text-primary">SISTEMA</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Transforme ChatGPT e ferramentas soltas em um segundo cérebro automatizado que trabalha para você, 24/7.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                disabled 
                className="bg-accent hover:bg-accent/90 text-white gap-2 opacity-70"
              >
                <Lock className="w-4 h-4" />
                Mentoria Fechada
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => setShowWaitlistForm(!showWaitlistForm)}
              >
                Entrar na Lista de Espera
              </Button>
            </div>

            <div className="flex gap-8 text-sm">
              <div>
                <div className="font-semibold text-foreground">100%</div>
                <div className="text-muted-foreground">Implementação Prática</div>
              </div>
              <div>
                <div className="font-semibold text-foreground">4 a X</div>
                <div className="text-muted-foreground">Mentorias até Pronto</div>
              </div>
              <div>
                <div className="font-semibold text-foreground">R$3.000</div>
                <div className="text-muted-foreground">Investimento Único</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-3xl" />
            <img
              src="/images/hero-premium-capa.png"
              alt="Advanced AI technology workspace"
              className="relative w-full rounded-2xl shadow-2xl"
            />
          </div>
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

      {/* Problema Section */}
      <section id="problema" className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Você reconhece algum desses?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Esses são os sintomas que profissionais alto-ticket sentem todos os dias
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Uso ChatGPT mas sei que tem muito mais potencial",
              "Tenho informação demais, não consigo organizar",
              "Perco horas com tarefas que poderiam ser automatizadas",
              "Meus alunos/clientes não fazem as tarefas, eu acabo fazendo",
              "Quero aplicar IA no meu negócio mas não sei por onde começar",
              "Tenho 5 ferramentas diferentes e nenhuma conversa com a outra"
            ].map((item, idx) => (
              <Card key={idx} className="p-6 border border-border hover:shadow-lg transition">
                <div className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                  </div>
                  <p className="text-foreground">{item}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Diferencial Section */}
      <section id="diferencial" className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Não é um curso. Não é consultoria. É implementação.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Você sai com tudo funcionando, não com um PDF de recomendações
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Cursos Genéricos",
                items: ["Prompts do ChatGPT", "Teoria sem prática", "Você fica com dúvidas"]
              },
              {
                icon: Users,
                title: "Consultoria Cara",
                items: ["Só diagnóstico", "Sem implementação", "Você fica sozinho"]
              },
              {
                icon: CheckCircle2,
                title: "Nossa Mentoria",
                items: ["Fazemos JUNTO", "Sistema funcionando", "Você sai pronto"]
              }
            ].map((item, idx) => {
              const Icon = item.icon;
              const isOurs = idx === 2;
              return (
                <Card
                  key={idx}
                  className={`p-8 border-2 transition ${
                    isOurs
                      ? "border-primary bg-primary/5 shadow-lg"
                      : "border-border bg-white"
                  }`}
                >
                  <Icon className={`w-8 h-8 mb-4 ${isOurs ? "text-primary" : "text-muted-foreground"}`} />
                  <h3 className="font-semibold text-lg text-foreground mb-4">{item.title}</h3>
                  <ul className="space-y-2">
                    {item.items.map((line, i) => (
                      <li key={i} className="text-sm text-muted-foreground">
                        {isOurs ? "✓" : "•"} {line}
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Incluído Section */}
      <section id="incluido" className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              O que você recebe
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tudo que você precisa para ter um segundo cérebro funcionando
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              "Mapeamento completo do seu negócio e processos",
              "Segundo cérebro CUSTOMIZADO para sua realidade",
              "Automações com IA implementadas e rodando",
              "Integração com suas ferramentas atuais",
              "Análise de perfil (Big Five + Core Concepts)",
              "Suporte via WhatsApp entre sessões",
              "Acesso vitalício à comunidade HiperAGI",
              "Materiais e templates customizados"
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
                <p className="text-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentor Section */}
      <section id="mentor" className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Sobre o Mentor
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Quem está por trás dessa mentoria
            </p>
          </div>

          <Card className="max-w-4xl mx-auto p-12 border-2 border-primary/20 bg-gradient-to-br from-white to-primary/5">
            <div className="grid md:grid-cols-3 gap-12 items-center">
              {/* Foto */}
              <div className="flex justify-center">
                <img
                  src="/images/romario-mentor.png"
                  alt="Romário - Mentor HiperAGI"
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
                    Especialista em IA + Fintech
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <div className="text-3xl font-bold text-primary">R$2 Bilhões</div>
                    <p className="text-muted-foreground">Transacionados em sistemas complexos</p>
                  </div>

                  <div className="border-l-4 border-secondary pl-4">
                    <div className="font-semibold text-foreground">Criador de Instituição de Pagamento</div>
                    <p className="text-muted-foreground">Vinculada ao Banco Central</p>
                  </div>

                  <div className="border-l-4 border-accent pl-4">
                    <div className="font-semibold text-foreground">Foi Co-fundador e Diretor de Tecnologia</div>
                    <p className="text-muted-foreground">Owempay (Fintech de pagamentos)</p>
                  </div>
                </div>

                <p className="text-foreground leading-relaxed pt-4">
                  Com mais de uma década trabalhando na intersecção de tecnologia, IA e sistemas financeiros complexos, Romário traz expertise real de implementação. Não é teoria: é prática consolidada em ambientes de alta complexidade e regulação.
                </p>

                <div className="flex gap-3 pt-4">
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

      {/* Prova Social Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Resultado Real
            </h2>
            <p className="text-lg text-muted-foreground">Mentora Pilar - 33k seguidores</p>
          </div>

          <Card className="max-w-3xl mx-auto p-12 border-2 border-primary/20 bg-gradient-to-br from-white to-primary/5">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">33k</div>
                <p className="text-sm text-muted-foreground">Seguidores Instagram</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">15h</div>
                <p className="text-sm text-muted-foreground">Economizadas por semana</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">5x</div>
                <p className="text-sm text-muted-foreground">Mais conteúdo produzido</p>
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <p className="text-lg text-foreground mb-4">
                <span className="font-semibold">"Problema:"</span> Vende mentorias mas alunos não fazem tarefas. Ela acaba fazendo por eles.
              </p>
              <p className="text-lg text-foreground mb-4">
                <span className="font-semibold">"Solução:"</span> Estruturou segundo cérebro + automação com Manus. Agora os alunos têm um sistema claro.
              </p>
              <p className="text-lg text-foreground italic text-primary">
                "Agora consigo focar no que realmente importa: ensinar. O sistema cuida do resto."
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Processo Section */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Como funciona
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Um processo simples que leva você de "não sei por onde começar" para "tudo funcionando"
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {[
                {
                  number: "1",
                  title: "Call Demonstrativa",
                  description: "Sem compromisso, mostramos o que é possível para seu negócio"
                },
                {
                  number: "2",
                  title: "Demonstração ao Vivo",
                  description: "Com exemplo REAL do seu negócio, mostramos a transformação possível"
                },
                {
                  number: "3",
                  title: "Identificação de Gaps",
                  description: "Mapeamos onde IA pode multiplicar seu resultado"
                },
                {
                  number: "4",
                  title: "Proposta Customizada",
                  description: "Estrutura específica para você, não genérica"
                },
                {
                  number: "5",
                  title: "Implementação",
                  description: "4 a X mentorias até tudo estar funcionando e você estar 100% satisfeito"
                }
              ].map((step, idx) => (
                <div key={idx} className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 font-bold text-lg">
                    {step.number}
                  </div>
                  <div className="flex-1 pt-1">
                    <h3 className="font-semibold text-lg text-foreground mb-2">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Garantia Section */}
      <section className="py-20 bg-white">
        <div className="container">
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
        </div>
      </section>

      {/* CTA Final Section */}
      <section className="py-24 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
        <div className="container text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Interessado em ser mentorado?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Mentoria temporariamente fechada. Próximas vagas em Fevereiro.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white gap-2 px-8"
              onClick={() => setShowWaitlistForm(!showWaitlistForm)}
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
              Enviar Mensagem via WhatsApp
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mt-8">
            Sem spam, sem pressão. Quando as vagas abrirem, você será contatado primeiro.
          </p>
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
                <li><a href="#" className="hover:text-white transition">Mentoria</a></li>
                <li><a href="#" className="hover:text-white transition">Comunidade</a></li>
                <li><a href="#" className="hover:text-white transition">Curso</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Sobre</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#mentor" className="hover:text-white transition">Quem Somos</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Contato</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition">Termos</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-sm text-white/50">
            <p>© 2025 HiperAGI. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
