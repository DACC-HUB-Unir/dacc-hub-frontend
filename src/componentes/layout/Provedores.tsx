"use client";

import { useEffect, useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { criarQueryClient } from "@/lib/query-client";
import { buscarUsuarioLogado } from "@/servicos/autenticacao.service";
import { useStoreAutenticacao } from "@/stores/useStoreAutenticacao";

export function Provedores({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => criarQueryClient());
  const { definirUsuario, limparSessao, finalizarCarregamento } =
    useStoreAutenticacao();

  useEffect(() => {
    let ativo = true;

    async function restaurarSessao() {
      try {
        const usuario = await buscarUsuarioLogado();
        if (ativo && usuario) {
          definirUsuario(usuario);
        } else if (ativo) {
          limparSessao();
        }
      } catch {
        if (ativo) limparSessao();
      } finally {
        if (ativo) finalizarCarregamento();
      }
    }

    restaurarSessao();
    return () => {
      ativo = false;
    };
  }, [definirUsuario, limparSessao, finalizarCarregamento]);

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
