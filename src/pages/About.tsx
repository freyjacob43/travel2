import AnimatedSection from "@/components/AnimatedSection";
import heroImg from "@/assets/hero-santorini.jpg";

const values = [
  { title: "Authenticity", desc: "We believe the best journeys are those that connect you deeply with a place, its people, and its culture." },
  { title: "Excellence", desc: "Every detail matters — from the thread count of your sheets to the expertise of your private guide." },
  { title: "Sustainability", desc: "We partner with eco-conscious properties and support local communities in every destination." },
  { title: "Exclusivity", desc: "Access to experiences, venues, and moments that are simply unavailable to the ordinary traveler." },
];

const About = () => (
  <main className="pt-28">
    {/* Hero */}
    <section className="section-padding max-w-7xl mx-auto">
      <AnimatedSection>
        <p className="label-text mb-4">Our Story</p>
        <h1 className="heading-lg text-foreground mb-6">
          Crafting Dreams Into <span className="text-gradient-gold">Journeys</span>
        </h1>
        <p className="text-muted-foreground text-lg font-body font-light max-w-3xl leading-relaxed">
          Founded in 2012 in Stockholm, WanderLux was born from a simple belief: travel should be transformative. 
          We are a collective of explorers, dreamers, and meticulous planners who believe that the world's greatest 
          destinations deserve to be experienced with intention, luxury, and a deep respect for the places we visit.
        </p>
      </AnimatedSection>
    </section>

    {/* Image */}
    <section className="px-6 md:px-12 lg:px-24">
      <AnimatedSection>
        <div className="max-w-7xl mx-auto rounded-lg overflow-hidden aspect-[21/9]">
          <img src={heroImg} alt="WanderLux team exploring" loading="lazy" className="w-full h-full object-cover" />
        </div>
      </AnimatedSection>
    </section>

    {/* Values */}
    <section className="section-padding max-w-7xl mx-auto">
      <AnimatedSection className="text-center mb-16">
        <p className="label-text mb-4">What We Stand For</p>
        <h2 className="heading-lg text-foreground">
          Our <span className="text-gradient-gold">Values</span>
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {values.map((v, i) => (
          <AnimatedSection key={v.title} delay={i * 0.1}>
            <div className="glass-card p-8 rounded-lg hover:border-primary/30 transition-colors duration-300">
              <h3 className="font-display text-xl text-foreground mb-3">{v.title}</h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">{v.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>

    {/* Stats */}
    <section className="section-padding bg-secondary/20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        {[
          { val: "13+", label: "Years of Excellence" },
          { val: "50+", label: "Countries Explored" },
          { val: "12,000+", label: "Journeys Crafted" },
        ].map((s, i) => (
          <AnimatedSection key={s.label} delay={i * 0.1}>
            <p className="text-5xl font-display text-primary mb-2">{s.val}</p>
            <p className="text-sm tracking-widest uppercase text-muted-foreground font-body">{s.label}</p>
          </AnimatedSection>
        ))}
      </div>
    </section>
  </main>
);

export default About;
