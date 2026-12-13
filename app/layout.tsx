import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Plan to Morocco",
  description: "Discover Morocco with Plan to Morocco.",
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
