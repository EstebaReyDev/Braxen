import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Páginas Web que Generan Clientes | Impulsa Tu Negocio",
  description:
    "Creamos páginas web profesionales enfocadas en generar consultas y ventas para tu negocio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="bg-bg text-white antialiased">{children}</body>
    </html>
  );
}
