import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Mono, Inter, Bricolage_Grotesque } from "next/font/google";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Risknox | Autonomous Risk Intelligence",
  description: "Autonomous Risk Engine quantifying Cyber Risk",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${plusJakartaSans.variable} ${inter.variable} ${spaceMono.variable} ${bricolageGrotesque.variable} antialiased`}
      >
        <LandingNavbar />
        {children}
      </body>
    </html>
  );
}
