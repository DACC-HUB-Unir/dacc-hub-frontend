export interface DetalheErroApi {
  field: string;
  message: string;
}

export interface RespostaErroApi {
  error: {
    code: string;
    message: string;
    details?: DetalheErroApi[];
  };
}

export interface InstituicaoResumo {
  id: string;
  nome: string;
  logoUrl: string | null;
  slug: string;
  cidade: string;
  estado: string;
  totalGames: number;
}

export interface Curso {
  id: string;
  nome: string;
  institutionId: string;
}
