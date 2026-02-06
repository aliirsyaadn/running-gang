import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Running Gang - Komunitas Lari Casual Indonesia",
  description: "Gabung bersama ribuan pelari casual di Indonesia. No pressure, just fun running with friends! Lari Bareng, Sehat Bareng.",
  keywords: ["running", "lari", "komunitas", "indonesia", "casual", "jogging", "fun run"],
  openGraph: {
    title: "Running Gang - Lari Bareng, Sehat Bareng",
    description: "Komunitas lari casual untuk semua orang. Join us!",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
