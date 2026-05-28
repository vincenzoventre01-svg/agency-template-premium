import { useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, MapPin, ArrowRight } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site";
import { units, type Unit } from "@/lib/units";

const DESKTOP_PER_PAGE = 3;
const TOTAL_PAGES = Math.ceil(units.length / DESKTOP_PER_PAGE);

export const Location = () => {
  const [page, setPage] = useState(0);

  const prev = useCallback(() => setPage((p) => (p - 1 + TOTAL_PAGES) % TOTAL_PAGES), []);
  const next = useCallback(() => setPage((p) => (p + 1) % TOTAL_PAGES), []);

  const desktopUnits = units.slice(page * DESKTOP_PER_PAGE, page * DESKTOP_PER_PAGE + DESKTOP_PER_PAGE);

  return (
    <section id="unidades" className="py-20 md:py-28 overflow-hidden">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">
              Nossas Unidades
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight">
              Presentes em todo o Brasil.
            </h2>
            <p className="text-muted-foreground mt-4 text-lg">
              {units.length} unidades em 5 estados. Mesmo protocolo, mesma excelência, onde você estiver.
            </p>

          </div>

          {/* Desktop arrows */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              onClick={prev}
              aria-label="Anterior"
              className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="text-sm text-muted-foreground tabular-nums w-12 text-center">
              {page + 1} / {TOTAL_PAGES}
            </span>
            <button
              onClick={next}
              aria-label="Próximo"
              className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Mobile + Tablet: horizontal scroll */}
        <div className="lg:hidden flex gap-5 overflow-x-auto snap-x snap-mandatory -mx-6 px-6 pb-5 scrollbar-hide">
          {units.map((unit, i) => (
            <UnitCard
              key={i}
              unit={unit}
              className="min-w-[88%] sm:min-w-[46%] snap-center"
            />
          ))}
        </div>

        {/* Desktop: 3-col paginated carousel */}
        <div
          className={`hidden lg:grid gap-6 ${
            desktopUnits.length === 3
              ? "grid-cols-3"
              : desktopUnits.length === 2
              ? "grid-cols-2 max-w-2xl mx-auto w-full"
              : "grid-cols-1 max-w-sm mx-auto w-full"
          }`}
        >
          {desktopUnits.map((unit, i) => (
            <UnitCard key={`${page}-${i}`} unit={unit} />
          ))}
        </div>

        {/* Desktop dot indicators */}
        <div className="hidden lg:flex justify-center gap-2 mt-8">
          {Array.from({ length: TOTAL_PAGES }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              aria-label={`Página ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === page ? "w-8 bg-primary" : "w-2 bg-primary/25 hover:bg-primary/50"
              }`}
            />
          ))}
        </div>

        {/* CTA bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-12 pt-8 border-t border-border">
          <p className="text-muted-foreground text-sm">
            Atendimento em todas as unidades via WhatsApp
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="sm:ml-auto inline-flex items-center gap-2 px-7 py-4 rounded-full bg-gradient-gold text-gold-foreground font-semibold shadow-gold hover:scale-[1.02] transition-transform"
          >
            Agendar avaliação grátis
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

const UnitCard = ({ unit, className = "" }: { unit: Unit; className?: string }) => (
  <article
    className={`flex flex-col rounded-2xl overflow-hidden bg-card border border-border hover:border-gold/40 hover:shadow-elegant transition-all duration-300 ${className}`}
  >
    {/* Image area */}
    <div className="relative aspect-[4/3] overflow-hidden bg-primary/10">
      <img
        src={unit.image}
        alt={`Huff Life ${unit.city} — ${unit.neighborhood}`}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* State badge */}
      <div className="absolute top-3 right-3">
        <span className="px-2.5 py-1 rounded-full bg-primary/90 backdrop-blur-sm text-primary-foreground text-xs font-bold">
          {unit.state}
        </span>
      </div>
    </div>

    {/* Info */}
    <div className="p-5 flex-1">
      <div className="flex items-start gap-2">
        <MapPin size={15} className="text-gold mt-0.5 shrink-0" />
        <div>
          <p className="font-semibold text-base leading-snug">
            {unit.city}
            <span className="text-muted-foreground font-normal"> — {unit.neighborhood}</span>
          </p>
          <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{unit.address}</p>
        </div>
      </div>
    </div>
  </article>
);
