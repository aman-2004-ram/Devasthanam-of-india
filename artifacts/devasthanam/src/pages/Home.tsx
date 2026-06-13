import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Search, Map, BookOpen, Compass, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { temples } from "@/data/temples";
import { TempleCard } from "@/components/TempleCard";
import { AnimatedCounter } from "@/components/AnimatedCounter";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/temples?q=${encodeURIComponent(searchQuery)}`);
    } else {
      setLocation('/temples');
    }
  };

  const featuredTemples = temples.filter(t => t.featured).slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-48 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background z-10" />
          <img
            src="/images/temples/brihadeeswarar.png"
            alt="Indian Temple Background"
            className="w-full h-full object-cover opacity-30 dark:opacity-20 mix-blend-overlay"
          />
        </div>

        <div className="container mx-auto px-4 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="flex justify-center mb-6">
              <div className="p-3 bg-primary/10 rounded-full">
                <Flame className="w-8 h-8 text-primary animate-wiggle" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-foreground tracking-tight">
              Discover India's <span className="text-primary italic">Sacred</span> Heritage
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed font-sans max-w-2xl mx-auto">
              A friendly explorer's guide to the history, mythology, and practical visiting details of magnificent temples across the subcontinent.
            </p>

            <form onSubmit={handleSearch} className="relative max-w-xl mx-auto group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              </div>
              <Input
                type="search"
                placeholder="Search by temple name, deity, or state..."
                className="w-full pl-12 pr-24 py-6 text-lg rounded-full border-2 border-border/50 bg-background/80 backdrop-blur-sm focus-visible:ring-primary shadow-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search-home"
              />
              <div className="absolute inset-y-2 right-2">
                <Button type="submit" className="rounded-full px-6" data-testid="button-submit-search">
                  Explore
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 max-w-4xl mx-auto">
            <AnimatedCounter value={10} label="Sacred Sites" />
            <AnimatedCounter value={8} label="States Covered" />
            <AnimatedCounter value={15} label="Deities" />
            <AnimatedCounter value={5} label="Architectural Styles" />
          </div>
        </div>
      </section>

      {/* Featured Temples */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Featured Destinations</h2>
              <p className="text-muted-foreground max-w-2xl text-lg">
                Begin your spiritual journey with these architectural marvels that have stood the test of time.
              </p>
            </motion.div>
            <Button
              variant="outline"
              className="w-fit border-primary/20 hover:border-primary/50 text-primary"
              onClick={() => setLocation('/temples')}
              data-testid="button-view-all"
            >
              View all temples
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTemples.map((temple, idx) => (
              <TempleCard key={temple.id} temple={temple} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* How to use */}
      <section className="py-20 md:py-32 bg-primary/5 dark:bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">How to Use This Guide</h2>
            <p className="text-muted-foreground text-lg">
              Everything you need to know for your first temple visit, neatly organized.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card p-8 rounded-2xl border border-border/50 text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3">Read the Story</h3>
              <p className="text-muted-foreground">
                Understand the mythology and history behind each site before you arrive, making your visit deeply meaningful.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card p-8 rounded-2xl border border-border/50 text-center"
            >
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-secondary">
                <Compass className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3">Check Etiquette</h3>
              <p className="text-muted-foreground">
                Learn about dress codes, timing, and respectful practices so you can focus on the experience without worry.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-card p-8 rounded-2xl border border-border/50 text-center"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 text-accent">
                <Map className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3">Plan Your Route</h3>
              <p className="text-muted-foreground">
                Find nearby attractions and practical accessibility information to build your perfect itinerary.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}