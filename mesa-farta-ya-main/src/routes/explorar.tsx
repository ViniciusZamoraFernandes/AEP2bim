import { createFileRoute } from "@tanstack/react-router";
import { Search, SlidersHorizontal } from "lucide-react";
import { MobileFrame } from "@/components/MobileFrame";
import { BottomNav } from "@/components/BottomNav";
import { BagCard } from "@/components/BagCard";
import { bags } from "@/lib/mockData";

export const Route = createFileRoute("/explorar")({
  head: () => ({
    meta: [
      { title: "Explorar sacolas | ReSabor" },
      { name: "description", content: "Encontre estabelecimentos perto de você com alimentos próximos da validade a preço justo." },
    ],
  }),
  component: Explorar,
});

function Explorar() {
  const sorted = [...bags].sort((a, b) => a.distanceKm - b.distanceKm);
  return (
    <MobileFrame>
      <div className="flex-1 overflow-y-auto pb-4">
        <header className="px-5 pt-6 pb-4">
          <h1 className="font-display text-3xl">Explorar</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Tudo que está sendo resgatado por aqui.
          </p>
          <div className="mt-4 flex gap-2">
            <div className="flex-1 flex items-center gap-2 rounded-full bg-secondary px-4 h-11">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                placeholder="Buscar mercado, prato, bairro…"
                className="flex-1 bg-transparent outline-none text-sm"
              />
            </div>
            <button
              aria-label="Filtros"
              className="h-11 w-11 rounded-full bg-primary text-primary-foreground flex items-center justify-center"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
          </div>
        </header>

        <div className="px-5 space-y-4">
          {sorted.map((b) => (
            <BagCard key={b.id} bag={b} />
          ))}
        </div>
      </div>
      <BottomNav />
    </MobileFrame>
  );
}
