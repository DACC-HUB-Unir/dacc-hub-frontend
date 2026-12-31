import Link from "next/link";
import type { JogoResumoDashboard, ModoJogo } from "@/tipos/jogo.types";

interface TabelaJogosRecentesProps {
  jogos: JogoResumoDashboard[];
}

const ROTULO_MODO: Record<ModoJogo, string> = {
  singleplayer: "Singleplayer",
  multiplayer: "Multiplayer",
  ambos: "Ambos",
};

function formatarCompacto(valor: number): string {
  if (valor >= 1000) {
    const reduzido = (valor / 1000).toFixed(1).replace(/\.0$/, "");
    return `${reduzido}k`;
  }
  return String(valor);
}

export function TabelaJogosRecentes({ jogos }: TabelaJogosRecentesProps) {
  return (
    <section
      id="meus-jogos"
      aria-labelledby="titulo-jogos-recentes"
      className="rounded-2xl bg-(--bg-card) p-6 shadow-md"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2
          id="titulo-jogos-recentes"
          className="text-lg font-semibold text-(--texto-principal)"
        >
          Meus Jogos Recentes
        </h2>
      </div>

      {jogos.length === 0 ? (
        <div className="py-8 text-center">
          <p className="text-sm text-(--texto-suave)">
            Você ainda não publicou nenhum jogo no Dacc Station.
          </p>
          <Link
            href="/dashboard-dev/submeter-jogo"
            className="mt-4 inline-flex h-10 items-center justify-center rounded-full bg-(--bg-botao) px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
          >
            Publicar primeiro jogo
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-160 border-collapse text-left text-sm">
            <caption className="sr-only">
              Lista dos seus jogos recentes com métricas e ação de edição
            </caption>
            <thead>
              <tr className="border-b border-(--borda-sutil) text-xs font-medium text-(--texto-suave)">
                <th scope="col" className="pb-3 pr-4">
                  Título do Jogo
                </th>
                <th scope="col" className="pb-3 px-3">
                  Engine
                </th>
                <th scope="col" className="pb-3 px-3">
                  Modo
                </th>
                <th scope="col" className="pb-3 px-3">
                  Views
                </th>
                <th scope="col" className="pb-3 px-3">
                  Downloads
                </th>
                <th scope="col" className="pb-3 px-3">
                  Likes
                </th>
                <th scope="col" className="pb-3 pl-3 text-right">
                  Ação
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-(--borda-sutil)">
              {jogos.map((jogo) => {
                const generosTexto = jogo.genres
                  .map((g) => g.nome)
                  .join(", ");
                const engineTexto =
                  jogo.engine === "outro" && jogo.engineOther
                    ? jogo.engineOther
                    : jogo.engine;

                return (
                  <tr key={jogo.id} className="align-middle">
                    <td className="py-4 pr-4">
                      <p className="font-semibold text-(--texto-principal)">
                        {jogo.title}
                      </p>
                      {generosTexto && (
                        <p className="text-xs text-(--texto-suave)">
                          {generosTexto}
                        </p>
                      )}
                    </td>
                    <td className="px-3 py-4 text-(--texto-suave)">
                      {engineTexto}
                    </td>
                    <td className="px-3 py-4 text-(--texto-suave)">
                      {ROTULO_MODO[jogo.gameMode]}
                    </td>
                    <td className="px-3 py-4 font-medium text-(--texto-principal)">
                      {formatarCompacto(jogo.viewCount)}
                    </td>
                    <td className="px-3 py-4 font-medium text-(--texto-principal)">
                      {formatarCompacto(jogo.downloadCount)}
                    </td>
                    <td className="px-3 py-4 font-medium text-(--texto-principal)">
                      {formatarCompacto(jogo.likeCount)}
                    </td>
                    <td className="py-4 pl-3 text-right">
                      <Link
                        href={`/dashboard-dev/editar/${jogo.id}`}
                        aria-label={`Editar ${jogo.title}`}
                        className="inline-flex h-8 items-center justify-center rounded-full border border-(--texto-suave)/50 px-5 text-xs font-medium text-(--texto-principal) transition-colors hover:bg-(--bg-input) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
                      >
                        Editar
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
