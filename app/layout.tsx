import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Powerpuff Girls TV Guide",
  description: "Explore the Powerpuff Girls TV show and its episodes",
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
