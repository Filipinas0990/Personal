import { ClipboardList, Target, Apple, Heart } from "lucide-react";

const services = [
  {
    icon: ClipboardList,
    title: "Análise Inicial Completa",
    description: "Formulário detalhado para entender objetivos, rotina, histórico e limitações.",
  },
  {
    icon: Target,
    title: "Treino Personalizado",
    description: "Treino 100% individual, enviado pelo app oficial.",
  },
  {
    icon: Apple,
    title: "Dieta Personalizada",
    description: "Plano flexível, ajustado à sua realidade financeira e preferências.",
  },
  {
    icon: Heart,
    title: "Acompanhamento Humanizado",
    description: "Feedbacks semanais, ajustes quando necessário e suporte direto.",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            O que você recebe
          </h2>
          <div className="w-16 h-1 bg-foreground mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="relative p-8 bg-card rounded-lg border border-border overflow-hidden group hover:border-foreground/20 transition-all duration-300"
            >
              {/* Background number */}
              <span className="absolute -top-4 -right-2 text-[120px] font-bold text-foreground/[0.03] leading-none select-none">
                {index + 1}
              </span>
              
              <div className="relative z-10">
                <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
