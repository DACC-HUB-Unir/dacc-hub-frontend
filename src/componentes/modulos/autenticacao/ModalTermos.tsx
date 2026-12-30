"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export type TipoDocumentoLegal = "acordo" | "privacidade" | null;

interface ModalTermosProps {
  tipo: TipoDocumentoLegal;
  aoFechar: () => void;
}

const CONTEUDO = {
  acordo: {
    titulo: "Acordo de Assinatura do Dacc",
    paragrafos: [
      "Este é um texto provisório do Acordo de Assinatura do DACC Hub (Dacc Station), projeto de extensão vinculado à Universidade Federal de Rondônia (UNIR).",
      "Ao criar uma conta, você declara ter 13 anos ou mais e compromete-se a submeter apenas jogos e mídias de sua autoria ou com permissão explícita dos autores, respeitando licenças open-source e direitos autorais.",
      "Conteúdos ofensivos, maliciosos ou que violem as diretrizes acadêmicas poderão ser removidos pela moderação da plataforma.",
    ],
  },
  privacidade: {
    titulo: "Política de Privacidade da Unir",
    paragrafos: [
      "Este é um texto provisório da Política de Privacidade aplicável ao DACC Hub.",
      "Os dados fornecidos no cadastro (nome, e-mail, instituição e curso) são utilizados exclusivamente para autenticação, exibição do portfólio de desenvolvedor e organização do acervo acadêmico.",
      "Sua senha é armazenada de forma criptografada no servidor e nunca é compartilhada com terceiros. Você pode solicitar a atualização ou remoção dos seus dados a qualquer momento.",
    ],
  },
};

export function ModalTermos({ tipo, aoFechar }: ModalTermosProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const botaoFecharRef = useRef<HTMLButtonElement>(null);
  const aoFecharRef = useRef(aoFechar);

  useEffect(() => {
    aoFecharRef.current = aoFechar;
  }, [aoFechar]);

  useEffect(() => {
    if (!tipo) return;

    const elementoAnterior = document.activeElement as HTMLElement | null;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    botaoFecharRef.current?.focus();

    function aoTeclar(e: KeyboardEvent) {
      if (e.key === "Escape") {
        aoFecharRef.current();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focaveis = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focaveis.length === 0) return;

        const primeiro = focaveis[0];
        const ultimo = focaveis[focaveis.length - 1];

        if (e.shiftKey && document.activeElement === primeiro) {
          e.preventDefault();
          ultimo.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault();
          primeiro.focus();
        }
      }
    }

    window.addEventListener("keydown", aoTeclar);
    return () => {
      window.removeEventListener("keydown", aoTeclar);
      document.body.style.overflow = overflowAnterior;
      elementoAnterior?.focus();
    };
  }, [tipo]);

  if (!tipo) return null;

  const doc = CONTEUDO[tipo];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={aoFechar}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal-legal"
        aria-describedby="conteudo-modal-legal"
        className="w-full max-w-md rounded-2xl bg-(--bg-card) p-6 text-(--texto-principal) shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 id="titulo-modal-legal" className="text-lg font-bold">
            {doc.titulo}
          </h2>
          <button
            ref={botaoFecharRef}
            type="button"
            onClick={aoFechar}
            aria-label="Fechar janela"
            className="rounded-full p-1 text-(--texto-suave) transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div
          id="conteudo-modal-legal"
          className="max-h-72 space-y-3 overflow-y-auto pr-1 text-sm leading-relaxed text-(--texto-suave)"
        >
          {doc.paragrafos.map((texto, indice) => (
            <p key={indice}>{texto}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={aoFechar}
            className="h-10 rounded-full bg-(--bg-botao) px-8 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-card)"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
