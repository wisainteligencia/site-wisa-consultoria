import { Shield, Users, Monitor, Zap, Wrench, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Shield,
    title: "Certificado Digital",
    description: "Segurança, autenticidade e validade jurídica para suas operações digitais.",
    benefits: ["Segurança jurídica", "Agilidade operacional", "Conformidade legal", "Orientação consultiva"],
    highlight: true,
  },
  {
    icon: Users,
    title: "Consultoria Empresarial e Tecnológica",
    description: "Análise, estruturação e orientação da operação, conectando estratégia, processos e tecnologia.",
    benefits: ["Operação organizada", "Processos claros", "Decisões assertivas", "Melhor desempenho"],
    highlight: false,
  },
  {
    icon: Monitor,
    title: "Sistemas Corporativos",
    description: "Implantação, configuração, suporte e uso eficiente de sistemas empresariais.",
    benefits: ["Sistemas bem configurados", "Integração completa", "Treinamento incluso", "Suporte contínuo"],
    highlight: false,
  },
  {
    icon: Zap,
    title: "Automação Comercial",
    description: "Automatização de rotinas comerciais e administrativas, integrando sistemas e equipamentos.",
    benefits: ["Agilidade", "Padronização", "Eficiência operacional", "Redução de erros"],
    highlight: false,
  },
  {
    icon: Wrench,
    title: "Equipamentos e Manutenção",
    description: "Infraestrutura tecnológica adequada e suporte técnico confiável para sua operação.",
    benefits: ["Venda orientada", "Manutenção preventiva", "Suporte técnico", "Qualidade garantida"],
    highlight: false,
  },
];

const ServicesSection = () => {
  return (
    <section id="servicos" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
            Nossos Serviços
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Soluções Integradas para seu{" "}
            <span className="text-primary">Negócio</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            A Wisa opera como um ecossistema integrado, onde cada elemento reforça o outro. 
            Consultoria, sistemas, automação, equipamentos e certificados digitais trabalhando juntos.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                service.highlight
                  ? "bg-gradient-hero text-primary-foreground shadow-strong col-span-full lg:col-span-1"
                  : "bg-card border border-border shadow-soft hover:shadow-medium"
              }`}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                  service.highlight
                    ? "bg-secondary/20"
                    : "bg-primary/10"
                }`}
              >
                <service.icon
                  className={`w-7 h-7 ${
                    service.highlight ? "text-secondary" : "text-primary"
                  }`}
                />
              </div>

              {/* Content */}
              <h3
                className={`font-heading font-bold text-xl mb-3 ${
                  service.highlight ? "text-primary-foreground" : "text-foreground"
                }`}
              >
                {service.title}
              </h3>
              <p
                className={`mb-6 ${
                  service.highlight ? "text-primary-foreground/80" : "text-muted-foreground"
                }`}
              >
                {service.description}
              </p>

              {/* Benefits */}
              <ul className="space-y-2 mb-6">
                {service.benefits.map((benefit, idx) => (
                  <li
                    key={idx}
                    className={`flex items-center gap-2 text-sm ${
                      service.highlight ? "text-primary-foreground/80" : "text-muted-foreground"
                    }`}
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        service.highlight ? "bg-secondary" : "bg-secondary"
                      }`}
                    />
                    {benefit}
                  </li>
                ))}
              </ul>

              <div>

                
              {/* Arrow */}
              {service.title === "Sistemas Corporativos" && (
    <a
               href="#sistemas-corporativos"
            className={`flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3 ${
           service.highlight ? "text-secondary" : "text-primary"
      }`}
            onClick={(e) => {
      e.preventDefault();
      const element = document.getElementById("sistemas-corporativos");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }}
  >
    Saiba mais
    <ArrowRight className="w-4 h-4" />
  </a>
)}

{service.title === "Certificado Digital" && (
  <a
    href="https://certificadodigital.wisaconsultoriaesistemas.com.br"
    target="_blank"
    rel="noopener noreferrer"
    className={`flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3 ${
      service.highlight ? "text-secondary" : "text-primary"
    }`}
  >
    Saiba mais
    <ArrowRight className="w-4 h-4" />
  </a>
)}
                </div>
            
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="default" size="lg" asChild>
            <a
              href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ10baEhf2nfYpW2ekiKDw0qe5z_NCfTWJVTiWxzGMgfiazjT929J3HWw0iTm09Qo7cWhZJbFSTT"
              target="_blank"
              rel="noopener noreferrer"
            >
              Solicite uma Consultoria Gratuita
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
