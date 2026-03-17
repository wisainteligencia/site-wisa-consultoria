import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-hero rounded-3xl p-8 md:p-16 shadow-strong overflow-hidden relative">
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
              Pronto para Começar?
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-6">
              Transforme Seu Negócio com{" "}
              <span className="text-secondary">Inteligência e Tecnologia</span>
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-10 max-w-2xl mx-auto">
              Entre em contato com nossa equipe e descubra como podemos estruturar, 
              organizar e sustentar suas operações com eficiência, segurança e previsibilidade.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button variant="whatsapp" size="xl" asChild>
                <a
                  href="https://wa.me/553231980374"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Fale pelo WhatsApp
                </a>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a
                  href="mailto:wisa@wisaconsultoriaesistemas.com.br"
                  className="flex items-center gap-2"
                >
                  <Mail className="w-5 h-5" />
                  Envie um E-mail
                </a>
              </Button>
            </div>

            {/* Contact Info */}
            <div className="grid sm:grid-cols-3 gap-6 text-primary-foreground/80">
              <div className="flex items-center justify-center gap-3">
                <Phone className="w-5 h-5 text-secondary" />
                <span>(32) 3198-0374</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Mail className="w-5 h-5 text-secondary" />
                <span className="text-sm">wisa@wisaconsultoriaesistemas.com.br</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <MapPin className="w-5 h-5 text-secondary" />
                <span>De MG para todo o Brasil</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
