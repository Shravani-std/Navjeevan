import { CheckCircle2, FlaskConical, ShieldCheck } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { journeySteps, certifications, qualityProcessPoints } from "../data/content";
import { getIcon } from "../components/icons";
import PlantExterior1 from "../data/PlantExterior1.jpeg";
import PlantExterior2 from "../data/PlantExterior2.jpeg";
import PlantExterior3 from "../data/PlantExterior3.jpeg";
import ProcessingFloor1 from "../data/ProcessingFloor1.jpeg";
// import ProcessingFloor2 from "../data/ProcessingFloor2.jpeg";

export default function Quality() {
  return (
    <>
      <section style={{ backgroundColor: "var(--color-royal)" }} className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <p className="font-mr text-[var(--color-ghee-light)] text-sm mb-2">गुणवत्ता आणि प्रमाणपत्रे</p>
          <h1 className="font-display text-white text-4xl sm:text-5xl font-semibold tracking-tight">
            Quality &amp; Certifications
          </h1>
          <p className="text-white/75 mt-4 max-w-xl leading-relaxed">
            Purity isn't a claim — it's a process we repeat, batch after batch, day after day.
          </p>
        </div>
      </section>

      {/* Quality Control Process */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-20">
        <SectionHeading
          eyebrow="Quality Control Process"
          eyebrowMr="गुणवत्ता नियंत्रण प्रक्रिया"
          title="From Farm to Table"
          subtitle="A visual workflow of how every litre is handled, end to end."
        />

        <div className="mt-12 grid sm:grid-cols-3 gap-6 relative">
          <div
            className="hidden sm:block absolute top-9 left-[16%] right-[16%] h-[2px]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to right, var(--color-leaf) 0, var(--color-leaf) 8px, transparent 8px, transparent 16px)",
            }}
            aria-hidden="true"
          />
          {journeySteps.map((step) => {
            const Icon = getIcon(step.icon);
            return (
              <div key={step.step} className="relative bg-cream flex flex-col items-center text-center px-4">
                <div
                  className="w-[72px] h-[72px] rounded-full flex items-center justify-center relative z-10 border-4"
                  style={{ backgroundColor: "var(--color-royal)", borderColor: "var(--color-cream)", color: "white" }}
                >
                  <Icon size={28} />
                </div>
                <span className="mt-4 text-xs font-bold uppercase tracking-wider" style={{ color: "var(--color-ghee)" }}>
                  Step {step.step}
                </span>
                <h3 className="font-display font-semibold text-lg text-[var(--color-royal)] mt-1">{step.title}</h3>
                <p className="font-mr text-sm text-ink-soft/70 mt-1">{step.titleMr}</p>
                <p className="text-sm text-ink-soft mt-2 leading-relaxed max-w-[240px]">{step.desc}</p>
              </div>
            );
          })}
        </div>

        <ul className="mt-14 max-w-2xl mx-auto grid sm:grid-cols-2 gap-3">
          {qualityProcessPoints.map((p) => (
            <li key={p} className="flex gap-2.5 items-start bg-white rounded-xl border border-royal/10 p-4">
              <CheckCircle2 size={18} className="shrink-0 mt-0.5" style={{ color: "var(--color-leaf)" }} />
              <span className="text-sm text-ink-soft leading-relaxed">{p}</span>
            </li>
          ))}
        </ul>
      </section>

     {/* Laboratory Testing */}
      <section style={{ backgroundColor: "var(--color-cream-deep)" }} className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <FlaskConical size={32} style={{ color: "var(--color-leaf)" }} />
            <h2 className="font-display text-3xl font-semibold text-[var(--color-royal)] mt-4">
              Laboratory Testing
            </h2>
            <p className="mt-4 text-ink-soft leading-relaxed">
              Every batch of milk passes through our in-house laboratory before it's cleared
              for processing. Fat content, adulteration checks, microbial load, and freshness
              are all verified — not occasionally, but on every single collection round.
            </p>
            <p className="mt-3 text-ink-soft leading-relaxed">
              This same discipline carries through to finished products, with periodic checks
              on ghee, paneer, curd, and shrikhand batches before they leave the plant.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 rounded-2xl overflow-hidden border border-royal/10 h-64">
              <img
                src={ProcessingFloor1}
                alt="Technician monitoring processing equipment"
                className="w-full h-full object-cover"
              />
            </div>
            {["Fat & SNF testing", "Microbial screening", "Adulteration checks", "Freshness verification"].map((item) => (
              <div key={item} className="bg-white rounded-xl p-4 border border-royal/10 text-center">
                <ShieldCheck size={20} className="mx-auto" style={{ color: "var(--color-royal)" }} />
                <p className="text-xs font-medium text-[var(--color-royal)] mt-2">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Our Plant */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-20">
        <SectionHeading
          eyebrow="Our Facility"
          eyebrowMr="आमचा प्रकल्प"
          title="Inside Our Processing Plant"
          subtitle="A glimpse of the infrastructure behind every batch we produce."
        />
        <div className="mt-10 grid sm:grid-cols-3 gap-6">
          {[
            { src: PlantExterior1, alt: "Navjeevan Dairy Farm plant exterior" },
            { src: PlantExterior2, alt: "Processing plant loading and utility area" },
            { src: PlantExterior3, alt: "Plant premises and storage area" },
          ].map((img) => (
            <div
              key={img.alt}
              className="rounded-2xl overflow-hidden border border-royal/10 h-56"
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>
      {/* Certifications & Food Safety Standards */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-20">
        <SectionHeading
          eyebrow="Certifications"
          eyebrowMr="प्रमाणपत्रे"
          title="Recognised standards, consistently met"
        />
        <div className="mt-10 grid sm:grid-cols-3 gap-6">
          {certifications.map((cert) => {
            const Icon = getIcon(cert.icon);
            return (
              <div
                key={cert.name}
                className="flex flex-col items-center text-center gap-3 p-8 rounded-2xl bg-white border border-royal/10"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "var(--color-cream-deep)" }}
                >
                  <Icon size={28} style={{ color: "var(--color-leaf)" }} />
                </div>
                <h3 className="font-display font-semibold text-[var(--color-royal)]">{cert.name}</h3>
              </div>
            );
          })}
        </div>

        <div className="mt-12 max-w-2xl mx-auto rounded-2xl p-8 text-center" style={{ backgroundColor: "var(--color-royal)" }}>
          <h3 className="font-display text-xl font-semibold text-white">Food Safety Standards</h3>
          <p className="text-white/75 mt-3 leading-relaxed text-sm">
            We adhere to FSSAI food safety guidelines, ISO 22000 food safety management
            standards, and HACCP hazard-control protocols across collection, processing, and
            packaging — so every product meets the same standard, every time.
          </p>
        </div>
      </section>
    </>
  );
}
