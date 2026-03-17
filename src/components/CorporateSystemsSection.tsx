import { 
  Monitor, 
  ArrowLeft, 
  CheckCircle2, 
  BarChart3, 
  Package, 
  FileText, 
  ShoppingCart, 
  PieChart, 
  Send,
  Building2,
  Car,
  ShoppingBag,
  Store,
  Wheat
} from "lucide-react";
import { Button } from "@/components/ui/button";

const recursos = [
  {
    icon: Package,
    title: "Gestão Integrada",
    description: "Cadastros, entradas/saídas, financeiro, estoque e vendas em um único fluxo."
  },
  {
    icon: BarChart3,
    title: "Controle Financeiro",
    description: "Fluxo de caixa, contas a pagar/receber e relatórios detalhados."
  },
  {
    icon: Package,
    title: "Gestão de Estoque",
    description: "Classificação de produtos, grades, série, atacado/varejo e relatórios."
  },
  {
    icon: FileText,
    title: "Emissão Fiscal",
    description: "NF-e, NFC-e, MDF-e, boletos e SPED Fiscal/SINTEGRA."
  },
  {
    icon: ShoppingCart,
    title: "Frente de Caixa (PDV)",
    description: "Interface simples, rápida e amigável para vendas."
  },
  {
    icon: PieChart,
    title: "Relatórios Estratégicos",
    description: "Dashboards claros para decisões assertivas."
  },
  {
    icon: Send,
    title: "Envio para Contabilidade",
    description: "Exportação fácil de arquivos fiscais."
  },
];

const setores = [
  { icon: Building2, name: "Restaurantes e Padarias" },
  { icon: Car, name: "Autopeças e Borracharias" },
  { icon: ShoppingBag, name: "Lojas de Roupas e Varejo em geral" },
  { icon: Store, name: "Comércio em geral" },
  { icon: Wheat, name: "Agropecuária e Pesca (com pré venda, orçamentos e clube de promoções)" },
];

const beneficios = [
  "Operações ágeis e seguras com automação.",
  "Mais produtividade e redução de custos.",
  "Escalabilidade para acompanhar o crescimento da sua empresa.",
  "Sistema robusto e suporte em horário comercial.",
];

const CorporateSystemsSection = () => {
  const scrollToServices = () => {
    const element = document.getElementById("servicos");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="sistemas-corporativos" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
            Sistemas Corporativos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Sistemas Empresariais{" "}
            <span className="text-primary">Integrados</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Soluções completas que conectam todas as áreas da sua empresa – financeiro, vendas, estoque, 
            fiscal, gestão de pessoas e PDV. Eficiência, clareza e controle em tempo real.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Recursos em Destaque */}
          <div className="space-y-8">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-soft">
              <h3 className="font-heading font-bold text-xl text-foreground mb-6 flex items-center gap-3">
                <Monitor className="w-6 h-6 text-primary" />
                Recursos em Destaque
              </h3>
              <ul className="space-y-4">
                {recursos.map((recurso, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                    <div>
                      <span className="font-semibold text-foreground">{recurso.title}:</span>{" "}
                      <span className="text-muted-foreground">{recurso.description}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Setores Atendidos */}
            <div className="bg-card border border-border rounded-2xl p-8 shadow-soft">
              <h3 className="font-heading font-bold text-xl text-foreground mb-6">
                Setores Atendidos
              </h3>
              <ul className="space-y-3">
                {setores.map((setor, index) => (
                  <li key={index} className="flex items-center gap-3 text-muted-foreground">
                    <setor.icon className="w-5 h-5 text-secondary shrink-0" />
                    {setor.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Lado Direito */}
          <div className="space-y-8">
            {/* Imagem ilustrativa */}
              <div className="bg-gradient-to-br from-primary/5 via-secondary/5 to-primary/10 rounded-2xl p-8 flex items-center justify-center min-h-[300px] border border-border overflow-hidden">
                <img 
                  src="/images/sistemas-integrados.png" 
                  alt="Sistemas Corporativos" 
                  className="w-full h-full object-cover rounded-lg"
                />
            </div>

            {/* Benefícios */}
            <div className="bg-card border border-border rounded-2xl p-8 shadow-soft">
              <h3 className="font-heading font-bold text-xl text-foreground mb-6">
                Benefícios para seu Negócio
              </h3>
              <ul className="space-y-3">
                {beneficios.map((beneficio, index) => (
                  <li key={index} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                    {beneficio}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 justify-center mt-12">
          <Button variant="default" size="lg" asChild>
            <a
              href="https://sistemas.wisaconsultoriaesistemas.com.br/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Quero conhecer os sistemas
            </a>
          </Button>
          <Button variant="outline" size="lg" onClick={scrollToServices}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CorporateSystemsSection;
