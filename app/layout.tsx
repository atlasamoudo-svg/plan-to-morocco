import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Plan to Morocco | Private Tours & Travel",
  description:
    "Discover Morocco with private tours in the Atlas Mountains, Sahara Desert and Marrakech.",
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
