"use client";

import { useStoreAutenticacao } from "@/stores/useStoreAutenticacao";
import { useDashboardDev } from "@/hooks/consultas/useDashboardDev";
import { GraficoDownloads } from "@/componentes/modulos/dashboard/GraficoDownloads";
import { GraficoEngines } from "@/componentes/modulos/dashboard/GraficoEngines";

export default function PaginaEstatisticasDev() {
  const usuario = useStoreAutenticacao((s) => s.usuario);
  const { data, isLoading } = useDashboardDev(usuario?.id);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-(--texto-principal) sm:text-3xl">
          Estatísticas
        </h1>
        <p className="mt-1 text-sm text-(--texto-suave)">
          Acompanhe a evolução dos downloads e o uso das engines nos seus jogos.
        </p>
      </header>

      {isLoading || !data ? (
        <div
          role="status"
          aria-live="polite"
          className="h-64 animate-pulse rounded-2xl bg-(--bg-card)"
        >
          <span className="sr-only">Carregando estatísticas...</span>
        </div>
      ) : (
        <>
          <GraficoDownloads
            dados={data.downloadsUltimos6Meses}
            altura="ampliada"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <GraficoEngines engines={data.enginesUtilizadas} />

            <section
              aria-labelledby="titulo-conversao-jogos"
              className="rounded-2xl bg-(--bg-card) p-6 shadow-md"
            >
              <h2
                id="titulo-conversao-jogos"
                className="mb-5 text-lg font-semibold text-(--texto-principal)"
              >
                Engajamento por Jogo
              </h2>
              <ul className="space-y-4">
                {data.jogosRecentes.map((jogo) => {
                  const taxaDownload =
                    jogo.viewCount > 0
                      ? ((jogo.downloadCount / jogo.viewCount) * 100).toFixed(1)
                      : "0.0";

                  return (
                    <li
                      key={jogo.id}
                      className="flex items-center justify-between border-b border-(--borda-sutil) pb-3 last:border-b-0 last:pb-0"
                    >
                      <span className="text-sm font-medium text-(--texto-principal)">
                        {jogo.title}
                      </span>
                      <span className="text-xs text-(--texto-suave)">
                        {taxaDownload}% das views viram download
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
