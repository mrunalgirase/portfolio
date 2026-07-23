import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { portfolioConfig } from "@/config/portfolio";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${portfolioConfig.personal.name} | ${portfolioConfig.personal.title}`,
  description: portfolioConfig.personal.summary,
  keywords: [
    "Mrunal Girase",
    "Mrunal Javansingh Girase",
    "AI Engineer",
    "Data Science Engineer",
    "Machine Learning Developer",
    "Full Stack Developer",
    "Portfolio",
    "Next.js Portfolio",
    "Nashik",
    "SPPU Startup Olympiad"
  ],
  authors: [{ name: portfolioConfig.personal.name }],
  openGraph: {
    title: `${portfolioConfig.personal.name} | ${portfolioConfig.personal.title}`,
    description: portfolioConfig.personal.summary,
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-blue-500 selection:text-white">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
