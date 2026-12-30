import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import { Provedores } from "@/componentes/layout/Provedores";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dacc Station | DACC Hub",
  description:
    "Repositório de jogos desenvolvidos na Universidade Federal de Rondônia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={fredoka.variable}>
      <body className="min-h-screen antialiased">
        <Provedores>{children}</Provedores>
      </body>
    </html>
  );
}
