
import React from "react";
import "./globals.css";

export const metadata = {
  title: "KickCrick - IPL Auction",
  description: "Live IPL Auction Platform",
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
