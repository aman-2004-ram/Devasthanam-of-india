import { Temple } from "@/data/temples";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { MapPin, Flower2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface TempleCardProps {
  temple: Temple;
  index?: number;
}

export function TempleCard({ temple, index = 0 }: TempleCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
      data-testid={`card-temple-${temple.id}`}
    >
      <Link href={`/temples/${temple.id}`}>
        <div className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col hover-elevate">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={temple.images[0]}
              alt={temple.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {temple.featured && (
              <div className="absolute top-4 right-4">
                <Badge className="bg-primary/90 hover:bg-primary text-primary-foreground backdrop-blur-sm shadow-sm border-none">
                  Featured
                </Badge>
              </div>
            )}
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4">
              <div className="flex items-center gap-1.5 text-white/90">
                <MapPin className="w-3.5 h-3.5" />
                <span className="text-xs font-medium tracking-wide">
                  {temple.city}, {temple.state}
                </span>
              </div>
            </div>
          </div>
          
          <div className="p-5 md:p-6 flex flex-col flex-grow">
            <div className="flex items-start justify-between gap-4 mb-2">
              <h3 className="font-serif font-bold text-xl leading-tight text-foreground group-hover:text-primary transition-colors line-clamp-2">
                {temple.name}
              </h3>
            </div>
            
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
              {temple.description}
            </p>
            
            <div className="mt-auto flex flex-wrap items-center gap-2 pt-4 border-t border-border/50">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/50 px-2.5 py-1 rounded-md">
                <Flower2 className="w-3 h-3 text-primary" />
                <span>{temple.deity}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/50 px-2.5 py-1 rounded-md">
                <span className="font-medium text-accent">Style:</span>
                <span>{temple.architecturalStyle}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}