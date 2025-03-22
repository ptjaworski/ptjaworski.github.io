import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./general-sans.css";
import { getLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import Favicon from '../../public/favicon.svg';
import { AnimationProvider } from "@/context/AnimationContext";
import { TransitionProvider } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Patryk Jaworski – Frontend & Mobile Developer",
  description: "I'm Patryk, a frontend & mobile developer with 3 years of commercial development experience. I specialize in creating modern responsive websites, browser extensions, progressive web applications, mobile apps, client-side code optimization, and much more. I enjoy writing code from scratch but can also provide HTML, CSS, and JS packaged into a modern web framework. I create high-quality products through a proven software development process.",
  icons: [{ rel: 'icon', url: Favicon.src }],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  return (
    <html lang={locale}>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <NextIntlClientProvider>
        <TransitionProvider>
          <AnimationProvider>
            {children}
          </AnimationProvider>
        </TransitionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
