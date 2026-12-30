import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Ajuste este nome quando a equipe de Back-end definir o cookie real da sessão
const NOME_COOKIE_SESSAO = "dacc_session";

const ROTAS_PROTEGIDAS = ["/dashboard-dev", "/admin"];
const ROTAS_APENAS_VISITANTES = ["/entrar", "/cadastro", "/recuperar-senha"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const possuiSessao = Boolean(request.cookies.get(NOME_COOKIE_SESSAO)?.value);

  const acessandoRotaProtegida = ROTAS_PROTEGIDAS.some((rota) =>
    pathname.startsWith(rota)
  );
  const acessandoRotaAuth = ROTAS_APENAS_VISITANTES.some((rota) =>
    pathname.startsWith(rota)
  );

  if (acessandoRotaProtegida && !possuiSessao) {
    const urlLogin = new URL("/entrar", request.url);
    urlLogin.searchParams.set("redirect", pathname);
    return NextResponse.redirect(urlLogin);
  }

  if (acessandoRotaAuth && possuiSessao) {
    return NextResponse.redirect(new URL("/dashboard-dev", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard-dev/:path*",
    "/admin/:path*",
    "/entrar",
    "/cadastro",
    "/recuperar-senha",
  ],
};
