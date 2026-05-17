import { useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", destination: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! We'll be in touch within 24 hours.");
    setForm({ name: "", email: "", destination: "", message: "" });
  };

  return (
    <main className="pt-28">
      <section className="section-padding max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info */}
          <AnimatedSection>
            <p className="label-text mb-4">Get In Touch</p>
            <h1 className="heading-lg text-foreground mb-6">
              Let's Plan Your <span className="text-gradient-gold">Dream Journey</span>
            </h1>
            <p className="text-muted-foreground font-body font-light leading-relaxed mb-12">
              Our travel concierge team is ready to craft your perfect itinerary. Share your vision and we'll handle every detail.
            </p>

            <div className="space-y-6">
              {[
                { icon: MapPin, label: "Visit Us", value: "Strandvägen 7, Stockholm, Sweden" },
                { icon: Phone, label: "Call Us", value: "+46 8 123 4567" },
                { icon: Mail, label: "Email Us", value: "hello@wanderlux.com" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-body text-muted-foreground mb-1">{item.label}</p>
                    <p className="text-foreground font-body">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Form */}
          <AnimatedSection delay={0.2}>
            <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10 rounded-lg space-y-6">
              {[
                { name: "name" as const, label: "Full Name", type: "text", placeholder: "Your name" },
                { name: "email" as const, label: "Email", type: "email", placeholder: "your@email.com" },
                { name: "destination" as const, label: "Dream Destination", type: "text", placeholder: "Where do you dream of going?" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="label-text mb-2 block">{field.label}</label>
                  <input
                    type={field.type}
                    required
                    placeholder={field.placeholder}
                    value={form[field.name]}
                    onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                    className="w-full bg-secondary/50 border border-border rounded px-4 py-3 text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              ))}

              <div>
                <label className="label-text mb-2 block">Message</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us about your dream trip..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-secondary/50 border border-border rounded px-4 py-3 text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>

              <button type="submit" className="btn-primary w-full justify-center">
                Send Inquiry <Send size={16} />
              </button>
            </form>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
};

export default Contact;
