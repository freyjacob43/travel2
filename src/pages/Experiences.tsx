import { motion } from "framer-motion";
import { ArrowRight, Clock, Users, Star } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";

import maldives from "@/assets/dest-maldives.jpg";
import japan from "@/assets/dest-japan.jpg";
import iceland from "@/assets/dest-iceland.jpg";
import italy from "@/assets/dest-italy.jpg";
import peru from "@/assets/dest-peru.jpg";
import africa from "@/assets/dest-africa.jpg";

const experiences = [
  {
    image: maldives, title: "Private Island Retreat", location: "Maldives",
    duration: "7 Days", groupSize: "2-4", rating: "4.9",
    price: "$8,500", desc: "An exclusive overwater villa experience with private chef and sunset cruises."
  },
  {
    image: japan, title: "Cherry Blossom Journey", location: "Japan",
    duration: "10 Days", groupSize: "4-8", rating: "4.8",
    price: "$6,200", desc: "Immerse yourself in Japan's ancient traditions during sakura season."
  },
  {
    image: iceland, title: "Northern Lights Expedition", location: "Iceland",
    duration: "5 Days", groupSize: "6-10", rating: "4.9",
    price: "$5,800", desc: "Chase the aurora borealis across Iceland's dramatic volcanic landscape."
  },
  {
    image: italy, title: "Coastal Dolce Vita", location: "Italy",
    duration: "8 Days", groupSize: "2-6", rating: "4.7",
    price: "$7,400", desc: "Sail the Amalfi Coast with gourmet dining and hidden cove exploration."
  },
  {
    image: peru, title: "Inca Trail Discovery", location: "Peru",
    duration: "6 Days", groupSize: "4-8", rating: "4.8",
    price: "$4,900", desc: "Trek ancient paths to Machu Picchu with expert archaeologist guides."
  },
  {
    image: africa, title: "Great Migration Safari", location: "Kenya",
    duration: "9 Days", groupSize: "4-6", rating: "5.0",
    price: "$9,200", desc: "Witness the great migration from luxury tented camps in the Serengeti."
  },
];

const Experiences = () => (
  <main className="pt-28">
    <section className="section-padding max-w-7xl mx-auto">
      <AnimatedSection>
        <p className="label-text mb-4">Curated Journeys</p>
        <h1 className="heading-lg text-foreground mb-4">
          Unforgettable <span className="text-gradient-gold">Experiences</span>
        </h1>
        <p className="text-muted-foreground text-lg font-body font-light max-w-2xl mb-12">
          Each journey is a masterpiece — designed by our travel artisans, refined by your imagination.
        </p>
      </AnimatedSection>

      <div className="space-y-8">
        {experiences.map((exp, i) => (
          <AnimatedSection key={exp.title} delay={i * 0.05}>
            <div className="glass-card rounded-lg overflow-hidden group">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-2/5 aspect-video md:aspect-auto overflow-hidden">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="md:w-3/5 p-8 md:p-10 flex flex-col justify-between">
                  <div>
                    <p className="label-text mb-2">{exp.location}</p>
                    <h3 className="heading-md text-foreground mb-3">{exp.title}</h3>
                    <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6">{exp.desc}</p>
                    <div className="flex flex-wrap gap-6 text-xs text-muted-foreground font-body">
                      <span className="flex items-center gap-1.5"><Clock size={14} className="text-primary" /> {exp.duration}</span>
                      <span className="flex items-center gap-1.5"><Users size={14} className="text-primary" /> {exp.groupSize}</span>
                      <span className="flex items-center gap-1.5"><Star size={14} className="text-primary" /> {exp.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
                    <div>
                      <p className="text-xs text-muted-foreground">From</p>
                      <p className="text-2xl font-display text-primary">{exp.price}</p>
                      <p className="text-xs text-muted-foreground">per person</p>
                    </div>
                    <Link to="/contact" className="btn-primary text-xs py-3 px-6">
                      Inquire <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  </main>
);

export default Experiences;
