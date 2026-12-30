import { create } from "zustand";
import type { Usuario } from "@/tipos/usuario.types";

interface EstadoAutenticacao {
  usuario: Usuario | null;
  estaAutenticado: boolean;
  carregandoSessao: boolean;
  definirUsuario: (usuario: Usuario) => void;
  limparSessao: () => void;
  finalizarCarregamento: () => void;
}

export const useStoreAutenticacao = create<EstadoAutenticacao>((set) => ({
  usuario: null,
  estaAutenticado: false,
  carregandoSessao: true,
  definirUsuario: (usuario) =>
    set({
      usuario,
      estaAutenticado: true,
      carregandoSessao: false,
    }),
  limparSessao: () =>
    set({
      usuario: null,
      estaAutenticado: false,
      carregandoSessao: false,
    }),
  finalizarCarregamento: () => set({ carregandoSessao: false }),
}));
