import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { getLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import Favicon from '../../../public/favicon.svg';


export const metadata: Metadata = {
  title: "Contact Me",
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

      children

  );
}
