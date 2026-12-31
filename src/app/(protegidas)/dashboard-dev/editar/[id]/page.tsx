import { Suspense } from "react";
import Link from "next/link";

interface PaginaEditarJogoProps {
  params: Promise<{ id: string }>;
}

async function ConteudoEditarJogo({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <section className="rounded-2xl bg-(--bg-card) p-8 text-center shadow-md">
      <h1 className="text-2xl font-bold text-(--texto-principal)">
        Editar Jogo
      </h1>
      <p className="mt-2 text-sm text-(--texto-suave)">
        Edição do jogo <strong>{id}</strong> — será conectada ao formulário na
        Etapa 3.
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

function CarregandoEdicao() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="h-44 animate-pulse rounded-2xl bg-(--bg-card)"
    >
      <span className="sr-only">Carregando dados do jogo...</span>
    </div>
  );
}

export default function PaginaEditarJogoProvisoria({
  params,
}: PaginaEditarJogoProps) {
  return (
    <Suspense fallback={<CarregandoEdicao />}>
      <ConteudoEditarJogo params={params} />
    </Suspense>
  );
}
