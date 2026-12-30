import { z } from "zod";

const regexSemTagsHtml = /^[^<>]+$/;

const regraSenhaForte = z
  .string()
  .min(8, "A senha deve ter no mínimo 8 caracteres.")
  .max(72, "A senha deve ter no máximo 72 caracteres.")
  .regex(/[A-Z]/, "Inclua pelo menos uma letra maiúscula.")
  .regex(/[a-z]/, "Inclua pelo menos uma letra minúscula.")
  .regex(/[0-9]/, "Inclua pelo menos um número.");

export const esquemaLogin = z.object({
  email: z.string().trim().email("Informe um e-mail válido."),
  senha: z.string().min(1, "Informe sua senha."),
});

export const esquemaCadastro = z
  .object({
    nome: z
      .string()
      .trim()
      .min(3, "Informe seu nome completo (mínimo 3 caracteres).")
      .max(100, "O nome pode ter no máximo 100 caracteres.")
      .regex(regexSemTagsHtml, "O nome contém caracteres inválidos."),
    instituicaoSlug: z.string().min(1, "Selecione sua universidade."),
    cursoId: z.string().min(1, "Selecione seu curso."),
    email: z.string().trim().email("Informe um e-mail válido."),
    senha: regraSenhaForte,
    confirmarSenha: z.string().min(1, "Confirme sua senha."),
    aceitouTermos: z.literal(
      true,
      "Você precisa confirmar a idade e aceitar os termos."
    ),
  })
  .refine((dados) => dados.senha === dados.confirmarSenha, {
    message: "As senhas não coincidem.",
    path: ["confirmarSenha"],
  });

export const esquemaCodigo = z.object({
  codigo: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Insira o código numérico de 6 dígitos."),
});

export const esquemaSolicitarRecuperacao = z.object({
  email: z.string().trim().email("Informe um e-mail válido."),
});

export const esquemaRedefinirSenha = z
  .object({
    codigo: z
      .string()
      .trim()
      .regex(/^\d{6}$/, "Insira o código numérico de 6 dígitos."),
    novaSenha: regraSenhaForte,
    confirmarNovaSenha: z.string().min(1, "Confirme a nova senha."),
  })
  .refine((dados) => dados.novaSenha === dados.confirmarNovaSenha, {
    message: "As senhas não coincidem.",
    path: ["confirmarNovaSenha"],
  });

export type DadosLogin = z.infer<typeof esquemaLogin>;
export type DadosCadastro = z.infer<typeof esquemaCadastro>;
export type DadosCodigo = z.infer<typeof esquemaCodigo>;
export type DadosSolicitarRecuperacao = z.infer<
  typeof esquemaSolicitarRecuperacao
>;
export type DadosRedefinirSenha = z.infer<typeof esquemaRedefinirSenha>;
