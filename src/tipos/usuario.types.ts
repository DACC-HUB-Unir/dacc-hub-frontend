export type PapelUsuario = "estudante" | "admin";

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  papel: PapelUsuario;
  cursoId: string;
  avatarUrl: string | null;
  bio: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  portfolioUrl: string | null;
  createdAt: string;
}

export interface PayloadLogin {
  email: string;
  senha: string;
}

export interface PayloadCadastro {
  nome: string;
  email: string;
  senha: string;
  cursoId: string;
}
