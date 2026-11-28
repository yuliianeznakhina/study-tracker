import type { Metadata } from "next";
import { Great_Vibes, Noto_Sans, Noto_Serif } from "next/font/google";
import "./globals.css";

const greatVibes = Great_Vibes({
  weight: '400',
  variable: "--font-title",
  subsets: ["latin"],
});

const notoSans = Noto_Sans({
  weight: '400',
  variable: "--font-text",
  subsets: ["latin"],
});

const notoSerif = Noto_Serif({
  weight: '400',
  variable: "--font-link",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Study tracker",
  description: "A pink tracker for assignments and habits!",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${greatVibes.variable} ${notoSans.variable} ${notoSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
