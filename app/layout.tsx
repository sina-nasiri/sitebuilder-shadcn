import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Website Builder - Build Websites in Minutes with AI | aisitebuilder.io",
  description: "Build stunning, professional websites in minutes with AI. Powered by GPT-4, Claude & Gemini. No coding required. 10x faster development. Try the future of web creation today.",
  keywords: "AI website builder, no-code, website generator, AI design, GPT-4, automated web design",
  openGraph: {
    title: "AI Website Builder - Smarter, Faster, Better",
    description: "Build stunning websites in minutes with AI-powered automation",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
