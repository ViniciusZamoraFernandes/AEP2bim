import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Star } from "lucide-react";
import type { Bag } from "@/lib/mockData";

export function BagCard({ bag }: { bag: Bag }) {
  const discount = Math.round(((bag.originalPrice - bag.price) / bag.originalPrice) * 100);
  return (
    <Link
      to="/sacola/$id"
      params={{ id: bag.id }}
      className="block rounded-3xl bg-card overflow-hidden border border-border/60 shadow-[0_2px_12px_-6px_oklch(0.22_0.04_150_/_0.12)] active:scale-[0.99] transition-transform"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={bag.image}
          alt={bag.title}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <span className="absolute top-3 left-3 rounded-full bg-accent text-accent-foreground text-xs font-semibold px-2.5 py-1">
          -{discount}%
        </span>
        <span className="absolute top-3 right-3 rounded-full bg-background/90 backdrop-blur text-foreground text-xs font-medium px-2.5 py-1 flex items-center gap-1">
          <Star className="h-3 w-3 fill-accent text-accent" /> {bag.rating}
        </span>
      </div>
      <div className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
              {bag.storeType}
            </p>
            <h3 className="font-display text-lg leading-tight truncate">{bag.store}</h3>
          </div>
          <div className="text-right shrink-0">
            <p className="text-xs text-muted-foreground line-through">
              R$ {bag.originalPrice.toFixed(2)}
            </p>
            <p className="font-display text-xl text-primary font-semibold">
              R$ {bag.price.toFixed(2).replace(".", ",")}
            </p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-1">{bag.title}</p>
        <div className="flex items-center gap-3 text-xs text-muted-foreground pt-1">
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {bag.pickupWindow}</span>
          <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /></span>
        </div>
      </div>
    </Link>
  );
}
