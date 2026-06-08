import type { Metadata } from "next";
import "./globals.css";

import Providers from './providers';

export const metadata: Metadata = {
  title: "Catalogo de Filmes",
  description: "Aplicacao para listar e buscar filmes populares.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
