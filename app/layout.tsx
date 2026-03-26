import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jif.com SEO Audit 2026",
  description: "Digital Analytics SEO Audit — jif.com",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
