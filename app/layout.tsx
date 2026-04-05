import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marcus Ellington — World-Class Keynote Speaker & Executive Communication Coach",
  description: "Transform your presence, command any room, and deliver talks that move people to action. Trusted by Fortune 500 CEOs, TEDx stages, and elite executives worldwide.",
  openGraph: {
    title: "Marcus Ellington — Keynote Speaker & Communication Coach",
    description: "High-ticket coaching for executives who want to command any room.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
