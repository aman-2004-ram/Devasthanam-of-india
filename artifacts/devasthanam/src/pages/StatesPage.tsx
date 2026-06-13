import { states } from "@/data/states";
import { Link } from "wouter";
import { Map, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function StatesPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
          <Map className="w-8 h-8" />
        </div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Browse by State</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          India's incredible diversity is reflected in its temple architecture. From the towering Dravidian gopurams in the South to the Nagara-style shikharas in the North, discover the unique flavor of devotion in every region.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {states.map((state, index) => (
          <motion.div
            key={state.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <Link href={`/temples?state=${encodeURIComponent(state.name.toLowerCase())}`}>
              <div className="group h-full bg-card hover:bg-accent/5 border border-border rounded-2xl p-6 transition-all duration-300 hover:shadow-md hover:border-accent/30 cursor-pointer flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-serif font-bold text-foreground group-hover:text-accent transition-colors">
                    {state.name}
                  </h2>
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                  {state.description}
                </p>
                <div className="pt-4 border-t border-border mt-auto">
                  <span className="text-sm font-medium text-foreground">
                    {state.templeCount} {state.templeCount === 1 ? 'featured temple' : 'featured temples'}
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}