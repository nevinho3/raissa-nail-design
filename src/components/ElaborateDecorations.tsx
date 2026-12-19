import { useScrollReveal } from "@/hooks/useScrollReveal";
import chromeDecoration from "@/assets/decoracao-elaborada-cromado.jpg.asset.json";
import floralDecoration from "@/assets/decoracao-elaborada-flor.jpg.asset.json";

const examples = [
  { image: chromeDecoration.url, alt: "Decoração elaborada com cromado prateado e pedraria", caption: "Cromado e pedraria" },
  { image: floralDecoration.url, alt: "Decoração elaborada com flor em relevo e detalhes pretos", caption: "Flor em relevo e detalhes artísticos" },
];

const ElaborateDecorations = () => {
  const { ref, visible } = useScrollReveal();

  return (
    <div ref={ref} className={`max-w-4xl mx-auto mt-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
      <div className="text-center mb-6">
        <h3 className="font-heading text-2xl md:text-3xl font-bold">Decorações <span className="text-gradient-gold italic">Elaboradas</span></h3>
        <p className="font-body text-sm text-muted-foreground mt-3">Detalhes que mostram o cuidado e a técnica por trás de cada criação.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {examples.map((example) => (
          <figure key={example.alt} className="group bg-card border border-border rounded-2xl overflow-hidden">
            <div className="aspect-[4/5] overflow-hidden">
              <img src={example.image} alt={example.alt} loading="lazy" decoding="async" width={768} height={960} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <figcaption className="p-4 text-center font-body text-sm text-primary">{example.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
};

export default ElaborateDecorations;