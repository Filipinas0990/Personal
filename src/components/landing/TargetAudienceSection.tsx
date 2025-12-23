import { Target, Flame, Scale, Zap, Clock } from "lucide-react";

const audiences = [
  { icon: Target, text: "Para quem quer começar a treinar do zero" },
  { icon: Flame, text: "Para quem já treina mas não vê evolução" },
  { icon: Scale, text: "Para quem quer emagrecer" },
  { icon: Zap, text: "Para quem quer ganhar massa magra" },
  { icon: Clock, text: "Para quem precisa de treino prático para a rotina corrida" },
];

const TargetAudienceSection = () => {
  return (
    <section className="py-24 bg-secondary">
      <div className="container px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Para quem é a consultoria?
          </h2>
          <div className="w-16 h-1 bg-foreground mx-auto" />
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {audiences.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-6 bg-background rounded-lg border border-border hover:shadow-card transition-all duration-300 group"
            >
              <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <item.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-lg text-foreground font-medium">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TargetAudienceSection;
