import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  weight: ['400', '700', '900'],
});

export const metadata: Metadata = {
  title: "Unique Greek Tours | Authentic Peloponnese Tours & Experiences",
  description: "Discover authentic Greece with local experts. Born and raised in Argos, we offer personalized Peloponnese tours, UNESCO World Heritage sites, and authentic Greek experiences.",
  keywords: ["Greek tours", "Peloponnese tours", "Mycenae", "Epidaurus", "Nafplio", "Ancient Olympia", "Greece travel", "authentic Greek experiences"],
  openGraph: {
    title: "Unique Greek Tours | Authentic Peloponnese Experiences",
    description: "Experience the real Greece with local experts. Personalized tours to Mycenae, Epidaurus, Nafplio, and beyond.",
    url: "https://www.uniquegreektours.com",
    siteName: "Unique Greek Tours",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Unique Greek Tours | Authentic Peloponnese Tours",
    description: "Discover authentic Greece with local experts from Argos",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className={inter.className}>
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
