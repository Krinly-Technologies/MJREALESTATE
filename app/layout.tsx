import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { SITE_URL } from "@/lib/site-config";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "M J Real Estates — Every Great Future Begins With A Piece Of Land",
    template: "%s",
  },
  description:
    "M J Real Estates helps you explore plotted developments and residential properties with clear information, verified documentation and dedicated site-visit support.",
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: "M J Real Estates — Every Great Future Begins With A Piece Of Land",
    description:
      "Explore plotted developments and residential properties with M J Real Estates.",
    url: SITE_URL,
    siteName: "M J Real Estates",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-mist text-ink overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
