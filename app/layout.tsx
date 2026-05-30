import type { Metadata } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SMA Negeri 76 Jakarta",
  description: "Sukses, Maju, Jaya. Pendidikan Berkualitas untuk Masa Depan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${bebasNeue.variable} ${manrope.variable} font-manrope bg-[#0F172A] text-white antialiased selection:bg-[#FBBF24] selection:text-[#0F172A]`}
      >
        {children}
      </body>
    </html>
  );
}
