"use client";

import { forwardRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface CampoSenhaProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  rotulo: string;
  erro?: string;
  dica?: string;
}

export const CampoSenha = forwardRef<HTMLInputElement, CampoSenhaProps>(
  function CampoSenha({ rotulo, erro, dica, id, ...props }, ref) {
    const [visivel, setVisivel] = useState(false);

    const idErro = id ? `${id}-erro` : undefined;
    const idDica = id && dica ? `${id}-dica` : undefined;
    const describedBy =
      [idDica, erro ? idErro : undefined].filter(Boolean).join(" ") ||
      undefined;

    return (
      <div className="space-y-1.5">
        <label
          htmlFor={id}
          className="block text-center text-sm font-medium text-(--texto-principal)"
        >
          {rotulo}
        </label>

        <div className="relative">
          <input
            {...props}
            ref={ref}
            id={id}
            type={visivel ? "text" : "password"}
            aria-invalid={erro ? true : undefined}
            aria-describedby={describedBy}
            className="h-12 w-full rounded-full bg-(--bg-input) px-5 pr-12 text-sm text-(--texto-principal) placeholder:text-(--texto-suave)/60 outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
          />
          <button
            type="button"
            onClick={() => setVisivel((atual) => !atual)}
            aria-label={visivel ? "Ocultar senha" : "Mostrar senha"}
            aria-pressed={visivel}
            className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-(--texto-suave) transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--texto-principal)"
          >
            {visivel ? (
              <EyeOff size={18} aria-hidden="true" />
            ) : (
              <Eye size={18} aria-hidden="true" />
            )}
          </button>
        </div>

        {dica && (
          <p id={idDica} className="text-center text-xs text-(--texto-suave)/80">
            {dica}
          </p>
        )}

        {erro && (
          <p
            id={idErro}
            role="alert"
            className="text-center text-xs text-(--erro)"
          >
            {erro}
          </p>
        )}
      </div>
    );
  }
);
