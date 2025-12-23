import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center bg-primary overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full border border-primary-foreground" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full border border-primary-foreground" />
          <div className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full border border-primary-foreground" />
        </div>

        <div className="container relative z-10 px-6 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-8 px-4 py-2 bg-primary-foreground/10 rounded-full border border-primary-foreground/20 opacity-0 animate-fade-up">
              <span className="text-primary-foreground/80 text-sm font-medium tracking-wide uppercase">
                Consultoria Online
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 opacity-0 animate-fade-up">
              Descubra como alcançar seus resultados com{' '}
              <span className="relative inline-block">
                treino e dieta
                <span className="absolute bottom-0 left-0 w-full h-1 bg-primary-foreground/30" />
              </span>{' '}
              feitos especialmente para você.
            </h1>

            <p className="text-lg md:text-xl text-primary-foreground/70 mb-10 max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-up">
              Treinos inteligentes, dieta prática e acompanhamento de verdade —
              sem complicação e sem perder tempo.
            </p>

            <div className="mb-10 opacity-0 animate-fade-up">
              <span className="text-primary-foreground/60 text-lg">A partir de</span>
              <div className="text-5xl md:text-6xl font-bold text-primary-foreground mt-2">
                R$120
                <span className="text-2xl font-normal text-primary-foreground/60">/mês</span>
              </div>
            </div>

            <div className="opacity-0 animate-fade-up">
              <Button
                size="lg"
                variant="heroInverted"
                className="group"
                onClick={() =>
                  window.open(
                    'https://wa.me/5562981768510?text=Olá,%20quero%20iniciar%20a%20consultoria',
                    '_blank'
                  )
                }
              >
                Iniciar Agora Pelo WhatsApp
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* SOBRE */}
      <section className="bg-background py-24">
        <div className="container px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Foto */}
            <div className="relative w-full max-w-sm mx-auto md:max-w-none">
  <div className="absolute inset-0 rounded-3xl bg-primary/10 -rotate-3" />

              <img
                src= "/WhatsApp Image 2025-12-17 at 11.58.05.jpeg"
    alt="Consultor de treino"
  className="
    relative
    rounded-3xl
    w-full
    h-[360px]      /* mobile menor */
    sm:h-[400px]   /* celulares grandes */
    md:h-[520px]   /* desktop mantém impacto */
    object-cover
    shadow-xl
  "
/>
</div>
            {/* Texto */}
            <div>
              <span className="inline-block mb-4 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                Sobre a Consultoria
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Treino inteligente, feito para a sua realidade
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Sou professor de Educação Física e ajudo pessoas comuns a
                conquistarem resultados reais, mesmo com pouco tempo e rotina
                corrida. Nada de planos genéricos — aqui o treino é pensado para
                você.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Acompanhamento próximo, ajustes constantes e foco em evolução
                sustentável, sem loucuras.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
