export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main
      id="conteudo-principal"
      className="flex min-h-screen items-center justify-center bg-(--bg-pagina) px-4 py-10"
    >
      {children}
    </main>
  );
}
