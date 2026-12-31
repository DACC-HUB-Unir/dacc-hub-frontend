"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  esquemaCadastro,
  esquemaCodigo,
  type DadosCadastro,
  type DadosCodigo,
} from "@/esquemas/autenticacao.schema";
import {
  useCadastro,
  useCursosPorInstituicao,
  useInstituicoes,
  useVerificarCodigo,
} from "@/hooks/mutacoes/useAutenticacao";
import { extrairMensagemErro } from "@/servicos/api";
import { CampoSenha } from "@/componentes/modulos/autenticacao/CampoSenha";
import {
  ModalTermos,
  type TipoDocumentoLegal,
} from "@/componentes/modulos/autenticacao/ModalTermos";

export function FormularioCadastro() {
  const [etapa, setEtapa] = useState<"dados" | "codigo">("dados");
  const [emailCadastrado, setEmailCadastrado] = useState("");
  const [documentoAberto, setDocumentoAberto] =
    useState<TipoDocumentoLegal>(null);

  const mutacaoCadastro = useCadastro();
  const mutacaoCodigo = useVerificarCodigo();

  const formCadastro = useForm<DadosCadastro>({
    resolver: zodResolver(esquemaCadastro),
    defaultValues: {
      nome: "",
      instituicaoSlug: "",
      cursoId: "",
      email: "",
      senha: "",
      confirmarSenha: "",
    },
  });

  const formCodigo = useForm<DadosCodigo>({
    resolver: zodResolver(esquemaCodigo),
    defaultValues: { codigo: "" },
  });

  const { setValue } = formCadastro;
  const instituicaoSelecionada =
    useWatch({ control: formCadastro.control, name: "instituicaoSlug" }) ?? "";

  const { data: instituicoes = [], isLoading: carregandoInstituicoes } =
    useInstituicoes();
  const { data: cursos = [], isLoading: carregandoCursos } =
    useCursosPorInstituicao(instituicaoSelecionada);

  // Limpa o curso selecionado sempre que o usuário trocar a universidade
  useEffect(() => {
    setValue("cursoId", "");
  }, [instituicaoSelecionada, setValue]);

  async function aoCriarConta(dados: DadosCadastro) {
    try {
      await mutacaoCadastro.mutateAsync({
        nome: dados.nome,
        email: dados.email,
        senha: dados.senha,
        cursoId: dados.cursoId,
      });
      setEmailCadastrado(dados.email);
      setEtapa("codigo");
    } catch {
      // Erro exibido por mutacaoCadastro.error
    }
  }

  async function aoConfirmarCodigo(dados: DadosCodigo) {
    try {
      await mutacaoCodigo.mutateAsync({
        email: emailCadastrado,
        codigo: dados.codigo,
      });
      // eslint-disable-next-line
      window.location.assign("/dashboard-dev");
    } catch {
      // Erro exibido por mutacaoCodigo.error
    }
  }

  if (etapa === "codigo") {
    return (
      <section
        aria-labelledby="titulo-confirmacao-codigo"
        className="w-full max-w-md rounded-2xl bg-(--bg-card) px-8 py-10 shadow-lg"
      >
        <h1
          id="titulo-confirmacao-codigo"
          className="mb-3 text-center text-2xl font-bold text-(--texto-principal)"
        >
          Dacc Station
        </h1>
        <p
          role="status"
          aria-live="polite"
          className="mb-7 text-center text-xs text-(--texto-suave)"
        >
          Enviamos um código de 6 dígitos para <strong>{emailCadastrado}</strong>.
        </p>

        <form
          onSubmit={formCodigo.handleSubmit(aoConfirmarCodigo)}
          aria-busy={mutacaoCodigo.isPending}
          className="space-y-6"
          noValidate
        >
          <div className="space-y-1.5">
            <label
              htmlFor="codigo-confirmacao"
              className="block text-center text-sm font-medium text-(--texto-principal)"
            >
              Insira o Código
            </label>
            <input
              id="codigo-confirmacao"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              autoFocus
              maxLength={6}
              placeholder="000000"
              aria-required="true"
              aria-invalid={formCodigo.formState.errors.codigo ? true : undefined}
              aria-describedby={
                formCodigo.formState.errors.codigo
                  ? "codigo-confirmacao-erro"
                  : undefined
              }
              className="h-12 w-full rounded-full bg-(--bg-input) px-5 text-center text-base tracking-widest text-(--texto-principal) placeholder:text-(--texto-suave)/50 outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
              {...formCodigo.register("codigo")}
            />
            {formCodigo.formState.errors.codigo && (
              <p
                id="codigo-confirmacao-erro"
                role="alert"
                className="text-center text-xs text-(--erro)"
              >
                {formCodigo.formState.errors.codigo.message}
              </p>
            )}
          </div>

          {mutacaoCodigo.isError && (
            <p role="alert" className="text-center text-xs text-(--erro)">
              {extrairMensagemErro(mutacaoCodigo.error)}
            </p>
          )}

          <div className="text-center">
            <button
              type="submit"
              disabled={mutacaoCodigo.isPending}
              className="h-11 min-w-44 rounded-full bg-(--bg-botao) px-8 text-base font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-card) disabled:cursor-not-allowed disabled:opacity-60"
            >
              {mutacaoCodigo.isPending ? "Validando..." : "Entrar"}
            </button>
          </div>
        </form>
      </section>
    );
  }

  return (
    <>
      <section
        aria-labelledby="titulo-cadastro"
        className="w-full max-w-md rounded-2xl bg-(--bg-card) px-8 py-10 shadow-lg"
      >
        <h1
          id="titulo-cadastro"
          className="mb-8 text-center text-2xl font-bold text-(--texto-principal)"
        >
          Criando Conta no Dacc Station
        </h1>

        <form
          onSubmit={formCadastro.handleSubmit(aoCriarConta)}
          aria-busy={mutacaoCadastro.isPending}
          className="space-y-4"
          noValidate
        >
          <div className="space-y-1.5">
            <label
              htmlFor="cadastro-nome"
              className="block text-center text-sm font-medium text-(--texto-principal)"
            >
              Nome
            </label>
            <input
              id="cadastro-nome"
              type="text"
              autoComplete="name"
              aria-required="true"
              aria-invalid={formCadastro.formState.errors.nome ? true : undefined}
              aria-describedby={
                formCadastro.formState.errors.nome
                  ? "cadastro-nome-erro"
                  : undefined
              }
              className="h-12 w-full rounded-full bg-(--bg-input) px-5 text-sm text-(--texto-principal) outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
              {...formCadastro.register("nome")}
            />
            {formCadastro.formState.errors.nome && (
              <p
                id="cadastro-nome-erro"
                role="alert"
                className="text-center text-xs text-(--erro)"
              >
                {formCadastro.formState.errors.nome.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="cadastro-universidade"
              className="block text-center text-sm font-medium text-(--texto-principal)"
            >
              Universidade
            </label>
            <select
              id="cadastro-universidade"
              disabled={carregandoInstituicoes}
              aria-required="true"
              aria-invalid={
                formCadastro.formState.errors.instituicaoSlug ? true : undefined
              }
              aria-describedby={
                formCadastro.formState.errors.instituicaoSlug
                  ? "cadastro-universidade-erro"
                  : undefined
              }
              className="h-12 w-full rounded-full bg-(--bg-input) px-5 text-sm text-(--texto-principal) outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-(--texto-principal) disabled:opacity-60"
              {...formCadastro.register("instituicaoSlug")}
            >
              <option value="" className="bg-(--bg-card)">
                {carregandoInstituicoes
                  ? "Carregando universidades..."
                  : "Selecione sua universidade"}
              </option>
              {instituicoes.map((inst) => (
                <option
                  key={inst.id}
                  value={inst.slug}
                  className="bg-(--bg-card)"
                >
                  {inst.nome}
                </option>
              ))}
            </select>
            {formCadastro.formState.errors.instituicaoSlug && (
              <p
                id="cadastro-universidade-erro"
                role="alert"
                className="text-center text-xs text-(--erro)"
              >
                {formCadastro.formState.errors.instituicaoSlug.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="cadastro-curso"
              className="block text-center text-sm font-medium text-(--texto-principal)"
            >
              Curso
            </label>
            <select
              id="cadastro-curso"
              disabled={!instituicaoSelecionada || carregandoCursos}
              aria-required="true"
              aria-invalid={
                formCadastro.formState.errors.cursoId ? true : undefined
              }
              aria-describedby={
                formCadastro.formState.errors.cursoId
                  ? "cadastro-curso-erro"
                  : undefined
              }
              className="h-12 w-full rounded-full bg-(--bg-input) px-5 text-sm text-(--texto-principal) outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-(--texto-principal) disabled:cursor-not-allowed disabled:opacity-60"
              {...formCadastro.register("cursoId")}
            >
              <option value="" className="bg-(--bg-card)">
                {!instituicaoSelecionada
                  ? "Selecione a universidade primeiro"
                  : carregandoCursos
                    ? "Carregando cursos..."
                    : "Selecione seu curso"}
              </option>
              {cursos.map((curso) => (
                <option
                  key={curso.id}
                  value={curso.id}
                  className="bg-(--bg-card)"
                >
                  {curso.nome}
                </option>
              ))}
            </select>
            {formCadastro.formState.errors.cursoId && (
              <p
                id="cadastro-curso-erro"
                role="alert"
                className="text-center text-xs text-(--erro)"
              >
                {formCadastro.formState.errors.cursoId.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="cadastro-email"
              className="block text-center text-sm font-medium text-(--texto-principal)"
            >
              E-mail
            </label>
            <input
              id="cadastro-email"
              type="email"
              autoComplete="email"
              aria-required="true"
              aria-invalid={formCadastro.formState.errors.email ? true : undefined}
              aria-describedby={
                formCadastro.formState.errors.email
                  ? "cadastro-email-erro"
                  : undefined
              }
              className="h-12 w-full rounded-full bg-(--bg-input) px-5 text-sm text-(--texto-principal) outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
              {...formCadastro.register("email")}
            />
            {formCadastro.formState.errors.email && (
              <p
                id="cadastro-email-erro"
                role="alert"
                className="text-center text-xs text-(--erro)"
              >
                {formCadastro.formState.errors.email.message}
              </p>
            )}
          </div>

          <CampoSenha
            id="cadastro-senha"
            rotulo="Senha"
            dica="Mínimo 8 caracteres, com maiúscula, minúscula e número."
            autoComplete="new-password"
            aria-required="true"
            erro={formCadastro.formState.errors.senha?.message}
            {...formCadastro.register("senha")}
          />

          <CampoSenha
            id="cadastro-confirmar-senha"
            rotulo="Confirmar senha"
            autoComplete="new-password"
            aria-required="true"
            erro={formCadastro.formState.errors.confirmarSenha?.message}
            {...formCadastro.register("confirmarSenha")}
          />

          {mutacaoCadastro.isError && (
            <p role="alert" className="text-center text-xs text-(--erro)">
              {extrairMensagemErro(mutacaoCadastro.error)}
            </p>
          )}

          <div className="pt-2 text-center">
            <button
              type="submit"
              disabled={mutacaoCadastro.isPending}
              className="h-11 min-w-44 rounded-full bg-(--bg-botao) px-8 text-base font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-card) disabled:cursor-not-allowed disabled:opacity-60"
            >
              {mutacaoCadastro.isPending ? "Criando..." : "Criar"}
            </button>
          </div>

          <div className="pt-2">
            <div className="flex items-start gap-3 text-xs leading-snug text-(--texto-principal)">
              <input
                id="cadastro-termos"
                type="checkbox"
                aria-required="true"
                aria-invalid={
                  formCadastro.formState.errors.aceitouTermos ? true : undefined
                }
                aria-describedby={
                  formCadastro.formState.errors.aceitouTermos
                    ? "cadastro-termos-erro"
                    : undefined
                }
                className="mt-0.5 h-4 w-4 shrink-0 rounded accent-(--bg-botao) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-card)"
                {...formCadastro.register("aceitouTermos")}
              />
              <span>
                <label htmlFor="cadastro-termos" className="cursor-pointer">
                  Tenho 13 anos de idade ou mais e aceito os termos do{" "}
                </label>
                <button
                  type="button"
                  onClick={() => setDocumentoAberto("acordo")}
                  className="rounded-sm underline hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
                >
                  Acordo de Assinatura do Dacc
                </button>{" "}
                e da{" "}
                <button
                  type="button"
                  onClick={() => setDocumentoAberto("privacidade")}
                  className="rounded-sm underline hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
                >
                  Política de Privacidade da Unir
                </button>
                .
              </span>
            </div>
            {formCadastro.formState.errors.aceitouTermos && (
              <p
                id="cadastro-termos-erro"
                role="alert"
                className="mt-1.5 text-center text-xs text-(--erro)"
              >
                {formCadastro.formState.errors.aceitouTermos.message}
              </p>
            )}
          </div>
        </form>

        <div className="mt-6 text-center text-xs font-medium text-(--texto-principal)">
          <Link
            href="/entrar"
            className="rounded-md px-1 py-0.5 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
          >
            Já tem uma conta? Entrar
          </Link>
        </div>
      </section>

      <ModalTermos
        tipo={documentoAberto}
        aoFechar={() => setDocumentoAberto(null)}
      />
    </>
  );
}
