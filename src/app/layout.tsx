import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "kickcrick — IPL Auction 2027",
  description: "The Ultimate Cricket Auction Experience",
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
