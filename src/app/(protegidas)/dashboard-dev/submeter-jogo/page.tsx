import Link from "next/link";

export default function PaginaSubmeterJogoProvisoria() {
  return (
    <section className="rounded-2xl bg-(--bg-card) p-8 text-center shadow-md">
      <h1 className="text-2xl font-bold text-(--texto-principal)">
        Publicar Novo Jogo
      </h1>
      <p className="mt-2 text-sm text-(--texto-suave)">
        O formulário em 2 etapas (Detalhes do Jogo + Mídia e Arquivos) será
        implementado na próxima etapa.
      </p>
      <Link
        href="/dashboard-dev"
        className="mt-6 inline-flex h-10 items-center justify-center rounded-full bg-(--bg-botao) px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
      >
        Voltar ao Dashboard
      </Link>
    </section>
  );
}
