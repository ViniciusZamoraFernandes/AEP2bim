import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Clock, MapPin, Star, Leaf, ShieldCheck } from "lucide-react";
import { MobileFrame } from "@/components/MobileFrame";
import { bags } from "@/lib/mockData";

export const Route = createFileRoute("/sacola/$id")({
  head: ({ params }) => {
    const bag = bags.find((b) => b.id === params.id);
    return {
      meta: [
        { title: bag ? `${bag.store} | ReSabor` : "Sacola | ReSabor" },
        { name: "description", content: bag?.description ?? "Detalhes da sacola surpresa." },
      ],
    };
  },
  component: SacolaDetail,
  notFoundComponent: () => (
    <MobileFrame>
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center gap-3">
        <h1 className="font-display text-2xl">Sacola não encontrada</h1>
        <Link to="/" className="text-primary font-medium">Voltar ao início</Link>
      </div>
    </MobileFrame>
  ),
});

function SacolaDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const bag = bags.find((b) => b.id === id);
  const [reserved, setReserved] = useState(false);

  if (!bag) return null;
  const discount = Math.round(((bag.originalPrice - bag.price) / bag.originalPrice) * 100);

  return (
    <MobileFrame>
      <div className="flex-1 overflow-y-auto pb-32">
        <div className="relative">
          <img
            src={bag.image}
            alt={bag.title}
            width={1024}
            height={640}
            className="w-full aspect-[5/4] object-cover"
          />
          <button
            onClick={() => navigate({ to: "/" })}
            aria-label="Voltar"
            className="absolute top-4 left-4 h-10 w-10 rounded-full bg-background/95 backdrop-blur flex items-center justify-center shadow-md"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <span className="absolute top-4 right-4 rounded-full bg-accent text-accent-foreground text-xs font-semibold px-3 py-1.5">
            -{discount}%
          </span>
        </div>

        <div className="px-5 pt-5 space-y-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
              {bag.storeType}
            </p>
            <h1 className="font-display text-3xl leading-tight mt-1">{bag.store}</h1>
            <div className="flex items-center gap-3 text-sm text-muted-foreground mt-2">
              <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-accent text-accent" />{bag.rating}</span>
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{bag.distanceKm} km</span>
              <span className="text-success font-medium">{bag.available} disponíveis</span>
            </div>
          </div>

          <div className="rounded-2xl bg-secondary p-4 space-y-1">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Retirada</p>
            <p className="flex items-center gap-2 font-display text-lg">
              <Clock className="h-4 w-4 text-primary" /> {bag.pickupWindow}
            </p>
            <p className="text-xs text-muted-foreground">
              Apresente o código de retirada no balcão.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl mb-2">{bag.title}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{bag.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Info icon={<Leaf className="h-4 w-4" />} title="Impacto" text="Evita ~1kg de alimento no lixo" />
            <Info icon={<ShieldCheck className="h-4 w-4" />} title="Seguro" text="Produtos próprios para consumo" />
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="sticky bottom-0 border-t border-border bg-background/95 backdrop-blur p-5 pb-6">
        <div className="flex items-end justify-between mb-3">
          <div>
            <p className="text-xs text-muted-foreground line-through">
              De R$ {bag.originalPrice.toFixed(2).replace(".", ",")}
            </p>
            <p className="font-display text-3xl text-primary font-semibold leading-none">
              R$ {bag.price.toFixed(2).replace(".", ",")}
            </p>
          </div>
          <span className="text-xs text-muted-foreground">por sacola</span>
        </div>
        <button
          onClick={() => setReserved(true)}
          disabled={reserved}
          className="w-full h-13 py-4 rounded-2xl bg-primary text-primary-foreground font-semibold text-base active:scale-[0.99] transition-transform disabled:bg-success disabled:opacity-100"
        >
          {reserved ? "✓ Sacola reservada!" : "Reservar sacola"}
        </button>
      </div>
    </MobileFrame>
  );
}

function Info({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-border p-3">
      <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-primary mb-2">
        {icon}
      </div>
      <p className="text-sm font-semibold">{title}</p>
      <p className="text-xs text-muted-foreground mt-0.5">{text}</p>
    </div>
  );
}
