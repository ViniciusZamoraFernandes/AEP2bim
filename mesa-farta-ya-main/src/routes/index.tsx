import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Bell } from "lucide-react";
import { MobileFrame } from "@/components/MobileFrame";
import { BottomNav } from "@/components/BottomNav";
import { BagCard } from "@/components/BagCard";
import { bags, categories } from "@/lib/mockData";
import heroFood from "@/assets/hero-food.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ReSabor — comida boa, preço justo, menos desperdício" },
      { name: "description", content: "Reserve sacolas surpresa de mercados, padarias e restaurantes perto de você. Comida acessível, combate ao desperdício." },
    ],
  }),
  component: Home,
});

function Home() {
  const [active, setActive] = useState<string>("Todas");
  const list = active === "Todas" ? bags : bags.filter((b) => b.category === active);

  return (
    <MobileFrame>
      <div className="flex-1 overflow-y-auto pb-4">
        {/* Header */}
        <header className="px-5 pt-6 pb-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Sua localização</p>
            <button className="flex items-center gap-1.5 mt-0.5">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="font-semibold">Vila Mariana, SP</span>
            </button>
          </div>
          <button
            aria-label="Notificações"
            className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center"
          >
            <Bell className="h-4.5 w-4.5 text-secondary-foreground" />
          </button>
        </header>

        {/* Hero */}
        <section className="px-5">
          <div className="relative overflow-hidden rounded-3xl bg-primary text-primary-foreground">
            <img
              src={heroFood}
              alt="Alimentos resgatados"
              width={1024}
              height={768}
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />
            <div className="relative p-5 space-y-2">
              <span className="inline-block text-[10px] uppercase tracking-[0.15em] bg-accent text-accent-foreground rounded-full px-2.5 py-1 font-semibold">
                Resgate de hoje
              </span>
              <h1 className="font-display text-2xl leading-tight max-w-[15ch]">
                Comida boa pela metade do preço.
              </h1>
              <p className="text-sm opacity-90 max-w-[28ch]">
                12 sacolas disponíveis a até 1,5 km de você.
              </p>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="mt-6">
          <div className="flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((c) => {
              const isActive = active === c.label;
              return (
                <button
                  key={c.label}
                  onClick={() => setActive(c.label)}
                  className={`shrink-0 flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-foreground border-border"
                  }`}
                >
                  <span>{c.icon}</span>
                  {c.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* List */}
        <section className="mt-5 px-5">
          <div className="flex items-end justify-between mb-3">
            <h2 className="font-display text-xl">Perto de você</h2>
            <span className="text-xs text-muted-foreground">{list.length} sacolas</span>
          </div>
          <div className="space-y-4">
            {list.map((b) => (
              <BagCard key={b.id} bag={b} />
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-6">
            Cada sacola resgatada evita ~1kg de alimento no lixo 🌱
          </p>
        </section>
      </div>
      <BottomNav />
    </MobileFrame>
  );
}
