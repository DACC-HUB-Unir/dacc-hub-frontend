import { api } from "@/servicos/api";
import type { Curso, InstituicaoResumo } from "@/tipos/api.types";
import type {
  PayloadCadastro,
  PayloadLogin,
  Usuario,
} from "@/tipos/usuario.types";

// Troque para false quando a API real da equipe de Back-end estiver ativa
const USAR_MOCK = true;
const NOME_COOKIE_SESSAO = "dacc_session";
const CHAVE_USUARIO_MOCK = "dacc_mock_user";
const CODIGO_SIMULADO = "123456";

const INSTITUICOES_MOCK: InstituicaoResumo[] = [
  {
    id: "inst-unir",
    nome: "Universidade Federal de Rondônia (UNIR)",
    logoUrl: null,
    slug: "unir",
    cidade: "Porto Velho",
    estado: "RO",
    totalGames: 12,
  },
  {
    id: "inst-ifro",
    nome: "Instituto Federal de Rondônia (IFRO)",
    logoUrl: null,
    slug: "ifro",
    cidade: "Porto Velho",
    estado: "RO",
    totalGames: 8,
  },
  {
    id: "inst-fimca",
    nome: "Centro Universitário Aparício Carvalho (FIMCA)",
    logoUrl: null,
    slug: "fimca",
    cidade: "Porto Velho",
    estado: "RO",
    totalGames: 4,
  },
];

const CURSOS_MOCK: Record<string, Curso[]> = {
  unir: [
    { id: "curso-unir-cc", nome: "Ciência da Computação", institutionId: "inst-unir" },
    { id: "curso-unir-eng", nome: "Engenharia de Produção", institutionId: "inst-unir" },
  ],
  ifro: [
    { id: "curso-ifro-ads", nome: "Análise e Desenvolvimento de Sistemas", institutionId: "inst-ifro" },
    { id: "curso-ifro-info", nome: "Técnico em Informática", institutionId: "inst-ifro" },
  ],
  fimca: [
    { id: "curso-fimca-si", nome: "Sistemas de Informação", institutionId: "inst-fimca" },
  ],
};

