
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KickCrick | IPL Auction",
  description: "The ultimate multiplayer IPL auction experience.",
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

