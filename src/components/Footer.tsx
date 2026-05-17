import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-secondary/40">
    <div className="max-w-7xl mx-auto section-padding pb-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        <div className="md:col-span-1">
          <Link to="/" className="font-display text-2xl tracking-wider text-foreground">
            Wander<span className="text-gradient-gold">Lux</span>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            Curating extraordinary journeys to the world's most breathtaking destinations since 2012.
          </p>
        </div>

        <div>
          <h4 className="label-text mb-6">Explore</h4>
          <div className="flex flex-col gap-3">
            {["Destinations", "Experiences", "About", "Contact"].map((item) => (
              <Link
                key={item}
                to={`/${item.toLowerCase()}`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="label-text mb-6">Destinations</h4>
          <div className="flex flex-col gap-3">
            {["Maldives", "Japan", "Iceland", "Italy", "Peru", "Kenya"].map((d) => (
              <span key={d} className="text-sm text-muted-foreground">{d}</span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="label-text mb-6">Contact</h4>
          <div className="flex flex-col gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><MapPin size={14} className="text-primary" /> Stockholm, Sweden</span>
            <span className="flex items-center gap-2"><Phone size={14} className="text-primary" /> +46 8 123 4567</span>
            <span className="flex items-center gap-2"><Mail size={14} className="text-primary" /> hello@wanderlux.com</span>
          </div>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">© 2026 WanderLux. All rights reserved.</p>
        <div className="flex gap-6 text-xs text-muted-foreground">
          <span className="hover:text-foreground transition-colors cursor-pointer">Privacy</span>
          <span className="hover:text-foreground transition-colors cursor-pointer">Terms</span>
          <span className="hover:text-foreground transition-colors cursor-pointer">Cookies</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
