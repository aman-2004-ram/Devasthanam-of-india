import { Link } from "wouter";
import { Flame } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="p-2 bg-primary/10 rounded-full">
                <Flame className="w-5 h-5 text-primary" />
              </div>
              <span className="font-serif font-bold text-xl tracking-tight text-foreground">
                Devasthanam
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              A friendly explorer's guide to India's sacred temples. Discover the rich history, mythology, and practical visiting details of these architectural marvels.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-serif font-semibold text-foreground">Explore</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/temples" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Temple Directory
                </Link>
              </li>
              <li>
                <Link href="/states" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Browse by State
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-serif font-semibold text-foreground">Connect</h4>
            <ul className="space-y-2">
              <li>
                <a href="mailto:hello@devasthanam.example.com" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">
                  Made with devotion.
                </span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Devasthanam. Open source initiative.
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>May peace be upon you.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}