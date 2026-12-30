import { useMutation, useQuery } from "@tanstack/react-query";
import {
  criarConta,
  fazerLogin,
  fazerLogout,
  listarCursosPorInstituicao,
  listarInstituicoes,
  redefinirSenha,
  solicitarCodigoRecuperacao,
  verificarCodigoCadastro,
} from "@/servicos/autenticacao.service";
import { useStoreAutenticacao } from "@/stores/useStoreAutenticacao";

export function useInstituicoes() {
  return useQuery({
    queryKey: ["instituicoes"],
    queryFn: listarInstituicoes,
    staleTime: 10 * 60 * 1000,
  });
}

export function useCursosPorInstituicao(instituicaoSlug: string) {
  return useQuery({
    queryKey: ["cursos", instituicaoSlug],
    queryFn: () => listarCursosPorInstituicao(instituicaoSlug),
    enabled: Boolean(instituicaoSlug),
    staleTime: 10 * 60 * 1000,
  });
}

export function useLogin() {
  const definirUsuario = useStoreAutenticacao((s) => s.definirUsuario);

  return useMutation({
    mutationFn: fazerLogin,
    onSuccess: (usuario) => {
      definirUsuario(usuario);
    },
  });
}

export function useCadastro() {
  return useMutation({
    mutationFn: criarConta,
  });
}

export function useVerificarCodigo() {
  const definirUsuario = useStoreAutenticacao((s) => s.definirUsuario);

  return useMutation({
    mutationFn: ({ email, codigo }: { email: string; codigo: string }) =>
      verificarCodigoCadastro(email, codigo),
    onSuccess: (usuario) => {
      definirUsuario(usuario);
    },
  });
}

export function useSolicitarRecuperacao() {
  return useMutation({
    mutationFn: solicitarCodigoRecuperacao,
  });
}

export function useRedefinirSenha() {
  return useMutation({
    mutationFn: redefinirSenha,
  });
}

export function useLogout() {
  const limparSessao = useStoreAutenticacao((s) => s.limparSessao);

  return useMutation({
    mutationFn: fazerLogout,
    onSuccess: () => {
      limparSessao();
    },
  });
}
