import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import InstagramFab from "@/components/InstagramFab";
import { Toaster } from "react-hot-toast";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "RetroStation 00's — Ritiro e vendita videogiochi e console usati",
  description:
    "RetroStation compra e vende videogiochi, console e accessori, funzionanti e per ricambi: PS1, PS2, PS3, PS4, PS5, PSP, Nintendo DS, Wii, Game Boy, Switch, Xbox e altro. Ritiro in Brianza. Trovaci su Vinted, eBay e Instagram.",
  keywords: [
    "ritiro videogiochi usati", "vendita videogiochi usati", "ritiro console usate", "Brianza",
    "PlayStation", "PS1", "PS2", "PS3", "PS4", "PS5", "PSP", "PS Vita",
    "Nintendo DS", "3DS", "Wii", "Game Boy", "Nintendo Switch", "GameCube",
    "Xbox", "Xbox 360", "Xbox One", "ricambi console",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body text-text-dark bg-retro-dark antialiased">
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#12122a",
              color: "#e2e8f0",
              border: "1px solid #1e1e3a",
              borderRadius: "12px",
              padding: "12px 24px",
              fontSize: "14px",
            },
          }}
        />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <CookieBanner />
        <InstagramFab />
        <Analytics />
      </body>
    </html>
  );
}
