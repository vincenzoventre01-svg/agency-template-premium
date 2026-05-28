import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Mariana S.",
    text: "Já realizei harmonização e preenchimento. Resultado natural, equipe maravilhosa e preço imbatível. Recomendo demais!",
    treatment: "Harmonização facial",
  },
  {
    name: "Carla M.",
    text: "Fiz criolipólise e amei o atendimento. Profissionais atenciosos e estrutura impecável. Voltarei sempre.",
    treatment: "Criolipólise Plus",
  },
  {
    name: "Juliana R.",
    text: "Procurei várias clínicas e me senti em casa na Huff Life. O resultado da toxina ficou perfeito, super natural.",
    treatment: "Toxina Botulínica",
  },
  {
    name: "Patrícia L.",
    text: "Atendimento de altíssimo nível. Confio cegamente na equipe — sempre saio renovada e mais confiante.",
    treatment: "Bioestimulador",
  },
];

export const Testimonials = () => (
  <section id="depoimentos" className="py-16 md:py-28 bg-secondary">
    <div className="container">
      <div className="max-w-2xl mb-10 md:mb-14">
        <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">Depoimentos</p>
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl leading-tight">
          A confiança de quem já se transformou.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="bg-card rounded-2xl p-6 md:p-8 shadow-soft border border-border/50 hover:shadow-elegant transition-shadow"
          >
            <div className="flex gap-1 mb-4 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className="fill-gold" />
              ))}
            </div>
            <blockquote className="font-serif text-lg md:text-2xl leading-snug text-foreground">
              "{t.text}"
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center text-gold-foreground font-bold text-sm">
                {t.name.charAt(0)}
              </div>
              <div>
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-muted-foreground text-xs">{t.treatment}</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);
