import { Building2, AlertTriangle, CheckCircle2 } from "lucide-react";

const targetAudiences = [
  "Empresas que precisam estruturar ou reorganizar processos internos",
  "Negócios que necessitam implantar ou melhorar sistemas corporativos",
  "Organizações que querem automatizar operações comerciais",
  "Empresas que buscam garantir segurança digital e conformidade legal",
  "MEIs que precisam de suporte técnico confiável em tecnologia",
];

const problems = [
  "Falta de organização operacional",
  "Sistemas mal implantados ou subutilizados",
  "Processos manuais e ineficientes",
  "Falhas técnicas recorrentes",
  "Insegurança no uso de certificados digitais",
  "Dependência de soluções improvisadas",
];

const ForWhoSection = () => {
  return (
    <section id="para-quem" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
            Para Quem
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            A Wisa Existe para <span className="text-primary">Você</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Se você se identifica com algum desses perfis ou enfrenta esses desafios, 
            a Wisa é a parceira ideal para transformar seu negócio.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Target Audience */}
          <div className="bg-card rounded-3xl p-8 shadow-medium border border-border">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-xl bg-secondary/20 flex items-center justify-center">
                <Building2 className="w-7 h-7 text-secondary" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl text-foreground">
                  Para Quem a Wisa Existe
                </h3>
                <p className="text-muted-foreground text-sm">
                  Empresas e MEIs que necessitam
                </p>
              </div>
            </div>

            <ul className="space-y-4">
              {targetAudiences.map((audience, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{audience}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Problems Solved */}
          <div className="bg-gradient-hero rounded-3xl p-8 shadow-strong">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-xl bg-secondary/20 flex items-center justify-center">
                <AlertTriangle className="w-7 h-7 text-secondary" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl text-primary-foreground">
                  Problemas que Resolvemos
                </h3>
                <p className="text-primary-foreground/70 text-sm">
                  Desafios que solucionamos diariamente
                </p>
              </div>
            </div>

            <ul className="space-y-4">
              {problems.map((problem, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/15 transition-colors"
                >
                  <div className="w-2 h-2 rounded-full bg-secondary flex-shrink-0 mt-2" />
                  <span className="text-primary-foreground">{problem}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForWhoSection;
