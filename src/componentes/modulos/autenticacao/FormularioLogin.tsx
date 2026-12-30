"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { esquemaLogin, type DadosLogin } from "@/esquemas/autenticacao.schema";
import { useLogin } from "@/hooks/mutacoes/useAutenticacao";
import { extrairMensagemErro } from "@/servicos/api";
import { CampoSenha } from "@/componentes/modulos/autenticacao/CampoSenha";

function sanitizarDestino(destino: string | null): string {
  // Segurança contra Open Redirect: aceita apenas caminhos internos
  if (destino && destino.startsWith("/") && !destino.startsWith("//")) {
    return destino;
  }
  return "/dashboard-dev";
}

export function FormularioLogin() {
  const searchParams = useSearchParams();
  const destino = sanitizarDestino(searchParams.get("redirect"));
  const mutacaoLogin = useLogin();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<DadosLogin>({
    resolver: zodResolver(esquemaLogin),
    defaultValues: { email: "", senha: "" },
  });

  // Se o usuário já digitou o e-mail, repassa automaticamente para a tela de recuperação
  const emailDigitado = useWatch({ control, name: "email" })?.trim() ?? "";
  const linkRecuperacao = emailDigitado
    ? `/recuperar-senha?email=${encodeURIComponent(emailDigitado)}`
    : "/recuperar-senha";

  async function onSubmit(dados: DadosLogin) {
    try {
      await mutacaoLogin.mutateAsync(dados);
      window.location.assign(destino);
    } catch {
      // Erro exibido pelo estado mutacaoLogin.error
    }
  }

  return (
    <section
      aria-labelledby="titulo-login"
      className="w-full max-w-md rounded-2xl bg-(--bg-card) px-8 py-10 shadow-lg"
    >
      <h1
        id="titulo-login"
        className="mb-8 text-center text-2xl font-bold text-(--texto-principal)"
      >
        Entre no Dacc Station
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        aria-busy={mutacaoLogin.isPending}
        className="space-y-5"
        noValidate
      >
        <div className="space-y-1.5">
          <label
            htmlFor="login-email"
            className="block text-center text-sm font-medium text-(--texto-principal)"
          >
            E-mail
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            aria-required="true"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "login-email-erro" : undefined}
            className="h-12 w-full rounded-full bg-(--bg-input) px-5 text-sm text-(--texto-principal) placeholder:text-(--texto-suave)/60 outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
            {...register("email")}
          />
          {errors.email && (
            <p
              id="login-email-erro"
              role="alert"
              className="text-center text-xs text-(--erro)"
            >
              {errors.email.message}
            </p>
          )}
        </div>

        <CampoSenha
          id="login-senha"
          rotulo="Senha"
          autoComplete="current-password"
          aria-required="true"
          erro={errors.senha?.message}
          {...register("senha")}
        />

        {mutacaoLogin.isError && (
          <p role="alert" className="text-center text-xs text-(--erro)">
            {extrairMensagemErro(mutacaoLogin.error)}
          </p>
        )}

        <div className="pt-2 text-center">
          <button
            type="submit"
            disabled={mutacaoLogin.isPending}
            className="h-11 min-w-44 rounded-full bg-(--bg-botao) px-8 text-base font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-card) disabled:cursor-not-allowed disabled:opacity-60"
          >
            {mutacaoLogin.isPending ? "Entrando..." : "Entrar"}
          </button>
        </div>
      </form>

      <nav
        aria-label="Opções de acesso"
        className="mt-8 flex items-center justify-between text-xs font-medium text-(--texto-principal)"
      >
        <Link
          href="/cadastro"
          className="rounded-md px-1 py-0.5 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
        >
          Criar uma conta
        </Link>
        <Link
          href={linkRecuperacao}
          className="rounded-md px-1 py-0.5 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
        >
          Esqueceu a senha
        </Link>
      </nav>
    </section>
  );
}
