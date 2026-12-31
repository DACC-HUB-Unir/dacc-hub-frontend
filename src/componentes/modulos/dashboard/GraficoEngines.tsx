import type { EstatisticaEngine } from "@/tipos/jogo.types";

interface GraficoEnginesProps {
  engines: EstatisticaEngine[];
}

export function GraficoEngines({ engines }: GraficoEnginesProps) {
  return (
    <section
      aria-labelledby="titulo-engines-utilizadas"
      className="rounded-2xl bg-(--bg-card) p-6 shadow-md"
    >
      <h2
        id="titulo-engines-utilizadas"
        className="mb-6 text-lg font-semibold text-(--texto-principal)"
      >
        Engines Utilizadas
      </h2>

      {engines.length === 0 ? (
        <p className="text-sm text-(--texto-suave)">
          Nenhum jogo publicado ainda para calcular as engines.
        </p>
      ) : (
        <ul className="space-y-5">
          {engines.map((item) => (
            <li key={item.engine} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-(--texto-principal)">
                  {item.engine}
                </span>
                <span className="font-semibold text-(--texto-suave)">
                  {item.percentual}%
                </span>
              </div>

              <div
                role="progressbar"
                aria-label={`${item.engine}: ${item.percentual}%`}
                aria-valuenow={item.percentual}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-2.5 w-full overflow-hidden rounded-full bg-(--bg-input)"
              >
                <div
                  style={{ width: `${item.percentual}%` }}
                  className="h-full rounded-full bg-(--bg-barra)"
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
