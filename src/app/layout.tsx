import type { Metadata } from "next";
import "./globals.scss";
import "./a.css";
import "./general-sans.css";
// import { NextIntlClientProvider } from "next-intl";
import Favicon from '../../public/favicon.svg';
import { AnimationProvider } from "@/context/AnimationContext";
import { TransitionProvider } from "./providers";
import { NextIntlClientProvider } from "next-intl";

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
  return (
    <html className="darkreader-ignore" lang={"en"}>
      <head>
        <meta name="darkreader-lock" />
      </head>
      <body>
        <NextIntlClientProvider locale="en">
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
