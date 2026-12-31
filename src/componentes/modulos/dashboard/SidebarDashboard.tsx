"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Menu, Plus, X } from "lucide-react";
import { useStoreAutenticacao } from "@/stores/useStoreAutenticacao";
import { useLogout } from "@/hooks/mutacoes/useAutenticacao";

interface ItemMenu {
  rotulo: string;
  href: string;
  exato?: boolean;
}

export function SidebarDashboard() {
  const pathname = usePathname();
  const usuario = useStoreAutenticacao((s) => s.usuario);
  const mutacaoLogout = useLogout();
  const [menuAberto, setMenuAberto] = useState(false);

  const perfilHref = usuario?.id ? `/perfil/${usuario.id}` : "/perfil";

  const itensMenu: ItemMenu[] = [
    { rotulo: "Visão Geral", href: "/dashboard-dev", exato: true },
    { rotulo: "Meus Jogos", href: "/dashboard-dev#meus-jogos" },
    { rotulo: "Estatísticas", href: "/dashboard-dev/estatisticas" },
    { rotulo: "Perfil & Links", href: perfilHref },
  ];

  useEffect(() => {
    if (!menuAberto) return;

    function aoTeclar(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuAberto(false);
    }

    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [menuAberto]);

  async function aoSair() {
    await mutacaoLogout.mutateAsync();
    // eslint-disable-next-line
    window.location.assign("/entrar");
  }

  function itemEstaAtivo(item: ItemMenu) {
    if (item.href.includes("#")) return false;
    if (item.exato) return pathname === item.href;
    return pathname.startsWith(item.href);
  }

  const conteudoNavegacao = (
    <div className="flex h-full flex-col justify-between p-6">
      <div>
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/dashboard-dev"
            onClick={() => setMenuAberto(false)}
            className="rounded-md text-2xl font-bold tracking-tight text-(--texto-principal) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
          >
            Dacc Station
          </Link>

          <button
            type="button"
            onClick={() => setMenuAberto(false)}
            aria-label="Fechar menu"
            className="rounded-full p-1.5 text-(--texto-suave) transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal) lg:hidden"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Navegação do estúdio" className="space-y-2">
          {itensMenu.map((item) => {
            const ativo = itemEstaAtivo(item);
            return (
              <Link
                key={item.rotulo}
                href={item.href}
                aria-current={ativo ? "page" : undefined}
                onClick={() => setMenuAberto(false)}
                className={`block rounded-full px-5 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal) ${
                  ativo
                    ? "bg-(--bg-input) font-semibold text-(--texto-principal)"
                    : "text-(--texto-suave) hover:bg-(--bg-input)/60 hover:text-(--texto-principal)"
                }`}
              >
                {item.rotulo}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8">
          <Link
            href="/dashboard-dev/submeter-jogo"
            onClick={() => setMenuAberto(false)}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-(--bg-botao) px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-card)"
          >
            <Plus size={16} aria-hidden="true" />
            <span>Publicar Jogo</span>
          </Link>
        </div>
      </div>

      <div className="mt-8 border-t border-(--borda-sutil) pt-4">
        <button
          type="button"
          onClick={aoSair}
          disabled={mutacaoLogout.isPending}
          aria-busy={mutacaoLogout.isPending}
          className="flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-(--texto-suave) transition-colors hover:bg-(--bg-input)/60 hover:text-(--texto-principal) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal) disabled:opacity-60"
        >
          <LogOut size={16} aria-hidden="true" />
          <span>{mutacaoLogout.isPending ? "Saindo..." : "Sair"}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Barra superior visível apenas em telas menores */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-(--borda-sutil) bg-(--bg-card) px-4 py-3 lg:hidden">
        <Link
          href="/dashboard-dev"
          className="text-xl font-bold text-(--texto-principal)"
        >
          Dacc Station
        </Link>
        <button
          type="button"
          onClick={() => setMenuAberto(true)}
          aria-label="Abrir menu de navegação"
          aria-expanded={menuAberto}
          aria-controls="menu-lateral-mobile"
          className="rounded-full p-2 text-(--texto-principal) transition-colors hover:bg-(--bg-input) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      </header>

      {/* Menu lateral fixo no desktop */}
      <aside className="hidden w-64 shrink-0 border-r border-(--borda-sutil) bg-(--bg-card) lg:block">
        <div className="sticky top-0 h-screen">{conteudoNavegacao}</div>
      </aside>

      {/* Gaveta lateral no celular */}
      {menuAberto && (
        <div
          className="fixed inset-0 z-40 flex bg-black/60 lg:hidden"
          onClick={() => setMenuAberto(false)}
        >
          <aside
            id="menu-lateral-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu do estúdio"
            className="h-full w-64 bg-(--bg-card) shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {conteudoNavegacao}
          </aside>
        </div>
      )}
    </>
  );
}
