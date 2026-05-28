import { ArrowRight, Sparkles, Star } from "lucide-react";
import { IMG, WHATSAPP_URL } from "@/lib/site";

export const Hero = () => {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-center bg-gradient-dark overflow-hidden pt-20 md:pt-24 pb-12 md:pb-16">
      <div className="absolute inset-0 opacity-[0.12] pointer-events-none hidden sm:block" aria-hidden>
        <div className="absolute -top-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-gradient-gold blur-3xl" />
      </div>

      <div className="container relative grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="text-primary-foreground fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 text-gold text-xs font-medium tracking-wide uppercase mb-4 sm:mb-6">
            <Sparkles size={14} /> Rede de estética premium · Brasil
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.05] mb-4 sm:mb-6">
            Sua beleza,
            <span className="block text-gradient-gold italic">elevada à arte.</span>
          </h1>

          <p className="text-base sm:text-xl text-primary-foreground/75 max-w-xl mb-6 sm:mb-8 leading-relaxed">
            Harmonização facial, procedimentos corporais e tratamentos avançados com
            tecnologia de ponta. <span className="text-gold">Mais de 50 mil pacientes</span> que confiaram nos nossos resultados.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-8 sm:mb-10">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-gradient-gold text-gold-foreground font-semibold shadow-gold hover:scale-[1.02] transition-transform"
            >
              Agendar avaliação grátis
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#resultados"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
            >
              Ver resultados reais
            </a>
          </div>

          <div className="flex flex-wrap gap-6 sm:gap-10 text-sm">
            <div>
              <div className="text-3xl font-serif text-gradient-gold">+50k</div>
              <div className="text-primary-foreground/60">Pacientes atendidos</div>
            </div>
            <div>
              <div className="text-3xl font-serif text-gradient-gold flex items-center gap-1">
                4.9 <Star size={18} className="fill-gold text-gold" />
              </div>
              <div className="text-primary-foreground/60">Avaliação média</div>
            </div>
            <div>
              <div className="text-3xl font-serif text-gradient-gold">18</div>
              <div className="text-primary-foreground/60">Unidades no Brasil</div>
            </div>
          </div>
        </div>

        {/* Hero image stack */}
        <div className="relative h-[300px] sm:h-[480px] lg:h-[600px] fade-in-up" style={{ animationDelay: "0.2s" }}>
          <div className="absolute top-0 right-0 w-[65%] h-[70%] rounded-2xl overflow-hidden shadow-elegant ring-1 ring-gold/30">
            <img
              src={IMG.harmonizacao}
              alt="Harmonização facial Huff Life"
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-[60%] h-[55%] rounded-2xl overflow-hidden shadow-elegant ring-1 ring-gold/30 sm:animate-float">
            <img
              src={IMG.preenchimento}
              alt="Preenchimento labial"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute top-[10%] left-[5%] hidden md:block w-28 h-28">
            <img
              src={IMG.badge}
              alt="Menor preço do Brasil"
              loading="eager"
              className="w-full h-full object-contain drop-shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
