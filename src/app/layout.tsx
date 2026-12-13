import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ variable: "--font-head", subsets: ["latin"], weight: ["700", "800"] });
const inter = Inter({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "capegagalproject",
  description:
    "Pernah gagal? Mulai lagi, dan buktikan. Set a goal, pick your own date, and post real proof of your progress.",
  appleWebApp: { capable: true, title: "capegagal", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  themeColor: "#2b1d3f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${archivo.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
