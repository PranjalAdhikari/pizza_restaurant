import type { Metadata } from "next";
import { Anton, Inter, JetBrains_Mono, Fraunces } from "next/font/google";
import "./globals.css";

const display = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const editorial = Fraunces({
  subsets: ["latin"],
  variable: "--font-editorial",
  axes: ["opsz", "SOFT"],
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pizza Cartel",
  description:
    "An underground pizza joint. Hand-thrown dough, fermented 72 hours. Wood-fired in 90 seconds. Open until late.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} ${editorial.variable}`}
    >
      <body className="font-sans antialiased bg-bg text-ink overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
