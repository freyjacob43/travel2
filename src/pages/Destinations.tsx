import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import DestinationCard from "@/components/DestinationCard";

import maldives from "@/assets/dest-maldives.jpg";
import japan from "@/assets/dest-japan.jpg";
import iceland from "@/assets/dest-iceland.jpg";
import italy from "@/assets/dest-italy.jpg";
import peru from "@/assets/dest-peru.jpg";
import africa from "@/assets/dest-africa.jpg";

const allDestinations = [
  { image: maldives, title: "Maldives", subtitle: "Indian Ocean", price: "$4,200", region: "Asia" },
  { image: japan, title: "Kyoto", subtitle: "Japan", price: "$3,800", region: "Asia" },
  { image: iceland, title: "Iceland", subtitle: "Nordic", price: "$3,500", region: "Europe" },
  { image: italy, title: "Amalfi Coast", subtitle: "Italy", price: "$4,600", region: "Europe" },
  { image: peru, title: "Machu Picchu", subtitle: "Peru", price: "$3,200", region: "Americas" },
  { image: africa, title: "Serengeti", subtitle: "Kenya", price: "$5,100", region: "Africa" },
];

const filters = ["All", "Europe", "Asia", "Americas", "Africa"];

const Destinations = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? allDestinations : allDestinations.filter((d) => d.region === active);

  return (
    <main className="pt-28">
      <section className="section-padding max-w-7xl mx-auto">
        <AnimatedSection>
          <p className="label-text mb-4">Our Destinations</p>
          <h1 className="heading-lg text-foreground mb-8">
            Explore the <span className="text-gradient-gold">World</span>
          </h1>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="flex flex-wrap gap-3 mb-12">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-6 py-2 text-xs tracking-widest uppercase font-body border transition-all duration-300 ${
                  active === f
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((d, i) => (
            <DestinationCard key={d.title} {...d} index={i} />
          ))}
        </div>
      </section>
    </main>
  );
};

export default Destinations;
