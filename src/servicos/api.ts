import axios, { AxiosError } from "axios";
import type { RespostaErroApi } from "@/tipos/api.types";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1",
  withCredentials: true,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

export function extrairMensagemErro(erro: unknown): string {
  if (axios.isAxiosError(erro)) {
    const axiosErro = erro as AxiosError<RespostaErroApi>;
    const dados = axiosErro.response?.data;

    if (dados?.error?.details && dados.error.details.length > 0) {
      return dados.error.details[0].message;
    }
    if (dados?.error?.message) {
      return dados.error.message;
    }
    if (axiosErro.response?.status === 401) {
      return "E-mail ou senha incorretos.";
    }
    if (axiosErro.response?.status === 409) {
      return "Este e-mail já está cadastrado.";
    }
  }

  if (erro instanceof Error && erro.message) {
    return erro.message;
  }

  return "Não foi possível concluir a solicitação. Tente novamente.";
}
