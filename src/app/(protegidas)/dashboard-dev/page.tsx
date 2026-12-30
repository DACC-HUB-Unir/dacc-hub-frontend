"use client";

import { useStoreAutenticacao } from "@/stores/useStoreAutenticacao";
import { useLogout } from "@/hooks/mutacoes/useAutenticacao";

export default function PaginaDashboardProvisoria() {
  const usuario = useStoreAutenticacao((s) => s.usuario);
  const mutacaoLogout = useLogout();

  async function aoSair() {
    await mutacaoLogout.mutateAsync();
    window.location.assign("/entrar");
  }

  return (
    <main
      id="conteudo-principal"
      className="flex min-h-screen flex-col items-center justify-center gap-6 bg-(--bg-pagina) px-4"
    >
      <section
        aria-labelledby="titulo-dashboard-provisorio"
        className="w-full max-w-md rounded-2xl bg-(--bg-card) p-8 text-center shadow-lg"
      >
        <h1
          id="titulo-dashboard-provisorio"
          className="text-2xl font-bold text-(--texto-principal)"
        >
          Olá, {usuario?.nome ?? "Desenvolvedor"}!
        </h1>
        <p className="mt-2 text-sm text-(--texto-suave)">
          Sessão autenticada e rota protegida funcionando.
        </p>
        <button
          type="button"
          onClick={aoSair}
          disabled={mutacaoLogout.isPending}
          aria-busy={mutacaoLogout.isPending}
          className="mt-6 h-11 rounded-full bg-(--bg-botao) px-8 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-card) disabled:cursor-not-allowed disabled:opacity-60"
        >
          {mutacaoLogout.isPending ? "Saindo..." : "Sair"}
        </button>
      </section>
    </main>
  );
}
