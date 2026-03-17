import { Search, FileText, Settings, Headphones } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Diagnóstico",
    description: "Análise detalhada do seu negócio, processos e necessidades tecnológicas para entender o contexto, porte e maturidade da empresa.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Planejamento",
    description: "Mapeamento de processos e definição de soluções personalizadas que façam sentido no dia a dia empresarial.",
  },
  {
    number: "03",
    icon: Settings,
    title: "Execução",
    description: "Implantação técnica, configuração de sistemas, automação e treinamento da equipe com acompanhamento consultivo.",
  },
  {
    number: "04",
    icon: Headphones,
    title: "Suporte Contínuo",
    description: "Acompanhamento pós-implantação, suporte técnico e evolução constante para garantir o melhor aproveitamento.",
  },
];

const HowWeWorkSection = () => {
  return (
    <section id="como-atuamos" className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
            Metodologia
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Como <span className="text-primary">Atuamos</span>
          </h2>
          <p className="text-muted-foreground text-lg">
           Nosso atendimento é consultivo, estratégico e orientado à solução. 
           Analisamos cada contexto para indicar o caminho mais eficiente, 
           atuando com flexibilidade técnica, responsabilidade e suporte contínuo, 
           sempre focados no resultado real do cliente.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-card rounded-2xl p-8 shadow-soft border border-border hover:shadow-medium transition-all duration-300 group"
            >
              {/* Number */}
              <span className="absolute top-6 right-6 text-5xl font-heading font-bold text-muted/50 group-hover:text-secondary/30 transition-colors">
                {step.number}
              </span>

              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <step.icon className="w-7 h-7 text-primary" />
              </div>

              {/* Content */}
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground">
                {step.description}
              </p>

              {/* Connector Line (hidden on last item and mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>

        {/* Differentiator */}
        <div className="mt-16 bg-gradient-hero rounded-3xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-heading font-bold text-primary-foreground mb-4">
            Nosso Diferencial
          </h3>
          <p className="text-primary-foreground/80 text-lg max-w-3xl mx-auto">
            A integração entre <strong className="text-secondary">consultoria</strong>,{" "}
            <strong className="text-secondary">tecnologia</strong> e{" "}
            <strong className="text-secondary">execução</strong>. A empresa não entrega soluções 
            isoladas, mas constrói estruturas funcionais, acompanhadas de suporte, orientação 
            e responsabilidade técnica.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowWeWorkSection;
