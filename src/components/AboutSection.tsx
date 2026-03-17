import { Target, Eye, Heart, CheckCircle } from "lucide-react";
import logoWisa from "@/assets/logo-wisa.png";

const AboutSection = () => {
  const values = [
    { label: "Clareza", description: "Comunicação objetiva e expectativas alinhadas" },
    { label: "Responsabilidade", description: "Compromisso com aquilo que é entregue" },
    { label: "Excelência Técnica", description: "Domínio dos sistemas e soluções ofertadas" },
    { label: "Ética", description: "Atuação transparente e responsável" },
    { label: "Parceria", description: "Relacionamento contínuo e colaborativo" },
  ];

  return (
    <section id="sobre" className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
              Quem Somos
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Parceiros de Negócios, <br />
              <span className="text-primary">Não Fornecedores Pontuais</span>
            </h2>
            
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              A Wisa Consultoria e Sistemas é uma empresa especializada em consultoria 
              empresarial e tecnológica, sistemas corporativos e automação comercial, 
              atuando de forma integrada para estruturar, organizar e sustentar operações 
              empresariais com eficiência, segurança e previsibilidade.
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Nossa essência está na capacidade de traduzir necessidades empresariais em 
              soluções práticas, conectando <strong className="text-foreground">visão estratégica</strong>, 
              {" "}<strong className="text-foreground">tecnologia aplicada</strong> e{" "}
              <strong className="text-foreground">execução técnica consistente</strong>.
            </p>

            {/* Mission, Vision, Purpose */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-card rounded-xl p-5 shadow-soft border border-border">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-heading font-bold text-foreground mb-1">Missão</h4>
                <p className="text-sm text-muted-foreground">
                  Estruturar processos e sistemas com soluções que fazem sentido
                </p>
              </div>

              <div className="bg-card rounded-xl p-5 shadow-soft border border-border">
                <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center mb-3">
                  <Eye className="w-5 h-5 text-secondary" />
                </div>
                <h4 className="font-heading font-bold text-foreground mb-1">Visão</h4>
                <p className="text-sm text-muted-foreground">
                  Ser referência em consultoria e sistemas empresariais
                </p>
              </div>

              <div className="bg-card rounded-xl p-5 shadow-soft border border-border">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <Heart className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-heading font-bold text-foreground mb-1">Propósito</h4>
                <p className="text-sm text-muted-foreground">
                  Promover clareza e eficiência através da tecnologia
                </p>
              </div>
            </div>
          </div>

          {/* Values Card */}
          <div className="relative">
            <div className="bg-card rounded-3xl p-8 shadow-strong border border-border">
              <div className="flex items-center gap-4 mb-8">
                <img src={logoWisa} alt="Wisa" className="h-12" />
                <div>
                  <h3 className="font-heading font-bold text-xl text-foreground">Nossos Valores</h3>
                  <p className="text-muted-foreground text-sm">O que nos guia todos os dias</p>
                </div>
              </div>

              <div className="space-y-4">
                {values.map((value, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-heading font-semibold text-foreground">{value.label}</h4>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-secondary/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
