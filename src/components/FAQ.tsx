import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "Como funciona a avaliação gratuita?", a: "Você agenda pelo WhatsApp, vem até a clínica e nossa equipe avalia seu objetivo, indica o melhor procedimento e apresenta um plano personalizado, sem compromisso." },
  { q: "Os procedimentos doem?", a: "Utilizamos anestésicos tópicos e protocolos modernos para que a experiência seja confortável. A maioria dos pacientes relata desconforto mínimo." },
  { q: "Quanto tempo dura o resultado?", a: "Varia conforme o procedimento: toxina botulínica de 4 a 6 meses, preenchimentos de 12 a 18 meses e bioestimuladores podem durar até 2 anos." },
  { q: "Posso parcelar?", a: "Sim. Trabalhamos com diversas formas de pagamento e parcelamento facilitado no cartão." },
  { q: "Atendem todas as idades?", a: "Atendemos a partir dos 18 anos, com protocolos específicos para cada fase, do rejuvenescimento precoce à reposição volumétrica." },
  { q: "Quais cuidados preciso ter no pós-procedimento?", a: "Cada tratamento tem orientações específicas que entregamos por escrito, garantindo o melhor resultado e segurança." },
];

export const FAQ = () => (
  <section id="faq" className="py-20 md:py-28">
    <div className="container max-w-3xl">
      <div className="text-center mb-12">
        <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">Dúvidas Frequentes</p>
        <h2 className="font-serif text-4xl md:text-5xl leading-tight">
          Tudo o que você precisa saber.
        </h2>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border-b border-border">
            <AccordionTrigger className="text-left font-serif text-lg md:text-xl py-6 hover:text-gold hover:no-underline">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);
