import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://drsureshmani.com"),
  title: "Dr. Suresh Mani, BPT, MPT, PhD | Professor & Rehabilitation Scientist",
  description:
    "Official academic portfolio of Dr. Suresh Mani, Professor & Deputy Dean at Lovely Professional University. Specialist in Telerehabilitation, Cortical Plasticity, Gait Biomechanics, Wearable Sensors, and Assistive Medical Devices.",
  keywords: [
    "Dr. Suresh Mani",
    "Suresh Mani Physiotherapy",
    "LPU Physiotherapy",
    "Telerehabilitation Expert",
    "Cortical Plasticity",
    "Gait Biomechanics",
    "telePTsys",
    "ERASMUS SPIRIT Project",
    "Knee Buckling Prevention Device",
    "Parkinson Tremor Device"
  ],
  authors: [{ name: "Dr. Suresh Mani" }],
  openGraph: {
    title: "Dr. Suresh Mani | Academic & Research Portfolio",
    description:
      "Professor & Deputy Dean at LPU. Innovator of 5 Patents, 33+ SCOPUS/WoS Publications, and ₹8+ Crore in Research Grants.",
    url: "https://drsureshmani.com",
    siteName: "Dr. Suresh Mani Portfolio",
    images: [
      {
        url: "/assets/dr-suresh-mani.jpg",
        width: 800,
        height: 800,
        alt: "Dr. Suresh Mani - Professor & Rehabilitation Scientist",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/assets/dr-suresh-mani.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${outfit.variable} scroll-smooth`}>
      <head>
        <meta name="theme-color" content="#0a0f1d" />
      </head>
      <body className="antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
