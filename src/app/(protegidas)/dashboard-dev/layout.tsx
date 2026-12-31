import { Suspense } from "react";
import { SidebarDashboard } from "@/componentes/modulos/dashboard/SidebarDashboard";

function SidebarCarregando() {
  return (
    <aside
      aria-hidden="true"
      className="hidden w-64 shrink-0 border-r border-(--borda-sutil) bg-(--bg-card) lg:block"
    />
  );
}

export default function DashboardDevLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-(--bg-pagina) lg:flex">
      <a
        href="#conteudo-dashboard"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-(--bg-botao) focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Pular para o conteúdo principal
      </a>

      <Suspense fallback={<SidebarCarregando />}>
        <SidebarDashboard />
      </Suspense>

      <main
        id="conteudo-dashboard"
        className="flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8"
      >
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
