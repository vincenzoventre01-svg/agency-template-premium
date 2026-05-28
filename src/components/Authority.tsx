import { IMG, WHATSAPP_URL } from "@/lib/site";
import { CheckCircle2 } from "lucide-react";

const points = [
  "Mais de 50 mil pacientes atendidos com excelência",
  "Mais de 10 anos consolidando referência nacional em estética",
  "Equipe multidisciplinar com formação continuada",
  "Equipamentos importados e protocolos exclusivos",
];

export const Authority = () => (
  <section className="py-20 md:py-28">
    <div className="container grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-elegant">
        <img
          src={IMG.bioestimulador3}
          alt="Clínica Huff Life — procedimento premium"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-6 left-6 right-6 bg-primary/90 backdrop-blur rounded-xl p-5 text-primary-foreground">
          <p className="text-xs uppercase tracking-widest text-gold mb-1">Autoridade</p>
          <p className="font-serif text-2xl leading-tight">Referência em estética avançada no Brasil.</p>
        </div>
      </div>

      <div>
        <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">Sobre a clínica</p>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
          Uma década dedicada à <span className="italic text-gradient-gold">beleza autêntica.</span>
        </h2>
        <p className="text-muted-foreground text-lg mb-8">
          Na Huff Life acreditamos que cada rosto tem uma história. Com 18 unidades em 5 estados, combinamos
          ciência, técnica e olhar artístico para entregar resultados naturais, seguros e duradouros —
          sempre com o melhor custo-benefício do mercado.
        </p>
        <ul className="space-y-3 mb-10">
          {points.map((p) => (
            <li key={p} className="flex gap-3 items-start">
              <CheckCircle2 className="text-gold flex-shrink-0 mt-0.5" size={20} />
              <span className="text-foreground/90">{p}</span>
            </li>
          ))}
        </ul>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-semibold"
        >
          Conheça nossos planos
        </a>
      </div>
    </div>
  </section>
);
