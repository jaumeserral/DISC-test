import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DISC Multirrol",
  description:
    "Test DISC adaptado a tu rol: madre, padre, vendedor o coach. Descubre tu perfil y consejos de desarrollo.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-neutral-50 font-sans text-neutral-900">
        {children}
      </body>
    </html>
  );
}
