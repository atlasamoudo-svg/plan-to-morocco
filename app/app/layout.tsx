import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Plan to Morocco | Discover Morocco",
  description:
    "Discover Morocco with private tours, Atlas Mountains adventures and Sahara Desert trips.",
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
