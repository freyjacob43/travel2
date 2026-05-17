import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { useRef } from "react";
import AnimatedSection from "@/components/AnimatedSection";

import heroImg from "@/assets/hero-travel.jpg";
import maldives from "@/assets/dest-maldives.jpg";
import japan from "@/assets/dest-japan.jpg";
import iceland from "@/assets/dest-iceland.jpg";
import italy from "@/assets/dest-italy.jpg";
import peru from "@/assets/dest-peru.jpg";
import africa from "@/assets/dest-africa.jpg";
import featureSafari from "@/assets/feature-safari.jpg";
import featureSantorini from "@/assets/feature-santorini.jpg";
import featureYacht from "@/assets/feature-yacht.jpg";
import featureAurora from "@/assets/feature-aurora.jpg";

const destinations = [
  { image: maldives, title: "Maldives", subtitle: "Indian Ocean", price: "$4,200" },
  { image: japan, title: "Kyoto", subtitle: "Japan", price: "$3,800" },
  { image: iceland, title: "Iceland", subtitle: "Nordic", price: "$3,500" },
  { image: italy, title: "Amalfi Coast", subtitle: "Italy", price: "$4,600" },
  { image: peru, title: "Machu Picchu", subtitle: "Peru", price: "$3,200" },
  { image: africa, title: "Serengeti", subtitle: "Kenya", price: "$5,100" },
];

const experiences = [
  { image: featureSafari, title: "Safari Luxury", location: "Kenya · Tanzania", desc: "Private game drives through the Serengeti with luxury tented camps under African skies." },
  { image: featureSantorini, title: "Greek Islands", location: "Santorini · Mykonos", desc: "Island-hop through whitewashed villages, sapphire waters, and world-class cuisine." },
  { image: featureYacht, title: "Mediterranean Cruise", location: "Amalfi · Capri", desc: "Private yacht journeys along the most glamorous coastlines in the world." },
  { image: featureAurora, title: "Northern Lights", location: "Iceland · Norway", desc: "Chase the aurora from luxury glass lodges in the Arctic wilderness." },
];

const Index = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <main>
      {/* Hero */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.img
          src={heroImg}
          alt="Luxury Maldives resort at golden hour"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ y: heroY }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 text-center px-6 max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="label-text mb-6"
          >
            Luxury Travel Redefined
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="heading-xl text-foreground mb-6"
          >
            Your Next
            <br />
            <span className="text-gradient-gold italic">Adventure</span>
            <br />
            Awaits
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 font-body font-light"
          >
            Handcrafted journeys to the world's most breathtaking destinations.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/destinations" className="btn-primary">
              Explore Destinations <ArrowRight size={16} />
            </Link>
            <Link to="/experiences" className="btn-outline">
              <Play size={14} /> Watch Story
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 rounded-full border-2 border-foreground/30 flex items-start justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 h-2 rounded-full bg-primary"
            />
          </div>
        </motion.div>
      </section>

      {/* Horizontal Scroll Destinations */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
              <div>
                <p className="label-text mb-4">Curated For You</p>
                <h2 className="heading-lg text-foreground">
                  Featured <span className="text-gradient-gold italic">Destinations</span>
                </h2>
              </div>
              <Link
                to="/destinations"
                className="flex items-center gap-2 text-primary text-sm tracking-widest uppercase font-body hover:gap-3 transition-all"
              >
                View All <ArrowRight size={14} />
              </Link>
            </div>
          </AnimatedSection>

          {/* Horizontal scroll cards */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {destinations.map((d, i) => (
              <motion.div
                key={d.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="snap-start shrink-0 w-[280px] md:w-[320px] group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4">
                  <img
                    src={d.image}
                    alt={d.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="flex items-center gap-2 text-background text-sm font-body tracking-wider uppercase">
                      <span>Explore</span>
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
                <div className="px-1">
                  <p className="text-xs text-muted-foreground tracking-widest uppercase mb-1">{d.subtitle}</p>
                  <h3 className="font-display text-xl text-foreground">{d.title}</h3>
                  {d.price && (
                    <p className="text-sm text-muted-foreground mt-1">From <span className="text-primary font-medium">{d.price}</span></p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Experience Grid */}
      <section className="section-padding bg-secondary/50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="label-text mb-4">Unforgettable Moments</p>
            <h2 className="heading-lg text-foreground">
              Signature <span className="text-gradient-gold italic">Experiences</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[280px]">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative overflow-hidden rounded-2xl group cursor-pointer ${
                  i === 0 ? "md:col-span-2 md:row-span-2" : ""
                }`}
              >
                <img
                  src={exp.image}
                  alt={exp.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs tracking-[0.2em] uppercase text-primary-foreground/70 mb-1">{exp.location}</p>
                  <h3 className="font-display text-xl md:text-2xl text-primary-foreground mb-2">{exp.title}</h3>
                  <p className={`text-sm text-primary-foreground/80 font-body font-light leading-relaxed ${i === 0 ? "" : "hidden md:hidden lg:block"}`}>
                    {exp.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="relative rounded-3xl overflow-hidden">
              <img
                src={featureYacht}
                alt="Luxury yacht in Mediterranean"
                loading="lazy"
                className="w-full h-[500px] md:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
              <div className="absolute inset-0 flex items-center">
                <div className="px-8 md:px-16 max-w-xl">
                  <AnimatedSection>
                    <p className="label-text mb-4 !text-primary-foreground/70">Start Your Journey</p>
                    <h2 className="heading-lg !text-primary-foreground mb-6">
                      Let Us Craft Your
                      <br />
                      <span className="italic text-gold-light">Perfect Escape</span>
                    </h2>
                    <p className="text-primary-foreground/80 text-lg font-body font-light mb-8">
                      Every detail considered. Every moment unforgettable. Your dream journey is one conversation away.
                    </p>
                    <Link to="/contact" className="btn-primary">
                      Plan Your Trip <ArrowRight size={16} />
                    </Link>
                  </AnimatedSection>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
