import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Users, Leaf } from "lucide-react";
import Hero from "../components/Hero";
import SectionHeading from "../components/SectionHeading";
import WaveDivider from "../components/WaveDivider";
import CategoryCard from "../components/CategoryCard";
import ReviewCard from "../components/ReviewCard";
import MilkCursorTrail from "../components/MilkCursorTrail";
import MilkWave from "../components/MilkWave";
import Banners from "../components/Banners";
import { reviews, journeySteps, certifications } from "../data/content";
import { getIcon } from "../components/icons";

export default function Home() {
  return (
    <>
      {/* signature interactive touch: creamy droplets trailing the cursor */}
      <MilkCursorTrail />

      <Hero />

      {/* animated milk-wave spacer, replaces the old plain spacer */}
      <MilkWave />

      {/* banners managed in the admin panel (hidden until one is added) */}
      <Banners />

      {/* About overview */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Since 2002"
            eyebrowMr="आमच्याबद्दल"
            title="A dairy built on the trust of farmers, not just consumers."
          />
          <p className="mt-5 text-ink-soft leading-relaxed">
            Founded by Mr. Deepak Vasantrav Koli and inspired by the principles of Operation
            Flood, Navjeevan Dairy Farm has grown from a single vision   supporting local dairy
            farmers   into a modern enterprise spanning milk procurement, farmer development,
            animal healthcare, and distribution across Maharashtra.
          </p>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Every drop is processed at our state-of-the-art plant in Takwade, Taluka Shirol,
            under strict hygiene and quality control   because purity isn't a claim we make,
            it's a standard we maintain daily.
          </p>
          <Link
            to="/about"
            className="mt-7 inline-flex items-center gap-2 font-semibold"
            style={{ color: "var(--color-leaf)" }}
          >
            Read our full story
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {[
            { icon: Users, title: "Farmer-first", text: "50,000+ farmers empowered with fair procurement and steady income." },
            { icon: ShieldCheck, title: "Lab-tested", text: "Every batch verified at every stage, from collection to packaging." },
            { icon: Leaf, title: "Traditional roots", text: "Recipes for ghee, shrikhand and basundi rooted in Maharashtrian tradition." },
          ].map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-2xl border border-royal/10 bg-white sm:[&:first-child]:col-span-2"
            >
              <item.icon size={22} style={{ color: "var(--color-royal)" }} />
              <h3 className="font-display font-semibold text-[var(--color-royal)] mt-3">{item.title}</h3>
              <p className="text-sm text-ink-soft mt-1.5 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Product Categories */}
      <section style={{ backgroundColor: "var(--color-cream-deep)" }} className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <SectionHeading
            eyebrow="What we make"
            eyebrowMr="उत्पादन श्रेणी"
            title="From the milking shed to your kitchen shelf"
            subtitle="Six product families, every one of them tested, traditional, and trusted."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <CategoryCard name="Milk" desc="Cow & buffalo milk, chilled fresh daily." filterTo="Milk" />
            <CategoryCard name="Ghee" desc="Bilona-style, slow-simmered for aroma." filterTo="Ghee" />
            <CategoryCard name="Paneer / Curd" desc="Soft paneer and naturally set curd." filterTo="Paneer" />
            <CategoryCard name="Buttermilk" desc="Light, tangy taak for every meal." filterTo="Buttermilk" />
          </div>
        </div>
      </section>

      {/* Quality Assurance teaser */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-20">
        <SectionHeading
          eyebrow="From farm to table"
          eyebrowMr="शेतापासून ताटापर्यंत"
          title="Three checkpoints, zero compromises"
          subtitle="Every litre passes through the same disciplined journey before it reaches you."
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
                  className="w-[72px] h-[72px] rounded-full flex items-center justify-center font-display font-bold text-xl relative z-10 border-4"
                  style={{
                    backgroundColor: "var(--color-royal)",
                    borderColor: "var(--color-cream)",
                    color: "white",
                  }}
                >
                  <Icon size={28} />
                </div>
                <span
                  className="mt-4 text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--color-ghee)" }}
                >
                  Step {step.step}
                </span>
                <h3 className="font-display font-semibold text-lg text-[var(--color-royal)] mt-1">
                  {step.title}
                </h3>
                <p className="font-mr text-sm text-ink-soft/70 mt-1">{step.titleMr}</p>
                <p className="text-sm text-ink-soft mt-2 leading-relaxed max-w-[240px]">{step.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {certifications.map((cert) => {
            const Icon = getIcon(cert.icon);
            return (
              <div
                key={cert.name}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-royal/15 bg-white text-sm font-semibold text-[var(--color-royal)]"
              >
                <Icon size={16} style={{ color: "var(--color-leaf)" }} />
                {cert.name}
              </div>
            );
          })}
        </div>
      </section>

      <WaveDivider fill="var(--color-royal)" />

      {/* The Navjeevan Experience */}
      <section style={{ backgroundColor: "var(--color-royal)" }} className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <SectionHeading
            light
            eyebrow="The Navjeevan Experience"
            eyebrowMr="नवजीवन अनुभव"
            title="What 23 years of trust looks like, in numbers and in stories"
            subtitle="From the farmer at the collection centre to the family at the breakfast table   every link in our chain is built on consistency."
          />
          <div className="mt-12 grid sm:grid-cols-3 gap-6">
            {[
              { stat: "Twice-daily", label: "milk collection from our farmer network" },
              { stat: "Cold-chain", label: "storage and transport, end to end" },
              { stat: "23+ years", label: "of consistent quality across Maharashtra" },
            ].map((item) => (
              <div
                key={item.label}
                className="p-7 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
              >
                <p className="font-display text-2xl font-semibold" style={{ color: "var(--color-ghee-light)" }}>
                  {item.stat}
                </p>
                <p className="text-white/75 text-sm mt-2 leading-relaxed">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider fill="var(--color-cream)" flip />

      {/* Reviews */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-20">
        <SectionHeading
          eyebrow="In their words"
          eyebrowMr="ग्राहकांचा अभिप्राय"
          title="Families across Maharashtra, every morning"
        />
        <div className="mt-12 grid sm:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <ReviewCard key={r.name} {...r} />
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-20">
        <div
          className="rounded-[28px] px-8 sm:px-14 py-12 sm:py-16 text-center relative overflow-hidden"
          style={{ backgroundColor: "var(--color-leaf-dark)" }}
        >
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 15% 30%, white 0, transparent 35%), radial-gradient(circle at 85% 75%, white 0, transparent 35%)",
            }}
            aria-hidden="true"
          />
          <h2 className="relative font-display text-3xl sm:text-4xl font-semibold text-white max-w-xl mx-auto leading-tight">
            Ready to bring Navjeevan purity to your table?
          </h2>
          <p className="relative text-white/80 mt-4 max-w-md mx-auto">
            Reach out for bulk orders, distributorship, or just to say hello.
          </p>
          <Link
            to="/contact"
            className="relative inline-flex items-center gap-2 mt-7 px-8 py-3.5 rounded-full font-semibold transition-transform hover:scale-[1.03] active:scale-[0.98]"
            style={{ backgroundColor: "var(--color-ghee)", color: "var(--color-royal-dark)" }}
          >
            Enquire Now
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}