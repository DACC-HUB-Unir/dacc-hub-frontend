import type { DownloadsMensais } from "@/tipos/jogo.types";

interface GraficoDownloadsProps {
  dados: DownloadsMensais[];
  altura?: "normal" | "ampliada";
}

const formatadorNumero = new Intl.NumberFormat("pt-BR");

export function GraficoDownloads({
  dados,
  altura = "normal",
}: GraficoDownloadsProps) {
  const maiorValor = Math.max(...dados.map((item) => item.quantidade), 1);
  const classeAltura = altura === "ampliada" ? "h-64" : "h-48";

  const resumoLeitorTela = dados
    .map(
      (item) => `${item.mes}: ${formatadorNumero.format(item.quantidade)} downloads`
    )
    .join(", ");

  return (
    <section
      aria-labelledby="titulo-grafico-downloads"
      className="rounded-2xl bg-(--bg-card) p-6 shadow-md"
    >
      <h2
        id="titulo-grafico-downloads"
        className="mb-6 text-lg font-semibold text-(--texto-principal)"
      >
        Downloads nos Últimos 6 Meses
      </h2>

      <div
        role="img"
        aria-label={`Gráfico de downloads nos últimos 6 meses. ${resumoLeitorTela}.`}
        className={`flex items-end justify-between gap-3 sm:gap-5 ${classeAltura}`}
      >
        {dados.map((item) => {
          const alturaPercentual = Math.max(
            Math.round((item.quantidade / maiorValor) * 100),
            8
          );

          return (
            <div
              key={item.mes}
              className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
            >
              <span className="text-xs font-medium text-(--texto-suave) opacity-80 transition-opacity group-hover:opacity-100">
                {formatadorNumero.format(item.quantidade)}
              </span>

              <div className="flex w-full flex-1 items-end">
                <div
                  style={{ height: `${alturaPercentual}%` }}
                  className="w-full rounded-t-lg bg-(--bg-barra) transition-opacity group-hover:opacity-85"
                />
              </div>

              <span className="text-xs font-medium text-(--texto-suave)">
                {item.mes}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
