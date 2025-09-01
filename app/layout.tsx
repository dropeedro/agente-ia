import "./../styles/globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Mathei Responde",
  description: "UI mínima de chat para n8n",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="relative min-h-screen">
        {/* Capa 1: Imagen de fondo */}
        <div
          aria-hidden
          className="fixed inset-0 -z-20 bg-[url('/bg.jpg')] bg-cover bg-center bg-no-repeat"
        />
        {/* Capa 2: Velo con gradiente y blur suave */}
          <div
            aria-hidden
            className="fixed inset-0 -z-10 pointer-events-none
                      bg-gradient-to-b from-white/80 via-white/70 to-white/60
                      backdrop-blur-[10px]"
          />
        {children}
      </body>
    </html>
  );
}
