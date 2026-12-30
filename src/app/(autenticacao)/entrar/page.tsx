import { Suspense } from "react";
import { FormularioLogin } from "@/componentes/modulos/autenticacao/FormularioLogin";

export default function PaginaEntrar() {
  return (
    <Suspense fallback={null}>
      <FormularioLogin />
    </Suspense>
  );
}
