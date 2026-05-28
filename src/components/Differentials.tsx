import { Award, HeartHandshake, ShieldCheck, Sparkles, Timer, Wallet } from "lucide-react";

const items = [
  { Icon: Award, title: "Profissionais certificados", desc: "Equipe formada por especialistas com formação contínua." },
  { Icon: ShieldCheck, title: "Protocolos seguros", desc: "Insumos importados e técnicas validadas internacionalmente." },
  { Icon: Wallet, title: "Menor preço do Brasil", desc: "Tabela transparente, sem taxas escondidas, parcelamento facilitado." },
  { Icon: HeartHandshake, title: "Atendimento humanizado", desc: "Avaliação gratuita e plano personalizado para cada paciente." },
  { Icon: Sparkles, title: "Tecnologia de ponta", desc: "Ultraformer III, criolipólise e equipamentos de última geração." },
  { Icon: Timer, title: "Resultados rápidos", desc: "Procedimentos eficientes com mínimo tempo de recuperação." },
];

export const Differentials = () => (
  <section id="diferenciais" className="py-16 md:py-28 bg-primary text-primary-foreground">
    <div className="container">
      <div className="max-w-2xl mb-10 md:mb-14">
        <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">Diferenciais</p>
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl leading-tight">
          Por que escolher a <span className="font-normal text-gold">Huff Life.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {items.map(({ Icon, title, desc }) => (
          <div
            key={title}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-6 md:p-8 hover:bg-white/[0.07] transition-colors"
          >
            <div className="w-11 h-11 rounded-full bg-gradient-gold flex items-center justify-center text-gold-foreground mb-5">
              <Icon size={20} />
            </div>
            <h3 className="font-serif text-xl mb-2">{title}</h3>
            <p className="text-primary-foreground/65 text-sm leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
