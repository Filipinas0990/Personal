import { Check } from "lucide-react";

const differentials = [
  "Nada de dieta genérica que não cabe na sua rotina",
  "Acompanhamento real, sem te deixar no vácuo",
  "Protocolos simples, diretos e aplicáveis",
  "Foco no resultado e na saúde",
  "Você treina no seu ritmo, no seu ambiente e com o que tiver",
];

const DifferentialsSection = () => {
  return (
    <section className="py-24 bg-primary">
      <div className="container px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Por que minha consultoria é diferente?
            </h2>
            <div className="w-16 h-1 bg-primary-foreground/30 mx-auto" />
          </div>

          <ul className="space-y-5">
            {differentials.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-4 p-5 bg-primary-foreground/5 rounded-lg border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-colors duration-300"
              >
                <div className="flex-shrink-0 w-8 h-8 bg-primary-foreground rounded-full flex items-center justify-center">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <span className="text-lg text-primary-foreground/90 leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    
  );
};

export default DifferentialsSection;
