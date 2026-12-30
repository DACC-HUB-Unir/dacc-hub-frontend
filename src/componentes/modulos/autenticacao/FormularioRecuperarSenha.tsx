"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  esquemaRedefinirSenha,
  esquemaSolicitarRecuperacao,
  type DadosRedefinirSenha,
  type DadosSolicitarRecuperacao,
} from "@/esquemas/autenticacao.schema";
import {
  useRedefinirSenha,
  useSolicitarRecuperacao,
} from "@/hooks/mutacoes/useAutenticacao";
import { extrairMensagemErro } from "@/servicos/api";
import { CampoSenha } from "@/componentes/modulos/autenticacao/CampoSenha";

export function FormularioRecuperarSenha() {
  const searchParams = useSearchParams();
  const emailVindoDoLogin = searchParams.get("email") ?? "";

  const [etapa, setEtapa] = useState<"email" | "redefinir" | "concluido">(
    "email"
  );
  const [emailAlvo, setEmailAlvo] = useState(emailVindoDoLogin);

  const mutacaoSolicitar = useSolicitarRecuperacao();
  const mutacaoRedefinir = useRedefinirSenha();

  const formEmail = useForm<DadosSolicitarRecuperacao>({
    resolver: zodResolver(esquemaSolicitarRecuperacao),
    defaultValues: { email: emailVindoDoLogin },
  });

  const formRedefinir = useForm<DadosRedefinirSenha>({
    resolver: zodResolver(esquemaRedefinirSenha),
    defaultValues: {
      codigo: "",
      novaSenha: "",
      confirmarNovaSenha: "",
    },
  });

  async function aoEnviarEmail(dados: DadosSolicitarRecuperacao) {
    try {
      await mutacaoSolicitar.mutateAsync(dados.email);
      setEmailAlvo(dados.email);
      setEtapa("redefinir");
    } catch {
      // Erro tratado por mutacaoSolicitar.error
    }
  }

  async function aoRedefinirSenha(dados: DadosRedefinirSenha) {
    try {
      await mutacaoRedefinir.mutateAsync({
        email: emailAlvo,
        codigo: dados.codigo,
        novaSenha: dados.novaSenha,
      });
      setEtapa("concluido");
    } catch {
      // Erro tratado por mutacaoRedefinir.error
    }
  }

  if (etapa === "concluido") {
    return (
      <section
        aria-labelledby="titulo-recuperar-concluido"
        className="w-full max-w-md rounded-2xl bg-(--bg-card) px-8 py-10 text-center shadow-lg"
      >
        <h1
          id="titulo-recuperar-concluido"
          className="mb-4 text-2xl font-bold text-(--texto-principal)"
        >
          Dacc Station
        </h1>
        <p
          role="status"
          aria-live="polite"
          className="mb-8 text-sm text-(--texto-suave)"
        >
          Sua senha foi atualizada com sucesso. Agora você já pode entrar com a
          nova senha.
        </p>
        <Link
          href="/entrar"
          className="inline-flex h-11 min-w-44 items-center justify-center rounded-full bg-(--bg-botao) px-8 text-base font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-card)"
        >
          Ir para o Login
        </Link>
      </section>
    );
  }

  if (etapa === "redefinir") {
    return (
      <section
        aria-labelledby="titulo-redefinir-senha"
        className="w-full max-w-md rounded-2xl bg-(--bg-card) px-8 py-10 shadow-lg"
      >
        <h1
          id="titulo-redefinir-senha"
          className="mb-3 text-center text-2xl font-bold text-(--texto-principal)"
        >
          Dacc Station
        </h1>
        <p
          role="status"
          aria-live="polite"
          className="mb-7 text-center text-xs text-(--texto-suave)"
        >
          Se <strong>{emailAlvo}</strong> estiver cadastrado, enviamos um código
          de 6 dígitos para ele.
        </p>

        <form
          onSubmit={formRedefinir.handleSubmit(aoRedefinirSenha)}
          aria-busy={mutacaoRedefinir.isPending}
          className="space-y-5"
          noValidate
        >
          <div className="space-y-1.5">
            <label
              htmlFor="recuperar-codigo"
              className="block text-center text-sm font-medium text-(--texto-principal)"
            >
              Insira o Código
            </label>
            <input
              id="recuperar-codigo"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              autoFocus
              maxLength={6}
              placeholder="000000"
              aria-required="true"
              aria-invalid={
                formRedefinir.formState.errors.codigo ? true : undefined
              }
              aria-describedby={
                formRedefinir.formState.errors.codigo
                  ? "recuperar-codigo-erro"
                  : undefined
              }
              className="h-12 w-full rounded-full bg-(--bg-input) px-5 text-center text-base tracking-widest text-(--texto-principal) placeholder:text-(--texto-suave)/50 outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
              {...formRedefinir.register("codigo")}
            />
            {formRedefinir.formState.errors.codigo && (
              <p
                id="recuperar-codigo-erro"
                role="alert"
                className="text-center text-xs text-(--erro)"
              >
                {formRedefinir.formState.errors.codigo.message}
              </p>
            )}
          </div>

          <CampoSenha
            id="recuperar-nova-senha"
            rotulo="Insira a nova senha"
            dica="Mínimo 8 caracteres, com maiúscula, minúscula e número."
            autoComplete="new-password"
            aria-required="true"
            erro={formRedefinir.formState.errors.novaSenha?.message}
            {...formRedefinir.register("novaSenha")}
          />

          <CampoSenha
            id="recuperar-confirmar-senha"
            rotulo="Confirmar nova senha"
            autoComplete="new-password"
            aria-required="true"
            erro={formRedefinir.formState.errors.confirmarNovaSenha?.message}
            {...formRedefinir.register("confirmarNovaSenha")}
          />

          {mutacaoRedefinir.isError && (
            <p role="alert" className="text-center text-xs text-(--erro)">
              {extrairMensagemErro(mutacaoRedefinir.error)}
            </p>
          )}

          <div className="pt-2 text-center">
            <button
              type="submit"
              disabled={mutacaoRedefinir.isPending}
              className="h-11 min-w-44 rounded-full bg-(--bg-botao) px-8 text-base font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-card) disabled:cursor-not-allowed disabled:opacity-60"
            >
              {mutacaoRedefinir.isPending ? "Salvando..." : "Entrar"}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center text-xs font-medium text-(--texto-principal)">
          <button
            type="button"
            onClick={() => setEtapa("email")}
            className="rounded-md px-1 py-0.5 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
          >
            Usar outro e-mail
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="titulo-recuperar-email"
      className="w-full max-w-md rounded-2xl bg-(--bg-card) px-8 py-10 shadow-lg"
    >
      <h1
        id="titulo-recuperar-email"
        className="mb-3 text-center text-2xl font-bold text-(--texto-principal)"
      >
        Dacc Station
      </h1>
      <p className="mb-7 text-center text-xs text-(--texto-suave)">
        Confirme seu e-mail para receber o código de recuperação.
      </p>

      <form
        onSubmit={formEmail.handleSubmit(aoEnviarEmail)}
        aria-busy={mutacaoSolicitar.isPending}
        className="space-y-6"
        noValidate
      >
        <div className="space-y-1.5">
          <label
            htmlFor="recuperar-email"
            className="block text-center text-sm font-medium text-(--texto-principal)"
          >
            E-mail
          </label>
          <input
            id="recuperar-email"
            type="email"
            autoComplete="email"
            autoFocus
            aria-required="true"
            aria-invalid={formEmail.formState.errors.email ? true : undefined}
            aria-describedby={
              formEmail.formState.errors.email
                ? "recuperar-email-erro"
                : undefined
            }
            className="h-12 w-full rounded-full bg-(--bg-input) px-5 text-sm text-(--texto-principal) outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
            {...formEmail.register("email")}
          />
          {formEmail.formState.errors.email && (
            <p
              id="recuperar-email-erro"
              role="alert"
              className="text-center text-xs text-(--erro)"
            >
              {formEmail.formState.errors.email.message}
            </p>
          )}
        </div>

        {mutacaoSolicitar.isError && (
          <p role="alert" className="text-center text-xs text-(--erro)">
            {extrairMensagemErro(mutacaoSolicitar.error)}
          </p>
        )}

        <div className="text-center">
          <button
            type="submit"
            disabled={mutacaoSolicitar.isPending}
            className="h-11 min-w-44 rounded-full bg-(--bg-botao) px-8 text-base font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-card) disabled:cursor-not-allowed disabled:opacity-60"
          >
            {mutacaoSolicitar.isPending ? "Enviando..." : "Enviar código"}
          </button>
        </div>
      </form>

      <div className="mt-7 text-center text-xs font-medium text-(--texto-principal)">
        <Link
          href="/entrar"
          className="rounded-md px-1 py-0.5 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
        >
          Voltar para o login
        </Link>
      </div>
    </section>
  );
}
