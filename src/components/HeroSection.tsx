import { Button } from "@/components/ui/button";
import { Phone, ArrowRight, Shield, Zap, Users } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-hero overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-secondary/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-secondary/10 rounded-full" />
      </div>

      <div className="container mx-auto px-4 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-200px)]">
          {/* Content */}
          <div className="text-primary-foreground">
            <div className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm border border-secondary/30 rounded-full px-4 py-2 mb-6 animate-fade-up">
              <Shield className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-secondary">De Minas Gerais para todo o Brasil</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
              Inteligência e Tecnologia para{" "}
              <span className="text-secondary">Transformar Negócios</span>
            </h1>

            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed mb-8 max-w-xl animate-fade-up" style={{ animationDelay: "0.2s" }}>
              Consultoria empresarial, sistemas corporativos e automação comercial. 
              Estruturamos, organizamos e sustentamos sua operação com eficiência, 
              segurança e previsibilidade.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <Button variant="hero" size="xl" asChild>
                <a
                  href="https://wa.me/553231980374"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Fale com um Especialista
                </a>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a href="#servicos" className="flex items-center gap-2">
                  Conheça Nossos Serviços
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Stats/Features */}
          <div className="grid grid-cols-1 gap-6 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <div className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-2xl p-6 hover:bg-primary-foreground/15 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-7 h-7 text-secondary" />
                </div>
                <div>
                  <h3 className="text-primary-foreground font-heading font-bold text-lg mb-2">
                    Certificado Digital
                  </h3>
                  <p className="text-primary-foreground/70 text-sm">
                    Segurança jurídica e conformidade legal para suas operações digitais
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-2xl p-6 hover:bg-primary-foreground/15 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-7 h-7 text-secondary" />
                </div>
                <div>
                  <h3 className="text-primary-foreground font-heading font-bold text-lg mb-2">
                    Automação Comercial
                  </h3>
                  <p className="text-primary-foreground/70 text-sm">
                    Processos automatizados para maior produtividade e eficiência
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-2xl p-6 hover:bg-primary-foreground/15 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <Users className="w-7 h-7 text-secondary" />
                </div>
                <div>
                  <h3 className="text-primary-foreground font-heading font-bold text-lg mb-2">
                    Consultoria Especializada
                  </h3>
                  <p className="text-primary-foreground/70 text-sm">
                    Parceria de negócios com visão estratégica e execução consistente
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-secondary rounded-full animate-pulse-slow" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
