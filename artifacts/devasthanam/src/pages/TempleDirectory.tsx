import { useState, useMemo, useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Search, Filter, X } from "lucide-react";
import { temples, Temple } from "@/data/temples";
import { states } from "@/data/states";
import { TempleCard } from "@/components/TempleCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

// Helper to get URL search params easily
function useQuery() {
  return new URLSearchParams(window.location.search);
}

export default function TempleDirectory() {
  const [location, setLocation] = useLocation();
  const query = useQuery();
  
  const initialSearch = query.get("q") || "";
  const initialState = query.get("state") || "all";

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedState, setSelectedState] = useState(initialState);
  const [selectedStyle, setSelectedStyle] = useState("all");

  const styles = useMemo(() => {
    const allStyles = temples.map(t => t.architecturalStyle);
    return Array.from(new Set(allStyles));
  }, []);

  // Sync back to URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set("q", searchQuery);
    if (selectedState && selectedState !== "all") params.set("state", selectedState);
    if (selectedStyle && selectedStyle !== "all") params.set("style", selectedStyle);
    
    const newUrl = `/temples${params.toString() ? `?${params.toString()}` : ""}`;
    if (window.location.pathname + window.location.search !== newUrl) {
       setLocation(newUrl, { replace: true });
    }
  }, [searchQuery, selectedState, selectedStyle, setLocation]);

  const filteredTemples = useMemo(() => {
    return temples.filter(temple => {
      const matchesSearch = 
        temple.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        temple.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        temple.deity.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesState = selectedState === "all" || temple.state.toLowerCase() === selectedState.toLowerCase();
      const matchesStyle = selectedStyle === "all" || temple.architecturalStyle === selectedStyle;

      return matchesSearch && matchesState && matchesStyle;
    });
  }, [searchQuery, selectedState, selectedStyle]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedState("all");
    setSelectedStyle("all");
  };

  const hasFilters = searchQuery || selectedState !== "all" || selectedStyle !== "all";

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Temple Directory</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Browse through our curated collection of India's most significant sacred sites. Use the filters to find exactly what you're looking for.
        </p>
      </div>

      <div className="bg-card border border-border p-4 md:p-6 rounded-2xl shadow-sm mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search by name, city, or deity..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 bg-background border-border"
              data-testid="input-directory-search"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger className="w-full sm:w-[200px] h-12 bg-background">
                <SelectValue placeholder="Select State" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All States</SelectItem>
                {states.map(s => (
                  <SelectItem key={s.id} value={s.name.toLowerCase()}>{s.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedStyle} onValueChange={setSelectedStyle}>
              <SelectTrigger className="w-full sm:w-[200px] h-12 bg-background">
                <SelectValue placeholder="Architectural Style" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Styles</SelectItem>
                {styles.map(style => (
                  <SelectItem key={style} value={style}>{style}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        
        {hasFilters && (
          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
            <span className="text-sm text-muted-foreground flex items-center gap-2">
              <Filter className="w-4 h-4" /> Active filters:
            </span>
            {searchQuery && <Badge variant="secondary" className="font-normal capitalize">{searchQuery}</Badge>}
            {selectedState !== "all" && <Badge variant="secondary" className="font-normal capitalize">{selectedState}</Badge>}
            {selectedStyle !== "all" && <Badge variant="secondary" className="font-normal capitalize">{selectedStyle}</Badge>}
            
            <Button variant="ghost" size="sm" onClick={clearFilters} className="text-xs h-7 ml-auto">
              <X className="w-3 h-3 mr-1" /> Clear all
            </Button>
          </div>
        )}
      </div>

      {filteredTemples.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTemples.map((temple, idx) => (
            <TempleCard key={temple.id} temple={temple} index={idx} />
          ))}
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20 bg-muted/30 rounded-2xl border border-border border-dashed"
        >
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-bold font-serif mb-2">No temples found</h3>
          <p className="text-muted-foreground mb-6">We couldn't find any temples matching your current filters.</p>
          <Button onClick={clearFilters} variant="outline">Clear Filters</Button>
        </motion.div>
      )}
    </div>
  );
}