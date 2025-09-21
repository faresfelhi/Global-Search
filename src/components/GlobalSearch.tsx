import React, { useState, useEffect, useCallback } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, X, Star, MapPin, Bike } from "lucide-react";
import { DialogTitle } from "@radix-ui/react-dialog";

interface Tour {
  id: number;
  title: string;
  sub_title: string;
  image_id: string;
  rating: number;
}

interface Location {
  title: string;
  sub_title: string;
  image_id: string;
}

interface SearchResults {
  tours: { data: Tour[] };
  locations: { data: Location[] };
}

const categories = [
  { id: "null", label: "Alle" },
  { id: "2", label: "Motorradreisen" },
  { id: "3", label: "Offroad" },
  { id: "5", label: "Abenteuer" },
];

// Small helper for image fallback
const SafeImage = ({ src, alt }: { src: string; alt: string }) => (
  <img
    src={src || "https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg"}
    alt={alt}
    className="w-15 h-15 rounded-md object-cover bg-muted flex-shrink-0"
    onError={(e) =>
    ((e.target as HTMLImageElement).src =
      "https://via.placeholder.com/60x60?text=No+Image")
    }
  />
);

export function GlobalSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("null");
  const [results, setResults] = useState<SearchResults | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "done">(
    "idle"
  );

  const performSearch = useCallback(async () => {
    if (!query.trim()) {
      setResults(null);
      setStatus("idle");
      return;
    }

    setStatus("loading");
    try {
      const url = `/api/${encodeURIComponent(query)}?category=${selectedCategory}`;

      const res = await fetch(url);
      if (!res.ok) throw new Error("Request failed");

      const data = await res.json();
      setResults(data);
      setStatus("done");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }, [query, selectedCategory]);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => performSearch(), 350);
    return () => clearTimeout(t);
  }, [performSearch]);

  // Helpers
  const openTour = (id: number) => {
    window.open(`/tour/${id}`, "_blank");
    setIsOpen(false);
  };
  const openLocation = (title: string) => {
    alert(`Navigation zu Reiseziel: ${title}`);
    setIsOpen(false);
  };

  // Render states
  const renderBody = () => {
    if (status === "idle")
      return (
        <EmptyState
          icon={<Search className="w-12 h-12 opacity-50 mb-4" />}
          text="Geben Sie einen Suchbegriff ein..."
        />
      );
    if (status === "loading")
      return (
        <EmptyState
          spinner
          text="Suche läuft..."
        />
      );
    if (status === "error")
      return (
        <EmptyState
          icon={<X className="w-12 h-12 text-destructive opacity-50 mb-4" />}
          text="Verbindungsfehler"
          action={<Button onClick={performSearch}>Erneut versuchen</Button>}
        />
      );
    if (
      !results ||
      ((!results.tours?.data?.length) && (!results.locations?.data?.length))
    )
      return (
        <EmptyState
          icon={<Search className="w-12 h-12 opacity-50 mb-4" />}
          text="Keine Ergebnisse gefunden"
          sub="Versuchen Sie es mit anderen Suchbegriffen"
        />
      );

    return (
      <div className="divide-y">
        {results.tours?.data?.length > 0 && (
          <Section
            icon={<Bike className="w-5 h-5 text-primary" />}
            title="Reisen"
            items={results.tours.data}
            render={(tour: Tour) => (
              <div
                key={tour.id}
                onClick={() => openTour(tour.id)}
                className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-muted/50"
              >
                <SafeImage src={tour.image_id} alt={tour.title} />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium line-clamp-1">{tour.title}</h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {tour.sub_title}
                  </p>
                  {tour.rating && (
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-3 h-3 fill-yellow-400 stroke-yellow-400" />
                      <span className="text-sm font-medium text-yellow-600">
                        {tour.rating}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          />
        )}
        {results.locations?.data?.length > 0 && (
          <Section
            icon={<MapPin className="w-5 h-5 text-primary" />}
            title="Reiseziele"
            items={results.locations.data}
            render={(loc: Location, idx: number) => (
              <div
                key={`${loc.title}-${idx}`}
                onClick={() => openLocation(loc.title)}
                className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-muted/50"
              >
                <SafeImage src={loc.image_id} alt={loc.title} />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium truncate">{loc.title}</h4>
                  <p className="text-sm text-muted-foreground truncate">
                    {loc.sub_title}
                  </p>
                </div>
              </div>
            )}
          />
        )}
      </div>
    );
  };

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
        size="lg"
      >
        <Search className="w-4 h-4 mr-2" />
        Suchen
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[700px] w-full max-h-[80vh] flex flex-col p-0">
          <DialogTitle className="opacity-0">Suche</DialogTitle>

          {/* Header */}
          <div className="p-6 border-b bg-muted/30 flex-shrink-0">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Suche..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10 text-base"
                autoFocus
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <Badge
                  key={c.id}
                  variant={selectedCategory === c.id ? "default" : "outline"}
                  className="cursor-pointer px-3 py-1"
                  onClick={() => setSelectedCategory(c.id)}
                >
                  {c.label}
                </Badge>
              ))}
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto">{renderBody()}</div>
        </DialogContent>
      </Dialog>
    </>
  );
}

/* --- Utility Components --- */

const EmptyState = ({
  icon,
  spinner,
  text,
  sub,
  action,
}: {
  icon?: React.ReactNode;
  spinner?: boolean;
  text: string;
  sub?: string;
  action?: React.ReactNode;
}) => (
  <div className="flex flex-col items-center justify-center py-12 text-center">
    {spinner ? (
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
    ) : (
      icon
    )}
    <p className={spinner ? "text-muted-foreground" : ""}>{text}</p>
    {sub && <p className="text-sm mt-2 text-muted-foreground">{sub}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
);

const Section = <T,>({
  icon,
  title,
  items,
  render,
}: {
  icon: React.ReactNode;
  title: string;
  items: T[];
  render: (item: T, index: number) => React.ReactNode;
}) => (
  <div className="p-6">
    <div className="flex items-center gap-2 mb-4">
      {icon}
      <h3 className="text-lg font-semibold">{title}</h3>
      <Badge variant="secondary" className="text-xs">
        {items.length}
      </Badge>
    </div>
    <div className="space-y-3">{items.map(render)}</div>
  </div>
);