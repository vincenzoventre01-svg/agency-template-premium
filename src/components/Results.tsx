import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { IMG } from "@/lib/site";

const results = [
  { img: IMG.toxina, treatment: "Toxina Botulínica", desc: "Suavização natural de expressões" },
  { img: IMG.bioestimulador2, treatment: "Banco de Colágeno", desc: "Estímulo profundo de longa duração" },
  { img: IMG.criolipolise, treatment: "Criolipólise Plus", desc: "Redução de gordura localizada" },
  { img: IMG.comboCuidado, treatment: "Combo Cuidado Especial", desc: "4 procedimentos em 1 pacote" },
  { img: IMG.bioestimulador1, treatment: "Bioestimulador de Colágeno", desc: "Firmeza e luminosidade duradoura" },
  { img: IMG.ultraformer, treatment: "Ultraformer III", desc: "Lifting sem cirurgia" },
];

export const Results = () => {
  const [idx, setIdx] = useState(0);
  const next = () => setIdx((i) => (i + 1) % results.length);
  const prev = () => setIdx((i) => (i - 1 + results.length) % results.length);

  const visible = Array.from({ length: 3 }, (_, k) => results[(idx + k) % results.length]);
  const tabletVisible = Array.from({ length: 4 }, (_, k) => results[(idx + k) % results.length]);

  return (
    <section id="resultados" className="py-16 md:py-28 bg-secondary">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">Resultados Reais</p>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl leading-tight">
              Transformações que <span className="italic text-gradient-gold">falam por si.</span>
            </h2>
            <p className="text-muted-foreground mt-3 md:mt-4 text-base md:text-lg">
              Cada paciente é único. Veja resultados de procedimentos realizados na Huff Life.
            </p>
          </div>
          <div className="hidden sm:flex gap-2 shrink-0">
            <button
              onClick={prev}
              aria-label="Anterior"
              className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              aria-label="Próximo"
              className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Mobile (<640px): horizontal scroll */}
        <div className="sm:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-6 px-6 pb-4 scrollbar-hide scroll-smooth">
          {results.map((r, i) => (
            <ResultCard key={i} {...r} className="min-w-[80%] snap-center" />
          ))}
        </div>

        {/* Tablet (640–1023px): 2-col carousel */}
        <div className="hidden sm:grid lg:hidden grid-cols-2 gap-6">
          {tabletVisible.map((r, i) => (
            <ResultCard key={`tab-${idx}-${i}`} {...r} />
          ))}
        </div>

        {/* Desktop (1024px+): 3-col carousel */}
        <div className="hidden lg:grid grid-cols-3 gap-6">
          {visible.map((r, i) => (
            <ResultCard key={`${idx}-${i}`} {...r} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ResultCard = ({
  img, treatment, desc, className = "",
}: { img: string; treatment: string; desc: string; className?: string }) => (
  <article className={`group relative rounded-2xl overflow-hidden bg-card shadow-soft hover:shadow-elegant transition-all duration-500 ${className}`}>
    <div className="aspect-[4/5] overflow-hidden">
      <img
        src={img}
        alt={`Resultado ${treatment}`}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
    </div>
    <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-primary/95 via-primary/60 to-transparent">
      <h3 className="font-serif text-2xl text-primary-foreground">{treatment}</h3>
      <p className="text-primary-foreground/75 text-sm mt-1">{desc}</p>
    </div>
  </article>
);
