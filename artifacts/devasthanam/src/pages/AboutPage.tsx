import { Flame, Heart, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20 max-w-4xl">
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6">
          <Flame className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">About Devasthanam</h1>
        <p className="text-xl text-muted-foreground">
          Demystifying India's sacred heritage for the curious traveler.
        </p>
      </div>

      <div className="space-y-12">
        <section className="bg-card border border-border p-8 md:p-12 rounded-3xl shadow-sm">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-6">Our Mission</h2>
          <div className="prose prose-lg dark:prose-invert prose-p:text-muted-foreground">
            <p>
              India is home to millions of temples, each a living repository of art, history, and profound philosophy. For a first-time visitor, stepping into one of these massive complexes can be overwhelming. There are ancient rituals, strict dress codes, and complex mythologies that aren't always easily explained at the gate.
            </p>
            <p>
              <strong>Devasthanam</strong> was created to bridge this gap. We want to be your friendly, knowledgeable guide — providing the context you need to turn a confusing visit into a deeply meaningful experience. We believe that understanding the story behind the stone makes the architecture come alive.
            </p>
          </div>
        </section>

        <div className="grid md:grid-cols-2 gap-8">
          <section className="bg-secondary/10 border border-secondary/20 p-8 rounded-3xl">
            <div className="mb-4">
              <Heart className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-xl font-serif font-bold text-foreground mb-3">Respectful & Inclusive</h3>
            <p className="text-muted-foreground leading-relaxed">
              We write for everyone. Whether you are a devout pilgrim, a student of architecture, or a casual tourist, our guides are designed to be accessible, jargon-free, and deeply respectful of the traditions they describe.
            </p>
          </section>

          <section className="bg-primary/5 border border-primary/10 p-8 rounded-3xl">
            <div className="mb-4">
              <Code2 className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-serif font-bold text-foreground mb-3">Open & Static</h3>
            <p className="text-muted-foreground leading-relaxed">
              This project is built as a fast, accessible, static web application. It requires no backend, loads instantly, and runs seamlessly on mobile devices — perfect for reading while you're standing outside a temple gate with spotty reception.
            </p>
          </section>
        </div>

        <section className="text-center py-12">
          <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Get in Touch</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Have a temple you'd like us to feature? Found an inaccuracy in our historical data? We'd love to hear from you.
          </p>
          <Button asChild size="lg" className="rounded-full px-8">
            <a href="mailto:hello@devasthanam.example.com">
              Contact Us
            </a>
          </Button>
        </section>
      </div>
    </div>
  );
}