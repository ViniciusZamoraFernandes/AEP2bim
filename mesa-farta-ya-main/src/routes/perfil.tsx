import { createFileRoute } from "@tanstack/react-router";
import { ChevronRight, Settings, HelpCircle, LogOut } from "lucide-react";
import { MobileFrame } from "@/components/MobileFrame";
import { BottomNav } from "@/components/BottomNav";

export const Route = createFileRoute("/perfil")({
  head: () => ({
    meta: [
      { title: "Meu perfil | ReSabor" },
      { name: "description", content: "Gerencie sua conta no ReSabor." },
    ],
  }),
  component: Perfil,
});

function Perfil() {
  return (
    <MobileFrame>
      <div className="flex-1 overflow-y-auto pb-6">
        <header className="px-5 pt-8 pb-6 flex flex-col items-center gap-3">
          <div className="h-24 w-24 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display text-3xl">
            MR
          </div>
          <h1 className="font-display text-2xl leading-tight">Maria Ribeiro</h1>
        </header>

        <section className="px-5 mt-2 space-y-1">
          <Row icon={<Settings className="h-4 w-4" />} label="Configurações" />
          <Row icon={<HelpCircle className="h-4 w-4" />} label="Ajuda" />
          <Row icon={<LogOut className="h-4 w-4" />} label="Sair" destructive />
        </section>
      </div>
      <BottomNav />
    </MobileFrame>
  );
}

function Row({ icon, label, destructive }: { icon: React.ReactNode; label: string; destructive?: boolean }) {
  return (
    <button className={`w-full flex items-center justify-between py-3.5 px-4 rounded-2xl hover:bg-secondary transition-colors ${destructive ? "text-destructive" : ""}`}>
      <span className="flex items-center gap-3 text-sm font-medium">
        <span className={`h-9 w-9 rounded-full flex items-center justify-center ${destructive ? "bg-destructive/10" : "bg-secondary"}`}>
          {icon}
        </span>
        {label}
      </span>
      <ChevronRight className="h-4 w-4 text-muted-foreground" />
    </button>
  );
}