function esperar(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function gravarCookieTeste() {
  if (typeof document !== "undefined") {
    document.cookie = `${NOME_COOKIE_SESSAO}=sessao-teste-ativa; path=/; SameSite=Lax; max-age=86400`;
  }
}

function removerCookieTeste() {
  if (typeof document !== "undefined") {
    document.cookie = `${NOME_COOKIE_SESSAO}=; path=/; SameSite=Lax; max-age=0`;
  }
}

function lerUsuarioMock(): Usuario | null {
  if (typeof window === "undefined") return null;
  const salvo = sessionStorage.getItem(CHAVE_USUARIO_MOCK);
  return salvo ? (JSON.parse(salvo) as Usuario) : null;
}

function salvarUsuarioMock(usuario: Usuario) {
  if (typeof window !== "undefined") {
    sessionStorage.setItem(CHAVE_USUARIO_MOCK, JSON.stringify(usuario));
  }
}

export async function listarInstituicoes(): Promise<InstituicaoResumo[]> {
  if (USAR_MOCK) {
    await esperar(250);
    return INSTITUICOES_MOCK;
  }
  const { data } = await api.get<InstituicaoResumo[]>("/institutions");
  return data;
}

export async function listarCursosPorInstituicao(
  institutionSlug: string
): Promise<Curso[]> {
  if (!institutionSlug) return [];
  if (USAR_MOCK) {
    await esperar(200);
    return CURSOS_MOCK[institutionSlug] ?? [];
  }
  const { data } = await api.get<Curso[]>("/courses", {
    params: { institution: institutionSlug },
  });
  return data;
}

export async function fazerLogin(payload: PayloadLogin): Promise<Usuario> {
  if (USAR_MOCK) {
    await esperar(500);
    const usuario: Usuario = {
      id: "00000000-0000-4000-8000-000000000001",
      nome: "Desenvolvedor Teste",
      email: payload.email,
      papel: "estudante",
      cursoId: "curso-unir-cc",
      avatarUrl: null,
      bio: null,
      githubUrl: null,
      linkedinUrl: null,
      portfolioUrl: null,
      createdAt: new Date().toISOString(),
    };
    gravarCookieTeste();
    salvarUsuarioMock(usuario);
    return usuario;
  }

  // Contrato: POST /api/v1/auth/login
  await api.post("/auth/login", payload);
  const { data } = await api.get<Usuario>("/auth/me");
  return data;
}

export async function criarConta(payload: PayloadCadastro): Promise<Usuario> {
  // Segurança: envia estritamente os 4 campos do contrato (nunca envia papel/admin)
  const corpoSeguro: PayloadCadastro = {
    nome: payload.nome,
    email: payload.email,
    senha: payload.senha,
    cursoId: payload.cursoId,
  };

  if (USAR_MOCK) {
    await esperar(600);
    const usuario: Usuario = {
      id: crypto.randomUUID(),
      nome: corpoSeguro.nome,
      email: corpoSeguro.email,
      papel: "estudante",
      cursoId: corpoSeguro.cursoId,
      avatarUrl: null,
      bio: null,
      githubUrl: null,
      linkedinUrl: null,
      portfolioUrl: null,
      createdAt: new Date().toISOString(),
    };
    salvarUsuarioMock(usuario);
    return usuario;
  }

  // Contrato: POST /api/v1/users
  const { data } = await api.post<Usuario>("/users", corpoSeguro);
  return data;
}

export async function verificarCodigoCadastro(
  email: string,
  codigo: string
): Promise<Usuario> {
  if (USAR_MOCK) {
    await esperar(500);
    if (codigo !== CODIGO_SIMULADO) {
      throw new Error(
        `Código inválido. No modo de teste, utilize o código ${CODIGO_SIMULADO}.`
      );
    }
    const usuario = lerUsuarioMock() ?? {
      id: crypto.randomUUID(),
      nome: "Novo Desenvolvedor",
      email,
      papel: "estudante" as const,
      cursoId: "curso-unir-cc",
      avatarUrl: null,
      bio: null,
      githubUrl: null,
      linkedinUrl: null,
      portfolioUrl: null,
      createdAt: new Date().toISOString(),
    };
    gravarCookieTeste();
    salvarUsuarioMock(usuario);
    return usuario;
  }

  // Endpoint a alinhar com o Back-end (ainda não consta no contrato v1)
  const { data } = await api.post<Usuario>("/auth/verify-email", {
    email,
    codigo,
  });
  return data;
}

export async function solicitarCodigoRecuperacao(email: string): Promise<void> {
  if (USAR_MOCK) {
    await esperar(500);
    return;
  }

  // Endpoint a alinhar com o Back-end (ainda não consta no contrato v1)
  await api.post("/auth/forgot-password", { email });
}

export async function redefinirSenha(payload: {
  email: string;
  codigo: string;
  novaSenha: string;
}): Promise<void> {
  if (USAR_MOCK) {
    await esperar(600);
    if (payload.codigo !== CODIGO_SIMULADO) {
      throw new Error(
        `Código inválido ou expirado. No modo de teste, utilize ${CODIGO_SIMULADO}.`
      );
    }
    return;
  }

  // Endpoint a alinhar com o Back-end (ainda não consta no contrato v1)
  await api.post("/auth/reset-password", payload);
}

export async function buscarUsuarioLogado(): Promise<Usuario | null> {
  if (USAR_MOCK) {
    const temCookie =
      typeof document !== "undefined" &&
      document.cookie.includes(`${NOME_COOKIE_SESSAO}=`);
    return temCookie ? lerUsuarioMock() : null;
  }

  // Contrato: GET /api/v1/auth/me
  const { data } = await api.get<Usuario>("/auth/me");
  return data;
}

export async function fazerLogout(): Promise<void> {
  if (USAR_MOCK) {
    await esperar(250);
    removerCookieTeste();
    if (typeof window !== "undefined") {
      sessionStorage.removeItem(CHAVE_USUARIO_MOCK);
    }
    return;
  }

  // Contrato: POST /api/v1/auth/logout
  await api.post("/auth/logout");
}
