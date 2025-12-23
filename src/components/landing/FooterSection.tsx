import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const FooterSection = () => {
  return (
    <footer className="py-24 bg-primary">
      <div className="container px-6">
        <div className="max-w-2xl mx-auto text-center">
          {/* Logo / Brand */}
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4 tracking-tight">
            GF CONSULTORIA
          </h2>
          <p className="text-primary-foreground/60 mb-10 text-lg">
            Transforme seu corpo e sua rotina com acompanhamento profissional.
          </p>

          {/* CTA */}
          <Button
  size="lg"
  variant="heroInverted"
  className="group"
  onClick={() =>
    window.open(
      "https://wa.me/5562981768510?text=Olá,%20quero%20iniciar%20a%20consultoria",
      "_blank"
    )
  }
>
  Iniciar Agora Pelo WhatsApp
  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
</Button>

          {/* Copyright */}
          <div className="mt-16 pt-8 border-t border-primary-foreground/10">
            <p className="text-primary-foreground/40 text-sm">
              © {new Date().getFullYear()} GF Consultoria. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
