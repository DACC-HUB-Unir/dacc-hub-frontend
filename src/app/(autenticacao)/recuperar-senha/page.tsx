import { Suspense } from "react";
import { FormularioRecuperarSenha } from "@/componentes/modulos/autenticacao/FormularioRecuperarSenha";

export default function PaginaRecuperarSenha() {
  return (
    <Suspense fallback={null}>
      <FormularioRecuperarSenha />
    </Suspense>
  );
}
