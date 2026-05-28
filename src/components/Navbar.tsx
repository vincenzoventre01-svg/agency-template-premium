import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site";

const links = [
  { href: "#resultados", label: "Resultados" },
  { href: "#procedimentos", label: "Procedimentos" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#unidades", label: "Unidades" },
  { href: "#faq", label: "FAQ" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled ? "bg-primary/90 backdrop-blur-lg shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        <a href="#top" className="flex items-baseline gap-2 text-primary-foreground">
          <span className="font-serif text-2xl md:text-3xl tracking-tight">Huff</span>
          <span className="font-serif text-2xl md:text-3xl text-gradient-gold">Life</span>
        </a>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Navegação principal">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-primary-foreground/80 hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-gold text-gold-foreground text-sm font-semibold hover:shadow-gold transition-all"
        >
          Avaliação grátis
        </a>

        <button
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2.5 text-primary-foreground"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div
        className={`lg:hidden bg-primary grid transition-[grid-template-rows,border-top-width] duration-300 ease-out ${
          open ? "grid-rows-[1fr] border-t border-gold/20" : "grid-rows-[0fr] border-t-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav className="container flex flex-col py-4" aria-label="Menu mobile">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-4 text-base text-primary-foreground/90 hover:text-gold border-b border-white/5 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 mb-2 inline-flex justify-center items-center px-5 py-4 rounded-full bg-gradient-gold text-gold-foreground font-semibold text-base"
            >
              Agendar avaliação grátis
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};
