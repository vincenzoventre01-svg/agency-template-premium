import { IMG, WHATSAPP_URL } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";

const items = [
  { img: IMG.harmonizacao, name: "Harmonização Facial", price: "a partir de R$ 499,90", desc: "Mento, malar, mandíbula, olheiras e bigode chinês." },
  { img: IMG.preenchimento, name: "Preenchimento Labial", price: "R$ 499,90 / 1ml", desc: "Volume natural, hidratação e contorno definido." },
  { img: IMG.botox, name: "Toxina Botulínica", price: "R$ 549,90 / 3 regiões", desc: "Retoque incluso e sem limite de unidades." },
  { img: IMG.ultraformer, name: "Ultraformer III", price: "R$ 599,90 / região", desc: "Lifting não-cirúrgico com ultrassom microfocado." },
  { img: IMG.criolipolise, name: "Enzima + Criolipólise", price: "a partir de R$ 150,00", desc: "Redução de gordura localizada com tecnologia." },
  { img: IMG.bioestimulador1, name: "Bioestimulador de Colágeno", price: "consulte valores", desc: "Firmeza, viço e durabilidade de até 2 anos." },
];

export const Procedures = () => (
  <section id="procedimentos" className="py-16 md:py-28">
    <div className="container">
      <div className="max-w-2xl mb-10 md:mb-14">
        <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">Procedimentos</p>
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl leading-tight">
          Tratamentos faciais e corporais{" "}
          <span className="font-normal text-muted-foreground">de alta performance.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {items.map((p) => (
          <a
            key={p.name}
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-2xl overflow-hidden bg-card border border-border hover:border-gold/60 transition-all hover:shadow-elegant"
          >
            <div className="aspect-[5/4] overflow-hidden bg-muted">
              <img
                src={p.img}
                alt={p.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-5 md:p-6">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-serif text-xl">{p.name}</h3>
                <ArrowUpRight className="text-gold flex-shrink-0 mt-0.5 group-hover:rotate-45 transition-transform" size={18} />
              </div>
              <p className="text-muted-foreground text-sm mb-4">{p.desc}</p>
              <p className="text-gold font-semibold text-sm">{p.price}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);
