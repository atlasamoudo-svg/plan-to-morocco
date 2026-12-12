import "./globals.css";

export const metadata = {
  title: "Plan to Morocco",
  description: "Travel tours in Morocco",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
