"use client";

import { useStoreAutenticacao } from "@/stores/useStoreAutenticacao";
import { useDashboardDev } from "@/hooks/consultas/useDashboardDev";
import { extrairMensagemErro } from "@/servicos/api";
import { GraficoDownloads } from "@/componentes/modulos/dashboard/GraficoDownloads";
import { GraficoEngines } from "@/componentes/modulos/dashboard/GraficoEngines";
import { TabelaJogosRecentes } from "@/componentes/modulos/dashboard/TabelaJogosRecentes";
import { SecaoStatusSubmissoes } from "@/componentes/modulos/dashboard/SecaoStatusSubmissoes";

const formatadorNumero = new Intl.NumberFormat("pt-BR");

export default function PaginaDashboardDev() {
  const usuario = useStoreAutenticacao((s) => s.usuario);
  const { data, isLoading, isError, error, refetch } = useDashboardDev(
    usuario?.id
  );

  const primeiroNome = usuario?.nome?.split(" ")[0] || "Desenvolvedor";

  const indicadores = data
    ? [
        {
          rotulo: "Total de Jogos",
          valor: formatadorNumero.format(data.totalJogos),
        },
        {
          rotulo: "Total de Downloads",
          valor: formatadorNumero.format(data.totalDownloads),
        },
        {
          rotulo: "Visualizações (Views)",
          valor: formatadorNumero.format(data.totalVisualizacoes),
        },
        {
          rotulo: "Curtidas (Likes)",
          valor: formatadorNumero.format(data.totalCurtidas),
        },
      ]
    : [];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-(--texto-principal) sm:text-3xl">
          Olá, {primeiroNome}!
        </h1>
        <p className="mt-1 text-sm text-(--texto-suave)">
          Este é o resumo do seu desempenho na plataforma.
        </p>
      </header>

      {isLoading && (
        <div
          role="status"
          aria-live="polite"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-2xl bg-(--bg-card)"
            />
          ))}
          <span className="sr-only">Carregando métricas do dashboard...</span>
        </div>
      )}

      {isError && (
        <div
          role="alert"
          className="rounded-2xl bg-(--bg-card) p-6 text-center shadow-md"
        >
          <p className="text-sm text-(--erro)">
            {extrairMensagemErro(error)}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-4 h-10 rounded-full bg-(--bg-botao) px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {data && (
        <>
          <section
            aria-label="Indicadores principais"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            {indicadores.map((item) => (
              <div
                key={item.rotulo}
                className="rounded-2xl bg-(--bg-card) p-5 shadow-md"
              >
                <p className="text-xs font-medium text-(--texto-suave)">
                  {item.rotulo}
                </p>
                <p className="mt-2 text-3xl font-bold text-(--texto-principal)">
                  {item.valor}
                </p>
              </div>
            ))}
          </section>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <GraficoDownloads dados={data.downloadsUltimos6Meses} />
            </div>
            <div>
              <GraficoEngines engines={data.enginesUtilizadas} />
            </div>
          </div>

          <TabelaJogosRecentes jogos={data.jogosRecentes} />

          <SecaoStatusSubmissoes submissoes={data.submissoes} />
        </>
      )}
    </div>
  );
}
