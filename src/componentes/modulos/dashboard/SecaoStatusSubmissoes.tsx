import type { ItemSubmissao, StatusSubmissao } from "@/tipos/jogo.types";

interface SecaoStatusSubmissoesProps {
  submissoes: ItemSubmissao[];
}

const CONFIG_STATUS: Record<
  StatusSubmissao,
  { rotulo: string; classeBarra: string }
> = {
  em_analise: {
    rotulo: "Em Análise",
    classeBarra:
      "border border-dashed border-(--texto-suave)/70 bg-transparent text-(--texto-principal)",
  },
  aprovado: {
    rotulo: "Aprovado",
    classeBarra: "bg-(--bg-botao) text-white",
  },
  recusado: {
    rotulo: "Recusado",
    classeBarra: "bg-(--bg-pagina) text-(--texto-principal)",
  },
};

export function SecaoStatusSubmissoes({
  submissoes,
}: SecaoStatusSubmissoesProps) {
  if (submissoes.length === 0) return null;

  return (
    <section
      aria-labelledby="titulo-status-submissoes"
      className="rounded-2xl bg-(--bg-card) p-6 shadow-md"
    >
      <div className="mb-5">
        <h2
          id="titulo-status-submissoes"
          className="text-lg font-semibold text-(--texto-principal)"
        >
          Status das Submissões
        </h2>
        <p className="mt-1 text-xs text-(--texto-suave)">
          Acompanhe o processo de publicação dos seus jogos.
        </p>
      </div>

      <ul className="space-y-4">
        {submissoes.map((item) => {
          const estilo = CONFIG_STATUS[item.status];
          return (
            <li
              key={item.id}
              className="rounded-xl bg-(--bg-input) p-4 space-y-3"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-(--texto-principal)">
                  {item.titulo}
                </h3>
                <span className="text-xs text-(--texto-suave)">
                  Enviado em {item.enviadoEm}
                </span>
              </div>

              {item.status === "recusado" && item.motivoRecusa && (
                <p
                  role="alert"
                  className="rounded-lg bg-(--bg-card) px-3 py-2 text-xs text-(--erro)"
                >
                  Motivo: {item.motivoRecusa}
                </p>
              )}

              <div
                className={`flex h-9 w-full items-center justify-center rounded-lg text-xs font-semibold ${estilo.classeBarra}`}
              >
                {estilo.rotulo}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
