export type EngineJogo =
  | "Unity"
  | "Godot"
  | "Unreal"
  | "pygame"
  | "LibGDX"
  | "outro";

export type ModoJogo = "singleplayer" | "multiplayer" | "ambos";

export type StatusSubmissao = "em_analise" | "aprovado" | "recusado";

export interface GeneroResumo {
  nome: string;
  slug: string;
}

export interface JogoResumoDashboard {
  id: string;
  title: string;
  tagline: string;
  engine: EngineJogo;
  engineOther: string | null;
  gameMode: ModoJogo;
  viewCount: number;
  downloadCount: number;
  likeCount: number;
  genres: GeneroResumo[];
  createdAt: string;
}

export interface DownloadsMensais {
  mes: string;
  quantidade: number;
}

export interface EstatisticaEngine {
  engine: string;
  percentual: number;
  totalJogos: number;
}

export interface ItemSubmissao {
  id: string;
  titulo: string;
  enviadoEm: string;
  status: StatusSubmissao;
  motivoRecusa: string | null;
}

export interface RespostaPaginada<T> {
  data: T[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface DadosDashboardDev {
  totalJogos: number;
  totalDownloads: number;
  totalVisualizacoes: number;
  totalCurtidas: number;
  downloadsUltimos6Meses: DownloadsMensais[];
  enginesUtilizadas: EstatisticaEngine[];
  jogosRecentes: JogoResumoDashboard[];
  submissoes: ItemSubmissao[];
}
