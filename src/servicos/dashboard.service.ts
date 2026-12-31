import { api } from "@/servicos/api";
import type {
  DadosDashboardDev,
  DownloadsMensais,
  EstatisticaEngine,
  ItemSubmissao,
  JogoResumoDashboard,
  RespostaPaginada,
} from "@/tipos/jogo.types";

// Troque para false quando os endpoints do Back-end estiverem ativos
const USAR_MOCK = true;

const JOGOS_MOCK: JogoResumoDashboard[] = [
  {
    id: "jogo-001",
    title: "Cyber Strike 2077",
    tagline: "Ação frenética em arenas futuristas.",
    engine: "Unity",
    engineOther: null,
    gameMode: "multiplayer",
    viewCount: 12500,
    downloadCount: 2100,
    likeCount: 450,
    genres: [
      { nome: "Ação", slug: "acao" },
      { nome: "RPG", slug: "rpg" },
    ],
    createdAt: "2026-10-28T14:00:00Z",
  },
  {
    id: "jogo-002",
    title: "Enigma do Labirinto",
    tagline: "Resolva enigmas de lógica para escapar.",
    engine: "Godot",
    engineOther: null,
    gameMode: "singleplayer",
    viewCount: 3200,
    downloadCount: 800,
    likeCount: 120,
    genres: [{ nome: "Puzzle", slug: "puzzle" }],
    createdAt: "2026-09-15T10:30:00Z",
  },
  {
    id: "jogo-003",
    title: "Corrida Espacial X",
    tagline: "Dispute corridas em gravidade zero.",
    engine: "Unreal",
    engineOther: null,
    gameMode: "ambos",
    viewCount: 2500,
    downloadCount: 550,
    likeCount: 275,
    genres: [{ nome: "Corrida", slug: "corrida" }],
    createdAt: "2026-08-02T18:15:00Z",
  },
];

const DOWNLOADS_6_MESES_MOCK: DownloadsMensais[] = [
  { mes: "Jan", quantidade: 280 },
  { mes: "Fev", quantidade: 460 },
  { mes: "Mar", quantidade: 380 },
  { mes: "Abr", quantidade: 720 },
  { mes: "Mai", quantidade: 590 },
  { mes: "Jun", quantidade: 1020 },
];

const SUBMISSOES_MOCK: ItemSubmissao[] = [
  {
    id: "jogo-001",
    titulo: "Cyber Strike 2077",
    enviadoEm: "28/10/2026",
    status: "em_analise",
    motivoRecusa: null,
  },
  {
    id: "jogo-002",
    titulo: "Enigma do Labirinto",
    enviadoEm: "15/09/2026",
    status: "aprovado",
    motivoRecusa: null,
  },
  {
    id: "jogo-004",
    titulo: "Projeto Teste Alpha",
    enviadoEm: "02/08/2026",
    status: "recusado",
    motivoRecusa: "Arquivo corrompido. Por favor, reenvie a build.",
  },
];

function esperar(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function calcularEngines(jogos: JogoResumoDashboard[]): EstatisticaEngine[] {
  if (jogos.length === 0) return [];

  const contagem = new Map<string, number>();
  for (const jogo of jogos) {
    const nomeEngine =
      jogo.engine === "outro" && jogo.engineOther
        ? jogo.engineOther
        : jogo.engine;
    contagem.set(nomeEngine, (contagem.get(nomeEngine) ?? 0) + 1);
  }

  return Array.from(contagem.entries())
    .map(([engine, totalJogos]) => ({
      engine,
      totalJogos,
      percentual: Math.round((totalJogos / jogos.length) * 100),
    }))
    .sort((a, b) => b.percentual - a.percentual);
}

export async function buscarDadosDashboardDev(
  usuarioId: string
): Promise<DadosDashboardDev> {
  if (USAR_MOCK) {
    await esperar(350);
    return {
      totalJogos: 12,
      totalDownloads: 3450,
      totalVisualizacoes: 18200,
      totalCurtidas: 845,
      downloadsUltimos6Meses: DOWNLOADS_6_MESES_MOCK,
      enginesUtilizadas: [
        { engine: "Unity", percentual: 60, totalJogos: 7 },
        { engine: "Godot", percentual: 30, totalJogos: 4 },
        { engine: "Unreal", percentual: 10, totalJogos: 1 },
      ],
      jogosRecentes: JOGOS_MOCK,
      submissoes: SUBMISSOES_MOCK,
    };
  }

  // Contratos existentes: GET /users/{id} e GET /users/{id}/games
  const [perfilRes, jogosRes] = await Promise.all([
    api.get<{ totalGames: number; totalDownloads: number }>(
      `/users/${usuarioId}`
    ),
    api.get<RespostaPaginada<JogoResumoDashboard>>(
      `/users/${usuarioId}/games`,
      { params: { page: 1, pageSize: 24 } }
    ),
  ]);

  const jogos = jogosRes.data.data;
  const totalVisualizacoes = jogos.reduce((acc, j) => acc + j.viewCount, 0);
  const totalCurtidas = jogos.reduce((acc, j) => acc + j.likeCount, 0);

  return {
    totalJogos: perfilRes.data.totalGames,
    totalDownloads: perfilRes.data.totalDownloads,
    totalVisualizacoes,
    totalCurtidas,
    // TODO: substituir quando o Back-end criar endpoint de histórico mensal e status de submissão
    downloadsUltimos6Meses: DOWNLOADS_6_MESES_MOCK,
    enginesUtilizadas: calcularEngines(jogos),
    jogosRecentes: jogos,
    submissoes: [],
  };
}
