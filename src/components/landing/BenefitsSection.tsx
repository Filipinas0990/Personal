import { Dumbbell, Utensils, MessageCircle, TrendingUp } from "lucide-react";

const benefits = [
  {
    icon: Dumbbell,
    title: "Treino Individualizado",
    description: "Programas de treino feitos com base nos seus objetivos, disponibilidade e histórico de treino.",
  },
  {
    icon: Utensils,
    title: "Dieta Ajustada à Sua Rotina",
    description: "Plano alimentar prático, sem restrições absurdas e adaptado ao seu dia a dia.",
  },
  {
    icon: MessageCircle,
    title: "Suporte Direto",
    description: "Ajustes semanais pelo aplicativo de treinos e suporte para dúvidas importantes.",
  },
  {
    icon: TrendingUp,
    title: "Evolução Acompanhada",
    description: "Acompanhamento da sua evolução, correções de treino e reestruturação sempre que necessário.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Benefícios da Consultoria
          </h2>
          <div className="w-16 h-1 bg-foreground mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="group p-8 bg-card rounded-lg border border-border hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <benefit.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
