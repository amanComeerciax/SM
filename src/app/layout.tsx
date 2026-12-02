import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://drsureshmani.com"),
  title: "Dr. Suresh Mani | Professor & Rehabilitation Scientist",
  description:
    "Official portfolio of Dr. Suresh Mani, Professor & Deputy Dean at LPU. Advancing telerehabilitation, neuro-rehabilitation, gait biomechanics, and assistive medical devices.",
  icons: {
    icon: "/assets/logo.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${cormorant.variable}`}>
      <head>
        <meta name="theme-color" content="#4f77a3" />
      </head>
      <body className="antialiased bg-white text-[#193156] selection:bg-[#4f77a3]/20 selection:text-[#193156]">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
