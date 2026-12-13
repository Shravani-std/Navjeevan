import { Target, Compass, CheckCircle2, Award } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { useSiteContent } from "../data/useSiteContent";
import { site, missionPoints, journeyMilestones } from "../data/content";
import FounderImg from "../data/founder.jpeg";

export default function About() {
  const { about } = useSiteContent();
  return (
    <>
      {/* Page header */}
      <section style={{ backgroundColor: "var(--color-royal)" }} className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <p className="font-mr text-[var(--color-ghee-light)] text-sm mb-2">आमच्याबद्दल</p>
          <h1 className="font-display text-white text-4xl sm:text-5xl font-semibold tracking-tight">
            About Navjeevan Dairy Farm
          </h1>
          <p className="text-white/75 mt-4 max-w-xl leading-relaxed">
            Two decades of carrying milk from farmer to family, the honest way.
          </p>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-20 grid lg:grid-cols-[1fr_1fr] gap-12">
        <div>
          <SectionHeading align="left" eyebrow="Our Introduction" title="Rooted in Kolhapur, trusted across Maharashtra" />
          <div className="mt-6 space-y-4 text-ink-soft leading-relaxed">
            {about?.text?.trim() ? (
              about.text.split(/\n\s*\n/).map((para, i) => <p key={i}>{para}</p>)
            ) : (
              <>
            <p>
              <strong className="text-[var(--color-royal)]">{site.name}</strong> is one of the
              trusted and well-recognised dairy brands in the Kolhapur region, committed to
              delivering fresh, pure, and high-quality dairy products to thousands of families
              every day. Established on <strong>{site.founded}</strong>, the dairy was founded by{" "}
              <strong>{site.founder}</strong> with a vision to support local dairy farmers while
              providing consumers with nutritious and hygienically processed milk and milk
              products.
            </p>
            <p>
              Inspired by the principles of Operation Flood, Navjeevan Dairy Farm has steadily
              grown into a modern dairy enterprise by combining traditional values with advanced
              dairy processing technology   achieving milestones across milk procurement, farmer
              development, animal healthcare, breeding support, processing, and distribution.
            </p>
            <p>
              Today, we operate a state-of-the-art processing plant with a capacity of{" "}
              <strong>{site.capacity}</strong> at <strong>{site.location}</strong>, equipped with
              modern infrastructure and stringent quality control systems.
            </p>
          </>
            )}
          </div>
        </div>

        <div
          className="rounded-2xl p-8 sm:p-10 flex flex-col gap-6"
          style={{ backgroundColor: "var(--color-cream-deep)" }}
        >
          <h3 className="font-display text-xl font-semibold text-[var(--color-royal)]">
            At a glance
          </h3>
          {[
            { label: "Founded", value: site.founded },
            { label: "Founder", value: site.founder },
            { label: "Plant capacity", value: site.capacity },
            { label: "Plant location", value: site.location },
            { label: "Farmer network", value: "50,000+ farmers" },
            { label: "Product range", value: "Milk, Ghee, Paneer, Curd, Buttermilk, Shrikhand, Basundi" },
          ].map((row) => (
            <div key={row.label} className="flex justify-between gap-4 border-b border-royal/10 pb-3 last:border-0 last:pb-0">
              <span className="text-sm text-ink-soft">{row.label}</span>
              <span className="text-sm font-semibold text-[var(--color-royal)] text-right">{row.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Vision & Mission */}
      <section style={{ backgroundColor: "var(--color-cream-deep)" }} className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-8 sm:p-10 border border-royal/10">
            <Compass size={28} style={{ color: "var(--color-leaf)" }} />
            <h3 className="font-display text-2xl font-semibold text-[var(--color-royal)] mt-4">
              Our Vision
            </h3>
            <p className="text-ink-soft mt-3 leading-relaxed">
              To become Maharashtra's most trusted dairy brand by delivering premium-quality
              dairy products while empowering dairy farmers through sustainable growth,
              innovation, and ethical business practices.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 sm:p-10 border border-royal/10">
            <Target size={28} style={{ color: "var(--color-leaf)" }} />
            <h3 className="font-display text-2xl font-semibold text-[var(--color-royal)] mt-4">
              Our Mission
            </h3>
            <ul className="mt-3 space-y-2.5">
              {missionPoints.map((point) => (
                <li key={point} className="flex gap-2.5 text-ink-soft leading-relaxed">
                  <CheckCircle2 size={18} className="shrink-0 mt-0.5" style={{ color: "var(--color-ghee)" }} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-20">
        <SectionHeading eyebrow="Milestones" eyebrowMr="आमचा प्रवास" title="Our Journey" />
        <div className="mt-12 relative max-w-2xl mx-auto">
          <div
            className="absolute left-[27px] top-2 bottom-2 w-[2px]"
            style={{ backgroundColor: "var(--color-royal)", opacity: 0.15 }}
            aria-hidden="true"
          />
          <div className="space-y-8">
            {journeyMilestones.map((m) => (
              <div key={m.year} className="relative flex gap-6">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center font-display font-bold text-xs shrink-0 z-10 text-white text-center leading-tight"
                  style={{ backgroundColor: "var(--color-royal)" }}
                >
                  {m.year}
                </div>
                <p className="text-ink-soft leading-relaxed pt-3.5">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
<section style={{ backgroundColor: "var(--color-royal)" }} className="py-16 sm:py-20">
  <div className="max-w-7xl mx-auto px-6 sm:px-8">
    <SectionHeading light eyebrow="Leadership" eyebrowMr="नेतृत्व" title="Founder" />
    <div className="mt-10 max-w-2xl mx-auto bg-white/5 border border-white/10 rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row gap-6 items-center text-center sm:text-left">
      {FounderImg ? (
        <img
          src={FounderImg}
          alt={site.founder}
          className="w-24 h-24 rounded-full object-cover shrink-0"
        />
      ) : (
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center font-display text-3xl font-bold shrink-0"
          style={{ backgroundColor: "var(--color-ghee)", color: "var(--color-royal-dark)" }}
        >
          {site.founder.split(" ")[1]?.charAt(0)}
          {site.founder.split(" ")[2]?.charAt(0)}
        </div>
      )}
      <div>
        <h3 className="font-display text-xl font-semibold text-white">{site.founder}</h3>
        <p className="text-[var(--color-ghee-light)] text-sm font-medium mt-0.5">
          Founder, {site.name}
        </p>
        <p className="text-white/75 mt-3 leading-relaxed text-sm">
          With a passion for rural development and dairy excellence, {site.founder}{" "}
          established {site.name} to create a bridge between hardworking dairy farmers and
          consumers seeking pure, high-quality dairy products. His vision continues to
          guide the organisation toward sustainable growth, innovation, and customer
          satisfaction.
        </p>
      </div>
    </div>
  </div>
</section>

      {/* Awards & Recognition (placeholder for future content) */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-20">
        <SectionHeading eyebrow="Recognition" eyebrowMr="पुरस्कार" title="Awards & Recognition" />
        <div className="mt-10 grid sm:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-2xl border border-dashed border-royal/20 p-8 flex flex-col items-center text-center gap-3"
            >
              <Award size={28} style={{ color: "var(--color-ghee)" }} />
              <p className="text-sm text-ink-soft/70">Recognition details coming soon</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
