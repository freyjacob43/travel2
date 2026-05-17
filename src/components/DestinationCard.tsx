import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface Props {
  image: string;
  title: string;
  subtitle: string;
  price?: string;
  index?: number;
}

const DestinationCard = ({ image, title, subtitle, price, index = 0 }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    className="group relative overflow-hidden rounded-2xl cursor-pointer"
  >
    <div className="aspect-[3/4] overflow-hidden rounded-2xl">
      <motion.img
        src={image}
        alt={title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
    </div>

    <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent rounded-2xl" />

    <div className="absolute bottom-0 left-0 right-0 p-6">
      <p className="text-xs tracking-[0.2em] uppercase text-primary-foreground/70 mb-1">{subtitle}</p>
      <h3 className="heading-md !text-primary-foreground mb-2">{title}</h3>
      {price && (
        <p className="text-sm text-primary-foreground/80 mb-3">From <span className="text-gold-light font-medium">{price}</span></p>
      )}
      <div className="flex items-center gap-2 text-primary-foreground text-sm font-body tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span>Explore</span>
        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
      </div>
    </div>
  </motion.div>
);

export default DestinationCard;
