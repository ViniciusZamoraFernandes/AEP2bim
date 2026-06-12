import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, MapPin } from "lucide-react";
import { MobileFrame } from "@/components/MobileFrame";
import { BottomNav } from "@/components/BottomNav";
import { bags } from "@/lib/mockData";

export const Route = createFileRoute("/reservas")({
  head: () => ({
    meta: [
      { title: "Minhas reservas | ReSabor" },
      { name: "description", content: "Acompanhe as sacolas que você reservou para retirada." },
    ],
  }),
  component: Reservas,
});

function Reservas() {
  const reserved = bags.slice(0, 2);
  return (
    <MobileFrame>
      <div className="flex-1 overflow-y-auto pb-4">
        <header className="px-5 pt-6 pb-4">
          <h1 className="font-display text-3xl">Reservas</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Apresente o código no balcão na hora da retirada.
          </p>
        </header>
        <div className="px-5 space-y-4">
          {reserved.map((b) => (
            <Link
              key={b.id}
              to="/sacola/$id"
              params={{ id: b.id }}
              className="flex gap-3 rounded-2xl bg-card border border-border p-3"
            >
              <img
                src={b.image}
                alt={b.title}
                loading="lazy"
                className="h-20 w-20 rounded-xl object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">
                  Código #RS{b.id.padStart(4, "0")}
                </p>
                <h3 className="font-display text-lg truncate">{b.store}</h3>
                <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{b.pickupWindow}</span>
                  <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{b.distanceKm}km</span>
                </div>
                <span className="inline-block mt-2 text-xs font-semibold text-success">
                  Confirmada
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <BottomNav />
    </MobileFrame>
  );
}
