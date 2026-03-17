import { Phone, Mail, MapPin, Eye, FileText } from "lucide-react";
import logoWisa from "@/assets/logo-wisa.png";

interface FooterProps {
  onOpenPrivacy?: () => void; // ← ADICIONADO
}

const Footer = ({ onOpenPrivacy }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo e Descrição */}
          <div className="lg:col-span-2">
            <img src={logoWisa} alt="Wisa Consultoria e Sistemas" className="h-16 mb-6 brightness-0 invert" />
            <p className="text-primary-foreground/80 max-w-md leading-relaxed">
              Inteligência e tecnologia para transformar negócios. Atuamos de forma integrada 
              para estruturar, organizar e sustentar operações empresariais com eficiência, 
              segurança e previsibilidade.
            </p>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-secondary">Contato</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://wa.me/553231980374"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  (32) 3198-0374
                </a>
              </li>
              <li>
                <a
                  href="mailto:wisa@wisaconsultoriaesistemas.com.br"
                  className="flex items-center gap-3 text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  wisa@wisaconsultoriaesistemas.com.br
                </a>
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/80">
                <MapPin className="w-5 h-5" />
                De Minas Gerais para todo o Brasil
              </li>
            </ul>
          </div>

          {/* Links Rápidos ← AQUI ADICIONEI POLÍTICA */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-secondary">Links Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <a href="#sobre" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Quem Somos
                </a>
              </li>
              <li>
                <a href="#servicos" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#como-atuamos" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Como Atuamos
                </a>
              </li>
              <li>
                <a href="#para-quem" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Para Quem
                </a>
              </li>
              {/* ← ADICIONADO: Política de Privacidade */}
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="text-left text-primary-foreground/80 hover:text-secondary transition-colors w-full"
                >
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    Política de Privacidade
                  </div>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Linha divisória e Copyright */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {currentYear} Wisa Consultoria e Sistemas. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;