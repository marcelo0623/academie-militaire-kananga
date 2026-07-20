import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Académie Militaire de Kananga | Formation Militaire RDC",
  description: "Portail officiel de l'Académie Militaire de Kananga en République Démocratique du Congo. Formation d'excellence des officiers, rigueur académique et tactique.",
  keywords: [
    "Académie Militaire de Kananga",
    "Formation militaire RDC",
    "École militaire Kananga",
    "Formation des officiers",
    "Académie militaire République Démocratique du Congo"
  ],
  openGraph: {
    title: "Académie Militaire de Kananga | Formation d'Élite RDC",
    description: "Forgez votre destin au service de la Nation. École supérieure de formation des officiers des FARDC.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}