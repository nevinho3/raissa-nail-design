import { CalendarClock, Check, Gem, Sparkles, Wrench } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import ElaborateDecorations from "@/components/ElaborateDecorations";

const simpleDecoration = ["Francesinha simples", "Cor sólida", "Glitter básico"];

const services = [
  {
    name: "Alongamento na Fibra de Vidro",
    options: [
      { label: "Decoração simples", price: "R$ 130,00", details: simpleDecoration },
      {
        label: "Decoração bem elaborada",
        price: "R$ 150,00",
        details: ["Nail art e desenhos", "Pedraria e cromado", "Decorações mais trabalhadas"],
      },
    ],
  },
  {
    name: "Banho de Gel",
    options: [
      { label: "Decoração simples", price: "R$ 90,00", details: simpleDecoration },
      {
        label: "Decoração elaborada",
        price: "R$ 110,00",
        details: ["Nail art e desenhos", "Decorações mais trabalhadas"],
      },
    ],
  },
];

const maintenanceRules = [
  {
    icon: CalendarClock,
    title: "Prazo de até 36 dias",
    text: "A manutenção deve ser feita em até 36 dias após a aplicação.",
  },
  {
    icon: Check,
    title: "30 dias + 6 dias extras",
    text: "São 30 dias de prazo + 6 dias para você se organizar financeiramente e escolher um dia com calma para agendar.",
  },
  {
    icon: Sparkles,
    title: "Depois de 36 dias",
    text: "Será considerada nova aplicação e cobrado o valor do procedimento escolhido.",
  },
  {
    icon: Wrench,
    title: "Reparo de unhas",
    text: "Unhas faltando ou quebradas: R$ 10,00 por cada unha para reparo.",
  },
];

const PricingSection = () => {
  const { ref: headerRef, visible: headerVisible } = useScrollReveal();
  const { ref: pricesRef, visible: pricesVisible } = useScrollReveal();
  const { ref: maintenanceRef, visible: maintenanceVisible } = useScrollReveal();

  return (
    <section className="py-20 bg-gradient-dark" id="valores">
      <div className="container">
        <div
          ref={headerRef}
          className={`text-center mb-12 transition-all duration-700 ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <p className="text-primary font-body text-sm uppercase tracking-widest mb-3">Valores</p>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Cada detalhe tem seu <span className="text-gradient-gold italic">valor</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            Entenda a diferença entre uma decoração simples e uma decoração elaborada.
          </p>
        </div>

        <div
          className={`max-w-3xl mx-auto mb-12 flex items-start gap-4 bg-primary/10 border border-primary/20 rounded-2xl p-6 transition-all duration-700 ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: headerVisible ? "150ms" : "0ms" }}
        >
          <Gem className="w-7 h-7 text-primary shrink-0 mt-1" />
          <div>
            <h3 className="font-heading text-xl font-bold mb-2">Por que os valores mudam?</h3>
            <p className="text-sm md:text-base text-muted-foreground font-body leading-relaxed">
              Decorações elaboradas exigem mais tempo, técnica e detalhamento. Assim, você escolhe o estilo que combina com você e já sabe o valor do procedimento.
            </p>
          </div>
        </div>

        <div ref={pricesRef} className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <div
                key={service.name}
                className={`bg-gradient-card border border-border rounded-2xl p-6 transition-all duration-700 hover:border-primary/30 ${pricesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                style={{ transitionDelay: pricesVisible ? `${i * 150}ms` : "0ms" }}
              >
                <h3 className="font-heading text-2xl font-bold mb-6 text-center">{service.name}</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {service.options.map((option) => (
                    <div key={option.label} className="bg-background/50 border border-border rounded-xl p-5 flex flex-col">
                      <p className="text-xs uppercase tracking-wider text-primary font-body font-semibold mb-2 min-h-8">
                        {option.label}
                      </p>
                      <p className="text-gradient-gold font-heading text-3xl font-bold mb-5">{option.price}</p>
                      <ul className="space-y-2 mt-auto">
                        {option.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-2 text-sm text-muted-foreground font-body">
                            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div
            className={`mt-6 bg-gradient-card border border-border rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left hover:border-primary/30 transition-all duration-700 ${pricesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            style={{ transitionDelay: pricesVisible ? "300ms" : "0ms" }}
          >
            <div>
              <p className="text-primary font-body text-xs uppercase tracking-widest mb-2">Valor único</p>
              <h3 className="font-heading text-2xl md:text-3xl font-bold">Pedicure em Gel</h3>
              <p className="text-muted-foreground font-body mt-2">Valor único, já com tudo incluso.</p>
            </div>
            <p className="text-gradient-gold font-heading text-4xl font-bold shrink-0">R$ 70,00</p>
          </div>
        </div>

        <ElaborateDecorations />

        <div
          ref={maintenanceRef}
          className={`max-w-5xl mx-auto mt-20 transition-all duration-700 ${maintenanceVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-center mb-10">
            <p className="text-primary font-body text-sm uppercase tracking-widest mb-3">Importante</p>
            <h3 className="text-2xl md:text-4xl font-heading font-bold">
              Regras de <span className="text-gradient-gold italic">manutenção</span>
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {maintenanceRules.map((rule, i) => (
              <div
                key={rule.title}
                className={`bg-gradient-card border border-border rounded-2xl p-6 transition-all duration-500 hover:border-primary/30 ${maintenanceVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: maintenanceVisible ? `${i * 100}ms` : "0ms" }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                    <rule.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="font-heading text-lg font-bold">{rule.title}</h4>
                </div>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">{rule.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
