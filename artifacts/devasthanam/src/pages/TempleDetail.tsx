import { useParams } from "wouter";
import { useEffect } from "react";
import { temples } from "@/data/temples";
import NotFound from "./not-found";
import { motion } from "framer-motion";
import { 
  MapPin, Clock, Ticket, User, Accessibility, 
  Map, Calendar, AlertTriangle, Compass, CheckCircle2,
  Image as ImageIcon,
  BookOpen
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function TempleDetail() {
  const params = useParams<{ id: string }>();
  const temple = temples.find(t => t.id === params?.id);

  useEffect(() => {
    if (temple) {
      document.title = `${temple.name} | Devasthanam`;
    }
  }, [temple]);

  if (!temple) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Image Section */}
      <div className="relative h-[50vh] md:h-[70vh] w-full overflow-hidden bg-muted">
        {temple.images.length > 0 ? (
          <img
            src={temple.images[0]}
            alt={temple.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-secondary/10">
            <ImageIcon className="w-20 h-20 text-muted-foreground/30" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full">
          <div className="container mx-auto px-4 pb-8 md:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge className="bg-primary/90 text-primary-foreground backdrop-blur-sm border-none">
                  {temple.architecturalStyle} Architecture
                </Badge>
                <Badge className="bg-white/20 text-white hover:bg-white/30 backdrop-blur-md border-none">
                  Deity: {temple.deity}
                </Badge>
              </div>
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-2 shadow-sm">
                {temple.name}
              </h1>
              <div className="flex items-center gap-2 text-white/90 text-lg">
                <MapPin className="w-5 h-5" />
                <span>{temple.city}, {temple.state}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            
            <section>
              <p className="text-xl md:text-2xl text-foreground font-serif leading-relaxed italic border-l-4 border-primary pl-6 py-2">
                {temple.longDescription}
              </p>
            </section>

            <Tabs defaultValue="story" className="w-full">
              <TabsList className="w-full justify-start h-auto p-1 bg-muted/50 rounded-xl mb-6 overflow-x-auto flex-nowrap">
                <TabsTrigger value="story" className="rounded-lg py-3 px-6 text-sm md:text-base data-[state=active]:bg-background data-[state=active]:shadow-sm">The Story</TabsTrigger>
                <TabsTrigger value="architecture" className="rounded-lg py-3 px-6 text-sm md:text-base data-[state=active]:bg-background data-[state=active]:shadow-sm">Architecture</TabsTrigger>
                <TabsTrigger value="festivals" className="rounded-lg py-3 px-6 text-sm md:text-base data-[state=active]:bg-background data-[state=active]:shadow-sm">Festivals</TabsTrigger>
              </TabsList>
              
              <TabsContent value="story" className="space-y-4 focus-visible:outline-none focus-visible:ring-0 mt-6">
                <h2 className="text-3xl font-serif font-bold text-foreground flex items-center gap-3">
                  <BookOpen className="w-6 h-6 text-primary" />
                  History & Mythology
                </h2>
                <div className="prose prose-lg dark:prose-invert prose-p:text-muted-foreground prose-p:leading-relaxed max-w-none">
                  {temple.story.split('\n\n').map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="architecture" className="space-y-4 focus-visible:outline-none focus-visible:ring-0 mt-6">
                <h2 className="text-3xl font-serif font-bold text-foreground flex items-center gap-3">
                  <Compass className="w-6 h-6 text-secondary" />
                  Architecture & Design
                </h2>
                <div className="prose prose-lg dark:prose-invert prose-p:text-muted-foreground prose-p:leading-relaxed max-w-none">
                  {temple.architectureDetails.split('\n\n').map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="festivals" className="space-y-4 focus-visible:outline-none focus-visible:ring-0 mt-6">
                <h2 className="text-3xl font-serif font-bold text-foreground flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-accent" />
                  Major Festivals
                </h2>
                <div className="grid gap-4 mt-6">
                  {temple.festivals.map((fest, i) => (
                    <div key={i} className="bg-card border border-border p-6 rounded-xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <h4 className="font-bold text-lg text-foreground mb-1">{fest.name}</h4>
                        <p className="text-muted-foreground text-sm">{fest.description}</p>
                      </div>
                      <Badge variant="secondary" className="w-fit whitespace-nowrap bg-secondary/10 text-secondary border-none">
                        {fest.month}
                      </Badge>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>

            {temple.images.length > 1 && (
              <section className="pt-8">
                <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Gallery</h2>
                <Carousel className="w-full">
                  <CarouselContent>
                    {temple.images.map((img, i) => (
                      <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/2">
                        <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted">
                          <img src={img} alt={`${temple.name} gallery ${i+1}`} className="w-full h-full object-cover" />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="left-4" />
                  <CarouselNext className="right-4" />
                </Carousel>
              </section>
            )}

            <section className="bg-primary/5 rounded-2xl p-6 md:p-8 border border-primary/10">
              <h2 className="text-2xl font-serif font-bold text-foreground flex items-center gap-3 mb-6">
                <AlertTriangle className="w-6 h-6 text-primary" />
                Traveler Tips & Etiquette
              </h2>
              <ul className="space-y-4">
                {temple.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm sticky top-24">
              <h3 className="font-serif font-bold text-xl mb-6 pb-4 border-b border-border text-foreground">
                Practical Information
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-muted rounded-lg shrink-0">
                    <Clock className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-1">Timings</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{temple.timings}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-muted rounded-lg shrink-0">
                    <Ticket className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-1">Entry Fee</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{temple.entryFee}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-muted rounded-lg shrink-0">
                    <User className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-1">Dress Code</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{temple.dressCode}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-muted rounded-lg shrink-0">
                    <Accessibility className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-1">Accessibility</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{temple.accessibility}</p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-border">
                  <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${temple.latitude},${temple.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-sm"
                    data-testid="link-open-map"
                  >
                    <Map className="w-5 h-5" />
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>

            {temple.nearbyAttractions.length > 0 && (
              <div className="bg-muted/30 border border-border rounded-2xl p-6">
                <h3 className="font-serif font-bold text-lg mb-4 text-foreground">Nearby Attractions</h3>
                <ul className="space-y-3">
                  {temple.nearbyAttractions.map((attraction, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                      {attraction}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}